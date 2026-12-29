import { cors, db, json, ownsPayment } from '../_shared/paystack.ts';
import { settlePesapal } from '../_shared/pesapal.ts';
import { authenticatedUser } from '../_shared/require-user.ts';
Deno.serve(async req => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });
  if (req.method !== 'POST') return json({ error: 'Method not allowed' }, 405);
  const body = await req.json().catch(() => null);
  const reference = String(body?.reference ?? '');
  if (!/^TCA-PS-[A-F0-9]{32}$/.test(reference)) return json({ error: 'Invalid reference' }, 400);
  const client = db();
  const user = await authenticatedUser(req, client);
  if (!user) return json({ error: 'Please sign in with the account used at checkout.' }, 401);
  try {
    if (!(await ownsPayment(client, reference, user.id))) return json({ error: 'Payment not found' }, 404);
    const { data: row } = await client.from('payments').select('provider_tracking_id').eq('reference', reference).eq('provider', 'pesapal').maybeSingle();
    if (!row) return json({ error: 'Payment not found' }, 404);
    if (!row.provider_tracking_id) return json({ status: 'pending', reference });
    return json({ ...(await settlePesapal(reference, row.provider_tracking_id)), reference });
  } catch { return json({ status: 'pending', reference }); }
});