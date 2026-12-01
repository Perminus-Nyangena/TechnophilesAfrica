import { readFileSync } from 'node:fs';
import ts from 'typescript';
import { describe, expect, it, vi } from 'vitest';

const source = ts.transpile(readFileSync('supabase/functions/site-message/index.ts', 'utf8').replace(/^import .*;\n/gm, ''), { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.None });
const submissionId = '11111111-1111-4111-8111-111111111111';
const rowId = '22222222-2222-4222-8222-222222222222';
function harness(insertStatus: number, rows: unknown) {
  let handler: (r: Request) => Promise<Response> = async () => new Response(null, { status: 500 });
  const fetch = vi.fn().mockResolvedValueOnce(new Response(JSON.stringify(rows), { status: insertStatus })).mockResolvedValue(new Response(null, { status: 204 }));
  const send = vi.fn().mockResolvedValue({ sent: true });
  new Function('Deno', 'fetch', 'consumeEnquiryLimit', 'sendTemplateEmail', source)(
    { env: { get: () => 'test' }, serve: (fn: typeof handler) => { handler = fn; } }, fetch, async () => 'allowed', send,
  );
  const request = () => new Request('https://example.invalid', { method: 'POST', body: JSON.stringify({ submissionId, topic: 'Partnership enquiry', name: 'Test person', email: 'test@example.com', message: 'Test enquiry', consent: true }) });
  return { invoke: () => handler(request()), fetch, send };
}
describe('contact message write isolation', () => {
  it('updates only the server-generated inserted record ID, never the caller submission ID', async () => {
    const h = harness(201, [{ id: rowId }]);
    expect((await h.invoke()).status).toBe(200);
    expect(h.fetch.mock.calls[1][0]).toBe(`test/rest/v1/investor_enquiries?id=eq.${rowId}`);
    expect(h.fetch.mock.calls[1][0]).not.toContain(submissionId);
    expect(h.send).toHaveBeenCalledOnce();
  });
  it('rejects a conflicting submission without sending or changing existing records', async () => {
    const h = harness(409, { code: '23505' });
    expect((await h.invoke()).status).toBe(409);
    expect(h.fetch).toHaveBeenCalledOnce();
    expect(h.send).not.toHaveBeenCalled();
  });
  it('fails closed when no inserted record ID is returned', async () => {
    const h = harness(201, []);
    expect((await h.invoke()).status).toBe(500);
    expect(h.fetch).toHaveBeenCalledOnce();
    expect(h.send).not.toHaveBeenCalled();
  });
});