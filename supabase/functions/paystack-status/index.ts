import { cors, json, paystackKey } from "../_shared/paystack.ts";

// Tells the site whether online checkout is switched on. Never reveals the key.
Deno.serve((req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  const enabled = Boolean(paystackKey());
  return json(enabled ? { enabled: true } : { enabled: false, reason: "provider_not_configured" });
});
