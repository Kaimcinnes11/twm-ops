# twm-ops — agent notes

`twm-ops` is a deliberately **lean** CLI/tools repo for the TWM marketing team.
No app, no framework, no CI scaffolding — just small, runnable tools and the
minimum needed to run them and keep their tests green. Keep it that way: add a
dependency or a config only when a tool genuinely needs it.

## Tools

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
scripts/      twm-data.ts, venue-cli.ts
src/integrations/supabase/types.ts   generated Supabase Database type (copied)
src/test/     twmData.test.ts, venueCli.test.ts   vitest, stubbed client (no live DB)
types/        node-readline-shim.d.ts              tsc-only shim (see below)
```

- `npm test` → vitest (`vitest run`). Pure logic against a stubbed Supabase
  client; no live DB, no jsdom/react.
- `npx tsc --noEmit` → typecheck (`strict: true`). The scripts run via Node type
  stripping, so tsc is a check only, never an emit step.
- `types/node-readline-shim.d.ts` exists only because twm-data hand-declares a
  minimal `process` (a deliberate choice in the source), whose loose
  `stdin`/`stdout` types don't satisfy `@types/node`'s strict `createInterface`
  signature. The shim appends one permissive overload so tsc stays clean without
  editing the ported script. fs/os/path stay strictly typed.
