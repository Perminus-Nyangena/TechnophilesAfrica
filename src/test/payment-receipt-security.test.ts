import { readFileSync } from 'node:fs';
import ts from 'typescript';
import { describe, expect, it, vi } from 'vitest';

const file = readFileSync('supabase/functions/_shared/paystack.ts', 'utf8');
const source = ts.transpile(file.slice(file.indexOf('const LABELS:')).replace(/^export /gm, ''), { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.None });
async function run(user: unknown, buyerId?: string) {
  const send = vi.fn().mockResolvedValue({ sent: true });
  const getUserById = vi.fn().mockResolvedValue({ data: { user }, error: null });
  const chain = { update: () => chain, eq: () => chain, then: () => Promise.resolve() };
  const db = () => ({ auth: { admin: { getUserById } }, from: () => chain });
  const handler = new Function('db', 'sendTemplateEmail', `${source}; return sendPaymentEmails;`)(db, send);
  await handler({ reference: 'TCA-TEST1234', email: 'untrusted@example.com', checkout_user_id: buyerId, amount: 1500, category: 'physical' });
  return { send, getUserById };
}
describe('receipt recipient account binding', () => {
  it('uses the account email instead of the stored checkout email', async () => {
    const { send, getUserById } = await run({ email: 'buyer@example.com', is_anonymous: false }, 'buyer-id');
    expect(getUserById).toHaveBeenCalledWith('buyer-id');
    expect(send.mock.calls.find(([template]) => template === 'payment-receipt')?.[1]).toBe('buyer@example.com');
    expect(send.mock.calls.some(([, to]) => to === 'untrusted@example.com')).toBe(false);
  });
  it('skips receipts for legacy payments without a buyer account', async () => {
    const { send, getUserById } = await run(null);
    expect(getUserById).not.toHaveBeenCalled();
    expect(send.mock.calls.map(([template]) => template)).toEqual(['payment-notification', 'payment-notification']);
  });
  it('skips receipts if the buyer account no longer exists', async () => {
    const { send } = await run(null, 'deleted-buyer');
    expect(send.mock.calls.map(([template]) => template)).toEqual(['payment-notification', 'payment-notification']);
  });
});