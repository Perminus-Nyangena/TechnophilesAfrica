export type LimitResult = "allowed" | "limited" | "unavailable";
declare const Deno: { env: { get: (name: string) => string | undefined } };

export async function hashIdentity(value: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2, "0")).join("");
}

/** Server-validated account for the caller's own session; signed-out or unverifiable callers return null. */
async function verifiedAccountId(req: Request, url: string, key: string): Promise<string | null> {
  const token = req.headers.get("authorization")?.match(/^Bearer\s+(\S+)$/i)?.[1];
  if (!token) return null;
  try {
    const res = await fetch(`${url}/auth/v1/user`, { headers: { apikey: key, Authorization: `Bearer ${token}` } });
    if (!res.ok) return null;
    const user = await res.json();
    return typeof user?.id === "string" && user.id && user.is_anonymous !== true ? user.id : null;
  } catch {
    return null;
  }
}

/** The network edge sets cf-connecting-ip itself and refuses requests that supply one; forwarded lists are caller influenced. */
function connectionAddress(req: Request): string | undefined {
  return req.headers.get("cf-connecting-ip")?.trim() || undefined;
}

/**
 * One atomic database operation across workers, shared by every enquiry endpoint.
 * Signed-in callers are counted against their own verified account; signed-out callers
 * against their connection. A typed email is never used, so nobody can use up another
 * person's limit by entering their address.
 */
export async function consumeEnquiryLimit(req: Request): Promise<LimitResult> {
  const url = Deno.env.get("SUPABASE_URL");
  const key = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!url || !key) return "unavailable";
  try {
    const accountId = await verifiedAccountId(req, url, key);
    const ip = connectionAddress(req);
    const identity = accountId ? `account:${accountId}` : `ip:${ip || "unknown"}`;
    const keys = [await hashIdentity(identity)];
    const res = await fetch(`${url}/rest/v1/rpc/consume_enquiry_limits`, {
      method: "POST",
      headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ p_keys: keys }),
    });
    if (!res.ok) {
      console.error("Shared enquiry limit failed", res.status, await res.text());
      return "unavailable";
    }
    const allowed = await res.json();
    return allowed === true ? "allowed" : allowed === false ? "limited" : "unavailable";
  } catch {
    return "unavailable";
  }
}

/** Compatibility for already published forms without IDs; identical payload retries stay insert-only. */
export async function enquirySubmissionId(body: Record<string, unknown>): Promise<string | null> {
  if (body.submissionId !== undefined) {
    return typeof body.submissionId === "string" && /^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i.test(body.submissionId)
      ? body.submissionId.toLowerCase() : null;
  }
  const canonical = Object.fromEntries(Object.keys(body).sort().map(key => [key, body[key]]));
  const hash = await hashIdentity(`legacy-venture:${JSON.stringify(canonical)}`);
  return `${hash.slice(0, 8)}-${hash.slice(8, 12)}-${hash.slice(12, 16)}-${hash.slice(16, 20)}-${hash.slice(20, 32)}`;
}