import { consumeEnquiryLimit } from "../_shared/enquiry-protection.ts";
import { createOpenAI } from "npm:@ai-sdk/openai@2";
import { streamText } from "npm:ai@5";
import { sendTemplateEmail } from "../_shared/transactional-email-templates/send-email.ts";


const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-lovable-aig-run-id",
  "Access-Control-Expose-Headers": "X-Lovable-AIG-Run-ID",
};

const SUPABASE_URL = Deno.env.get("SUPABASE_URL") ?? "";
const SERVICE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "";

const VERTICALS = `
Seven pre-launch ventures:
1. AgroEvolution will offer circular farm inputs, farm data and direct farm-to-buyer access.
2. Real Artisan will connect African artisans with buyers through export-ready craft and compliance support.
3. Fin Clean Tech will offer LPG distribution alongside improved cookstoves (ICS), solar lighting, clean water and smart meters. Prime Sustainable will support planned funding through licensed partners. SheRise will support funding access through licensed lenders and enterprise opportunities for women in these categories. No funding is yet secured; LPG distribution requires appropriate licensing and safety approvals. Do not promise funding approval, LPG carbon credits or measured emissions savings.
4. HealthConnect will offer AI-supported triage, telemedicine and preventative care.
5. Prime Sustainable will offer inclusive finance and insurance through licensed partners.
6. EcoCircular will offer waste data, recycling markets and diversion tracking.
7. SheRise will support women's enterprise through learning, market access and financial inclusion.
Separate group arms, not venture companies: Technophiles Advisory is operating; Fundi Africa Foundation is planned.
All seven ventures are pre-launch. Q4 2026 is preparation only; launch is planned from Q1 2027 once funding is secured. Use future tense for venture offerings. Never invent market valuations or describe an aggregate total addressable market as verified. 586 active artisan customers with confirmed orders awaiting financing. 210 farmers and 23 health professionals have expressed interest, not become live users.
Planned revenue: marketplace commission, SaaS analytics, embedded financing and payment fees. Founder: Perminus Nyangena, HQ Nairobi.`;

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...cors, "Content-Type": "application/json" },
  });

const restHeaders = {
  "Content-Type": "application/json",
  apikey: SERVICE_KEY,
  Authorization: `Bearer ${SERVICE_KEY}`,
  Prefer: "return=minimal",
};

async function saveEnquiry(row: Record<string, unknown>) {
  if (!SUPABASE_URL || !SERVICE_KEY) return false;
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/investor_enquiries?on_conflict=submission_id`, {
      method: "POST",
      headers: { ...restHeaders, Prefer: "resolution=ignore-duplicates, return=representation" },
      body: JSON.stringify(row),
    });
    if (!res.ok) return false;
    const inserted = await res.json();
    // Only a newly inserted row grants this request permission to update it.
    // Replayed submission IDs must never reach AI, email or PATCH operations.
    return Array.isArray(inserted) && inserted.length === 1;
  } catch {
    return false;
  }
}

async function updateEnquiry(submissionId: string, patch: Record<string, unknown>) {
  if (!SUPABASE_URL || !SERVICE_KEY) return false;
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/investor_enquiries?submission_id=eq.${submissionId}`, {
      method: "PATCH",
      headers: restHeaders,
      body: JSON.stringify(patch),
    });
    return res.ok;
  } catch {
    return false;
  }
}

async function notifyEnquiry(submissionId: string, details: Record<string, unknown>) {
  let sent = false;
  let reason: string | null = null;
  try {
    const delivery = await sendTemplateEmail("investor-enquiry", "contact@technophilesafrica.com", {
      idempotencyKey: `investor-enquiry-${submissionId}`,
      replyTo: String(details.email ?? ""),
      templateData: { ...details, summary: "Enquiry saved. AI recommendations are processed separately." },
    });
    sent = delivery.sent;
    if (!sent) reason = "Email delivery blocked for the owner's inbox.";
  } catch (e) {
    reason = (e as { code?: string }).code === "domain_not_verified"
      ? "The sender domain is not verified yet, so the email could not be sent."
      : "The enquiry email could not be sent.";
  }
  await updateEnquiry(submissionId, { enquiry_sent: sent, delivery_error: reason, updated_at: new Date().toISOString() });
  return { sent, reason };
}

// Only a verified, non-anonymous signed-in account may trigger AI processing.
async function hasSignedInUser(req: Request) {
  const auth = req.headers.get("Authorization") ?? "";
  if (!auth.startsWith("Bearer ") || !SUPABASE_URL) return false;
  try {
    const res = await fetch(`${SUPABASE_URL}/auth/v1/user`, {
      headers: { apikey: Deno.env.get("SUPABASE_ANON_KEY") ?? SERVICE_KEY, Authorization: auth },
    });
    if (!res.ok) return false;
    const user = await res.json();
    return typeof user?.id === "string" && user.is_anonymous !== true;
  } catch {
    return false;
  }
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: cors });
  try {
    if (req.method !== "POST") return json({ error: "Method not allowed." }, 405);
    if (!SUPABASE_URL || !SERVICE_KEY) return json({ error: "Enquiries are temporarily unavailable. Please try again shortly." }, 503);
    const { interests, investor, submissionId } = await req.json();
    const name = typeof investor?.name === "string" ? investor.name.trim() : "";
    const email = typeof investor?.email === "string" ? investor.email.trim() : "";
    const emailValid = email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!name || name.length > 120 || !emailValid || investor?.consent !== true || !/^[a-f0-9-]{36}$/.test(submissionId ?? "")) {
      return json({ error: "Enter your name and email and consent to sending your enquiry." }, 400);
    }
    if (investor?.website) return json({ error: "Invalid submission." }, 400);
    const limitResult = await consumeEnquiryLimit(req);
    if (limitResult === "limited") return json({ error: "Too many enquiries. Please try again in an hour." }, 429);
    if (limitResult !== "allowed") return json({ error: "Enquiries are temporarily unavailable. Please try again shortly." }, 503);
    if (typeof interests !== "string" || interests.trim().length < 10) {
      return json({ error: "Please describe your interests in a bit more detail." }, 400);
    }

    const saved = await saveEnquiry({
      submission_id: submissionId,
      name,
      email,
      organisation: String(investor.organisation ?? "").slice(0, 200),
      phone: String(investor.phone ?? "").slice(0, 60),
      interests: interests.slice(0, 2000),
    });
    if (!saved) return json({ error: "We could not record your enquiry. Please try again." }, 500);

    // Notify after every protected insert, before optional AI processing.
    // Replayed submission IDs return above and cannot trigger another email.
    const notification = await notifyEnquiry(submissionId, {
      name, email, interests: interests.slice(0, 2000),
      organisation: String(investor.organisation ?? "").slice(0, 200),
      phone: String(investor.phone ?? "").slice(0, 60),
    });

    // Signed-out visitors still email the owner; only AI recommendations require sign-in.
    if (!(await hasSignedInUser(req))) {
      return json({
        summary: null,
        recommendations: [],
        nextSteps: [],
        enquirySaved: true,
        enquirySent: notification.sent,
        deliveryError: notification.reason,
        aiSkipped: true,
      });
    }

    const apiKey = Deno.env.get("LOVABLE_API_KEY");
    if (!apiKey) return json({ error: "AI is not configured." }, 500);

    let runId: string | undefined;
    const provider = createOpenAI({
      baseURL: "https://ai.gateway.lovable.dev/v1",
      apiKey,
      headers: { "Lovable-API-Key": apiKey, "X-Lovable-AIG-SDK": "vercel-ai-sdk" },
      fetch: async (input, init) => {
        const h = new Headers(init?.headers);
        if (runId) h.set("X-Lovable-AIG-Run-ID", runId);
        const r = await fetch(input, { ...init, headers: h });
        runId ??= r.headers.get("X-Lovable-AIG-Run-ID") ?? undefined;
        if (!r.ok) {
          const text = await r.clone().text();
          throw Object.assign(new Error(text), { status: r.status });
        }
        return r;
      },
    });

    const result = streamText({
      model: provider.responses("openai/gpt-6-astra"),
      system: `You are an investment advisor for Technophiles Conglomerate, an African AI ecosystem. Seven pre-launch ventures and two separate group arms:\n${VERTICALS}\n
Given an investor's interests, reply ONLY with JSON (no markdown) of shape:
{"summary": string, "recommendations": [{"vertical": string, "fit": "High"|"Medium", "reason": string}], "nextSteps": [string]}
Recommend 1-3 of the seven pre-launch ventures using exact names above. Technophiles Advisory is an operating group arm and Fundi Africa Foundation is a planned group arm, not venture companies. Give 3-4 concrete next steps. Keep each reason under 40 words.`,
      prompt: interests.slice(0, 2000),
      abortSignal: req.signal,
      providerOptions: {
        openai: {
          store: false,
          forceReasoning: true,
          reasoningEffort: "low",
          reasoningSummary: "auto",
          include: ["reasoning.encrypted_content"],
        },
      },
    });

    let text: string;
    try {
      text = await result.text;
    } catch (e) {
      const status = (e as { status?: number })?.status ?? (e as { statusCode?: number })?.statusCode;
      if (status === 429) return json({ error: "Too many requests, please try again shortly." }, 429);
      if (status === 402) return json({ error: "AI credits are exhausted. Please add credits in workspace settings." }, 402);
      console.error("AI error", e);
      return json({ error: "The AI advisor is unavailable right now." }, status && status >= 400 ? status : 500);
    }
    const match = text.match(/\{[\s\S]*\}/);
    if (!match) return json({ error: "Could not read AI response." }, 502);
    const recommendation = JSON.parse(match[0]);
    await updateEnquiry(submissionId, {
      summary: typeof recommendation.summary === "string" ? recommendation.summary : null,
      recommendations: recommendation.recommendations ?? null,
      next_steps: recommendation.nextSteps ?? null,
      updated_at: new Date().toISOString(),
    });
    return json({ ...recommendation, enquirySaved: true, enquirySent: notification.sent, deliveryError: notification.reason });
  } catch (e) {
    console.error(e);
    return json({ error: "Unexpected error." }, 500);
  }
});
