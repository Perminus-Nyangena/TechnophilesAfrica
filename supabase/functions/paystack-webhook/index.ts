import { cors, paystackKey, settlePayment } from "../_shared/paystack.ts";
import { connectedPaystackReady, isConnectedPaystackReference } from "../_shared/paystack-routing.ts";

async function hmacSha512Hex(key: string, message: string) {
  const k = await crypto.subtle.importKey("raw", new TextEncoder().encode(key), { name: "HMAC", hash: "SHA-512" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("HMAC", k, new TextEncoder().encode(message));
  return Array.from(new Uint8Array(sig)).map((b) => b.toString(16).padStart(2, "0")).join("");
}

function safeEqual(a: string, b: string) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return new Response("Method not allowed", { status: 405 });
  const raw = await req.text();
  if (raw.length > 65536) return new Response("Payload too large", { status: 413 });

  let event: { event?: string; data?: { reference?: string } };
  try { event = JSON.parse(raw); } catch { return new Response("Bad payload", { status: 400 }); }
  if (!event || typeof event !== "object") return new Response("Bad payload", { status: 400 });
  const reference = event.data?.reference;
  if (event.event !== "charge.success" || typeof reference !== "string" || !/^TCA-[A-Z0-9-]{6,40}$/.test(reference)) {
    return new Response("ok", { status: 200 });
  }
  if (isConnectedPaystackReference(reference)) {
    if (!connectedPaystackReady()) return new Response("Not configured", { status: 503 });
    // The connection never exposes the provider signing key, so the registered address carries a private key instead.
    const expected = Deno.env.get("PAYSTACK_WEBHOOK_TOKEN") ?? "";
    if (!expected) return new Response("Not configured", { status: 503 });
    if (!safeEqual(new URL(req.url).searchParams.get("key") ?? "", expected)) return new Response("Unauthorized", { status: 401 });
  } else {
    const key = paystackKey();
    if (!key) return new Response("Not configured", { status: 503 });
    const signature = (req.headers.get("x-paystack-signature") ?? "").toLowerCase();
    const expected = await hmacSha512Hex(key, raw);
    if (!signature || !safeEqual(signature, expected)) return new Response("Invalid signature", { status: 401 });
  }

  if (event.event === "charge.success") {
    try {
      await settlePayment(reference); // idempotent: repeated events change nothing once paid
    } catch (e) {
      console.error("webhook settle error:", e instanceof Error ? e.message : String(e));
      return new Response("Retry later", { status: 500 });
    }
  }
  return new Response("ok", { status: 200 });
});
