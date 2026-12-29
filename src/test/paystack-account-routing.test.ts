import { readFileSync } from 'node:fs';
import ts from 'typescript';
import { describe, expect, it, vi } from 'vitest';

const compile = (source: string) => ts.transpile(source.replace(/^export /gm, ''), { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.None });
const routingSource = compile(readFileSync('supabase/functions/_shared/paystack-routing.ts', 'utf8'));
const shared = readFileSync('supabase/functions/_shared/paystack.ts', 'utf8');
const verifySource = compile(shared.slice(shared.indexOf('export async function paystackVerify'), shared.indexOf('export type PaymentStatus')));

function setup(status = 200) {
  const fetchMock = vi.fn(async () => new Response(JSON.stringify({ status: status === 200, data: { status: 'abandoned', amount: 10000, currency: 'KES' } }), { status }));
  const routing = new Function('Deno', 'fetch', `${routingSource}; return { connectedPaystackRequest, connectedPaystackReady, isConnectedPaystackReference };`)(
    { env: { get: (key: string) => key === 'LOVABLE_API_KEY' ? 'lovable-test' : key === 'PAYSTACK_CONNECTION_KEY' ? 'connection-test' : undefined } }, fetchMock,
  );
  const verify = new Function('connectedPaystackRequest', 'isConnectedPaystackReference', 'paystackKey', 'fetch', `${verifySource}; return paystackVerify;`)(routing.connectedPaystackRequest, routing.isConnectedPaystackReference, () => 'legacy-test', fetchMock);
  return { fetchMock, routing, verify };
}

describe('Paystack account routing', () => {
  it('verifies new invoice references only through the connected account', async () => {
    const h = setup();
    await h.verify('TCA-PC-NEW-1234');
    expect(h.fetchMock).toHaveBeenCalledWith('https://connector-gateway.lovable.dev/paystack/transaction/verify/TCA-PC-NEW-1234', expect.objectContaining({ headers: expect.objectContaining({ 'X-Connection-Api-Key': 'connection-test' }) }));
  });
  it('keeps earlier references on the original account', async () => {
    const h = setup();
    await h.verify('TCA-OLD-1234');
    expect(h.fetchMock).toHaveBeenCalledWith('https://api.paystack.co/transaction/verify/TCA-OLD-1234', { headers: { Authorization: 'Bearer legacy-test' } });
  });
  it('never falls back to the old account after a connected-account failure', async () => {
    const h = setup(401);
    await expect(h.verify('TCA-PC-NEW-1234')).rejects.toThrow('Paystack verify failed (401)');
    expect(h.fetchMock).toHaveBeenCalledOnce();
  });
  it('requires both server credentials before opening new checkout', () => {
    const routing = new Function('Deno', 'fetch', `${routingSource}; return { connectedPaystackReady, connectedPaystackRequest };`)({ env: { get: () => undefined } }, vi.fn());
    expect(routing.connectedPaystackReady()).toBe(false);
    expect(() => routing.connectedPaystackRequest('transaction/initialize', {})).toThrow('not configured');
  });
});

describe('account-aware payment notifications', () => {
  const webhookSource = compile(readFileSync('supabase/functions/paystack-webhook/index.ts', 'utf8').replace(/^import .*;\n/gm, ''));
  function webhook(fails = false) {
    let handler: ((req: Request) => Promise<Response>) | undefined;
    const settle = fails ? vi.fn().mockRejectedValue(new Error('save failed')) : vi.fn().mockResolvedValue({ status: 'pending', found: true });
    new Function('Deno', 'cors', 'paystackKey', 'connectedPaystackReady', 'isConnectedPaystackReference', 'settlePayment', 'crypto', webhookSource)(
      { env: { get: () => 'webhook-key' }, serve: (fn: (req: Request) => Promise<Response>) => { handler = fn; } }, {}, () => 'legacy-test', () => true, (ref: string) => ref.startsWith('TCA-PC-'), settle, crypto,
    );
    return { settle, invoke: (body: string, key = 'webhook-key') => {
      if (!handler) throw new Error('Missing webhook handler');
      return handler(new Request(`https://example.invalid?key=${key}`, { method: 'POST', body }));
    } };
  }
  const event = (reference: string) => JSON.stringify({ event: 'charge.success', data: { reference, amount: 1, status: 'success' } });
  it('verifies new-account notifications that arrive on the private address', async () => {
    const h = webhook();
    expect((await h.invoke(event('TCA-PC-NEW-1234'))).status).toBe(200);
    expect(h.settle).toHaveBeenCalledWith('TCA-PC-NEW-1234');
  });
  it.each(['', 'wrong-key-00'])('refuses new-account notifications without the private key: %j', async key => {
    const h = webhook();
    expect((await h.invoke(event('TCA-PC-NEW-1234'), key)).status).toBe(401);
    expect(h.settle).not.toHaveBeenCalled();
  });
  it('still requires the original signature for old-account references', async () => {
    const h = webhook();
    expect((await h.invoke(event('TCA-OLD-1234'))).status).toBe(401);
    expect(h.settle).not.toHaveBeenCalled();
  });
  it('returns a retry response if invoice persistence fails', async () => {
    const h = webhook(true);
    expect((await h.invoke(event('TCA-PC-NEW-1234'))).status).toBe(500);
  });
  it('ignores unrelated events and rejects malformed payloads without settlement', async () => {
    const h = webhook();
    expect((await h.invoke(JSON.stringify({ event: 'customer.create' }))).status).toBe(200);
    expect((await h.invoke('null')).status).toBe(400);
    expect((await h.invoke('broken')).status).toBe(400);
    expect(h.settle).not.toHaveBeenCalled();
  });
});