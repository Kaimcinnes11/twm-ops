---
name: twm-content
description: Use when creating content for a TWM (The Wedding Marketers) venue — Instagram/social captions, posts, hashtags, content plans, or marketing emails, or whenever the user says "in their voice", "for <venue>", or names a wedding venue. Pulls the venue's real voice, approved words, hashtags, past posts, and metrics from the MCP server BEFORE writing, so the copy is on-brand instead of guessed.
---

# Writing content for a TWM venue

You have the `twm-content` MCP tools. They hold each venue's real voice, approved hashtags, real published posts, and social data. Use them — never write a TWM venue's content from memory or invention.

## When to use this

Any time the user is creating content for a TWM venue: captions, social posts, hashtag sets, content plans/calendars, marketing emails, or anything phrased as "in their voice" / "for <venue>" / naming a wedding venue.

## Workflow — pull, then write (in this order)

1. **Resolve the venue.** `search_venues` with the name (or part of it). No match or several ambiguous results → stop and ask before continuing.
2. **Pull the content pack.** `get_venue_content_pack` — returns the venue's full profile: name, status, location, description, story, USPs, features, type, best-fit couples; pricing (avg/lowest/highest wedding cost); brand voice and identity (tone of voice, target audience, key differentiators, highlights, tagline, approved hashtags, photography style); brand visuals (colours, fonts, logo, social handles); testimonials and asset links.
3. **Pull real past posts.** `get_venue_posts` — returns the venue's recent real published posts from social: caption, platform, published date, permalink, and engagement (likes, comments, shares, saves, engagement rate, reach, impressions). These are the best voice examples and a direct read on what actually performed.
4. **Pull timing data when relevant.** `get_venue_social_metrics` — returns best times to post plus raw social insights. Use when the brief involves scheduling or format decisions.
5. **Interpret the data yourself, then write.** There is no pre-made analysis — the raw and aggregated data is your input. Read the post metrics, identify what performed, infer the tone from real captions, and use that thinking to ground the copy you produce.

## Voice discipline (the point)

- Approved hashtags only — never invented hashtags.
- Never invent facts (capacity, features, location, pricing, awards, story) — every claim from the pack or posts.
- Venue not found or a field is empty → say so and ask; no generic filler.
- Match existing captions for tone, rhythm, length, emoji use, and structure.

Pull first, write second. On-brand beats clever.
