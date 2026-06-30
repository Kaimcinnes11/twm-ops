#!/usr/bin/env node
/**
 * twm-ops MCP server — exposes twm-hub's per-venue content knowledge to the TWM
 * content team's Claude as ambient tools, over stdio.
 *
 * Auth + security: reuses twm-data's model verbatim. The creator runs
 * `node scripts/twm-data.ts login` once; this server restores that same
 * ~/.twm-data/session.json per tool call via twm-data's `authedClient()`. Reads
 * are RLS-scoped to that user (the content team uses an all-venue role, so they
 * see all venues) and every query goes through the deny-by-default
 * `selectClause()` chokepoint — never `*`, never a secret column, never a
 * confidential/financial table. There is NO service-role key.
 *
 * Tools: search_venues, get_venue_content_pack, get_venue_posts,
 *        get_venue_social_metrics.
 *
 * Run (Node ≥23.6 strips TS types natively):
 *   node scripts/twm-mcp.ts                 # speaks JSON-RPC on stdio
 * Add to a Claude config with the PUBLIC env vars SUPABASE_URL + SUPABASE_ANON_KEY.
 */
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import type { CallToolResult } from '@modelcontextprotocol/sdk/types.js';
import { z } from 'zod';
import type { SupabaseClient } from '@supabase/supabase-js';
import type { Database } from '../src/integrations/supabase/types';
import { authedClient } from './twm-data.ts';
import {
  searchVenues,
  getVenueContentPack,
  getVenuePosts,
  getVenueSocialMetrics,
  POSTS_DEFAULT_LIMIT,
} from './twm-content.ts';

type Client = SupabaseClient<Database>;
type Row = Record<string, unknown>;

declare const process: { argv: string[] };

const SEARCH_LIMIT_DEFAULT = 25;

// ── Result helpers ───────────────────────────────────────────────────────────
function ok(obj: unknown): CallToolResult {
  return { content: [{ type: 'text', text: JSON.stringify(obj, null, 2) }] };
}
function fail(message: string): CallToolResult {
  return { content: [{ type: 'text', text: `error: ${message}` }], isError: true };
}

// not_found / ambiguous are valid outcomes (often RLS hiding a row), not errors:
// hand the model a structured status it can act on, without isError.
function matchRows(matches: Row[]): Row[] {
  return matches.map((r) => ({ id: r.id, name: r.name, status: r.status, town: r.town }));
}

// Authenticate via twm-data's session-restore, then run. Auth/read failures
// become a clean isError result so the consuming Claude can react.
async function withAuth(run: (client: Client) => Promise<CallToolResult>): Promise<CallToolResult> {
  const auth = await authedClient();
  if (!auth.ok) return fail(`${auth.message} — ${auth.help.join(' ')}`);
  try {
    return await run(auth.client);
  } catch (e) {
    return fail(e instanceof Error ? e.message : String(e));
  }
}

// ── Server ────────────────────────────────────────────────────────────────────
export function buildServer(): McpServer {
  const server = new McpServer({ name: 'twm-ops', version: '0.1.0' });

  server.registerTool(
    'search_venues',
    {
      title: 'Search venues',
      description:
        'Find TWM venues by partial, case-insensitive name. Returns id, name, town/county/country and status. ' +
        'An empty result is a clean "no matches", not an error. Use the returned id with the other tools.',
      inputSchema: {
        query: z.string().describe('Partial venue name to match (case-insensitive).'),
        limit: z.number().int().positive().optional().describe(`Max rows. Default ${SEARCH_LIMIT_DEFAULT}.`),
      },
    },
    async ({ query, limit }) =>
      withAuth(async (client) => {
        const r = await searchVenues(client, query, limit ?? SEARCH_LIMIT_DEFAULT);
        if (r.error) return fail(`could not read venues: ${r.error}`);
        if (r.rows.length === 0) return ok({ count: 0, total: 0, venues: [], note: `no venues match "${query}"` });
        return ok({ count: r.rows.length, total: r.total, venues: r.rows });
      }),
  );

  server.registerTool(
    'get_venue_content_pack',
    {
      title: 'Get venue content pack',
      description:
        'The full per-venue content context pack: description, USPs, story, best-fit couples, biggest challenge, ' +
        'features/style/type; brand voice (words to use/avoid, CTAs, sensitivities, examples); brand identity ' +
        '(tone, target audience, differentiators, tagline, approved hashtags, photography style, handles, colours/fonts); ' +
        'testimonials; approved learnings (venue + global); and asset links (socials, website, hero/Drive folders, brochures, Metricool). ' +
        'Accepts a venue id or exact name.',
      inputSchema: {
        venue: z.string().describe('Venue id (UUID) or exact venue name.'),
      },
    },
    async ({ venue }) =>
      withAuth(async (client) => {
        const r = await getVenueContentPack(client, venue);
        switch (r.status) {
          case 'found':
            return ok(r.pack);
          case 'not_found':
            return ok({ status: 'not_found', message: `no venue matches "${venue}" (it may exist but be outside your access)` });
          case 'ambiguous':
            return ok({ status: 'ambiguous', message: `"${venue}" matches ${r.matches.length} venues — call again with one id`, matches: matchRows(r.matches) });
          case 'error':
            return fail(`could not read venue: ${r.error}`);
        }
      }),
  );

  server.registerTool(
    'get_venue_posts',
    {
      title: 'Get venue posts',
      description:
        'Recent content-plan posts for a venue, newest scheduled first: caption, media_urls, platforms, post_type, ' +
        'scheduled_for, client_status, ai_rationale. These are real past/scheduled captions — the best voice examples. ' +
        'Accepts a venue id or exact name.',
      inputSchema: {
        venue: z.string().describe('Venue id (UUID) or exact venue name.'),
        limit: z.number().int().positive().optional().describe(`Max posts. Default ${POSTS_DEFAULT_LIMIT}.`),
      },
    },
    async ({ venue, limit }) =>
      withAuth(async (client) => {
        const r = await getVenuePosts(client, venue, limit ?? POSTS_DEFAULT_LIMIT);
        switch (r.status) {
          case 'found':
            return ok({ venue: { id: r.venue.id, name: r.venue.name }, count: r.posts.length, posts: r.posts });
          case 'not_found':
            return ok({ status: 'not_found', message: `no venue matches "${venue}" (it may exist but be outside your access)` });
          case 'ambiguous':
            return ok({ status: 'ambiguous', message: `"${venue}" matches ${r.matches.length} venues — call again with one id`, matches: matchRows(r.matches) });
          case 'error':
            return fail(`could not read posts: ${r.error}`);
        }
      }),
  );

  server.registerTool(
    'get_venue_social_metrics',
    {
      title: 'Get venue social metrics',
      description:
        'The Metricool data already synced into twm-hub for a venue: post metrics (likes/reach/saves/caption/permalink), ' +
        'social insights, and best times to post. A venue with no synced metrics returns a clean empty state ' +
        '(live analytics still live in Metricool). Accepts a venue id or exact name.',
      inputSchema: {
        venue: z.string().describe('Venue id (UUID) or exact venue name.'),
      },
    },
    async ({ venue }) =>
      withAuth(async (client) => {
        const r = await getVenueSocialMetrics(client, venue);
        switch (r.status) {
          case 'found':
            return ok({
              venue: { id: r.venue.id, name: r.venue.name },
              post_metrics: r.post_metrics,
              insights: r.insights,
              best_times: r.best_times,
              notes: r.notes,
            });
          case 'not_found':
            return ok({ status: 'not_found', message: `no venue matches "${venue}" (it may exist but be outside your access)` });
          case 'ambiguous':
            return ok({ status: 'ambiguous', message: `"${venue}" matches ${r.matches.length} venues — call again with one id`, matches: matchRows(r.matches) });
          case 'error':
            return fail(`could not read metrics: ${r.error}`);
        }
      }),
  );

  return server;
}

async function main(): Promise<void> {
  const server = buildServer();
  const transport = new StdioServerTransport();
  await server.connect(transport);
  // stderr only — stdout is the JSON-RPC channel.
  console.error('twm-ops MCP server running on stdio (tools: search_venues, get_venue_content_pack, get_venue_posts, get_venue_social_metrics)');
}

const invoked = process.argv[1] ?? '';
if (invoked.endsWith('twm-mcp.ts') || invoked.endsWith('twm-mcp.js')) {
  main().catch((e) => {
    console.error(e);
  });
}
