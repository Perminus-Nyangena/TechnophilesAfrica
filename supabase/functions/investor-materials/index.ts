import { consumeEnquiryLimit } from "../_shared/enquiry-protection.ts";
import { sendTemplateEmail } from "../_shared/transactional-email-templates/send-email.ts";
import { materialsInterests, validateMaterialsRequest } from "./rules.ts";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};
const SUPABASE_URL = Deno.env.get("SUPABASE_URL") ?? "";
const SERVICE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "";

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors, "Content-Type": "application/json" } });

const restHeaders = {
  "Content-Type": "application/json",
  apikey: SERVICE_KEY,
  Authorization: `Bearer ${SERVICE_KEY}`,
};

async function update(submissionId: string, patch: Record<string, unknown>) {
  await fetch(`${SUPABASE_URL}/rest/v1/investor_enquiries?submission_id=eq.${submissionId}`, {
    method: "PATCH",
    headers: { ...restHeaders, Prefer: "return=minimal" },
    body: JSON.stringify({ ...patch, updated_at: new Date().toISOString() }),
  }).catch(() => undefined);
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: cors });
  if (req.method !== "POST") return json({ error: "Method not allowed." }, 405);
  try {
    const parsed = validateMaterialsRequest(await req.json().catch(() => null));
    if (!parsed.ok) return json({ error: parsed.error }, 400);
    const r = parsed.data;

    const limitResult = await consumeEnquiryLimit(req);
    if (limitResult === "limited") return json({ error: "Too many enquiries. Please try again in an hour." }, 429);
    if (limitResult !== "allowed") return json({ error: "Enquiries are temporarily unavailable. Please try again shortly." }, 503);

    if (!SUPABASE_URL || !SERVICE_KEY) return json({ error: "We could not record your request." }, 500);
    const interests = materialsInterests(r);
    // Insert only: a replayed submission ID never reaches email or updates.
    const res = await fetch(`${SUPABASE_URL}/rest/v1/investor_enquiries?on_conflict=submission_id`, {
      method: "POST",
      headers: { ...restHeaders, Prefer: "resolution=ignore-duplicates, return=representation" },
      body: JSON.stringify({ submission_id: r.submissionId, name: r.name, email: r.email, organisation: r.organisation, phone: r.phone, interests }),
    });
    const inserted = res.ok ? await res.json() : null;
    if (!Array.isArray(inserted) || inserted.length !== 1) return json({ error: "We could not record your request." }, 500);

    let sent = false;
    let reason: string | null = null;
    try {
      const delivery = await sendTemplateEmail("investor-enquiry", "contact@technophilesafrica.com", {
        idempotencyKey: `investor-materials-${r.submissionId}`,
        replyTo: r.email,
        templateData: { name: r.name, email: r.email, organisation: r.organisation, phone: r.phone, interests, summary: "Investor materials request from the Contact section." },
      });
      sent = delivery.sent;
      if (!sent) reason = "Email delivery blocked for the owner's inbox.";
    } catch (e) {
      reason = (e as { code?: string }).code === "domain_not_verified"
        ? "The sender domain is not verified yet, so the email could not be sent."
        : "The enquiry email could not be sent.";
    }
    await update(r.submissionId, { enquiry_sent: sent, delivery_error: reason });
    return json({ saved: true, enquirySent: sent });
  } catch (e) {
    console.error(e);
    return json({ error: "Unexpected error." }, 500);
  }
});
