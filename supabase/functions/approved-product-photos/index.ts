import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { createClient } from "npm:@supabase/supabase-js@2";

const headers = { ...corsHeaders, "Cache-Control": "no-store, max-age=0", "X-Content-Type-Options": "nosniff" };
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...headers, "Content-Type": "application/json" } });
const validId = (id: string) => /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id);

async function signingKey(secret: string) {
  return crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"]);
}
async function signature(id: string, expires: string, secret: string) {
  const bytes = await crypto.subtle.sign("HMAC", await signingKey(secret), new TextEncoder().encode(`product-photo:${id}:${expires}`));
  return Array.from(new Uint8Array(bytes), b => b.toString(16).padStart(2, "0")).join("");
}
async function validSignature(id: string, expires: string, token: string, secret: string) {
  if (!/^\d{10}$/.test(expires) || !/^[0-9a-f]{64}$/.test(token)) return false;
  const now = Math.floor(Date.now() / 1000);
  if (Number(expires) <= now || Number(expires) > now + 300) return false;
  const bytes = Uint8Array.from(token.match(/.{2}/g) ?? [], b => parseInt(b, 16));
  return crypto.subtle.verify("HMAC", await signingKey(secret), bytes, new TextEncoder().encode(`product-photo:${id}:${expires}`));
}

/** Signed links serve photos through a fresh approval check, never a reusable storage URL. */
Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers });
  if (req.method !== "POST" && req.method !== "GET") return json({ error: "Method not allowed" }, 405);
  const url = Deno.env.get("SUPABASE_URL");
  const secret = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!url || !secret) return json({ error: "Photos unavailable" }, 503);
  try {
    const admin = createClient(url, secret);
    if (req.method === "GET") {
      const params = new URL(req.url).searchParams;
      const id = params.get("id") ?? "";
      if (!validId(id) || !(await validSignature(id, params.get("expires") ?? "", params.get("token") ?? "", secret))) return json({ error: "Photo not found" }, 404);
      const { data: row, error } = await admin.from("seller_products").select("image_path").eq("id", id).eq("status", "approved").maybeSingle();
      if (error) return json({ error: "Photos unavailable" }, 503);
      if (!row) return json({ error: "Photo not found" }, 404);
      const { data: photo, error: downloadError } = await admin.storage.from("seller-products").download(row.image_path);
      if (downloadError || !photo) return json({ error: "Photo not found" }, 404);
      if (!/^image\/(jpeg|png|webp|gif|avif)$/.test(photo.type)) return json({ error: "Photo not found" }, 404);
      return new Response(photo, { headers: { ...headers, "Content-Type": photo.type } });
    }
    const body = await req.json().catch(() => null);
    const ids = Array.isArray(body?.ids) ? [...new Set(body.ids.filter((id: unknown): id is string => typeof id === "string" && validId(id)))].slice(0, 60) : [];
    if (!ids.length) return json({ urls: {} });
    const { data: rows, error } = await admin.from("seller_products").select("id").in("id", ids).eq("status", "approved");
    if (error) return json({ error: "Photos unavailable" }, 503);
    const urls: Record<string, string> = {};
    const expires = String(Math.floor(Date.now() / 1000) + 300);
    for (const row of rows ?? []) {
      const link = new URL(`${url}/functions/v1/approved-product-photos`);
      link.search = new URLSearchParams({ id: row.id, expires, token: await signature(row.id, expires, secret) }).toString();
      urls[row.id] = link.toString();
    }
    return json({ urls });
  } catch {
    return json({ error: "Photos unavailable" }, 503);
  }
});
