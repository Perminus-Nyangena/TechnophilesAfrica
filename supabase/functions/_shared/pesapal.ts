import { db, sendPaymentEmails } from './paystack.ts';
import { matchesPesapalPayment } from './pesapal-rules.ts';
const BASE = 'https://pay.pesapal.com/v3/api';
export async function pesapalToken(): Promise<string> {
  const consumer_key = Deno.env.get('PESAPAL_CONSUMER_KEY');
  const consumer_secret = Deno.env.get('PESAPAL_CONSUMER_SECRET');
  if (!consumer_key || !consumer_secret) throw new Error('Pesapal merchant keys are not configured');
  const res = await fetch(`${BASE}/Auth/RequestToken`, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ consumer_key, consumer_secret }) });
  const body = await res.json().catch(() => ({}));
  if (!res.ok || !body.token || body.error?.code) throw new Error(`Pesapal merchant authentication failed (${res.status})`);
  return body.token;
}
export async function pesapalRequest(path: string, token: string, payload?: unknown) {
  const res = await fetch(`${BASE}${path}`, { method: payload ? 'POST' : 'GET', headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json', Accept: 'application/json' }, ...(payload ? { body: JSON.stringify(payload) } : {}) });
  const body = await res.json().catch(() => ({}));
  if (!res.ok || body.error?.code || (body.status && String(body.status) !== '200')) throw new Error(`Pesapal request failed (${res.status})`);
  return body;
}
export async function settlePesapal(reference: string, tracking: string) {
  const client = db();
  const { data: row, error } = await client.from('payments').select('*').eq('reference', reference).eq('provider', 'pesapal').eq('provider_tracking_id', tracking).maybeSingle();
  if (error) throw new Error('Payment lookup failed');
  if (!row) return { found: false, status: 'pending' };
  const tx = await pesapalRequest(`/Transactions/GetTransactionStatus?orderTrackingId=${encodeURIComponent(tracking)}`, await pesapalToken());
  if (matchesPesapalPayment(tx, row)) {
    const paidAt = row.paid_at ?? new Date().toISOString();
    // Repair invoice settlement on retries if an earlier database write failed.
    const { data: invoice, error: invoiceError } = await client.from('payment_items').update({ status: 'paid', paid_at: paidAt, paid_reference: reference })
      .eq('code', row.item_code).eq('kind', 'invoice').eq('checkout_reference', reference).eq('checkout_user_id', row.checkout_user_id).in('status', ['open', 'paid']).select('code').maybeSingle();
    if (invoiceError || !invoice) throw new Error('Invoice settlement not confirmed');
    const { error: paymentError } = await client.from('payments').update({ status: 'paid', paid_at: paidAt, channel: String(tx.payment_method ?? '') }).eq('reference', reference);
    if (paymentError) throw new Error('Payment settlement not confirmed');
    if (!row.emails_sent) await sendPaymentEmails({ ...row, status: 'paid', paid_at: paidAt, channel: String(tx.payment_method ?? '') });
    return { found: true, status: 'paid' };
  }
  if ([1, 2, 3].includes(Number(tx.status_code))) {
    if (row.status === 'paid') return { found: true, status: 'pending' };
    const { error: updateError } = await client.from('payments').update({ status: 'failed' }).eq('reference', reference).neq('status', 'paid');
    if (updateError) throw new Error('Payment update failed');
    return { found: true, status: 'failed' };
  }
  return { found: true, status: 'pending' };
}
/** Secret IPN path token derived server-side so only Pesapal (given the registered URL) can trigger settlement. */
export async function pesapalIpnToken() {
  const secret = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '';
  if (!secret) throw new Error('Missing secret');
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const sig = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode('pesapal-ipn-v1'));
  return Array.from(new Uint8Array(sig), b => b.toString(16).padStart(2, '0')).join('');
}
