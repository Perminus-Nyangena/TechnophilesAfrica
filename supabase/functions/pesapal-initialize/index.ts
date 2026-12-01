import { cors, db, json } from '../_shared/paystack.ts';
import { authenticatedUser } from '../_shared/require-user.ts';
import { paymentReturnUrl } from '../_shared/payment-return.ts';
import { MIN_AMOUNT_KES, MAX_AMOUNT_KES, validateCheckout } from '../_shared/payment-rules.ts';
import { pesapalToken, pesapalRequest, pesapalIpnToken } from '../_shared/pesapal.ts';
Deno.serve(async req => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });
  if (req.method !== 'POST') return json({ error: 'Method not allowed' }, 405);
  const client = db();
  const user = await authenticatedUser(req, client);
  if (!user) return json({ error: 'Please sign in before starting checkout.' }, 401);
  const body = await req.json().catch(() => null);
  const checked = validateCheckout(body ?? {});
  if (!checked.ok) return json({ error: 'Please check the payment details.', fields: checked.errors }, 400);
  const { code, name, email, phone } = checked.value;
  const { data: item } = await client.from('payment_items').select('*').eq('code', code).maybeSingle();
  if (!item || item.kind !== 'invoice' || item.status !== 'open' || item.currency !== 'KES') return json({ error: 'Pesapal accepts open KES invoice codes only.' }, 404);
  const accountEmail = user.email?.trim().toLowerCase();
  if (!accountEmail || email !== accountEmail || (item.customer_email && item.customer_email.trim().toLowerCase() !== accountEmail)) return json({ error: 'This invoice belongs to a different email address.' }, 403);
  if (!Number.isInteger(item.amount) || item.amount < MIN_AMOUNT_KES || item.amount > MAX_AMOUNT_KES) return json({ error: 'This invoice price is not configured correctly.' }, 409);
  const callback = paymentReturnUrl(body?.origin);
  if (!callback) return json({ error: 'That payment return destination is not approved.' }, 400);
  if (item.checkout_reference) {
    // Shared reservation: even a different provider selection resumes the same saved session.
    if (item.checkout_user_id === user.id && item.checkout_url) return json({ authorizationUrl: item.checkout_url, reference: item.checkout_reference });
    return json({ error: 'This invoice already has a payment in progress. Contact us before starting another payment.' }, 409);
  }
  let token: string, notificationId: string;
  try {
    token = await pesapalToken();
    const ipn = await pesapalRequest('/URLSetup/RegisterIPN', token, { url: `${Deno.env.get('SUPABASE_URL')}/functions/v1/pesapal-ipn?key=${await pesapalIpnToken()}`, ipn_notification_type: 'GET' });
    notificationId = ipn.ipn_id;
    if (!notificationId) throw new Error('Notification registration failed');
  } catch { return json({ error: 'Pesapal merchant setup could not be confirmed. Please send a payment enquiry.' }, 503); }
  const reference = `TCA-PS-${crypto.randomUUID().replace(/-/g, '').toUpperCase()}`;
  const { data: reserved, error: reserveError } = await client.from('payment_items').update({ checkout_reference: reference, checkout_user_id: user.id })
    .eq('code', code).eq('kind', 'invoice').eq('status', 'open').is('checkout_reference', null).select('code').maybeSingle();
  if (reserveError || !reserved) return json({ error: 'This invoice already has a checkout in progress.' }, 409);
  const { error: insertError } = await client.from('payments').insert({ reference, provider: 'pesapal', checkout_user_id: user.id, category: item.category, name, email, phone, description: `${item.label} (${code})`, amount: item.amount, currency: 'KES', status: 'pending', item_code: code });
  if (insertError) {
    await client.from('payment_items').update({ checkout_reference: null, checkout_user_id: null }).eq('code', code).eq('kind', 'invoice').eq('status', 'open').eq('checkout_reference', reference).eq('checkout_user_id', user.id).is('checkout_url', null);
    return json({ error: 'We could not record this payment. Please send a payment enquiry.' }, 500);
  }
  try {
    const order = await pesapalRequest('/Transactions/SubmitOrderRequest', token, { id: reference, currency: 'KES', amount: item.amount, description: `${item.label} (${code})`.slice(0, 100), callback_url: `${callback}?provider=pesapal&reference=${reference}`, notification_id: notificationId, billing_address: { email_address: email, phone_number: phone, first_name: name } });
    const url = new URL(order.redirect_url);
    if (url.protocol !== 'https:' || url.hostname !== 'pay.pesapal.com' || order.merchant_reference !== reference || !order.order_tracking_id) throw new Error('Invalid checkout response');
    const { error: trackingError } = await client.from('payments').update({ provider_tracking_id: order.order_tracking_id }).eq('reference', reference);
    if (trackingError) throw new Error('Tracking save failed');
    const { data: saved, error: saveError } = await client.from('payment_items').update({ checkout_url: url.href }).eq('code', code).eq('checkout_reference', reference).eq('checkout_user_id', user.id).eq('status', 'open').select('code').maybeSingle();
    if (saveError || !saved) throw new Error('Checkout save failed');
    return json({ authorizationUrl: url.href, reference });
  } catch { return json({ error: 'Checkout could not be confirmed. Contact us before retrying; this invoice remains reserved to prevent duplicate payments.' }, 502); }
});