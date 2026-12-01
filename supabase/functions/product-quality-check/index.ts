import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { createClient } from "npm:@supabase/supabase-js@2";
import { imageSize } from "npm:image-size@2";
import { authenticatedUser } from "../_shared/require-user.ts";
import { runQualityRules } from "../_shared/product-quality-rules.ts";

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, "Content-Type": "application/json" } });

/** Free rule-based quality check (no paid AI): advisory only, the team makes the final decision. */
Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);

  const admin = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
  const user = await authenticatedUser(req, admin);
  if (!user) return json({ error: "Please sign in first." }, 401);

  let productId = "";
  try { productId = String((await req.json())?.productId ?? ""); } catch { /* handled below */ }
  if (!/^[0-9a-f-]{36}$/i.test(productId)) return json({ error: "Invalid product." }, 400);

  const { data: product } = await admin.from("seller_products").select("*").eq("id", productId).maybeSingle();
  if (!product) return json({ error: "Product not found." }, 404);
  const { data: owner } = await admin.from("user_roles").select("id").eq("user_id", user.id).eq("role", "owner").maybeSingle();
  if (product.seller_id !== user.id && !owner) return json({ error: "Not allowed." }, 403);

  let photo: { bytes: number; width?: number; height?: number } | null = null;
  const { data: file } = await admin.storage.from("seller-products").download(product.image_path);
  if (file) {
    const buf = new Uint8Array(await file.arrayBuffer());
    photo = { bytes: buf.byteLength };
    try { const s = imageSize(buf); photo.width = s.width; photo.height = s.height; } catch { /* unreadable */ }
  }

  const report = runQualityRules({ venture: product.venture, name: product.name, description: product.description, price: product.price, photo });
  await admin.from("seller_products").update({
    ai_status: "done", ai_score: report.score, ai_recommendation: report.recommendation,
    ai_summary: report.summary, ai_flags: report.flags, ai_checked_at: new Date().toISOString(),
  }).eq("id", productId);
  return json({ ok: true, score: report.score, recommendation: report.recommendation });
});
