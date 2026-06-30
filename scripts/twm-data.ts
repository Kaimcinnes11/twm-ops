#!/usr/bin/env node
/**
 * twm-data — staff-facing, read-only AXI CLI over twm-hub (Supabase).
 *
 * Slice 1 (the security foundation): the venues domain from `venue-cli.ts`,
 * but authenticated as the *real staff member* instead of with the master
 * service-role key. The tool signs in with a person's own twm-hub email +
 * password (the same credentials the web app uses), stores the resulting
 * session locally, and reads PostgREST through it. Row-Level Security then
 * scopes every read to exactly what that person can already see in the
 * browser — no row the app wouldn't show. There is NO service-role key
 * anywhere in this tool; it can never expose the confidential database.
 *
 * Auth subcommands (human-run, one-time setup):
 *   login    sign in; persists the session to ~/.twm-data/session.json (0600)
 *   logout   clears the stored session (and best-effort revokes it server-side)
 *   whoami   prints the signed-in name + role
 *
 * Data subcommands (non-interactive; read the stored session):
 *   search   find venues by partial, case-insensitive name
 *   get      fetch one venue's curated record by UUID or exact name
 *   (no arg) recent venues home view
 *
 * Run (Node ≥23.6 strips TS types natively, or use bun):
 *   node --env-file=.env scripts/twm-data.ts login
 *   node --env-file=.env scripts/twm-data.ts search "barn"
 *   node scripts/twm-data.ts --help
 *
 * Required env — PUBLIC values only (already shipped in the web bundle):
 *   SUPABASE_URL (or VITE_SUPABASE_URL)                       project URL
 *   SUPABASE_ANON_KEY (or VITE_SUPABASE_ANON_KEY /            public anon key
 *                      VITE_SUPABASE_PUBLISHABLE_KEY)
 *
 * Output: TOON (https://toonformat.dev) on stdout, including errors.
 * Exit codes: 0 ok (incl. no matches), 1 not-found/error, 2 usage/config.
 */
import { createClient, type SupabaseClient, type Session } from '@supabase/supabase-js';
import type { Database } from '../src/integrations/supabase/types';
import { readFileSync, writeFileSync, mkdirSync, rmSync, chmodSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { createInterface } from 'node:readline';

import {
  isUuid,
  toonTable,
  toonObject,
  toonHelp,
  renderError,
  type SearchResult,
  type GetResult,
  // ponytail: explicit .ts — native `node scripts/twm-data.ts` (ESM) won't
  // infer the extension on a runtime relative import; vitest/tsc accept it via
  // allowImportingTsExtensions.
} from './venue-cli.ts';

// ponytail: tsconfig.app restricts `types` to vitest/globals, so `process`
// has no ambient type here. Declare just what we touch; Node strips it.
declare const process: {
  argv: string[];
  env: Record<string, string | undefined>;
  exitCode: number;
  stdin: unknown;
  stdout: { write(s: string): void };
};

type Client = SupabaseClient<Database>;
type Row = Record<string, unknown>;

const DEFAULT_LIMIT = 50;
const HOME_LIMIT = 10;

// ── Column allowlist + secret denylist (deny-by-default, §A.6) ──────────────
// Minimal disambiguating schema for list output (AXI: small default schema).
const VENUE_SEARCH_COLUMNS = ['id', 'name', 'status', 'town', 'country'];

// The single curated venue allowlist. `get` selects exactly this — `--full`
// only drops truncation, it never widens to raw `*`. Lifted from venue-cli's
// CORE_COLUMNS; secret-safe by construction (no ghl_pit, no token columns).
const VENUE_ALLOWLIST = [
  'id', 'name', 'status', 'archived', 'venue_tier', 'programme', 'duration',
  'onboarding_stage', 'services_included',
  'street_address', 'town', 'county', 'postcode', 'country', 'latitude', 'longitude',
  'main_contact_name', 'main_contact_email', 'main_contact_phone', 'whatsapp_number',
  'venue_owner_names',
  'website_link', 'instagram_url', 'facebook_url', 'google_maps_url',
  'client_start_date', 'expiry_date', 'created_at', 'updated_at',
  'venue_description', 'venue_usps',
  'account_manager_id', 'venue_specialist_id',
];

// Global secret denylist (report §A.6). A column matching any of these must
// NEVER reach the wire, even where RLS would technically permit the row.
// `_token$` subsumes the report's explicit access_token / refresh_token.
const SECRET_PATTERNS: RegExp[] = [
  /password/i, // *password* (e.g. instagram_password)
  /_token$/i,  // *_token (e.g. draft_token, feedback_token, access_token, refresh_token)
  /secret/i,   // *secret* (e.g. client_secret)
  /_key$/i,    // *_key (e.g. api_key)
  /_pit$/i,    // *_pit (e.g. ghl_pit — GoHighLevel API token)
];

export function isSecretColumn(name: string): boolean {
  return SECRET_PATTERNS.some((re) => re.test(name));
}

// Build the PostgREST select clause for a query, failing closed if any column
// looks like a secret. This is the one chokepoint every venue query passes
// through — defense-in-depth independent of RLS, and never `*`.
export function selectClause(columns: string[]): string {
  const leaked = columns.filter(isSecretColumn);
  if (leaked.length > 0) {
    throw new Error(`refusing to select secret column(s): ${leaked.join(', ')}`);
  }
  return columns.join(',');
}

// ── Local session store (chmod 600) ─────────────────────────────────────────
const SESSION_DIR = join(homedir(), '.twm-data');
const SESSION_FILE = join(SESSION_DIR, 'session.json');

type StoredSession = { access_token: string; refresh_token: string; [k: string]: unknown };

export function loadStoredSession(): StoredSession | null {
  let raw: string;
  try {
    raw = readFileSync(SESSION_FILE, 'utf8');
  } catch {
    return null; // no session file → not logged in
  }
  try {
    const s = JSON.parse(raw) as StoredSession;
    if (s && typeof s.access_token === 'string' && typeof s.refresh_token === 'string') return s;
    return null;
  } catch {
    return null; // corrupt file → treat as not logged in
  }
}

function saveStoredSession(session: Session): void {
  mkdirSync(SESSION_DIR, { recursive: true, mode: 0o700 });
  writeFileSync(SESSION_FILE, JSON.stringify(session, null, 2), { mode: 0o600 });
  // Re-assert 600 in case the file pre-existed with looser permissions
  // (writeFileSync's mode only applies on create).
  chmodSync(SESSION_FILE, 0o600);
}

function clearStoredSession(): void {
  rmSync(SESSION_FILE, { force: true });
}

// ── Supabase client (anon key + per-person session, never service-role) ─────
function envConfig(): { url?: string; key?: string } {
  return {
    url: process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL,
    key:
      process.env.SUPABASE_ANON_KEY ||
      process.env.VITE_SUPABASE_ANON_KEY ||
      process.env.VITE_SUPABASE_PUBLISHABLE_KEY,
  };
}

function makeClient(): Client | null {
  const { url, key } = envConfig();
  if (!url || !key) return null;
  // ponytail: persistSession/autoRefreshToken off — a one-shot CLI has no
  // event loop to host a refresh timer. We restore the stored session per
  // invocation via setSession (which itself refreshes an expired access
  // token) and persist the result, so the session stays alive across runs.
  return createClient<Database>(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

const MISSING_ENV_HELP = [
  `Set SUPABASE_URL (or VITE_SUPABASE_URL) and SUPABASE_ANON_KEY (or VITE_SUPABASE_ANON_KEY)`,
  `Run: node --env-file=.env scripts/twm-data.ts <login|search|get> ...`,
];

const NOT_LOGGED_IN_HELP = [
  `Run \`node scripts/twm-data.ts login\` to sign in with your twm-hub email + password`,
];

// Restore the stored session onto a client and return the authenticated user.
// `code` mirrors the CLI exit-code contract: 2 = config/setup, 1 = error.
type AuthOk = { ok: true; client: Client; session: Session };
type AuthErr = { ok: false; code: number; message: string; help: string[] };

// Exported so the MCP server (scripts/twm-mcp.ts) authenticates through the
// exact same session-restore path — one auth + security model, not two.
export async function authedClient(): Promise<AuthOk | AuthErr> {
  const client = makeClient();
  if (!client) return { ok: false, code: 2, message: 'missing required environment', help: MISSING_ENV_HELP };
  const stored = loadStoredSession();
  if (!stored) return { ok: false, code: 2, message: 'not signed in', help: NOT_LOGGED_IN_HELP };
  const { data, error } = await client.auth.setSession({
    access_token: stored.access_token,
    refresh_token: stored.refresh_token,
  });
  if (error || !data.session) {
    return {
      ok: false,
      code: 1,
      message: `session expired: ${error?.message ?? 'could not restore session'}`,
      help: [`Run \`node scripts/twm-data.ts login\` to sign in again`],
    };
  }
  saveStoredSession(data.session); // persist the (possibly refreshed) tokens
  return { ok: true, client, session: data.session };
}

// ── Data access (read-only, allowlisted) ────────────────────────────────────
export async function searchVenues(client: Client, query: string, limit: number): Promise<SearchResult> {
  const { data, count, error } = await client
    .from('venues')
    .select(selectClause(VENUE_SEARCH_COLUMNS), { count: 'exact' })
    .ilike('name', `%${query}%`)
    .order('name', { ascending: true })
    .limit(limit);
  if (error) return { rows: [], total: 0, error: error.message };
  const rows = (data ?? []) as unknown as Row[];
  return { rows, total: count ?? rows.length };
}

export async function recentVenues(client: Client, limit: number): Promise<SearchResult> {
  const { data, count, error } = await client
    .from('venues')
    .select(selectClause(VENUE_SEARCH_COLUMNS), { count: 'exact' })
    .order('created_at', { ascending: false })
    .limit(limit);
  if (error) return { rows: [], total: 0, error: error.message };
  const rows = (data ?? []) as unknown as Row[];
  return { rows, total: count ?? rows.length };
}

export async function getVenue(client: Client, idOrName: string): Promise<GetResult> {
  // Always the allowlist — `--full` changes rendering (truncation), not the
  // column set. Never `*`.
  const columns = selectClause(VENUE_ALLOWLIST);
  const filter = isUuid(idOrName)
    ? client.from('venues').select(columns).eq('id', idOrName)
    : client.from('venues').select(columns).ilike('name', idOrName);
  const { data, error } = await filter;
  if (error) return { status: 'error', error: error.message };
  const rows = (data ?? []) as unknown as Row[];
  if (rows.length === 0) return { status: 'not_found' };
  if (rows.length > 1) return { status: 'ambiguous', matches: rows };
  return { status: 'found', venue: rows[0] };
}

async function readProfile(client: Client, userId: string): Promise<Row | null> {
  // profiles SELECT is `TO authenticated USING (true)`, so the signed-in user
  // can always read their own row. job_title is a free-text display override.
  const { data, error } = await client
    .from('profiles')
    .select('name, role, job_title')
    .eq('id', userId)
    .limit(1);
  if (error) return null;
  const rows = (data ?? []) as unknown as Row[];
  return rows[0] ?? null;
}

// ── Rendering ───────────────────────────────────────────────────────────────
const SEARCH_FIELDS = VENUE_SEARCH_COLUMNS;

export function renderSearch(result: SearchResult, query: string): string {
  const { rows, total } = result;
  if (rows.length === 0) {
    return [
      `venues: 0 matches for "${query}"`,
      toonHelp([
        `You only see venues assigned to you — a different term may still match none`,
        `Run \`node scripts/twm-data.ts search "<name>"\` with a shorter or different term`,
      ]),
    ].join('\n');
  }
  const out = [
    `count: ${rows.length} of ${total} total`,
    toonTable('venues', SEARCH_FIELDS, rows),
  ];
  const help = [`Run \`node scripts/twm-data.ts get <id>\` for a venue's curated record`];
  if (rows.length < total) {
    help.push(`Run \`node scripts/twm-data.ts search "${query}" --limit ${total}\` to see all ${total} matches`);
  }
  out.push(toonHelp(help));
  return out.join('\n');
}

export function renderGet(result: GetResult, idOrName: string, full: boolean): string {
  switch (result.status) {
    case 'not_found':
      return [
        `error: no venue matches "${idOrName}"`,
        toonHelp([
          `If it exists you may not be assigned to it — RLS hides venues that aren't yours`,
          `Run \`node scripts/twm-data.ts search "<name>"\` to find one you can read`,
        ]),
      ].join('\n');
    case 'ambiguous': {
      const rows = result.matches.map((r) => ({
        id: r.id, name: r.name, status: r.status, town: r.town,
      }));
      return [
        `error: "${idOrName}" matches ${rows.length} venues — narrow by id`,
        toonTable('matches', ['id', 'name', 'status', 'town'], rows),
        toonHelp([`Run \`node scripts/twm-data.ts get <id>\` with one of the ids above`]),
      ].join('\n');
    }
    case 'error':
      return renderError(`could not read venue: ${result.error}`, [
        `Run \`node scripts/twm-data.ts whoami\` to confirm you are signed in`,
      ]);
    case 'found': {
      const { text, truncated } = toonObject('venue', result.venue, !full);
      if (truncated) {
        return [
          text,
          toonHelp([`Run \`node scripts/twm-data.ts get ${result.venue.id} --full\` for untruncated fields`]),
        ].join('\n');
      }
      return text;
    }
  }
}

const DESCRIPTION = 'Staff-facing read-only search/get over the TWM venues table (your assigned venues, via your own login).';

export function renderHome(executable: string, result: SearchResult): string {
  const out = [`bin: ${executable}`, `description: ${DESCRIPTION}`];
  if (result.error) {
    out.push(renderError(`could not read venues: ${result.error}`, [
      `Run \`node scripts/twm-data.ts whoami\` to confirm you are signed in`,
    ]));
    return out.join('\n');
  }
  if (result.rows.length === 0) {
    out.push('venues: 0 venues — you may not be assigned any');
  } else {
    out.push(`count: ${result.rows.length} of ${result.total} total (most recent)`);
    out.push(toonTable('venues', SEARCH_FIELDS, result.rows));
  }
  out.push(toonHelp([
    `Run \`node scripts/twm-data.ts search "<name>"\` to find venues by name`,
    `Run \`node scripts/twm-data.ts get <id>\` for one venue's curated record`,
    `Run \`node scripts/twm-data.ts whoami\` to see who you are signed in as`,
    `Run \`node scripts/twm-data.ts --help\` for usage and required env`,
  ]));
  return out.join('\n');
}

export function renderWhoami(profile: Row | null, email: string | undefined): string {
  const obj: Row = {
    name: profile?.name ?? null,
    role: profile?.role ?? null,
    job_title: profile?.job_title ?? null,
    email: email ?? null,
  };
  return toonObject('whoami', obj, false).text;
}

// ── Help text ────────────────────────────────────────────────────────────────
const TOP_HELP = `twm-data — staff-facing read-only search/get over the TWM \`venues\` table (Supabase)

You read through YOUR OWN twm-hub login, so you see exactly the venues the web
app shows you — nothing more. There is no service-role key; the confidential
database (finances, HR, founder data) is never reachable.

USAGE
  node scripts/twm-data.ts login                 Sign in (one-time human setup)
  node scripts/twm-data.ts whoami                Show the signed-in name + role
  node scripts/twm-data.ts logout               Clear the stored session
  node scripts/twm-data.ts                       Recent venues (home view)
  node scripts/twm-data.ts search "<name>" [--limit N]
  node scripts/twm-data.ts get <id|exact-name> [--full]
  node scripts/twm-data.ts --help

SUBCOMMANDS
  login    signInWithPassword with your twm-hub email + password. Persists the
           session to ~/.twm-data/session.json (chmod 600). Interactive, or use
           --email/--password for non-interactive setup.
  logout   Delete the stored session (best-effort server-side revoke too).
  whoami   Print your name, role and email from the stored session.
  search   Find venues by partial, case-insensitive name (your assigned venues).
  get      Fetch one venue's curated record by UUID or exact name. --full drops
           truncation; it never widens past the curated column allowlist.

OUTPUT
  TOON (https://toonformat.dev) on stdout; errors are structured on stdout too.
  Exit codes: 0 ok (incl. no matches), 1 not-found/error, 2 usage/config.

ENV (required — PUBLIC values only, already in the web bundle)
  SUPABASE_URL (or VITE_SUPABASE_URL)          Supabase project URL
  SUPABASE_ANON_KEY (or VITE_SUPABASE_ANON_KEY  Public anon key. Combined with
                     / VITE_SUPABASE_PUBLISHABLE_KEY)  your login, RLS scopes
                                                 every read to your access.
  Convenient loading: node --env-file=.env scripts/twm-data.ts ...

EXAMPLES
  node --env-file=.env scripts/twm-data.ts login
  node --env-file=.env scripts/twm-data.ts search "barn" --limit 20
  node --env-file=.env scripts/twm-data.ts get "The Old Barn" --full`;

const LOGIN_HELP = `twm-data login — sign in with your twm-hub email + password

USAGE
  node scripts/twm-data.ts login [--email <email>] [--password <password>]

DETAILS
  Calls supabase.auth.signInWithPassword — the same sign-in the web app uses.
  On success the session is written to ~/.twm-data/session.json (chmod 600) and
  every later command reads through it. Run once per machine; re-run to switch
  accounts. With no flags it prompts interactively (password input is hidden).

EXAMPLES
  node --env-file=.env scripts/twm-data.ts login
  node --env-file=.env scripts/twm-data.ts login --email you@theweddingmarketers.com --password '…'`;

const SEARCH_HELP = `twm-data search — find venues by partial, case-insensitive name

USAGE
  node scripts/twm-data.ts search "<name>" [--limit N]

ARGUMENTS
  <name>        Required. Partial name; matched case-insensitively (ILIKE %name%).

FLAGS
  --limit N     Max rows to return. Default ${DEFAULT_LIMIT}. Total match count is
                always reported so you know if results were capped.

OUTPUT
  TOON table of id, name, status, town, country (only venues assigned to you).
  Empty result is a clean "0 matches" (exit 0), not an error.

EXAMPLES
  node --env-file=.env scripts/twm-data.ts search "barn"
  node --env-file=.env scripts/twm-data.ts search "the" --limit 200`;

const GET_HELP = `twm-data get — fetch one venue's curated record by id or exact name

USAGE
  node scripts/twm-data.ts get <id|exact-name> [--full]

ARGUMENTS
  <id|exact-name>   Required. A venue UUID, or an exact (case-insensitive) name.
                    A name matching multiple venues exits 1 and lists them.

FLAGS
  --full        Drop truncation on long text fields. The column set is always
                the curated allowlist — --full never returns secret columns.

OUTPUT
  TOON object of the venue's curated fields. Unknown/unassigned id or name
  exits 1 with a clear message.

EXAMPLES
  node --env-file=.env scripts/twm-data.ts get 1a2b3c4d-5e6f-7a8b-9c0d-1e2f3a4b5c6d
  node --env-file=.env scripts/twm-data.ts get "The Old Barn" --full`;

// ── Arg parsing ───────────────────────────────────────────────────────────────
function takeFlagValue(args: string[], flag: string): { value?: string; rest: string[] } {
  const i = args.indexOf(flag);
  if (i < 0) return { rest: args };
  const value = args[i + 1];
  const rest = [...args.slice(0, i), ...args.slice(i + 2)];
  return { value, rest };
}

function hasFlag(args: string[], flag: string): boolean {
  return args.includes(flag);
}

function tildeify(p: string): string {
  const home = homedir();
  return home && p.startsWith(home) ? p.replace(home, '~') : p;
}

// Read one line from stdin. When `hidden`, the prompt is printed once and then
// ALL echo is suppressed while typing, so a password never lands on screen or
// scrollback (not even on a backspace/cursor line-redraw).
function ask(question: string, hidden: boolean): Promise<string> {
  const rl = createInterface({ input: process.stdin, output: process.stdout, terminal: true });
  const ask2 = rl as unknown as {
    _writeToOutput: (s: string) => void;
    question: (q: string, cb: (a: string) => void) => void;
  };
  return new Promise((resolve) => {
    if (hidden) {
      process.stdout.write(question); // show the prompt once…
      ask2._writeToOutput = () => {}; // …then swallow every echoed keystroke
    }
    ask2.question(hidden ? '' : question, (answer: string) => {
      rl.close();
      if (hidden) process.stdout.write('\n');
      resolve(answer);
    });
  });
}

// ── Subcommands ───────────────────────────────────────────────────────────────
async function cmdLogin(rest: string[]): Promise<number> {
  if (hasFlag(rest, '--help') || hasFlag(rest, '-h')) {
    console.log(LOGIN_HELP);
    return 0;
  }
  const client = makeClient();
  if (!client) {
    console.log(renderError('missing required environment', MISSING_ENV_HELP));
    return 2;
  }
  const { value: emailFlag, rest: afterEmail } = takeFlagValue(rest, '--email');
  const { value: passwordFlag } = takeFlagValue(afterEmail, '--password');
  const email = (emailFlag ?? (await ask('Email: ', false))).trim().toLowerCase();
  const password = passwordFlag ?? (await ask('Password: ', true));
  if (!email || !password) {
    console.log(renderError('login needs an email and a password', [
      `Run \`node scripts/twm-data.ts login\` and enter both, or pass --email/--password`,
    ]));
    return 2;
  }
  const { data, error } = await client.auth.signInWithPassword({ email, password });
  if (error || !data.session) {
    console.log(renderError(`login failed: ${error?.message ?? 'no session returned'}`, [
      `Check the email + password you use to sign in to the twm-hub web app`,
    ]));
    return 1;
  }
  saveStoredSession(data.session);
  const profile = await readProfile(client, data.session.user.id);
  console.log([
    `ok: signed in — session saved to ${tildeify(SESSION_FILE)} (chmod 600)`,
    renderWhoami(profile, data.session.user.email),
  ].join('\n'));
  return 0;
}

async function cmdLogout(): Promise<number> {
  const stored = loadStoredSession();
  if (stored) {
    // Best-effort server-side revoke of ONLY this CLI's session: signOut({ scope:
    // 'local' }) POSTs /logout?scope=local, revoking this refresh token while leaving
    // the staff member's twm-hub browser session (same credentials) intact. If the call
    // fails (e.g. offline) it's skipped and the stored token stays valid until natural
    // expiry — then only clearStoredSession() deleting the local file protects it.
    const client = makeClient();
    if (client) {
      try {
        await client.auth.setSession({ access_token: stored.access_token, refresh_token: stored.refresh_token });
        await client.auth.signOut({ scope: 'local' });
      } catch {
        /* offline / already-invalid — fall through to local clear */
      }
    }
  }
  clearStoredSession();
  console.log([
    `ok: signed out — cleared ${tildeify(SESSION_FILE)}`,
    toonHelp([`Run \`node scripts/twm-data.ts login\` to sign in again`]),
  ].join('\n'));
  return 0;
}

async function cmdWhoami(): Promise<number> {
  const auth = await authedClient();
  if (!auth.ok) {
    console.log(renderError(auth.message, auth.help));
    return auth.code;
  }
  const profile = await readProfile(auth.client, auth.session.user.id);
  console.log(renderWhoami(profile, auth.session.user.email));
  return 0;
}

async function cmdSearch(rest: string[]): Promise<number> {
  if (hasFlag(rest, '--help') || hasFlag(rest, '-h')) {
    console.log(SEARCH_HELP);
    return 0;
  }
  const { value: limitRaw, rest: afterLimit } = takeFlagValue(rest, '--limit');
  const query = afterLimit.find((a) => !a.startsWith('-'));
  if (!query) {
    console.log(renderError('search requires a name', [
      `Run \`node scripts/twm-data.ts search "<name>"\``,
    ]));
    return 2;
  }
  const limit = limitRaw ? Number.parseInt(limitRaw, 10) : DEFAULT_LIMIT;
  if (!Number.isInteger(limit) || limit <= 0) {
    console.log(renderError('--limit must be a positive integer', [
      `Run \`node scripts/twm-data.ts search "${query}" --limit 50\``,
    ]));
    return 2;
  }
  const auth = await authedClient();
  if (!auth.ok) {
    console.log(renderError(auth.message, auth.help));
    return auth.code;
  }
  const result = await searchVenues(auth.client, query, limit);
  if (result.error) {
    console.log(renderError(`could not read venues: ${result.error}`, [
      `Run \`node scripts/twm-data.ts whoami\` to confirm you are signed in`,
    ]));
    return 1;
  }
  console.log(renderSearch(result, query));
  return 0;
}

async function cmdGet(rest: string[]): Promise<number> {
  if (hasFlag(rest, '--help') || hasFlag(rest, '-h')) {
    console.log(GET_HELP);
    return 0;
  }
  const full = hasFlag(rest, '--full');
  const idOrName = rest.find((a) => !a.startsWith('-'));
  if (!idOrName) {
    console.log(renderError('get requires a venue id or exact name', [
      `Run \`node scripts/twm-data.ts get <id|exact-name>\``,
    ]));
    return 2;
  }
  const auth = await authedClient();
  if (!auth.ok) {
    console.log(renderError(auth.message, auth.help));
    return auth.code;
  }
  const result = await getVenue(auth.client, idOrName);
  console.log(renderGet(result, idOrName, full));
  if (result.status === 'not_found' || result.status === 'ambiguous' || result.status === 'error') {
    return 1;
  }
  return 0;
}

async function cmdHome(executable: string): Promise<number> {
  const auth = await authedClient();
  if (!auth.ok) {
    console.log([
      `bin: ${executable}`,
      `description: ${DESCRIPTION}`,
      renderError(auth.message, auth.help),
    ].join('\n'));
    return auth.code;
  }
  const home = await recentVenues(auth.client, HOME_LIMIT);
  console.log(renderHome(executable, home));
  return home.error ? 1 : 0;
}

// ── main ──────────────────────────────────────────────────────────────────────
export async function main(argv: string[], executable: string): Promise<number> {
  const [cmd, ...rest] = argv;

  if (cmd === '--help' || cmd === '-h' || cmd === 'help') {
    console.log(TOP_HELP);
    return 0;
  }
  if (cmd === 'login') return cmdLogin(rest);
  if (cmd === 'logout') return cmdLogout();
  if (cmd === 'whoami') return cmdWhoami();
  if (cmd === 'search') return cmdSearch(rest);
  if (cmd === 'get') return cmdGet(rest);
  if (!cmd) return cmdHome(executable);

  console.log(renderError(`unknown command "${cmd}"`, [
    `Run \`node scripts/twm-data.ts --help\` for usage`,
  ]));
  return 2;
}

// Only run when invoked directly (not when imported by tests).
const invoked = process.argv[1] ?? '';
if (invoked.endsWith('twm-data.ts') || invoked.endsWith('twm-data.js')) {
  const executable = tildeify(invoked);
  main(process.argv.slice(2), executable).then((code) => {
    process.exitCode = code;
  });
}
