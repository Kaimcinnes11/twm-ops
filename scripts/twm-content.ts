/**
 * twm-content — the per-venue CONTENT read layer behind the MCP server.
 *
 * Pure, transport-free query functions over twm-hub's content tables, scoped by
 * the same security model as twm-data: every read goes through twm-data's
 * deny-by-default `selectClause()` (never `*`, never a secret column) and runs on
 * the caller's RLS-scoped session. These functions take an already-authenticated
 * Supabase client; the MCP server (scripts/twm-mcp.ts) supplies it via
 * twm-data's `authedClient()`. Kept separate from the MCP wiring so the query
 * shapes + column allowlists are unit-testable without the MCP SDK.
 *
 * Column allowlists below follow the content inventory report
 * (twm-content-inventory-s4/report.md): include lists only, no secret/financial
 * columns. selectClause() is the construction-time backstop.
 */
import { selectClause } from './twm-data.ts';
import { isUuid, type GetResult, type SearchResult } from './venue-cli.ts';
import type { SupabaseClient } from '@supabase/supabase-js';
import type { Database } from '../src/integrations/supabase/types';

type Client = SupabaseClient<Database>;
type Row = Record<string, unknown>;

// ── Column allowlists (report include-lists; secret-free by construction) ────
// Search: identity + the geo hooks copy uses (town/county/country).
export const VENUE_SEARCH_COLUMNS = ['id', 'name', 'status', 'town', 'county', 'country'];

// Content pack core, read off `venues`: identity, story/persona, brand voice,
// brand visual, testimonials, asset links. No content_plan_prompt / generation
// internals; no financials; no ghl_pit / portal_password_source.
export const VENUE_PACK_COLUMNS = [
  // identity + location
  'id', 'name', 'status', 'town', 'county', 'country',
  // description / story / persona
  'venue_description', 'venue_usps', 'venue_story',
  'best_fit_couples', 'biggest_challenge',
  'venue_features', 'venue_style', 'venue_type',
  'services_included', 'has_no_social_media',
  // brand voice (content-plan guidance)
  'content_plan_intro', 'content_plan_words_to_use', 'content_plan_words_to_avoid',
  'content_plan_recurring_ctas', 'content_plan_client_sensitivities', 'content_plan_examples',
  // brand visual (on venues)
  'brand_primary_colour', 'brand_secondary_colour', 'brand_primary_font', 'brand_secondary_font',
  'venue_logo_url', 'brand_logo_url',
  // testimonials
  'wedding_review_1', 'wedding_review_2', 'wedding_review_3',
  // asset / social links
  'instagram_url', 'facebook_url', 'website_link', 'google_maps_url',
  'hero_images_folder_url', 'google_drive_folder_url',
  'brochure_link', 'metricool_link', 'directory_listings',
];

// venue_brand_profiles — normalised brand identity. (tiktok_handle is excluded:
// the platform was dropped from prod in a cleanup migration.)
export const BRAND_PROFILE_COLUMNS = [
  'tone_of_voice', 'target_audience', 'key_differentiators', 'highlights', 'tagline',
  'approved_hashtags', 'photography_style', 'brand_guidelines_url',
  'instagram_handle', 'facebook_handle', 'pinterest_handle',
  'primary_color', 'secondary_color', 'tertiary_color', 'accent_color',
  'primary_font', 'secondary_font', 'logo_url',
];

export const VENUE_LEARNING_COLUMNS = ['text', 'type', 'category', 'strength', 'confidence'];
export const GLOBAL_LEARNING_COLUMNS = ['text', 'type', 'category', 'strength'];

// content_plan_posts — real past/scheduled captions (the best voice examples).
export const POST_COLUMNS = [
  'caption', 'media_urls', 'platforms', 'post_type', 'scheduled_for',
  'client_status', 'ai_rationale',
];

// Metricool data already synced into twm-hub (read here, no external API).
export const POST_METRIC_COLUMNS = [
  'platform', 'published_at', 'caption', 'permalink_url',
  'likes', 'reach', 'saves', 'comments', 'shares', 'engagement',
];
export const INSIGHT_COLUMNS = [
  'platform', 'metric_kind', 'metrics', 'period_start', 'period_end', 'fetched_at',
];
export const BEST_TIME_COLUMNS = ['platform', 'day_of_week', 'hour_of_day', 'value', 'source'];

// ── Limits ──────────────────────────────────────────────────────────────────
export const POSTS_DEFAULT_LIMIT = 20;
export const METRICS_LIMIT = 30;
const LEARNINGS_LIMIT = 100;

// ── Output shaping: drop null/empty so the pack stays token-efficient ────────
// Recursively strips null, undefined, '' and empty arrays/objects. Keeps `false`
// and `0` (they carry meaning, e.g. has_no_social_media).
export function prune(value: unknown): unknown {
  if (Array.isArray(value)) {
    const arr = value.map(prune).filter((v) => v !== undefined);
    return arr.length ? arr : undefined;
  }
  if (value && typeof value === 'object') {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      const pv = prune(v);
      if (pv !== undefined) out[k] = pv;
    }
    return Object.keys(out).length ? out : undefined;
  }
  if (value === null || value === undefined || value === '') return undefined;
  return value;
}

// ── Venue resolution (id or exact, case-insensitive name) ────────────────────
// Mirrors twm-data's getVenue exactly, but with a caller-chosen column set so a
// pack read resolves and fetches in one round-trip. Never `*`.
export async function resolveVenue(client: Client, idOrName: string, columns: string[]): Promise<GetResult> {
  const cols = selectClause(columns);
  const q = isUuid(idOrName)
    ? client.from('venues').select(cols).eq('id', idOrName)
    : client.from('venues').select(cols).ilike('name', idOrName);
  const { data, error } = await q;
  if (error) return { status: 'error', error: error.message };
  const rows = (data ?? []) as unknown as Row[];
  if (rows.length === 0) return { status: 'not_found' };
  if (rows.length > 1) return { status: 'ambiguous', matches: rows };
  return { status: 'found', venue: rows[0] };
}

// ── Tool 1: search_venues ────────────────────────────────────────────────────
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

// ── Tool 2: get_venue_content_pack ───────────────────────────────────────────
export type PackResult =
  | { status: 'found'; pack: Record<string, unknown> }
  | { status: 'not_found' }
  | { status: 'ambiguous'; matches: Row[] }
  | { status: 'error'; error: string };

async function readApprovedLearnings(client: Client, venueId: string): Promise<{ rows: Row[]; note?: string }> {
  const { data, error } = await client
    .from('venue_content_learnings')
    .select(selectClause(VENUE_LEARNING_COLUMNS))
    .eq('venue_id', venueId)
    .eq('status', 'approved')
    .limit(LEARNINGS_LIMIT);
  if (error) return { rows: [], note: `venue learnings unavailable: ${error.message}` };
  return { rows: (data ?? []) as unknown as Row[] };
}

async function readGlobalLearnings(client: Client): Promise<{ rows: Row[]; note?: string }> {
  const { data, error } = await client
    .from('global_content_learnings')
    .select(selectClause(GLOBAL_LEARNING_COLUMNS))
    .eq('status', 'approved')
    .limit(LEARNINGS_LIMIT);
  if (error) return { rows: [], note: `global learnings unavailable: ${error.message}` };
  return { rows: (data ?? []) as unknown as Row[] };
}

// venue_brand_profiles RLS was defined out-of-band (report §4) — its SELECT may
// error or return nothing under the session. Degrade gracefully: note the gap,
// never fail the whole pack.
async function readBrandProfile(client: Client, venueId: string): Promise<{ row: Row | null; note?: string }> {
  const { data, error } = await client
    .from('venue_brand_profiles')
    .select(selectClause(BRAND_PROFILE_COLUMNS))
    .eq('venue_id', venueId)
    .limit(1);
  if (error) return { row: null, note: `brand profile unavailable (RLS/out-of-band): ${error.message}` };
  const rows = (data ?? []) as unknown as Row[];
  if (rows.length === 0) return { row: null, note: 'no brand profile on record for this venue' };
  return { row: rows[0] };
}

export async function getVenueContentPack(client: Client, idOrName: string): Promise<PackResult> {
  const resolved = await resolveVenue(client, idOrName, VENUE_PACK_COLUMNS);
  if (resolved.status !== 'found') return resolved;
  const v = resolved.venue;
  const venueId = v.id as string;

  const [brand, learnings, global] = await Promise.all([
    readBrandProfile(client, venueId),
    readApprovedLearnings(client, venueId),
    readGlobalLearnings(client),
  ]);

  const b = brand.row;
  const pack = {
    venue: { id: v.id, name: v.name, status: v.status, town: v.town, county: v.county, country: v.country },
    about: {
      description: v.venue_description,
      usps: v.venue_usps,
      story: v.venue_story,
      best_fit_couples: v.best_fit_couples,
      biggest_challenge: v.biggest_challenge,
      features: v.venue_features,
      style: v.venue_style,
      type: v.venue_type,
      services_included: v.services_included,
      has_no_social_media: v.has_no_social_media,
    },
    brand_voice: {
      intro: v.content_plan_intro,
      words_to_use: v.content_plan_words_to_use,
      words_to_avoid: v.content_plan_words_to_avoid,
      recurring_ctas: v.content_plan_recurring_ctas,
      client_sensitivities: v.content_plan_client_sensitivities,
      examples: v.content_plan_examples,
    },
    brand_identity: b
      ? {
          tone_of_voice: b.tone_of_voice,
          target_audience: b.target_audience,
          key_differentiators: b.key_differentiators,
          highlights: b.highlights,
          tagline: b.tagline,
          approved_hashtags: b.approved_hashtags,
          photography_style: b.photography_style,
          brand_guidelines_url: b.brand_guidelines_url,
          handles: {
            instagram: b.instagram_handle,
            facebook: b.facebook_handle,
            pinterest: b.pinterest_handle,
          },
          colours: {
            primary: b.primary_color,
            secondary: b.secondary_color,
            tertiary: b.tertiary_color,
            accent: b.accent_color,
          },
          fonts: { primary: b.primary_font, secondary: b.secondary_font },
          logo_url: b.logo_url,
        }
      : { note: brand.note },
    brand_visual: {
      primary_colour: v.brand_primary_colour,
      secondary_colour: v.brand_secondary_colour,
      primary_font: v.brand_primary_font,
      secondary_font: v.brand_secondary_font,
      venue_logo_url: v.venue_logo_url,
      brand_logo_url: v.brand_logo_url,
    },
    testimonials: [v.wedding_review_1, v.wedding_review_2, v.wedding_review_3],
    learnings: {
      venue: learnings.rows,
      global: global.rows,
      notes: [learnings.note, global.note],
    },
    assets: {
      instagram_url: v.instagram_url,
      facebook_url: v.facebook_url,
      website_link: v.website_link,
      google_maps_url: v.google_maps_url,
      hero_images_folder_url: v.hero_images_folder_url,
      google_drive_folder_url: v.google_drive_folder_url,
      brochure_link: v.brochure_link,
      metricool_link: v.metricool_link,
      directory_listings: v.directory_listings,
    },
  };

  return { status: 'found', pack: (prune(pack) ?? {}) as Record<string, unknown> };
}

// ── Tool 3: get_venue_posts ──────────────────────────────────────────────────
export type PostsResult =
  | { status: 'found'; venue: Row; posts: Row[] }
  | { status: 'not_found' }
  | { status: 'ambiguous'; matches: Row[] }
  | { status: 'error'; error: string };

export async function getVenuePosts(client: Client, idOrName: string, limit: number): Promise<PostsResult> {
  const resolved = await resolveVenue(client, idOrName, ['id', 'name', 'status', 'town']);
  if (resolved.status !== 'found') return resolved;
  const venueId = resolved.venue.id as string;
  const { data, error } = await client
    .from('content_plan_posts')
    .select(selectClause(POST_COLUMNS))
    .eq('venue_id', venueId)
    .order('scheduled_for', { ascending: false })
    .limit(limit);
  if (error) return { status: 'error', error: error.message };
  return { status: 'found', venue: resolved.venue, posts: (data ?? []) as unknown as Row[] };
}

// ── Tool 4: get_venue_social_metrics ─────────────────────────────────────────
export type MetricsResult =
  | { status: 'found'; venue: Row; post_metrics: Row[]; insights: Row[]; best_times: Row[]; notes: string[] }
  | { status: 'not_found' }
  | { status: 'ambiguous'; matches: Row[] }
  | { status: 'error'; error: string };

export async function getVenueSocialMetrics(client: Client, idOrName: string): Promise<MetricsResult> {
  const resolved = await resolveVenue(client, idOrName, ['id', 'name', 'status', 'town']);
  if (resolved.status !== 'found') return resolved;
  const venueId = resolved.venue.id as string;

  const [pm, ins, bt] = await Promise.all([
    client.from('venue_social_post_metrics')
      .select(selectClause(POST_METRIC_COLUMNS))
      .eq('venue_id', venueId)
      .order('published_at', { ascending: false })
      .limit(METRICS_LIMIT),
    client.from('venue_social_insights')
      .select(selectClause(INSIGHT_COLUMNS))
      .eq('venue_id', venueId)
      .order('fetched_at', { ascending: false })
      .limit(METRICS_LIMIT),
    client.from('venue_best_times')
      .select(selectClause(BEST_TIME_COLUMNS))
      .eq('venue_id', venueId)
      .order('value', { ascending: false }),
  ]);

  const notes: string[] = [];
  if (pm.error) notes.push(`post metrics unavailable: ${pm.error.message}`);
  if (ins.error) notes.push(`insights unavailable: ${ins.error.message}`);
  if (bt.error) notes.push(`best times unavailable: ${bt.error.message}`);

  const post_metrics = (pm.data ?? []) as unknown as Row[];
  const insights = (ins.data ?? []) as unknown as Row[];
  const best_times = (bt.data ?? []) as unknown as Row[];
  if (!notes.length && !post_metrics.length && !insights.length && !best_times.length) {
    notes.push('no social metrics synced for this venue yet (live analytics live in Metricool)');
  }
  return { status: 'found', venue: resolved.venue, post_metrics, insights, best_times, notes };
}
