import { readFileSync } from 'node:fs';
import ts from 'typescript';
import { describe, expect, it, vi } from 'vitest';
import { isMatchingSuccess } from '@/lib/payment-rules';

const file = readFileSync('supabase/functions/_shared/paystack.ts', 'utf8');
const source = ts.transpile(file.slice(file.indexOf('export async function settlePayment'), file.indexOf('const LABELS:')).replace(/^export /gm, ''), { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.None });

function harness(options: { invoiceFailure?: boolean; paymentFailure?: boolean; transaction?: Record<string, unknown>; reservation?: string; paid?: boolean } = {}) {
  const payment: Record<string, any> = { reference: 'TCA-TEST-NOTIFY', item_code: 'INV-NOTIFY01', status: options.paid ? 'paid' : 'pending', amount: 5000, currency: 'KES', emails_sent: false };
  const invoice: Record<string, any> = { code: 'INV-NOTIFY01', kind: 'invoice', status: 'open', checkout_reference: options.reservation ?? payment.reference };
  let invoiceFailure = options.invoiceFailure ?? false;
  const client = { from(table: string) {
    const row = table === 'payments' ? payment : invoice;
    const filters: [string, unknown, boolean][] = [];
    let update: Record<string, unknown> | undefined;
    const chain = {
      select: () => chain,
      update: (value: Record<string, unknown>) => { update = value; return chain; },
      eq: (key: string, value: unknown) => { filters.push([key, value, true]); return chain; },
      is: (key: string, value: unknown) => { filters.push([key, value, true]); return chain; },
      neq: (key: string, value: unknown) => { filters.push([key, value, false]); return chain; },
      maybeSingle: async () => {
        if (filters.some(([key, value, equal]) => (row[key] === value) !== equal)) return { data: null, error: null };
        if (update && ((table === 'payment_items' && invoiceFailure) || (table === 'payments' && options.paymentFailure))) {
          invoiceFailure = false;
          return { data: null, error: { message: 'write failed' } };
        }
        if (update) Object.assign(row, update);
        return { data: { ...row }, error: null };
      },
    };
    return chain;
  } };
  const verify = vi.fn().mockResolvedValue(options.transaction ?? { status: 'success', amount: 500000, currency: 'KES', id: 42 });
  const send = vi.fn(async () => { payment.emails_sent = true; });
  const settle = new Function('db', 'paystackVerify', 'isMatchingSuccess', 'sendPaymentEmails', `${source}; return settlePayment;`)(() => client, verify, isMatchingSuccess, send);
  return { settle: () => settle(payment.reference), payment, invoice, verify, send };
}

describe('verified invoice notifications', () => {
  it('marks the matching KES 5000 invoice paid after provider verification', async () => {
    const h = harness();
    expect(await h.settle()).toEqual({ status: 'paid', found: true });
    expect(h.invoice).toMatchObject({ status: 'paid', paid_reference: 'TCA-TEST-NOTIFY' });
    expect(h.payment.status).toBe('paid');
    expect(h.verify).toHaveBeenCalledOnce();
    expect(h.send).toHaveBeenCalledOnce();
  });
  it('retries a failed invoice write even when the payment is already paid', async () => {
    const h = harness({ invoiceFailure: true });
    await expect(h.settle()).rejects.toThrow('Invoice settlement could not be saved');
    expect(h.payment.status).toBe('paid');
    expect(h.invoice.status).toBe('open');
    expect(h.send).not.toHaveBeenCalled();
    expect(await h.settle()).toEqual({ status: 'paid', found: true });
    expect(h.invoice.status).toBe('paid');
    expect(h.verify).toHaveBeenCalledOnce();
    expect(h.send).toHaveBeenCalledOnce();
  });
  it('repeated notifications do not repeat completed emails or invoice settlement', async () => {
    const h = harness();
    await h.settle();
    await h.settle();
    expect(h.invoice.paid_reference).toBe('TCA-TEST-NOTIFY');
    expect(h.verify).toHaveBeenCalledOnce();
    expect(h.send).toHaveBeenCalledOnce();
  });
  it.each([
    { status: 'success', amount: 499900, currency: 'KES' },
    { status: 'success', amount: 500000, currency: 'USD' },
    { status: 'abandoned', amount: 500000, currency: 'KES' },
  ])('does not settle the invoice for mismatched or unpaid provider data: %j', async transaction => {
    const h = harness({ transaction });
    await h.settle();
    expect(h.invoice.status).toBe('open');
    expect(h.payment.status).not.toBe('paid');
    expect(h.send).not.toHaveBeenCalled();
  });
  it('fails closed when the payment write fails', async () => {
    const h = harness({ paymentFailure: true });
    await expect(h.settle()).rejects.toThrow('Payment settlement could not be saved');
    expect(h.invoice.status).toBe('open');
    expect(h.send).not.toHaveBeenCalled();
  });
  it('cannot settle an invoice reserved for a different payment', async () => {
    const h = harness({ paid: true, reservation: 'TCA-OTHER-REFERENCE' });
    await expect(h.settle()).rejects.toThrow('Invoice reservation does not match');
    expect(h.invoice.status).toBe('open');
    expect(h.send).not.toHaveBeenCalled();
  });
});