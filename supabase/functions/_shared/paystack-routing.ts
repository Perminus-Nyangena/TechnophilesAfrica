/** Server-issued prefixes retain the account route for every saved payment reference. */
export const CONNECTED_PAYSTACK_PREFIX = "TCA-PC-";

export const isConnectedPaystackReference = (reference: string) => reference.startsWith(CONNECTED_PAYSTACK_PREFIX);

export const connectedPaystackReady = () => Boolean(Deno.env.get("LOVABLE_API_KEY") && Deno.env.get("PAYSTACK_CONNECTION_KEY"));

export function connectedPaystackRequest(path: string, body?: Record<string, unknown>): Promise<Response> {
  const apiKey = Deno.env.get("LOVABLE_API_KEY");
  const connectionKey = Deno.env.get("PAYSTACK_CONNECTION_KEY");
  if (!apiKey || !connectionKey) throw new Error("Paystack connection is not configured");
  return fetch(`https://connector-gateway.lovable.dev/paystack/${path}`, {
    method: body ? "POST" : "GET",
    headers: { Authorization: `Bearer ${apiKey}`, "X-Connection-Api-Key": connectionKey, "Content-Type": "application/json" },
    ...(body ? { body: JSON.stringify(body) } : {}),
  });
}