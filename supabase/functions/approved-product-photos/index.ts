import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { createClient } from "npm:@supabase/supabase-js@2";

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, "Content-Type": "application/json" } });

/** Issues 5-minute photo links (so unpublishing revokes access quickly) only for products the team has approved; the bucket itself stays private. */
Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);
  let ids: string[] = [];
  try { ids = ((await req.json())?.ids ?? []).map(String); } catch { /* handled below */ }
  ids = [...new Set(ids)].filter((id) => /^[0-9a-f-]{36}$/i.test(id)).slice(0, 60);
  if (!ids.length) return json({ urls: {} });
  const admin = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
  const { data: rows } = await admin.from("seller_products").select("id,image_path").in("id", ids).eq("status", "approved");
  if (!rows?.length) return json({ urls: {} });
  const { data: signed } = await admin.storage.from("seller-products").createSignedUrls(rows.map((r) => r.image_path), 300);
  const urls: Record<string, string> = {};
  rows.forEach((r, i) => { if (signed?.[i]?.signedUrl) urls[r.id] = signed[i].signedUrl; });
  return json({ urls });
});
