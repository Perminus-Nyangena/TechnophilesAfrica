import { readFileSync } from 'node:fs';
import ts from 'typescript';
import { z } from 'zod';
import { it, expect, vi } from 'vitest';

const id = '11111111-1111-4111-8111-111111111111';
function setup(result: unknown, claimError: unknown = null) {
  let handler: (r: Request) => Promise<Response>;
  const fetch = vi.fn();
  const query = { select: () => query, eq: () => query, overlaps: () => query,
    maybeSingle: async () => ({ data: { role: 'owner' } }),
    single: async () => ({ data: { preview_token: id, preview_expires_at: new Date(Date.now()+60000).toISOString() } }),
    then: (resolve: (v: unknown) => unknown) => Promise.resolve({ data: [] }).then(resolve) };
  const rpc = vi.fn().mockResolvedValue({ data: result, error: claimError });
  const source = ts.transpile(readFileSync('supabase/functions/investor-alerts/index.ts','utf8').replace(/^import .*;\n/gm,''), { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.None });
  new Function('Deno','createClient','corsHeaders','z','authenticatedUser','alertMessage','rawAlert','matchesInterest','approvedPreview','fetch', source)(
    { env: { get: () => 'configured' }, serve: (fn: typeof handler) => { handler=fn; } },
    () => ({ from: () => query, rpc }), {}, z, async () => ({ id }), () => ({}), () => '', () => true, () => true, fetch);
  return { fetch, rpc, call: () => handler(new Request('https://example.invalid',{ method:'POST', body: JSON.stringify({ action:'send',id,preview_token:id }) })) };
}
it('returns the hourly wait with no email delivery when the shared slot is occupied', async () => {
  const h = setup({ status:'limited', retry_after_seconds:1800 });
  const response = await h.call();
  expect(response.status).toBe(429);
  expect(response.headers.get('Retry-After')).toBe('1800');
  expect(await response.json()).toMatchObject({ retry_after_seconds:1800, error: expect.stringContaining('30 minutes') });
  expect(h.fetch).not.toHaveBeenCalled();
});
it('fails closed when reserving the allowance fails', async () => {
  const h = setup(null, new Error('reservation failed'));
  const silence = vi.spyOn(console,'error').mockImplementation(() => {});
  try { expect((await h.call()).status).toBe(500); expect(h.fetch).not.toHaveBeenCalled(); }
  finally { silence.mockRestore(); }
});
it('continues to matching only after a successful reservation', async () => {
  const h = setup({ status:'claimed' });
  const response = await h.call();
  expect(response.status).toBe(200);
  expect(await response.json()).toEqual({sent:0,skipped:0,failed:0});
  expect(h.rpc).toHaveBeenCalledWith('claim_investor_alert_campaign', {p_owner_id:id,p_opportunity_id:id,p_preview_token:id});
});