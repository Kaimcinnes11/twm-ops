# twm-ops

The content team's knowledgebase for writing on-brand venue content.
Connect once and your Claude pulls live venue data from twm-hub before writing a single word.

## What this is

`twm-content` is a hosted MCP server that gives your Claude direct access to every TWM venue's real profile: brand voice, approved hashtags, real published posts, social metrics, and pricing context.
Before writing any Instagram caption, social post, or marketing email, your Claude fetches the venue's actual data instead of guessing.

## 1. Install the skill

The skill tells your Claude *how* to use the MCP tools before writing.

```bash
# Clone this repo (one time)
git clone https://github.com/Kaimcinnes11/twm-ops.git

# Copy the skill into your Claude skills folder
cp -r twm-ops/skills/twm-content ~/.claude/skills/
```

Or tell your Claude directly: *"Clone https://github.com/Kaimcinnes11/twm-ops and install the twm-content skill into my ~/.claude/skills."*

## 2. Connect the MCP server

Run this once in your terminal:

```bash
claude mcp add --transport http twm-content \
  https://xfbobojvrnrjqmjjqlbg.supabase.co/functions/v1/twm-content-mcp/mcp \
  --header "Authorization: Bearer <YOUR_TEAM_TOKEN>"
```

Replace `<YOUR_TEAM_TOKEN>` with the token your team lead provides.
The token is shared privately — it is not stored in this repo.

## 3. Use it

Ask your Claude:

> "Write 3 Instagram captions for Bardmony Estate."

Claude will search for the venue, pull its content pack and recent posts, read what performed, and write captions grounded in the venue's real voice and approved hashtags.

---

## MCP tools reference

| Tool | Returns |
|------|---------|
| `search_venues` | Venues matching a partial name (id, name, status, town, county, country) — use to resolve the venue first. |
| `get_venue_content_pack` | One venue's full profile: name, status, location, description, story, USPs, features, type, best-fit couples; pricing (avg/lowest/highest wedding cost); brand voice and identity (tone of voice, target audience, key differentiators, highlights, tagline, approved hashtags, photography style); brand visuals (colours, fonts, logo, social handles); testimonials and asset links. |
| `get_venue_posts` | The venue's recent real published posts from social: caption, platform, published date, permalink, and engagement (likes, comments, shares, saves, engagement rate, reach, impressions). Best voice examples and a read on what performed. |
| `get_venue_social_metrics` | Best times to post and raw social insights (numbers for your Claude to interpret). |

---

## Note on older setup files

This repo also contains an earlier local/stdio MCP setup (`scripts/twm-mcp.ts`, `scripts/twm-data.ts`, `scripts/venue-cli.ts`, and the matching `setup.sh` flow).
That approach is superseded by the hosted `claude mcp add` command above.
The local scripts are kept as-is for reference; they are not needed for the content team workflow.
