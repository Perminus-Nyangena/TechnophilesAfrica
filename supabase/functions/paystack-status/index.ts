import { cors, json } from "../_shared/paystack.ts";
import { connectedPaystackReady } from "../_shared/paystack-routing.ts";

// Tells the site whether online checkout is switched on. Never reveals the key.
Deno.serve((req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  const enabled = connectedPaystackReady();
  return json(enabled ? { enabled: true } : { enabled: false, reason: "provider_not_configured" });
});
