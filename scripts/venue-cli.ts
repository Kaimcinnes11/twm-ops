#!/usr/bin/env node
/**
 * venue-cli — read-only AXI CLI over the TWM `venues` table (Supabase).
 *
 * In twm-hub, "clients" == venues; this tool reads the core venue profile.
 * Two subcommands: `search` (partial, case-insensitive name) and `get`
 * (one venue by UUID or exact name). It ONLY ever SELECTs — no write paths.
 *
 * Run (Node ≥23.6 strips TS types natively, or use bun):
 *   node --env-file=.env scripts/venue-cli.ts search "barn"
 *   node --env-file=.env scripts/venue-cli.ts get <uuid> --full
 *   node scripts/venue-cli.ts --help
 *
 * Required env (read from the environment, never hardcoded, never printed):
 *   SUPABASE_URL (or VITE_SUPABASE_URL)  — project URL
 *   SUPABASE_SERVICE_ROLE_KEY            — read key. The `venues` RLS policies
 *     are all `TO authenticated` with role checks, so anon/publishable keys
 *     read zero rows. A service-role key is the least-privileged key that can
 *     actually read venues here; this CLI uses it for SELECTs only.
 *
 * Output: TOON (https://toonformat.dev) on stdout, including errors.
 * Exit codes: 0 ok (incl. no matches), 1 not-found/error, 2 usage/config.
 */
import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import type { Database } from '../src/integrations/supabase/types';

// ponytail: tsconfig.app restricts `types` to vitest/globals, so `process`
// has no ambient type here. Declare just what we touch; Node strips it.
declare const process: {
  argv: string[];
  env: Record<string, string | undefined>;
  exitCode: number;
};

type Client = SupabaseClient<Database>;
type Row = Record<string, unknown>;

const INDENT = '  ';
const TRUNCATE_AT = 500;
const DEFAULT_LIMIT = 50;
const HOME_LIMIT = 10;

// Minimal disambiguating schema for list output (AXI: small default schema).
const SEARCH_COLUMNS = 'id,name,status,town,country';
const SEARCH_FIELDS = SEARCH_COLUMNS.split(',');

// Curated core profile for `get`. `--full` selects every column instead.
const CORE_COLUMNS = [
  'id', 'name', 'status', 'archived', 'venue_tier', 'programme', 'duration',
  'onboarding_stage', 'services_included',
  'street_address', 'town', 'county', 'postcode', 'country', 'latitude', 'longitude',
  'main_contact_name', 'main_contact_email', 'main_contact_phone', 'whatsapp_number',
  'venue_owner_names',
  'website_link', 'instagram_url', 'facebook_url', 'google_maps_url',
  'client_start_date', 'expiry_date', 'created_at', 'updated_at',
  'venue_description', 'venue_usps',
  'account_manager_id', 'venue_specialist_id',
].join(',');

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function isUuid(s: string): boolean {
  return UUID_RE.test(s);
}

// ── TOON serialization ────────────────────────────────────────────────────
// Quote a string only when bareness would be ambiguous: contains the delimiter
// (comma), a colon, a quote, whitespace at the edges, or it would otherwise be
// read as a number/boolean/null literal. Spaces alone don't require quotes.
export function needsQuote(s: string): boolean {
  if (s === '') return true;
  if (/[",:|\n\r\t]/.test(s)) return true;
  if (/^\s|\s$/.test(s)) return true;
  if (/^(true|false|null)$/i.test(s)) return true;
  if (/^-?\d+(\.\d+)?([eE][+-]?\d+)?$/.test(s)) return true;
  return false;
}

export function toonScalar(v: unknown): string {
  if (v === null || v === undefined) return 'null';
  if (typeof v === 'boolean') return v ? 'true' : 'false';
  if (typeof v === 'number') return Number.isFinite(v) ? String(v) : 'null';
  if (typeof v === 'object') {
    // Json columns (only reachable via --full) — keep them on one line.
    return toonScalar(JSON.stringify(v));
  }
  const s = String(v);
  if (!needsQuote(s)) return s;
  const escaped = s
    .replace(/\\/g, '\\\\')
    .replace(/"/g, '\\"')
    .replace(/\n/g, '\\n')
    .replace(/\r/g, '\\r')
    .replace(/\t/g, '\\t');
  return `"${escaped}"`;
}

export function toonTable(name: string, fields: string[], rows: Row[]): string {
  const header = `${name}[${rows.length}]{${fields.join(',')}}:`;
  const body = rows.map(
    (r) => INDENT + fields.map((f) => toonScalar(r[f])).join(','),
  );
  return [header, ...body].join('\n');
}

function objectFieldLine(key: string, value: unknown, truncate: boolean): { line: string; truncated: boolean } {
  if (Array.isArray(value)) {
    const inline = value.map((x) => toonScalar(x)).join(',');
    return { line: `${INDENT}${key}[${value.length}]: ${inline}`, truncated: false };
  }
  if (truncate && typeof value === 'string' && value.length > TRUNCATE_AT) {
    const clipped = `${value.slice(0, TRUNCATE_AT)}… (truncated, ${value.length} chars total)`;
    return { line: `${INDENT}${key}: ${toonScalar(clipped)}`, truncated: true };
  }
  return { line: `${INDENT}${key}: ${toonScalar(value)}`, truncated: false };
}

export function toonObject(name: string, obj: Row, truncate: boolean): { text: string; truncated: boolean } {
  const lines = [`${name}:`];
  let truncated = false;
  for (const [k, v] of Object.entries(obj)) {
    const f = objectFieldLine(k, v, truncate);
    lines.push(f.line);
    if (f.truncated) truncated = true;
  }
  return { text: lines.join('\n'), truncated };
}

export function toonHelp(lines: string[]): string {
  return [`help[${lines.length}]:`, ...lines.map((l) => INDENT + l)].join('\n');
}

// ── Data access (read-only) ────────────────────────────────────────────────
export type SearchResult = { rows: Row[]; total: number; error?: string };

export async function searchVenues(client: Client, query: string, limit: number): Promise<SearchResult> {
  const { data, count, error } = await client
    .from('venues')
    .select(SEARCH_COLUMNS, { count: 'exact' })
    .ilike('name', `%${query}%`)
    .order('name', { ascending: true })
    .limit(limit);
  if (error) return { rows: [], total: 0, error: error.message };
  const rows = (data ?? []) as Row[];
  return { rows, total: count ?? rows.length };
}

export async function recentVenues(client: Client, limit: number): Promise<SearchResult> {
  const { data, count, error } = await client
    .from('venues')
    .select(SEARCH_COLUMNS, { count: 'exact' })
    .order('created_at', { ascending: false })
    .limit(limit);
  if (error) return { rows: [], total: 0, error: error.message };
  const rows = (data ?? []) as Row[];
  return { rows, total: count ?? rows.length };
}

export type GetResult =
  | { status: 'found'; venue: Row }
  | { status: 'not_found' }
  | { status: 'ambiguous'; matches: Row[] }
  | { status: 'error'; error: string };

export async function getVenue(client: Client, idOrName: string, full: boolean): Promise<GetResult> {
  const columns = full ? '*' : CORE_COLUMNS;
  // ponytail: ilike with no wildcards is an exact, case-insensitive match —
  // lets `get` accept an exact name. Names containing %/_ are not expected.
  const filter = isUuid(idOrName)
    ? client.from('venues').select(columns).eq('id', idOrName)
    : client.from('venues').select(columns).ilike('name', idOrName);
  const { data, error } = await filter;
  if (error) return { status: 'error', error: error.message };
  // Dynamic `columns` (not a string literal) makes supabase-js fall back to
  // GenericStringError[] for `data`, so cast through unknown to Row[].
  const rows = (data ?? []) as unknown as Row[];
  if (rows.length === 0) return { status: 'not_found' };
  if (rows.length > 1) return { status: 'ambiguous', matches: rows };
  return { status: 'found', venue: rows[0] };
}

// ── Rendering ───────────────────────────────────────────────────────────────
export function renderSearch(result: SearchResult, query: string): string {
  const { rows, total } = result;
  if (rows.length === 0) {
    return [
      `venues: 0 matches for "${query}"`,
      toonHelp([
        `Run \`node scripts/venue-cli.ts search "<name>"\` with a shorter or different term`,
      ]),
    ].join('\n');
  }
  const out = [
    `count: ${rows.length} of ${total} total`,
    toonTable('venues', SEARCH_FIELDS, rows),
  ];
  const help = [`Run \`node scripts/venue-cli.ts get <id>\` for a venue's core record`];
  if (rows.length < total) {
    help.push(`Run \`node scripts/venue-cli.ts search "${query}" --limit ${total}\` to see all ${total} matches`);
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
          `Run \`node scripts/venue-cli.ts search "<name>"\` to find the right id`,
        ]),
      ].join('\n');
    case 'ambiguous': {
      const rows = result.matches.map((r) => ({
        id: r.id, name: r.name, status: r.status, town: r.town,
      }));
      return [
        `error: "${idOrName}" matches ${rows.length} venues — narrow by id`,
        toonTable('matches', ['id', 'name', 'status', 'town'], rows),
        toonHelp([`Run \`node scripts/venue-cli.ts get <id>\` with one of the ids above`]),
      ].join('\n');
    }
    case 'error':
      return renderError(`could not read venue: ${result.error}`, [
        `Confirm SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are set`,
      ]);
    case 'found': {
      const { text, truncated } = toonObject('venue', result.venue, !full);
      if (truncated) {
        return [
          text,
          toonHelp([`Run \`node scripts/venue-cli.ts get ${result.venue.id} --full\` for untruncated fields`]),
        ].join('\n');
      }
      return text;
    }
  }
}

export function renderHome(executable: string, result: SearchResult): string {
  const out = [
    `bin: ${executable}`,
    `description: Read-only search/get over the TWM venues table (Supabase).`,
  ];
  if (result.error) {
    out.push(renderError(`could not read venues: ${result.error}`, [
      `Confirm SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are set`,
    ]));
    return out.join('\n');
  }
  if (result.rows.length === 0) {
    out.push('venues: 0 venues found');
  } else {
    out.push(`count: ${result.rows.length} of ${result.total} total (most recent)`);
    out.push(toonTable('venues', SEARCH_FIELDS, result.rows));
  }
  out.push(toonHelp([
    `Run \`node scripts/venue-cli.ts search "<name>"\` to find venues by name`,
    `Run \`node scripts/venue-cli.ts get <id>\` for one venue's core record`,
    `Run \`node scripts/venue-cli.ts --help\` for usage and required env`,
  ]));
  return out.join('\n');
}

export function renderError(message: string, help: string[]): string {
  return [`error: ${message}`, toonHelp(help)].join('\n');
}

// ── Help text ────────────────────────────────────────────────────────────────
const TOP_HELP = `venue-cli — read-only search/get over the TWM \`venues\` table (Supabase)

USAGE
  node scripts/venue-cli.ts                       Recent venues (home view)
  node scripts/venue-cli.ts search "<name>" [--limit N]
  node scripts/venue-cli.ts get <id|exact-name> [--full]
  node scripts/venue-cli.ts --help

SUBCOMMANDS
  search   Find venues by partial, case-insensitive name.
           Returns id, name, status, town, country + total match count.
  get      Fetch one venue's core record by UUID or exact (case-insensitive)
           name. --full dumps every column untruncated. Unknown id/name → exit 1.

OUTPUT
  TOON (https://toonformat.dev) on stdout; errors are structured on stdout too.
  Exit codes: 0 ok (incl. no matches), 1 not-found/error, 2 usage/config.

ENV (required)
  SUPABASE_URL (or VITE_SUPABASE_URL)   Supabase project URL
  SUPABASE_SERVICE_ROLE_KEY             Read key. The venues table's RLS only
                                        grants SELECT to authenticated roles, so
                                        anon/publishable keys read 0 rows; a
                                        service-role key is required. This tool
                                        only ever SELECTs — it never writes.
  Convenient loading: node --env-file=.env scripts/venue-cli.ts ...

EXAMPLES
  node --env-file=.env scripts/venue-cli.ts search "barn" --limit 20
  node --env-file=.env scripts/venue-cli.ts get 1a2b3c4d-5e6f-7a8b-9c0d-1e2f3a4b5c6d --full
  node --env-file=.env scripts/venue-cli.ts get "The Old Barn"`;

const SEARCH_HELP = `venue-cli search — find venues by partial, case-insensitive name

USAGE
  node scripts/venue-cli.ts search "<name>" [--limit N]

ARGUMENTS
  <name>        Required. Partial name; matched case-insensitively (ILIKE %name%).

FLAGS
  --limit N     Max rows to return. Default ${DEFAULT_LIMIT}. Total match count is
                always reported so you know if results were capped.

OUTPUT
  TOON table of id, name, status, town, country. Empty result is a clean
  "0 matches" (exit 0), not an error.

EXAMPLES
  node --env-file=.env scripts/venue-cli.ts search "barn"
  node --env-file=.env scripts/venue-cli.ts search "the" --limit 200`;

const GET_HELP = `venue-cli get — fetch one venue's record by id or exact name

USAGE
  node scripts/venue-cli.ts get <id|exact-name> [--full]

ARGUMENTS
  <id|exact-name>   Required. A venue UUID, or an exact (case-insensitive) name.
                    A name matching multiple venues exits 1 and lists them.

FLAGS
  --full        Return every column, untruncated. Default returns a curated core
                profile with long text fields truncated to ${TRUNCATE_AT} chars.

OUTPUT
  TOON object of the venue's fields. Unknown id/name exits 1 with a clear message.

EXAMPLES
  node --env-file=.env scripts/venue-cli.ts get 1a2b3c4d-5e6f-7a8b-9c0d-1e2f3a4b5c6d
  node --env-file=.env scripts/venue-cli.ts get "The Old Barn" --full`;

// ── Arg parsing + main ───────────────────────────────────────────────────────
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
  const home = process.env.HOME;
  return home && p.startsWith(home) ? p.replace(home, '~') : p;
}

function makeClient(): Client | null {
  const url = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  return createClient<Database>(url, key, { auth: { persistSession: false } });
}

const MISSING_ENV_HELP = [
  `Set SUPABASE_URL (or VITE_SUPABASE_URL) and SUPABASE_SERVICE_ROLE_KEY`,
  `Run: node --env-file=.env scripts/venue-cli.ts <search|get> ...`,
];

export async function main(argv: string[], executable: string): Promise<number> {
  const [cmd, ...rest] = argv;

  if (cmd === '--help' || cmd === '-h' || cmd === 'help') {
    console.log(TOP_HELP);
    return 0;
  }

  if (cmd === 'search') {
    if (hasFlag(rest, '--help') || hasFlag(rest, '-h')) {
      console.log(SEARCH_HELP);
      return 0;
    }
    const { value: limitRaw, rest: afterLimit } = takeFlagValue(rest, '--limit');
    const query = afterLimit.find((a) => !a.startsWith('-'));
    if (!query) {
      console.log(renderError('search requires a name', [
        `Run \`node scripts/venue-cli.ts search "<name>"\``,
      ]));
      return 2;
    }
    const limit = limitRaw ? Number.parseInt(limitRaw, 10) : DEFAULT_LIMIT;
    if (!Number.isInteger(limit) || limit <= 0) {
      console.log(renderError('--limit must be a positive integer', [
        `Run \`node scripts/venue-cli.ts search "${query}" --limit 50\``,
      ]));
      return 2;
    }
    const client = makeClient();
    if (!client) {
      console.log(renderError('missing required environment', MISSING_ENV_HELP));
      return 2;
    }
    const result = await searchVenues(client, query, limit);
    if (result.error) {
      console.log(renderError(`could not read venues: ${result.error}`, [
        `Confirm SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are set`,
      ]));
      return 1;
    }
    console.log(renderSearch(result, query));
    return 0;
  }

  if (cmd === 'get') {
    if (hasFlag(rest, '--help') || hasFlag(rest, '-h')) {
      console.log(GET_HELP);
      return 0;
    }
    const full = hasFlag(rest, '--full');
    const idOrName = rest.find((a) => !a.startsWith('-'));
    if (!idOrName) {
      console.log(renderError('get requires a venue id or exact name', [
        `Run \`node scripts/venue-cli.ts get <id|exact-name>\``,
      ]));
      return 2;
    }
    const client = makeClient();
    if (!client) {
      console.log(renderError('missing required environment', MISSING_ENV_HELP));
      return 2;
    }
    const result = await getVenue(client, idOrName, full);
    console.log(renderGet(result, idOrName, full));
    if (result.status === 'not_found' || result.status === 'ambiguous' || result.status === 'error') {
      return 1;
    }
    return 0;
  }

  if (!cmd) {
    const client = makeClient();
    if (!client) {
      console.log([
        `bin: ${executable}`,
        `description: Read-only search/get over the TWM venues table (Supabase).`,
        renderError('missing required environment', MISSING_ENV_HELP),
      ].join('\n'));
      return 2;
    }
    const home = await recentVenues(client, HOME_LIMIT);
    console.log(renderHome(executable, home));
    return home.error ? 1 : 0;
  }

  console.log(renderError(`unknown command "${cmd}"`, [
    `Run \`node scripts/venue-cli.ts --help\` for usage`,
  ]));
  return 2;
}

// Only run when invoked directly (not when imported by tests).
const invoked = process.argv[1] ?? '';
if (invoked.endsWith('venue-cli.ts') || invoked.endsWith('venue-cli.js')) {
  const executable = tildeify(invoked);
  main(process.argv.slice(2), executable).then((code) => {
    process.exitCode = code;
  });
}
