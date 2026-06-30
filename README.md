# twm-ops

Lean CLI/tools for the TWM marketing team.

## twm-data

A read-only command-line tool to look up TWM **venues** (id, name, status, town,
contacts, links, etc.). You sign in once with your own twm-hub email + password,
and from then on you see exactly the venues the web app shows you — nothing more.
There is no master key in this tool, so it can never reach confidential data
(finances, HR, founder info).

### Requirements

- **Node 23.6+** (this repo is tested on Node 24). Node runs the TypeScript file
  directly by stripping the types — no build step.
  - On Node 22.6–23.5 you must add a flag: `node --experimental-strip-types scripts/twm-data.ts ...`
- Two PUBLIC environment values (the same ones already shipped in the web app):
  - `SUPABASE_URL`
  - `SUPABASE_ANON_KEY`

Copy `.env.example` to `.env` and fill those two in. Never put a service-role
(master) key in `.env` — this tool doesn't use one and never should.

### One-time setup

```bash
# 1. install
npm install

# 2. sign in (one time, per machine) — prompts for your twm-hub email + password
node --env-file=.env scripts/twm-data.ts login
```

`login` saves your session to `~/.twm-data/session.json` (locked to your user,
chmod 600). Every later command reads it; you don't sign in again until it
expires or you `logout`.

### Everyday use

```bash
node --env-file=.env scripts/twm-data.ts                       # recent venues (home view)
node --env-file=.env scripts/twm-data.ts search "barn"         # find venues by partial name
node --env-file=.env scripts/twm-data.ts search "barn" --limit 20
node --env-file=.env scripts/twm-data.ts get "The Old Barn"    # one venue by exact name or id
node --env-file=.env scripts/twm-data.ts get <id> --full       # full untruncated record
node --env-file=.env scripts/twm-data.ts whoami                # who am I signed in as
node --env-file=.env scripts/twm-data.ts logout                # clear the stored session
node scripts/twm-data.ts --help                                # full usage (no env needed)
```

Output is [TOON](https://toonformat.dev) on stdout (errors included).

### Exit codes

| Code | Meaning |
|------|---------|
| `0`  | OK — including a clean "0 matches" |
| `1`  | Not found / read error |
| `2`  | Usage problem or missing config (env / not signed in) |

### Security

You read through **your own login** (Supabase anon key + your session). Row-Level
Security scopes every read to the venues you're assigned — a venue specialist
sees only their venues. There is **no service-role key anywhere** in this tool,
and every query selects an explicit curated column allowlist (never `*`) with a
secret denylist (`*password*`, `*_token`, `*secret*`, `*_key`, `*_pit`) enforced
at the query layer, so confidential columns never reach the wire.

### Tests

```bash
npm test          # vitest, stubbed client — no live DB
```
