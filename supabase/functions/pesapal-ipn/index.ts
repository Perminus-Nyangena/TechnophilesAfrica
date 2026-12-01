import { json } from '../_shared/paystack.ts';
import { settlePesapal, pesapalIpnToken } from '../_shared/pesapal.ts';
Deno.serve(async req => {
  if (req.method !== 'GET') return json({ error: 'Method not allowed' }, 405);
  const p = new URL(req.url).searchParams;
  let expected = '';
  try { expected = await pesapalIpnToken(); } catch { return json({ status: 500 }, 500); }
  if (p.get('key') !== expected) return json({ error: 'Unauthorized' }, 401);
  const reference = p.get('OrderMerchantReference') ?? '';
  const tracking = p.get('OrderTrackingId') ?? '';
  if (!/^TCA-PS-[A-F0-9]{32}$/.test(reference) || !/^[a-f0-9-]{36}$/i.test(tracking)) return json({ error: 'Invalid notification' }, 400);
  try {
    const result = await settlePesapal(reference, tracking);
    if (!result.found) return json({ error: 'Payment not found' }, 404);
    return json({ orderNotificationType: 'IPNCHANGE', orderTrackingId: tracking, orderMerchantReference: reference, status: 200 });
  } catch { return json({ status: 500 }, 500); }
});