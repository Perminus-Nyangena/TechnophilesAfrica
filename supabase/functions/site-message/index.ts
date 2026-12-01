import { consumeEnquiryLimit } from "../_shared/enquiry-protection.ts";
import { sendTemplateEmail } from "../_shared/transactional-email-templates/send-email.ts";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};
const SUPABASE_URL = Deno.env.get("SUPABASE_URL") ?? "";
const SERVICE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "";
// Fixed topics only; the browser cannot choose a recipient.
const TOPICS: Record<string, string> = {
  "General enquiry": "contact@technophilesafrica.com",
  "Investor enquiry": "contact@technophilesafrica.com",
  "Executive summary request": "contact@technophilesafrica.com",
  "Investor call request": "contact@technophilesafrica.com",
  "Real Artisan investment": "contact@technophilesafrica.com",
  "Seller enquiry": "contact@technophilesafrica.com",
  "Partnership enquiry": "contact@technophilesafrica.com",
  "Advisory enquiry": "contact@technophilesafrica.com",
  "Job application": "contact@technophilesafrica.com",
  "Payment enquiry": "contact@technophilesafrica.com",
};
const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max + 1) : "");
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors, "Content-Type": "application/json" } });
const rest = { "Content-Type": "application/json", apikey: SERVICE_KEY, Authorization: `Bearer ${SERVICE_KEY}` };

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: cors });
  if (req.method !== "POST") return json({ error: "Method not allowed." }, 405);
  try {
    const b = ((await req.json().catch(() => null)) ?? {}) as Record<string, unknown>;
    if (str(b.website, 100)) return json({ error: "Invalid submission." }, 400);
    const submissionId = str(b.submissionId, 36);
    const topic = str(b.topic, 60);
    const detail = str(b.detail, 120);
    const name = str(b.name, 120);
    const email = str(b.email, 254);
    const phone = str(b.phone, 60);
    const message = str(b.message, 1500);
    if (!/^[a-f0-9-]{36}$/.test(submissionId) || !TOPICS[topic]) return json({ error: "Invalid submission." }, 400);
    if (!name || name.length > 120) return json({ error: "Enter your full name." }, 400);
    if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json({ error: "Enter a valid email address." }, 400);
    if (!message || message.length > 1500 || phone.length > 60 || detail.length > 120) return json({ error: "Please write a short message." }, 400);
    if (b.consent !== true) return json({ error: "Please agree to send your details." }, 400);

    const limitResult = await consumeEnquiryLimit(req);
    if (limitResult === "limited") return json({ error: "Too many enquiries. Please try again in an hour." }, 429);
    if (limitResult !== "allowed") return json({ error: "Enquiries are temporarily unavailable. Please try again shortly." }, 503);

    const interests = `${topic}${detail ? ` (${detail})` : ""}. Message: ${message}`;
    const res = await fetch(`${SUPABASE_URL}/rest/v1/investor_enquiries`, {
      method: "POST",
      headers: { ...rest, Prefer: "return=representation" },
      body: JSON.stringify({ submission_id: submissionId, name, email, phone, interests, summary: `Website message: ${topic}` }),
    });
    const inserted = res.ok ? await res.json() : null;
    if (res.status === 409) return json({ error: "This submission has already been saved." }, 409);
    if (!Array.isArray(inserted) || inserted.length !== 1) return json({ error: "We could not save your message." }, 500);
    // Only the database-generated primary key of this successful insert can be updated.
    const insertedId = inserted[0]?.id;
    if (typeof insertedId !== "string" || !/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i.test(insertedId)) {
      return json({ error: "We could not confirm your saved message." }, 500);
    }

    let sent = false;
    let reason: string | null = null;
    try {
      const d = await sendTemplateEmail("investor-enquiry", TOPICS[topic], {
        idempotencyKey: `site-message-${submissionId}`,
        replyTo: email,
        templateData: { name, email, organisation: "", phone, interests, summary: `Website message: ${topic}` },
      });
      sent = d.sent;
      if (!sent) reason = "Email delivery blocked for the owner's inbox.";
    } catch (e) {
      reason = (e as { code?: string }).code === "domain_not_verified"
        ? "The sender domain is not verified yet, so the email could not be sent."
        : "The email could not be sent.";
    }
    await fetch(`${SUPABASE_URL}/rest/v1/investor_enquiries?id=eq.${insertedId}`, {
      method: "PATCH",
      headers: { ...rest, Prefer: "return=minimal" },
      body: JSON.stringify({ enquiry_sent: sent, delivery_error: reason, updated_at: new Date().toISOString() }),
    }).catch(() => undefined);
    return json({ saved: true });
  } catch (e) {
    console.error(e);
    return json({ error: "Unexpected error." }, 500);
  }
});
