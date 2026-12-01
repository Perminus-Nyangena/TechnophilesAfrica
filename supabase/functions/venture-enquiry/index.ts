import { consumeEnquiryLimit, enquirySubmissionId } from "../_shared/enquiry-protection.ts";
import { createClient } from "npm:@supabase/supabase-js@2";
import { sendTemplateEmail } from "../_shared/transactional-email-templates/send-email.ts";

// Investor enquiries go to the founder; Advisory and customer enquiries go to the contact inbox.
// Owner request: every Advisory and venture enquiry goes to the team inbox.
const recipientFor = (_role: string) => "contact@technophilesafrica.com";

async function notify(id: string, source: string, replyTo: string, fields: Record<string, unknown>, to: string) {
  try {
    await sendTemplateEmail("site-enquiry", to, {
      idempotencyKey: `site-enquiry-${id}`, replyTo: replyTo || undefined,
      templateData: { source, fields: Object.entries(fields).map(([label, v]) => ({ label, value: Array.isArray(v) ? v.join(", ") : String(v ?? "") })) },
    });
  } catch (e) { console.error("notify failed", e instanceof Error ? e.message : e); }
}

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};
const json = (b: unknown, s = 200) =>
  new Response(JSON.stringify(b), { status: s, headers: { ...cors, "Content-Type": "application/json" } });

const url = Deno.env.get("SUPABASE_URL");
const key = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
if (!url || !key) throw new Error("Missing service configuration");
const db = createClient(url, key);

const VENTURES = ["agroevolution", "healthconnect", "ecocircular", "sherise", "fin-clean-tech", "prime-sustainable", "advisory", "fundi-africa-foundation", "youthrise"];
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const DATE = /^\d{4}-\d{2}-\d{2}$/;
const SLUG = /^[a-z0-9-]{1,80}$/;

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: cors });
  if (req.method !== "POST") return json({ error: "method" }, 405);
  let b: Record<string, unknown>;
  try { b = await req.json(); } catch { return json({ error: "invalid" }, 400); }

  // Honeypot: pretend success so bots learn nothing.
  if (str(b.website, 200)) return json({ ok: true });

  const submissionId = await enquirySubmissionId(b);
  if (!submissionId) return json({ error: "invalid" }, 400);
  const limitResult = await consumeEnquiryLimit(req);
  if (limitResult === "limited") return json({ error: "rate" }, 429);
  if (limitResult !== "allowed") return json({ error: "Enquiries are temporarily unavailable. Please try again shortly." }, 503);

  if (b.consent !== true) return json({ error: "consent" }, 400);
  const name = str(b.name, 120), email = str(b.email, 254), phone = str(b.phone, 40);
  const country = str(b.country, 100), page_path = str(b.page_path, 500) || "/";
  if (!name || !country) return json({ error: "required" }, 400);
  if (email && !EMAIL.test(email)) return json({ error: "email" }, 400);

  if (b.target === "real-artisan") {
    const kind = b.kind === "artisan" ? "artisan" : b.kind === "buyer" ? "buyer" : null;
    if (!kind) return json({ error: "kind" }, 400);
    const crafts = Array.isArray(b.crafts) ? b.crafts.filter((c) => typeof c === "string" && SLUG.test(c)).slice(0, 24) : [];
    const message = str(b.message, 4000);
    const buyer_type = str(b.buyer_type, 100);
    if (kind === "buyer" && (!email || !buyer_type || !message)) return json({ error: "required" }, 400);
    if (kind === "artisan" && (!phone || crafts.length === 0)) return json({ error: "required" }, 400);
    const dd = str(b.delivery_date, 10);
    const ac = Number(b.artisan_count);
    const { data: row, error } = await db.from("real_artisan_enquiries").upsert({
      submission_id: submissionId,
      kind, name, email, phone, country, crafts, message, buyer_type, page_path, consent: true,
      organisation: str(b.organisation, 200), region: str(b.region, 120),
      quantities: str(b.quantities, 200), target_price: str(b.target_price, 120),
      delivery_date: DATE.test(dd) ? dd : null,
      artisan_count: Number.isInteger(ac) && ac >= 1 && ac <= 1000000 ? ac : null,
      monthly_capacity: str(b.monthly_capacity, 200),
    }, { onConflict: "submission_id", ignoreDuplicates: true }).select("id").maybeSingle();
    if (error) { console.error(error.message); return json({ error: "save" }, 500); }
    if (!row) return json({ ok: true });
    await notify(row.id, `Real Artisan ${kind}`, email, { Name: name, Email: email, Phone: phone, Country: country, Organisation: str(b.organisation, 200), "Buyer type": buyer_type, Crafts: crafts, Message: message, Page: page_path }, recipientFor(kind));
    return json({ ok: true });
  }

  const venture = str(b.venture, 40);
  if (!VENTURES.includes(venture)) return json({ error: "venture" }, 400);
  const role = str(b.role, 120);
  if (!role || !phone) return json({ error: "required" }, 400);
  const { data: row, error } = await db.from("venture_enquiries").upsert({
      submission_id: submissionId,
    venture, role, name, phone, email, country, page_path, consent: true,
    organisation: str(b.organisation, 200), region: str(b.region, 120),
    interest: str(b.interest, 500), message: str(b.message, 4000),
  }, { onConflict: "submission_id", ignoreDuplicates: true }).select("id").maybeSingle();
  if (error) { console.error(error.message); return json({ error: "save" }, 500); }
  if (!row) return json({ ok: true });
  await notify(row.id, venture, email, { Name: name, Role: role, Email: email, Phone: phone, Country: country, Organisation: str(b.organisation, 200), Interest: str(b.interest, 500), Message: str(b.message, 4000), Page: page_path }, recipientFor(role));
  return json({ ok: true });
});
