# twm-ops

Lean CLI/tools for the TWM marketing team, plus an **MCP server** that pulls
twm-hub's per-venue content knowledge live into the content team's Claude.

- [twm-ops MCP server](#twm-ops-mcp-server) — venue content knowledge as Claude tools
- [twm-data CLI](#twm-data) — the read-only venues CLI (and shared login)

## twm-ops MCP server

Copywriters and social media managers stop keeping venue knowledge in markdown
files — their Claude pulls it live from twm-hub through this server. It speaks
[MCP](https://modelcontextprotocol.io) over stdio and exposes four read-only
tools. It **shares twm-data's login**: you run `twm-data login` once, and the
server reads through that same session, so every read is RLS-scoped to you and
never touches confidential data. There is no master key.

### Setup (one time)

```bash
# 1. install
npm install

# 2. sign in once (shared with the CLI) — prompts for your twm-hub email + password
node --env-file=.env scripts/twm-data.ts login
```

`login` saves your session to `~/.twm-data/session.json` (chmod 600). The MCP
server restores it on every tool call.

### Add it to Claude

Use the exact `claude mcp add` command (replace the path + PUBLIC values):

```bash
claude mcp add twm-ops \
  --env SUPABASE_URL=https://YOUR-PROJECT.supabase.co \
  --env SUPABASE_ANON_KEY=YOUR-PUBLIC-ANON-KEY \
  -- node /absolute/path/to/twm-ops/scripts/twm-mcp.ts
```

…or add the equivalent `.mcp.json` snippet (PUBLIC env only — never a service-role key):

```json
{
  "mcpServers": {
    "twm-ops": {
      "command": "node",
      "args": ["/absolute/path/to/twm-ops/scripts/twm-mcp.ts"],
      "env": {
        "SUPABASE_URL": "https://YOUR-PROJECT.supabase.co",
        "SUPABASE_ANON_KEY": "YOUR-PUBLIC-ANON-KEY"
      }
    }
  }
}
```

`SUPABASE_URL` and `SUPABASE_ANON_KEY` are the same two PUBLIC values already in
the web bundle — the ones in your `.env`.

### Tools

| Tool | Args | Returns |
|------|------|---------|
| `search_venues` | `query`, optional `limit` | Venues matching a partial name — id, name, town/county/country, status. Empty result is a clean "no matches". |
| `get_venue_content_pack` | `venue` (id or exact name) | The full per-venue context pack: description, USPs, story, best-fit couples, biggest challenge, features/style/type; brand voice (words to use/avoid, CTAs, sensitivities, examples); brand identity (tone, target audience, differentiators, tagline, approved hashtags, photography style, handles, colours/fonts); testimonials; approved learnings (venue + global); asset links (socials, website, hero/Drive folders, brochures, Metricool). |
| `get_venue_posts` | `venue`, optional `limit` | Recent content-plan posts, newest scheduled first — caption, media_urls, platforms, post_type, scheduled_for, client_status, ai_rationale. Real captions = the best voice examples. |
| `get_venue_social_metrics` | `venue` | Metricool data already synced into twm-hub — post metrics (likes/reach/saves/caption/permalink), insights, and best times to post. No synced data → clean empty state. |

`venue_brand_profiles` had its RLS defined out-of-band; if its read is blocked,
`get_venue_content_pack` degrades gracefully — it returns the rest of the pack
and notes the gap rather than failing.

### Example asks (to the content team's Claude)

- "Draft an Instagram caption for **The Old Barn** in their voice."
- "What hashtags does **The Old Barn** use, and what words should I avoid?"
- "Show me **The Old Barn**'s last 10 scheduled posts so I can match the style."

### Output

Tool results are clean, labelled JSON with null/empty fields stripped — small
and easy for the consuming Claude to parse.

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

The **MCP server uses the identical model** — it restores the same session and
routes every read through the same deny-by-default `selectClause()` chokepoint.
It never selects `*`, never a secret column, and never a confidential or
financial table (`venue_subscriptions`, `venue_extra_charges`, `venue_performance`,
invoices, expenses, founder/HR).

### Tests

```bash
npm test          # vitest, stubbed client — no live DB
```
