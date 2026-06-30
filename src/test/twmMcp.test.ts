import { describe, it, expect } from 'vitest';
import type { SupabaseClient } from '@supabase/supabase-js';
import type { Database } from '@/integrations/supabase/types';
import { isSecretColumn, selectClause } from '../../scripts/twm-data';
import {
  searchVenues,
  resolveVenue,
  getVenueContentPack,
  getVenuePosts,
  getVenueSocialMetrics,
  prune,
  VENUE_SEARCH_COLUMNS,
  VENUE_PACK_COLUMNS,
  BRAND_PROFILE_COLUMNS,
  VENUE_LEARNING_COLUMNS,
  GLOBAL_LEARNING_COLUMNS,
  POST_COLUMNS,
  POST_METRIC_COLUMNS,
  INSIGHT_COLUMNS,
  BEST_TIME_COLUMNS,
} from '../../scripts/twm-content';

type Client = SupabaseClient<Database>;
type StubResponse = { data: unknown; count?: number | null; error?: { message: string } | null };
type QueryRec = {
  from: string;
  select?: string;
  eq: [string, unknown][];
  ilike: [string, string][];
  order: [string, unknown][];
  limit?: number;
};

// Multi-query chainable stub: each `.from(table)` opens a fresh recorded query
// and resolves to the response registered for that table. Lets us assert the
// exact select clause of EVERY query a multi-read tool issues — i.e. that no
// query ever selects `*` or a secret column.
function multiStub(responses: Record<string, StubResponse>) {
  const queries: QueryRec[] = [];
  function newQuery(table: string) {
    const rec: QueryRec = { from: table, eq: [], ilike: [], order: [] };
    queries.push(rec);
    const builder: Record<string, unknown> = {
      select(cols: string) { rec.select = cols; return builder; },
      eq(c: string, v: unknown) { rec.eq.push([c, v]); return builder; },
      ilike(c: string, p: string) { rec.ilike.push([c, p]); return builder; },
      order(c: string, o: unknown) { rec.order.push([c, o]); return builder; },
      limit(n: number) { rec.limit = n; return builder; },
      then(onF: (v: StubResponse) => unknown, onR?: (e: unknown) => unknown) {
        return Promise.resolve(responses[table] ?? { data: [], count: 0, error: null }).then(onF, onR);
      },
    };
    return builder;
  }
  const client = { from(t: string) { return newQuery(t); } };
  return { client: client as unknown as Client, queries };
}

function expectSafeSelect(select: string | undefined) {
  expect(select).toBeDefined();
  expect(select).not.toBe('*');
  for (const col of (select as string).split(',')) {
    expect(isSecretColumn(col)).toBe(false);
  }
}

// ── Static guard: every allowlist is secret-free by construction ─────────────
describe('content allowlists (deny-by-default, new query shapes)', () => {
  const lists = {
    VENUE_SEARCH_COLUMNS, VENUE_PACK_COLUMNS, BRAND_PROFILE_COLUMNS,
    VENUE_LEARNING_COLUMNS, GLOBAL_LEARNING_COLUMNS, POST_COLUMNS,
    POST_METRIC_COLUMNS, INSIGHT_COLUMNS, BEST_TIME_COLUMNS,
  };
  for (const [name, cols] of Object.entries(lists)) {
    it(`${name} selects cleanly (never *, no secret column)`, () => {
      const clause = selectClause(cols); // throws if any column is a secret
      expect(clause).not.toContain('*');
      for (const c of cols) expect(isSecretColumn(c)).toBe(false);
    });
  }

  it('never surfaces a known-confidential column shape', () => {
    const all = [
      ...VENUE_PACK_COLUMNS, ...BRAND_PROFILE_COLUMNS, ...POST_COLUMNS,
      ...POST_METRIC_COLUMNS, ...INSIGHT_COLUMNS, ...BEST_TIME_COLUMNS,
    ];
    for (const banned of ['ghl_pit', 'portal_password_source', 'monthly_rate', 'submission_token']) {
      expect(all).not.toContain(banned);
    }
  });
});

describe('searchVenues (content)', () => {
  it('selects id/name/status/town/county/country, never * or a secret', async () => {
    const rows = [{ id: 'a', name: 'The Barn', status: 'active', town: 'Bath', county: 'Somerset', country: 'UK' }];
    const { client, queries } = multiStub({ venues: { data: rows, count: 3, error: null } });
    const r = await searchVenues(client, 'barn', 25);
    expect(queries[0].from).toBe('venues');
    expectSafeSelect(queries[0].select);
    expect((queries[0].select as string).split(',')).toContain('county');
    expect(queries[0].ilike).toEqual([['name', '%barn%']]);
    expect(queries[0].limit).toBe(25);
    expect(r.total).toBe(3);
  });

  it('returns a clean empty result, not an error', async () => {
    const { client } = multiStub({ venues: { data: [], count: 0, error: null } });
    const r = await searchVenues(client, 'zzz', 25);
    expect(r.rows).toHaveLength(0);
    expect(r.error).toBeUndefined();
  });
});

describe('resolveVenue', () => {
  it('matches by id when given a uuid', async () => {
    const { client, queries } = multiStub({ venues: { data: [{ id: 'x', name: 'A' }], error: null } });
    await resolveVenue(client, '1a2b3c4d-5e6f-7a8b-9c0d-1e2f3a4b5c6d', ['id', 'name']);
    expect(queries[0].eq).toEqual([['id', '1a2b3c4d-5e6f-7a8b-9c0d-1e2f3a4b5c6d']]);
    expectSafeSelect(queries[0].select);
  });

  it('matches by exact case-insensitive name otherwise, and flags ambiguity', async () => {
    const { client, queries } = multiStub({ venues: { data: [{ id: 'a', name: 'The Barn' }, { id: 'b', name: 'The Barn' }], error: null } });
    const r = await resolveVenue(client, 'the barn', ['id', 'name']);
    expect(queries[0].ilike).toEqual([['name', 'the barn']]);
    expect(r.status).toBe('ambiguous');
  });
});

describe('getVenueContentPack', () => {
  const venueRow = {
    id: 'v1', name: 'The Old Barn', status: 'active', town: 'Bath', county: 'Somerset', country: 'UK',
    venue_description: 'A lovely barn', venue_usps: 'Lakeside', venue_story: 'Built 1850',
    content_plan_words_to_use: 'rustic, romantic', has_no_social_media: false,
    wedding_review_1: 'Best day ever!',
  };

  it('assembles a labelled pack and reads every section through a safe select', async () => {
    const { client, queries } = multiStub({
      venues: { data: [venueRow], error: null },
      venue_brand_profiles: { data: [{ tone_of_voice: 'warm', approved_hashtags: ['#wed'], instagram_handle: '@barn' }], error: null },
      venue_content_learnings: { data: [{ text: 'audience loves golden hour', type: 'do', strength: 'high' }], error: null },
      global_content_learnings: { data: [{ text: 'house style', type: 'do', strength: 'medium' }], error: null },
    });
    const r = await getVenueContentPack(client, 'The Old Barn');
    expect(r.status).toBe('found');
    if (r.status !== 'found') return;

    // Every query: never *, never a secret column.
    for (const q of queries) expectSafeSelect(q.select);
    expect(queries.map((q) => q.from)).toEqual([
      'venues', 'venue_brand_profiles', 'venue_content_learnings', 'global_content_learnings',
    ]);

    // Approved-only filters on the learnings tables.
    const learn = queries.find((q) => q.from === 'venue_content_learnings')!;
    expect(learn.eq).toContainEqual(['status', 'approved']);
    expect(learn.eq).toContainEqual(['venue_id', 'v1']);
    const glob = queries.find((q) => q.from === 'global_content_learnings')!;
    expect(glob.eq).toContainEqual(['status', 'approved']);

    // Labelled, pruned pack content.
    expect((r.pack.venue as Record<string, unknown>).name).toBe('The Old Barn');
    expect((r.pack.brand_voice as Record<string, unknown>).words_to_use).toBe('rustic, romantic');
    expect((r.pack.brand_identity as Record<string, unknown>).tone_of_voice).toBe('warm');
    expect((r.pack.learnings as Record<string, unknown[]>).venue).toHaveLength(1);
    expect((r.pack.testimonials as unknown[])).toContain('Best day ever!');
    // prune keeps a meaningful `false`.
    expect((r.pack.about as Record<string, unknown>).has_no_social_media).toBe(false);
  });

  it('degrades gracefully when venue_brand_profiles errors (RLS out-of-band)', async () => {
    const { client } = multiStub({
      venues: { data: [venueRow], error: null },
      venue_brand_profiles: { data: null, error: { message: 'permission denied for table venue_brand_profiles' } },
      venue_content_learnings: { data: [], error: null },
      global_content_learnings: { data: [], error: null },
    });
    const r = await getVenueContentPack(client, 'v1');
    expect(r.status).toBe('found');
    if (r.status !== 'found') return;
    // The rest of the pack is intact; the brand section carries a note.
    expect((r.pack.venue as Record<string, unknown>).name).toBe('The Old Barn');
    expect(JSON.stringify((r.pack as Record<string, unknown>).brand_identity)).toMatch(/unavailable/i);
  });

  it('passes through not_found without touching child tables', async () => {
    const { client, queries } = multiStub({ venues: { data: [], error: null } });
    const r = await getVenueContentPack(client, 'nope');
    expect(r.status).toBe('not_found');
    expect(queries).toHaveLength(1); // only the venues lookup ran
  });
});

describe('getVenuePosts', () => {
  it('reads content_plan_posts by venue_id, newest first, safe select', async () => {
    const { client, queries } = multiStub({
      venues: { data: [{ id: 'v1', name: 'The Old Barn' }], error: null },
      content_plan_posts: { data: [{ caption: 'Hello', platforms: ['instagram'], scheduled_for: '2026-06-01' }], error: null },
    });
    const r = await getVenuePosts(client, 'v1', 20);
    expect(r.status).toBe('found');
    const posts = queries.find((q) => q.from === 'content_plan_posts')!;
    expectSafeSelect(posts.select);
    expect(posts.select).toBe(POST_COLUMNS.join(','));
    expect(posts.eq).toContainEqual(['venue_id', 'v1']);
    expect(posts.order).toContainEqual(['scheduled_for', { ascending: false }]);
    expect(posts.limit).toBe(20);
  });

  it('passes through not_found', async () => {
    const { client } = multiStub({ venues: { data: [], error: null } });
    const r = await getVenuePosts(client, 'nope', 20);
    expect(r.status).toBe('not_found');
  });
});

describe('getVenueSocialMetrics', () => {
  it('reads all three synced metric tables by venue_id with safe selects', async () => {
    const { client, queries } = multiStub({
      venues: { data: [{ id: 'v1', name: 'The Old Barn' }], error: null },
      venue_social_post_metrics: { data: [{ likes: 10, reach: 100, saves: 2, caption: 'c', permalink_url: 'u' }], error: null },
      venue_social_insights: { data: [], error: null },
      venue_best_times: { data: [{ platform: 'instagram', day_of_week: 3, hour_of_day: 18, value: 9 }], error: null },
    });
    const r = await getVenueSocialMetrics(client, 'v1');
    expect(r.status).toBe('found');
    if (r.status !== 'found') return;
    for (const q of queries.filter((q) => q.from !== 'venues')) {
      expectSafeSelect(q.select);
      expect(q.eq).toContainEqual(['venue_id', 'v1']);
    }
    expect(r.post_metrics).toHaveLength(1);
    expect(r.best_times).toHaveLength(1);
  });

  it('returns a clean empty state when nothing is synced', async () => {
    const { client } = multiStub({
      venues: { data: [{ id: 'v1', name: 'The Old Barn' }], error: null },
      venue_social_post_metrics: { data: [], error: null },
      venue_social_insights: { data: [], error: null },
      venue_best_times: { data: [], error: null },
    });
    const r = await getVenueSocialMetrics(client, 'v1');
    expect(r.status).toBe('found');
    if (r.status !== 'found') return;
    expect(r.post_metrics).toHaveLength(0);
    expect(r.notes.join(' ')).toMatch(/no social metrics synced/i);
  });
});

describe('prune', () => {
  it('drops null / empty, keeps false and 0', () => {
    const out = prune({ a: null, b: '', c: [], d: {}, e: false, f: 0, g: 'x', h: [null, 'y'] }) as Record<string, unknown>;
    expect(out).toEqual({ e: false, f: 0, g: 'x', h: ['y'] });
  });

  it('collapses a wholly-empty nested object to undefined', () => {
    expect(prune({ outer: { inner: null } })).toBeUndefined();
  });
});
