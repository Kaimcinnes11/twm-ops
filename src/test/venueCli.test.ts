import { describe, it, expect } from 'vitest';
import type { SupabaseClient } from '@supabase/supabase-js';
import type { Database } from '@/integrations/supabase/types';
import {
  isUuid,
  needsQuote,
  toonScalar,
  searchVenues,
  getVenue,
  renderSearch,
  renderGet,
} from '../../scripts/venue-cli';

type Client = SupabaseClient<Database>;
type StubResponse = { data: unknown; count?: number | null; error?: { message: string } | null };

// Minimal chainable, thenable stand-in for the Supabase query builder. Records
// the calls the CLI makes so we can assert query shape without a live DB.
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

describe('isUuid', () => {
  it('accepts a uuid, rejects a name', () => {
    expect(isUuid('1a2b3c4d-5e6f-7a8b-9c0d-1e2f3a4b5c6d')).toBe(true);
    expect(isUuid('The Old Barn')).toBe(false);
  });
});

describe('TOON quoting', () => {
  it('leaves bare values bare', () => {
    expect(toonScalar('active')).toBe('active');
    expect(toonScalar('The Old Barn')).toBe('The Old Barn'); // spaces don't force quotes
    expect(toonScalar(42)).toBe('42');
    expect(toonScalar(true)).toBe('true');
    expect(toonScalar(null)).toBe('null');
  });
  it('quotes values that would break parsing', () => {
    expect(needsQuote('a,b')).toBe(true);
    expect(toonScalar('Smith, Jones & Co')).toBe('"Smith, Jones & Co"');
    expect(toonScalar('https://x.com')).toBe('"https://x.com"'); // colon
    expect(toonScalar('42')).toBe('"42"'); // number-looking string stays a string
    expect(toonScalar('line1\nline2')).toBe('"line1\\nline2"');
  });
});

describe('searchVenues', () => {
  it('does a case-insensitive partial match and reports the full total', async () => {
    const rows = [
      { id: 'a', name: 'The Barn', status: 'active', town: 'Bath', country: 'UK' },
      { id: 'b', name: 'Barn House', status: 'live', town: 'York', country: 'UK' },
    ];
    const { client, calls } = stub({ data: rows, count: 7, error: null });
    const result = await searchVenues(client, 'barn', 50);
    expect(calls.from).toBe('venues');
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
  it('looks up by id when given a uuid', async () => {
    const venue = { id: '1a2b3c4d-5e6f-7a8b-9c0d-1e2f3a4b5c6d', name: 'The Barn' };
    const { client, calls } = stub({ data: [venue], error: null });
    const result = await getVenue(client, venue.id, false);
    expect(calls.eq).toEqual([['id', venue.id]]);
    expect(result.status).toBe('found');
  });

  it('looks up by exact case-insensitive name when not a uuid', async () => {
    const { client, calls } = stub({ data: [{ id: 'a', name: 'The Barn' }], error: null });
    await getVenue(client, 'the barn', false);
    expect(calls.ilike).toEqual([['name', 'the barn']]);
  });

  it('reports not_found for an unknown id', async () => {
    const { client } = stub({ data: [], error: null });
    const result = await getVenue(client, '1a2b3c4d-5e6f-7a8b-9c0d-1e2f3a4b5c6d', false);
    expect(result.status).toBe('not_found');
    expect(renderGet(result, 'x', false)).toContain('no venue matches');
  });

  it('reports ambiguity when a name matches several venues', async () => {
    const matches = [
      { id: 'a', name: 'The Barn', status: 'active', town: 'Bath' },
      { id: 'b', name: 'The Barn', status: 'live', town: 'York' },
    ];
    const { client } = stub({ data: matches, error: null });
    const result = await getVenue(client, 'The Barn', false);
    expect(result.status).toBe('ambiguous');
    expect(renderGet(result, 'The Barn', false)).toContain('matches 2 venues');
  });
});
