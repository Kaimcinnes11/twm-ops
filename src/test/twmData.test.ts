import { describe, it, expect } from 'vitest';
import type { SupabaseClient } from '@supabase/supabase-js';
import type { Database } from '@/integrations/supabase/types';
import {
  isSecretColumn,
  selectClause,
  searchVenues,
  getVenue,
  renderSearch,
  renderGet,
  renderHome,
} from '../../scripts/twm-data';

type Client = SupabaseClient<Database>;
type StubResponse = { data: unknown; count?: number | null; error?: { message: string } | null };

// Chainable, thenable stand-in for the Supabase query builder. Records the
// calls the CLI makes so we can assert query shape — and, crucially, the exact
// column list selected — without a live DB.
function stub(response: StubResponse) {
  const calls: { from?: string; select?: string; ilike: [string, string][]; eq: [string, string][]; order?: [string, unknown]; limit?: number } = {
    ilike: [],
    eq: [],
  };
  const builder = {
    from(t: string) { calls.from = t; return builder; },
    select(cols: string) { calls.select = cols; return builder; },
    ilike(col: string, pat: string) { calls.ilike.push([col, pat]); return builder; },
    eq(col: string, val: string) { calls.eq.push([col, val]); return builder; },
    order(col: string, opts: unknown) { calls.order = [col, opts]; return builder; },
    limit(n: number) { calls.limit = n; return builder; },
    then(onF: (v: StubResponse) => unknown, onR?: (e: unknown) => unknown) {
      return Promise.resolve(response).then(onF, onR);
    },
  };
  return { client: builder as unknown as Client, calls };
}

// Assert a select clause is bounded by the allowlist + denylist rule (§A.6):
// never `*`, and no column matches the secret denylist.
function expectSafeSelect(select: string | undefined) {
  expect(select).toBeDefined();
  expect(select).not.toBe('*');
  for (const col of (select as string).split(',')) {
    expect(isSecretColumn(col)).toBe(false);
  }
}

describe('secret denylist (§A.6)', () => {
  it('flags every documented secret column shape', () => {
    for (const secret of [
      'ghl_pit',            // venues — GoHighLevel API token (*_pit)
      'instagram_password', // onboarding_submissions (*password*)
      'draft_token',        // onboarding_submissions (*_token)
      'feedback_token',     // support_tickets (*_token)
      'access_token',
      'refresh_token',
      'api_key',            // *_key
      'client_secret',      // *secret*
    ]) {
      expect(isSecretColumn(secret)).toBe(true);
    }
  });

  it('leaves ordinary columns alone', () => {
    for (const ok of [
      'id', 'name', 'status', 'town', 'country', 'venue_specialist_id',
      'account_manager_id', 'main_contact_email', 'whatsapp_number', 'latitude',
    ]) {
      expect(isSecretColumn(ok)).toBe(false);
    }
  });
});

describe('selectClause (the deny-by-default chokepoint)', () => {
  it('refuses to build a select that includes a secret column', () => {
    expect(() => selectClause(['id', 'name', 'ghl_pit'])).toThrow(/secret/i);
    expect(() => selectClause(['id', 'access_token'])).toThrow(/secret/i);
  });

  it('joins a clean allowlist and never emits a wildcard', () => {
    const clause = selectClause(['id', 'name', 'status']);
    expect(clause).toBe('id,name,status');
    expect(clause).not.toContain('*');
  });
});

describe('searchVenues', () => {
  it('selects only the allowlisted search columns (no secrets, no *)', async () => {
    const rows = [
      { id: 'a', name: 'The Barn', status: 'active', town: 'Bath', country: 'UK' },
      { id: 'b', name: 'Barn House', status: 'live', town: 'York', country: 'UK' },
    ];
    const { client, calls } = stub({ data: rows, count: 7, error: null });
    const result = await searchVenues(client, 'barn', 50);
    expect(calls.from).toBe('venues');
    expectSafeSelect(calls.select);
    expect(calls.select).toBe('id,name,status,town,country');
    expect(calls.ilike).toEqual([['name', '%barn%']]);
    expect(calls.limit).toBe(50);
    expect(result.rows).toHaveLength(2);
    expect(result.total).toBe(7); // total ignores the limit cap
  });

  it('returns a clean empty result, not an error', async () => {
    const { client } = stub({ data: [], count: 0, error: null });
    const result = await searchVenues(client, 'zzz', 50);
    expect(result.rows).toHaveLength(0);
    expect(result.error).toBeUndefined();
    expect(renderSearch(result, 'zzz')).toContain('0 matches');
  });
});

describe('getVenue', () => {
  it('looks up by id and selects the curated allowlist (never *)', async () => {
    const venue = { id: '1a2b3c4d-5e6f-7a8b-9c0d-1e2f3a4b5c6d', name: 'The Barn' };
    const { client, calls } = stub({ data: [venue], error: null });
    const result = await getVenue(client, venue.id);
    expect(calls.eq).toEqual([['id', venue.id]]);
    expectSafeSelect(calls.select);
    expect(calls.select).not.toBe('*');
    expect((calls.select as string).split(',')).toContain('venue_specialist_id');
    expect((calls.select as string).split(',')).not.toContain('ghl_pit');
    expect(result.status).toBe('found');
  });

  it('looks up by exact case-insensitive name when not a uuid', async () => {
    const { client, calls } = stub({ data: [{ id: 'a', name: 'The Barn' }], error: null });
    await getVenue(client, 'the barn');
    expect(calls.ilike).toEqual([['name', 'the barn']]);
    expectSafeSelect(calls.select);
  });

  it('reports not_found for an unknown/unassigned id', async () => {
    const { client } = stub({ data: [], error: null });
    const result = await getVenue(client, '1a2b3c4d-5e6f-7a8b-9c0d-1e2f3a4b5c6d');
    expect(result.status).toBe('not_found');
    expect(renderGet(result, 'x', false)).toContain('no venue matches');
  });

  it('reports ambiguity when a name matches several venues', async () => {
    const matches = [
      { id: 'a', name: 'The Barn', status: 'active', town: 'Bath' },
      { id: 'b', name: 'The Barn', status: 'live', town: 'York' },
    ];
    const { client } = stub({ data: matches, error: null });
    const result = await getVenue(client, 'The Barn');
    expect(result.status).toBe('ambiguous');
    expect(renderGet(result, 'The Barn', false)).toContain('matches 2 venues');
  });
});

describe('definitive empty states (RLS-scoped, not errors)', () => {
  it('renders a clean "not assigned" home, not an error', () => {
    const home = renderHome('~/twm-data', { rows: [], total: 0 });
    expect(home).toContain('0 venues — you may not be assigned any');
    expect(home).not.toContain('error:');
  });
});
