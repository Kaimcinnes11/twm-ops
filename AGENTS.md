# twm-ops — agent notes

`twm-ops` is a deliberately **lean** CLI/tools repo for the TWM marketing team.
No app, no framework, no CI scaffolding — just small, runnable tools and the
minimum needed to run them and keep their tests green. Keep it that way: add a
dependency or a config only when a tool genuinely needs it.

## Tools

### `scripts/twm-mcp.ts` — MCP server (venue content knowledge as Claude tools)

A stdio [MCP](https://modelcontextprotocol.io) server (official TypeScript SDK,
`@modelcontextprotocol/sdk`) that surfaces twm-hub's per-venue **content**
knowledge to the TWM content team's Claude. Four read-only tools:

- `search_venues` (query, optional limit) — venues by partial name (id, name,
  town/county/country, status); empty result is a clean "no matches".
- `get_venue_content_pack` (venue id or exact name) — the full context pack:
  description/USPs/story/persona, brand voice (`content_plan_words_*`, CTAs,
  sensitivities, examples), brand identity from `venue_brand_profiles`,
  testimonials, approved learnings (`venue_content_learnings` +
  `global_content_learnings`), and asset links. `venue_brand_profiles` RLS was
  defined out-of-band, so that one section **degrades gracefully** (returns a
  note) rather than failing the tool.
- `get_venue_posts` (venue, optional limit) — recent `content_plan_posts`
  (caption, media_urls, platforms, post_type, scheduled_for, client_status,
  ai_rationale), newest scheduled first.
- `get_venue_social_metrics` (venue) — the Metricool data already synced into
  twm-hub (`venue_social_post_metrics`, `venue_social_insights`,
  `venue_best_times`); no synced data → clean empty state.

**Shared-login auth model.** The server does not log in itself: it restores the
same `~/.twm-data/session.json` that `twm-data login` creates, via twm-data's
exported `authedClient()` (one auth model, not two). The creator runs `node
scripts/twm-data.ts login` once, then adds the server to their Claude config with
the PUBLIC `SUPABASE_URL` + `SUPABASE_ANON_KEY`. Auth is restored per tool call,
so the session stays alive across calls (no refresh timer to host).

**Security model — anon key + RLS + deny-by-default, no service-role key.** Every
read goes through twm-data's `selectClause()` chokepoint against a curated
content allowlist in `scripts/twm-content.ts` (the pure, transport-free query
layer). Never `select('*')`, never a secret column (`ghl_pit`,
`portal_password_source`, `*_token`, …), never a confidential/financial table
(`venue_subscriptions`, `venue_extra_charges`, `venue_performance`, invoices,
expenses, founder/HR). Tool results are labelled JSON with null/empty stripped.
The query layer is unit-tested in `src/test/twmMcp.test.ts` (stubbed client; it
asserts every emitted select is `*`-free and secret-free, mirroring the
deny-by-default test for `twm-data`).

Run it: `node scripts/twm-mcp.ts` (speaks JSON-RPC on stdio; needs the two PUBLIC
env vars). Allowlists/include-lists follow `twm-content-inventory-s4/report.md`.

### `scripts/twm-data.ts` — staff-facing read-only venues CLI

Staff sign in with their **own** twm-hub email + password and read the `venues`
table through their personal session. Verbs: `login` / `whoami` / `logout` and
`search` / `get` / home view. Output is [TOON](https://toonformat.dev) on stdout;
exit codes are `0` ok (incl. no matches) / `1` not-found/error / `2` usage/config.

Run it (Node 23.6+ strips TS types natively; add `--experimental-strip-types` on
22.6–23.5):

```bash
node --env-file=.env scripts/twm-data.ts login
node --env-file=.env scripts/twm-data.ts search "barn"
node scripts/twm-data.ts --help
```

Required env — **PUBLIC values only**: `SUPABASE_URL` (or `VITE_SUPABASE_URL`)
and `SUPABASE_ANON_KEY` (or `VITE_SUPABASE_ANON_KEY` / `VITE_SUPABASE_PUBLISHABLE_KEY`).
See `.env.example`. The session persists to `~/.twm-data/session.json` (chmod 600).

**Security model — anon key + RLS, no service-role key.** twm-data never reads
`SUPABASE_SERVICE_ROLE_KEY`. RLS scopes every read to the signed-in person's
assigned venues. Defense in depth: `selectClause()` builds an explicit curated
column allowlist (never `select('*')`) and fails closed on a global secret
denylist (`*password*`, `*_token`, `*secret*`, `*_key`, `*_pit`), so columns like
`venues.ghl_pit` never reach the wire even where RLS would permit the row.
`--full` only drops text truncation; it never widens past the allowlist.

### `scripts/venue-cli.ts` — shared helpers (+ legacy service-role CLI)

twm-data imports its TOON serializer, arg-parsing, and `isUuid`/`renderError`
helpers from here (`import { ... } from './venue-cli.ts'`). The file is also the
*older* standalone venue CLI, which authenticates with `SUPABASE_SERVICE_ROLE_KEY`
— that path is twm-data's predecessor and is **not** part of twm-data's security
surface (twm-data imports only the pure helpers, never venue-cli's client). It is
kept verbatim because twm-data depends on the module.

## Provenance

Both scripts, the `Database` type (`src/integrations/supabase/types.ts`), and the
tests (`src/test/`) are a faithful **copy** from the `twm-hub` repo
(`scripts/twm-data.ts`, `scripts/venue-cli.ts`). They were copied, not rewritten —
preserve behavior, verbs, TOON output, and exit codes when touching them. Regenerate
`types.ts` from twm-hub's Supabase types if the schema drifts.

## Layout & checks

```
scripts/      twm-mcp.ts (MCP server) · twm-content.ts (pure content queries)
              twm-data.ts (CLI + shared auth) · venue-cli.ts (helpers)
skills/       twm-content/SKILL.md   content-team Claude skill for the hosted twm-content MCP (see README)
src/integrations/supabase/types.ts   generated Supabase Database type (copied)
src/test/     twmMcp.test.ts, twmData.test.ts, venueCli.test.ts   vitest, stubbed client (no live DB)
types/        node-readline-shim.d.ts              tsc-only shim (see below)
```

`twm-content.ts` holds the content allowlists + query shapes with **no** MCP-SDK
import, so the tests exercise them without the transport. `twm-mcp.ts` is the
thin SDK wiring (tool registration + stdio + the shared `authedClient()`).

- `npm test` → vitest (`vitest run`). Pure logic against a stubbed Supabase
  client; no live DB, no jsdom/react.
- `npx tsc --noEmit` → typecheck (`strict: true`). The scripts run via Node type
  stripping, so tsc is a check only, never an emit step.
- `types/node-readline-shim.d.ts` exists only because twm-data hand-declares a
  minimal `process` (a deliberate choice in the source), whose loose
  `stdin`/`stdout` types don't satisfy `@types/node`'s strict `createInterface`
  signature. The shim appends one permissive overload so tsc stays clean without
  editing the ported script. fs/os/path stay strictly typed.
