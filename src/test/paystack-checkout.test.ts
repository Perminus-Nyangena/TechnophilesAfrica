import { describe, expect, it, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import ts from 'typescript';
import { MAX_AMOUNT_KES, MIN_AMOUNT_KES, toSubunit, validateCheckout } from '@/lib/payment-rules';
import { paymentReturnUrl } from '../../supabase/functions/_shared/payment-return';

const source = (name: string) => readFileSync(`supabase/functions/${name}/index.ts`, 'utf8');
const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status });
const routingSource = ts.transpile(readFileSync('supabase/functions/_shared/paystack-routing.ts', 'utf8').replace(/^export /gm, ''), { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.None });

const openInvoice = {
  code: 'INV-TEST1234',
  kind: 'invoice',
  status: 'open',
  currency: 'KES',
  amount: 5000,
  category: 'services',
  label: 'Advisory session',
  customer_email: '',
};

function harness(signedIn = true, item: Record<string, any> | null = null, fetchMock?: ReturnType<typeof vi.fn>, accountEmail = 'jane@example.com', options: { insertFailures?: number; changedReservation?: Record<string, unknown>; cleanupError?: boolean } = {}) {
  let serve: (req: Request) => Promise<Response> | Response;
  const inserted: Record<string, any>[] = [];
  const state = item ? { checkout_reference: null, checkout_user_id: null, checkout_url: null, ...item } : null;
  let insertFailures = options.insertFailures ?? 0;
  const from = vi.fn((table: string) => {
    const chain: any = {};
    const filters: [string, unknown][] = [];
    let values: Record<string, unknown> | undefined;
    let rows: any;
    const execute = () => {
      if (table === 'payments' && rows) {
        if (insertFailures > 0) {
          insertFailures--;
          if (state && options.changedReservation) Object.assign(state, options.changedReservation);
          return { data: null, error: { message: 'payment save failed' } };
        }
        inserted.push(...(Array.isArray(rows) ? rows : [rows]));
        return { data: null, error: null };
      }
      if (table !== 'payment_items') return { data: null, error: null };
      if (values?.checkout_reference === null && options.cleanupError) return { data: null, error: { message: 'cleanup failed' } };
      if (!state || filters.some(([key, value]) => state[key] !== value)) return { data: null, error: null };
      if (values) Object.assign(state, values);
      return { data: { ...state }, error: null };
    };
    chain.select = () => chain;
    chain.eq = (key: string, value: unknown) => { filters.push([key, value]); return chain; };
    chain.is = chain.eq;
    chain.maybeSingle = () => Promise.resolve(execute());
    chain.then = (resolve: (value: unknown) => unknown, reject: (error: unknown) => unknown) => Promise.resolve(execute()).then(resolve, reject);
    chain.insert = (value: any) => { rows = value; return chain; };
    chain.update = (value: Record<string, unknown>) => { values = value; return chain; };
    return chain;
  });
  const evaluate = new Function(
    'Deno', 'cors', 'db', 'json', 'authenticatedUser', 'connectedPaystackReady', 'MIN_AMOUNT_KES', 'MAX_AMOUNT_KES', 'toSubunit', 'validateCheckout', 'connectedPaystackRequest', 'paymentReturnUrl',
    source('paystack-initialize').replace(/^import .*;\n/gm, ''),
  );
  evaluate(
    {
      serve: (fn: (req: Request) => Promise<Response> | Response) => { serve = fn; },
      env: { get: (key: string) => (key === 'PAYSTACK_SECRET_KEY' ? 'sk_test' : '') },
    },
    {},
    () => ({ from }),
    json,
    async () => signedIn ? { id: 'user-id', email: accountEmail } : null,
    () => true,
    MIN_AMOUNT_KES,
    MAX_AMOUNT_KES,
    toSubunit,
    validateCheckout,
    new Function('Deno', 'fetch', `${routingSource}; return connectedPaystackRequest;`)(
      { env: { get: (key: string) => key === 'LOVABLE_API_KEY' ? 'lovable-test' : key === 'PAYSTACK_CONNECTION_KEY' ? 'connection-test' : undefined } },
      fetchMock ?? (async () => new Response(JSON.stringify({ status: true, data: { authorization_url: 'https://paystack.test/pay' } }), { status: 200 })),
    ),
    paymentReturnUrl,
  );
  return {
    invoke: (req: Request) => serve(req),
    from,
    inserted,
    state,
  };
}

describe('Paystack checkout with server derived prices', () => {
  it('requires sign in and keeps preflight open', async () => {
    const { invoke, from } = harness(false, openInvoice);
    const post = await invoke(new Request('https://example.invalid', { method: 'POST', body: JSON.stringify({ code: 'INV-TEST1234' }) }));
    expect(post.status).toBe(401);
    expect((await invoke(new Request('https://example.invalid', { method: 'OPTIONS' }))).status).toBe(200);
    expect(from).not.toHaveBeenCalled();
  });

  it('rejects an invalid payment code without reading any record', async () => {
    const { invoke, from } = harness(true, openInvoice);
    const res = await invoke(new Request('https://example.invalid', {
      method: 'POST',
      body: JSON.stringify({ code: 'not a code', name: 'Jane Doe', email: 'jane@example.com' }),
    }));
    expect(res.status).toBe(400);
    expect(from).not.toHaveBeenCalled();
  });

  it('charges only the amount stored on the server record', async () => {
    const fetchMock = vi.fn(async (_url: string, _init: { body: string; headers: { Authorization: string } }) =>
      new Response(JSON.stringify({ status: true, data: { authorization_url: 'https://paystack.test/pay' } }), { status: 200 }));
    const { invoke, inserted } = harness(true, openInvoice, fetchMock);
    const res = await invoke(new Request('https://example.invalid', {
      method: 'POST',
      body: JSON.stringify({ code: 'inv-test1234', name: 'Jane Doe', email: 'jane@example.com', origin: 'https://technophilesafrica.com' }),
    }));
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.authorizationUrl).toBe('https://paystack.test/pay');
    const call = fetchMock.mock.calls[0];
    if (!call) throw new Error('Paystack initialization was not called');
    const [url, init] = call;
    expect(url).toBe('https://connector-gateway.lovable.dev/paystack/transaction/initialize');
    const sent = JSON.parse(init.body);
    expect(sent.amount).toBe(toSubunit(5000));
    expect(sent.currency).toBe('KES');
    expect(sent.callback_url).toBe('https://technophilesafrica.com/payment/confirmation');
    expect(init.headers.Authorization).toBe('Bearer lovable-test');
    expect(inserted).toHaveLength(1);
    expect(inserted[0]).toMatchObject({ amount: 5000, currency: 'KES', item_code: 'INV-TEST1234', status: 'pending' });
    expect(inserted[0].reference).toMatch(/^TCA-PC-[A-Z0-9-]{6,37}$/);
  });

  it('refuses closed payment codes', async () => {
    const { invoke } = harness(true, { ...openInvoice, status: 'paid' });
    const res = await invoke(new Request('https://example.invalid', {
      method: 'POST',
      body: JSON.stringify({ code: 'INV-TEST1234', name: 'Jane Doe', email: 'jane@example.com' }),
    }));
    expect(res.status).toBe(404);
    expect(await res.json()).not.toHaveProperty('authorizationUrl');
  });

  it('opens checkout for a generated listed-price code with an uppercase suffix', async () => {
    const code = 'FIX-advisory-session-K7QM';
    const fetchMock = vi.fn(async (_url: string, _init: { body: string }) =>
      new Response(JSON.stringify({ status: true, data: { authorization_url: 'https://paystack.test/pay' } }), { status: 200 }));
    const { invoke, inserted } = harness(true, { ...openInvoice, code, kind: 'fixed' }, fetchMock);
    const res = await invoke(new Request('https://example.invalid', {
      method: 'POST',
      body: JSON.stringify({ code, name: 'Jane Doe', email: 'jane@example.com', amount: 100 }),
    }));
    expect(res.status).toBe(200);
    expect(await res.json()).toHaveProperty('authorizationUrl', 'https://paystack.test/pay');
    expect(fetchMock).toHaveBeenCalledOnce();
    const call = fetchMock.mock.calls[0];
    if (!call) throw new Error('Listed-price checkout did not reach Paystack');
    expect(JSON.parse(call[1].body)).toMatchObject({ amount: 500000, currency: 'KES' });
    expect(inserted).toHaveLength(1);
    expect(inserted[0]).toMatchObject({ item_code: code, amount: 5000, status: 'pending' });
  });

  it('refuses an invoice code issued to a different email', async () => {
    const { invoke } = harness(true, { ...openInvoice, customer_email: 'other@example.com' });
    const res = await invoke(new Request('https://example.invalid', {
      method: 'POST',
      body: JSON.stringify({ code: 'INV-TEST1234', name: 'Jane Doe', email: 'jane@example.com' }),
    }));
    expect(res.status).toBe(403);
  });

  it('refuses fixed-price receipts to any email other than the signed-in buyer', async () => {
    const fetchMock = vi.fn();
    const { invoke, inserted, from } = harness(true, { ...openInvoice, kind: 'fixed', code: 'FIX-test' }, fetchMock);
    const res = await invoke(new Request('https://example.invalid', { method: 'POST', body: JSON.stringify({ code: 'FIX-test', name: 'Jane', email: 'stranger@example.com' }) }));
    expect(res.status).toBe(403);
    expect(inserted).toHaveLength(0);
    expect(from).not.toHaveBeenCalled();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('stores the signed-in buyer identity and normalized email for fixed-price receipts', async () => {
    const { invoke, inserted } = harness(true, { ...openInvoice, kind: 'fixed', code: 'FIX-test' }, undefined, ' JANE@example.com ');
    const res = await invoke(new Request('https://example.invalid', { method: 'POST', body: JSON.stringify({ code: 'FIX-test', name: 'Jane', email: 'jane@example.com' }) }));
    expect(res.status).toBe(200);
    expect(inserted[0]).toMatchObject({ email: 'jane@example.com', checkout_user_id: 'user-id' });
  });

  it('cannot impersonate the invoice recipient through the entered email', async () => {
    const fetchMock = vi.fn();
    const { invoke, inserted } = harness(true, { ...openInvoice, customer_email: 'jane@example.com' }, fetchMock, 'attacker@example.com');
    const res = await invoke(new Request('https://example.invalid', { method: 'POST', body: JSON.stringify({ code: openInvoice.code, name: 'Jane', email: 'jane@example.com' }) }));
    expect(res.status).toBe(403);
    expect(inserted).toHaveLength(0);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('concurrent invoice requests initialize only one provider session and later resume it', async () => {
    const fetchMock = vi.fn(async () => new Response(JSON.stringify({ status: true, data: { authorization_url: 'https://paystack.test/pay' } })));
    const { invoke, inserted } = harness(true, openInvoice, fetchMock);
    const request = () => new Request('https://example.invalid', { method: 'POST', body: JSON.stringify({ code: openInvoice.code, name: 'Jane', email: 'jane@example.com' }) });
    const results = await Promise.all([invoke(request()), invoke(request())]);
    expect(results.map(r => r.status).sort()).toEqual([200, 409]);
    const first = await results.find(r => r.status === 200)?.json();
    expect(await (await invoke(request())).json()).toEqual(first);
    expect(fetchMock).toHaveBeenCalledOnce();
    expect(inserted).toHaveLength(1);
  });

  it('keeps an ambiguous provider failure reserved instead of creating another checkout', async () => {
    const fetchMock = vi.fn().mockRejectedValue(new Error('timeout'));
    const { invoke } = harness(true, openInvoice, fetchMock);
    const request = () => new Request('https://example.invalid', { method: 'POST', body: JSON.stringify({ code: openInvoice.code, name: 'Jane', email: 'jane@example.com' }) });
    expect((await invoke(request())).status).toBe(502);
    expect((await invoke(request())).status).toBe(409);
    expect(fetchMock).toHaveBeenCalledOnce();
  });

  it('releases a failed pre-provider save so the same invoice can be retried', async () => {
    const fetchMock = vi.fn(async () => json({ status: true, data: { authorization_url: 'https://paystack.test/pay' } }));
    const { invoke, state, inserted } = harness(true, openInvoice, fetchMock, 'jane@example.com', { insertFailures: 1 });
    const request = () => new Request('https://example.invalid', { method: 'POST', body: JSON.stringify({ code: openInvoice.code, name: 'Jane', email: 'jane@example.com' }) });
    expect((await invoke(request())).status).toBe(500);
    expect(fetchMock).not.toHaveBeenCalled();
    expect(state).toMatchObject({ checkout_reference: null, checkout_user_id: null, checkout_url: null });
    expect((await invoke(request())).status).toBe(200);
    expect(fetchMock).toHaveBeenCalledOnce();
    expect(inserted).toHaveLength(1);
  });

  it.each([
    { checkout_reference: 'TCA-OTHER-ATTEMPT' },
    { checkout_user_id: 'different-user' },
    { status: 'paid' },
    { checkout_url: 'https://paystack.test/existing' },
  ])('does not release a changed reservation: %j', async changedReservation => {
    const fetchMock = vi.fn();
    const { invoke, state } = harness(true, openInvoice, fetchMock, 'jane@example.com', { insertFailures: 1, changedReservation });
    const res = await invoke(new Request('https://example.invalid', { method: 'POST', body: JSON.stringify({ code: openInvoice.code, name: 'Jane', email: 'jane@example.com' }) }));
    expect(res.status).toBe(500);
    expect(await res.json()).toHaveProperty('error', 'We could not record this payment or release its checkout. Please send a payment enquiry.');
    expect(state).toMatchObject(changedReservation);
    expect(state?.checkout_reference).not.toBeNull();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('reports a failed cleanup and keeps the reservation', async () => {
    const fetchMock = vi.fn();
    const { invoke, state } = harness(true, openInvoice, fetchMock, 'jane@example.com', { insertFailures: 1, cleanupError: true });
    const request = () => new Request('https://example.invalid', { method: 'POST', body: JSON.stringify({ code: openInvoice.code, name: 'Jane', email: 'jane@example.com' }) });
    expect((await invoke(request())).status).toBe(500);
    expect(state?.checkout_reference).not.toBeNull();
    expect((await invoke(request())).status).toBe(409);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it.each([
    [400, { status: false, message: 'Rejected' }],
    [502, { status: false }],
    [200, { status: true, data: {} }],
  ])('keeps an unsuccessful or malformed provider response reserved (%s)', async (status, payload) => {
    const fetchMock = vi.fn(async () => json(payload, status as number));
    const { invoke, state } = harness(true, openInvoice, fetchMock);
    const request = () => new Request('https://example.invalid', { method: 'POST', body: JSON.stringify({ code: openInvoice.code, name: 'Jane', email: 'jane@example.com' }) });
    expect((await invoke(request())).status).toBe(502);
    expect(state?.checkout_reference).not.toBeNull();
    expect((await invoke(request())).status).toBe(409);
    expect(fetchMock).toHaveBeenCalledOnce();
  });

  it.each(['https://evil.example', 'https://technophilesafrica.com.evil.example', 'http://technophilesafrica.com', 'https://user:pass@technophilesafrica.com', 'https://technophilesafrica.com:444', 'http://localhost:8080'])(
    'rejects unapproved return %s before creating checkout', async origin => {
      const fetchMock = vi.fn();
      const { invoke, inserted } = harness(true, openInvoice, fetchMock);
      const res = await invoke(new Request('https://example.invalid', { method: 'POST', body: JSON.stringify({ code: openInvoice.code, name: 'Jane', email: 'jane@example.com', origin }) }));
      expect(res.status).toBe(400);
      expect(inserted).toHaveLength(0);
      expect(fetchMock).not.toHaveBeenCalled();
    },
  );
});

describe('checkout status and settlement', () => {
  it('resumes earlier account invoices without initializing on the connected account', async () => {
    const fetchMock = vi.fn();
    const { invoke, inserted } = harness(true, { ...openInvoice, checkout_reference: 'TCA-LEGACY-1234', checkout_user_id: 'user-id', checkout_url: 'https://paystack.test/legacy' }, fetchMock);
    const result = await invoke(new Request('https://example.invalid', { method: 'POST', body: JSON.stringify({ code: openInvoice.code, name: 'Jane', email: 'jane@example.com' }) }));
    expect(await result.json()).toEqual({ authorizationUrl: 'https://paystack.test/legacy', reference: 'TCA-LEGACY-1234' });
    expect(fetchMock).not.toHaveBeenCalled();
    expect(inserted).toHaveLength(0);
  });
  it('reports checkout as enabled with a provider key and disabled without one', async () => {
    let serve: (req: Request) => Promise<Response> | Response;
    const evaluate = new Function('Deno', 'cors', 'json', 'connectedPaystackReady', source('paystack-status').replace(/^import .*;\n/gm, ''));
    const make = (key: string) => {
      evaluate({ serve: (fn: (req: Request) => Promise<Response> | Response) => { serve = fn; } }, {}, json, () => Boolean(key));
      return serve;
    };
    expect(await (await make('sk_test')(new Request('https://example.invalid'))).json()).toEqual({ enabled: true });
    expect(await (await make('')(new Request('https://example.invalid'))).json()).toEqual({ enabled: false, reason: 'provider_not_configured' });
  });

  it('marks one time invoices as paid inside verified settlement', () => {
    const shared = readFileSync('supabase/functions/_shared/paystack.ts', 'utf8');
    expect(shared).toContain('payment_items');
    expect(shared).toContain('paid_reference');
  });
});

describe('the Payments section form', () => {
  const ui = readFileSync('src/components/PaymentsSection.tsx', 'utf8');

  it('starts checkout through the server and keeps enquiries', () => {
    expect(ui).toContain('paystack-initialize');
    expect(ui).toContain('validateCheckout');
    expect(ui).toContain('Send a payment enquiry');
    expect(ui).toContain('paystack-verify');
    expect(ui).not.toContain('Paystack checkout paused');
  });

  it('never lets the customer type an amount', () => {
    expect(ui).not.toMatch(/amount.*input|input.*amount/i);
    expect(ui).not.toContain('Amount in KES');
  });
});
