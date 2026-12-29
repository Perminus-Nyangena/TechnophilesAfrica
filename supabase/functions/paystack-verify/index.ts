import { cors, db, json, ownsPayment, paystackKey, settlePayment } from "../_shared/paystack.ts";
import { connectedPaystackReady } from "../_shared/paystack-routing.ts";
import { authenticatedUser } from "../_shared/require-user.ts";

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);
  if (!paystackKey() && !connectedPaystackReady()) return json({ error: "Online checkout is not open yet." }, 503);

  const body = await req.json().catch(() => null);
  const reference = String(body?.reference ?? "");
  if (!/^TCA-[A-Z0-9-]{6,40}$/.test(reference)) return json({ error: "Invalid reference" }, 400);

  const client = db();
  const user = await authenticatedUser(req, client);
  if (!user) return json({ error: "Please sign in with the account used at checkout." }, 401);

  try {
    // Same answer for unknown and other people's references, so neither can be probed.
    if (!(await ownsPayment(client, reference, user.id))) return json({ error: "Payment not found" }, 404);
    const result = await settlePayment(reference);
    if (!result.found) return json({ error: "Payment not found" }, 404);
    return json({ status: result.status, reference });
  } catch (e) {
    console.error("verify error:", e instanceof Error ? e.message : String(e));
    return json({ status: "pending", reference });
  }
});
