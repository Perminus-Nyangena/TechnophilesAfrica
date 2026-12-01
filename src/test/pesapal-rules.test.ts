import { describe, it, expect } from 'vitest';
import { matchesPesapalPayment } from '../../supabase/functions/_shared/pesapal-rules';
const row = { reference: 'TCA-PS-TEST', amount: 1500, currency: 'KES' };
const tx = { merchant_reference: row.reference, amount: 1500, currency: 'KES', status_code: 1, payment_status_description: 'COMPLETED' };
describe('Pesapal verified invoice settlement', () => {
  it('accepts the server verified KES 1500 payment', () => expect(matchesPesapalPayment(tx, row)).toBe(true));
  it('rejects an amount different from the invoice', () => expect(matchesPesapalPayment({ ...tx, amount: 100 }, row)).toBe(false));
  it('rejects another currency', () => expect(matchesPesapalPayment({ ...tx, currency: 'USD' }, row)).toBe(false));
  it('rejects another merchant reference', () => expect(matchesPesapalPayment({ ...tx, merchant_reference: 'other' }, row)).toBe(false));
  it('does not settle a pending payment', () => expect(matchesPesapalPayment({ ...tx, status_code: 0, payment_status_description: 'INVALID' }, row)).toBe(false));
});