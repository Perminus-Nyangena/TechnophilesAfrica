import { createClient } from 'npm:@supabase/supabase-js@2';
import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors';
import { z } from 'npm:zod@4.6.6';
import { authenticatedUser } from '../_shared/require-user.ts';
import { alertMessage, rawAlert, matchesInterest, approvedPreview } from '../_shared/investor-alert-rules.ts';

const sectors = z.enum(['agriculture','artisan-commerce','circular-economy','womens-enterprise','health','clean-energy','inclusive-finance']);
const schema = z.discriminatedUnion('action', [
  z.object({ action: z.literal('create'), title: z.string().trim().min(3).max(160), summary: z.string().trim().min(10).max(2000), sectors: z.array(sectors).min(1).max(7), page_path: z.string().regex(/^\/[a-z0-9/-]*$/).max(200) }),
  z.object({ action: z.literal('preview'), id: z.string().uuid() }),
  z.object({ action: z.literal('send'), id: z.string().uuid(), preview_token: z.string().uuid() }),
]);
const reply = (data: unknown, status = 200) => new Response(JSON.stringify(data), { status, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
Deno.serve(async req => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });
  if (req.method !== 'POST') return reply({ error: 'Method not allowed' }, 405);
  try {
    const url = Deno.env.get('SUPABASE_URL'); const key = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
    if (!url || !key) throw new Error('Service unavailable');
    const db = createClient(url, key);
    const user = await authenticatedUser(req, db);
    if (!user) return reply({ error: 'Sign in required' }, 401);
    const { data: role, error: roleError } = await db.from('user_roles').select('role').eq('user_id', user.id).eq('role', 'owner').maybeSingle();
    if (roleError || !role) return reply({ error: 'Owner access required' }, 403);
    const parsed = schema.safeParse(await req.json());
    if (!parsed.success) return reply({ error: 'Invalid alert details' }, 400);
    const input = parsed.data;
    if (input.action === 'create') {
      const { action, ...values } = input;
      const { data, error } = await db.from('investor_opportunities').insert({ ...values, created_by: user.id }).select('id').single();
      if (error) throw error;
      return reply(data);
    }
    const { data: opportunity, error } = await db.from('investor_opportunities').select('*').eq('id', input.id).single();
    if (error || !opportunity) return reply({ error: 'Opportunity not found' }, 404);
    const message = alertMessage(opportunity);
    if (input.action === 'preview') {
      const { data: interests, error: matchError } = await db.from('investor_interests').select('sectors,alerts_consent').eq('alerts_consent', true).overlaps('sectors', opportunity.sectors);
      if (matchError) throw matchError;
      const token = crypto.randomUUID();
      const { error: saveError } = await db.from('investor_opportunities').update({ preview_token: token, preview_expires_at: new Date(Date.now() + 15 * 60000).toISOString() }).eq('id', input.id);
      if (saveError) throw saveError;
      return reply({ ...message, recipients: interests.filter(i => matchesInterest(i, opportunity)).length, preview_token: token });
    }
    if (!approvedPreview(input.preview_token, opportunity.preview_token, opportunity.preview_expires_at)) return reply({ error: 'Preview this alert again before approving' }, 409);
    const gatewayKey = Deno.env.get('LOVABLE_API_KEY'); const gmailKey = Deno.env.get('GOOGLE_MAIL_API_KEY');
    if (!gatewayKey || !gmailKey) throw new Error('Gmail connection unavailable');
    const { data: claim, error: claimError } = await db.rpc('claim_investor_alert_campaign', { p_owner_id: user.id, p_opportunity_id: input.id, p_preview_token: input.preview_token });
    if (claimError) throw claimError;
    if (claim?.status === 'limited') {
      const seconds = claim.retry_after_seconds;
      return new Response(JSON.stringify({ error: `One investor alert campaign per rolling hour is allowed across all owner accounts. Try again in ${Math.ceil(seconds / 60)} minutes; preview the alert again before sending.`, retry_after_seconds: seconds }), { status: 429, headers: { ...corsHeaders, 'Content-Type': 'application/json', 'Retry-After': String(seconds) } });
    }
    if (claim?.status === 'forbidden') return reply({ error: 'Owner access required' }, 403);
    if (claim?.status === 'invalid_preview') return reply({ error: 'Approval already used or expired; preview again' }, 409);
    if (claim?.status !== 'claimed') throw new Error('Alert sending safeguard unavailable');
    const { data: interests, error: interestsError } = await db.from('investor_interests').select('id,sectors,alerts_consent').eq('alerts_consent', true).overlaps('sectors', opportunity.sectors);
    if (interestsError) throw interestsError;
    let sent = 0; let skipped = 0; let failed = 0;
    for (const interest of interests) {
      const { data: delivery, error: insertError } = await db.from('investor_alert_deliveries').insert({ opportunity_id: input.id, investor_id: interest.id }).select('id').single();
      if (insertError?.code === '23505') { skipped++; continue; }
      if (insertError || !delivery) throw insertError ?? new Error('Could not record delivery');
      const { data: current, error: currentError } = await db.from('investor_interests').select('email,sectors,alerts_consent').eq('id', interest.id).single();
      if (currentError || !current || !matchesInterest(current, opportunity)) {
        const { error } = await db.from('investor_alert_deliveries').update({ status: 'skipped' }).eq('id', delivery.id);
        if (error) throw error;
        skipped++; continue;
      }
      // Reserve before contacting Gmail; ambiguous sends never automatically retry.
      let result;
      try {
        const response = await fetch('https://connector-gateway.lovable.dev/google_mail/gmail/v1/users/me/messages/send', { method: 'POST', headers: { Authorization: `Bearer ${gatewayKey}`, 'X-Connection-Api-Key': gmailKey, 'Content-Type': 'application/json' }, body: JSON.stringify({ raw: rawAlert(current.email, message.subject, message.body) }) });
        const text = await response.text();
        if (!response.ok) { console.error(`Gmail [${response.status}]: ${text}`); result = { status: 'failed', error: `[${response.status}]: ${text}` }; failed++; }
        else { const data = JSON.parse(text); if (!data.id) throw new Error('Gmail did not confirm acceptance'); result = { status: 'sent', gmail_message_id: data.id }; sent++; }
      } catch (e) { result = { status: 'uncertain', error: String(e) }; failed++; }
      const { error: recordError } = await db.from('investor_alert_deliveries').update(result).eq('id', delivery.id);
      if (recordError) throw recordError;
    }
    return reply({ sent, skipped, failed });
  } catch (error) { console.error('Investor alert failure', error); return reply({ error: String(error) }, 500); }
});