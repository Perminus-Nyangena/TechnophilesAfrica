// Free, rule-based product checks (no paid AI). Mirrored in src/lib/product-quality-rules.ts; a test keeps them identical.
export type QualityFlag = { type: "photo_quality" | "supplier_or_badge" | "description" | "price" | "safety"; severity: "low" | "medium" | "high"; detail: string };
export interface QualityInput { venture: string; name: string; description: string; price: number; photo: { bytes: number; width?: number; height?: number } | null }

const SUPPLIER_WORDS = ["ltd", "limited", "enterprises", "company", "workshop", "co-op", "cooperative", "sacco", "jumia", "kilimall", "etsy", "amazon", "alibaba", "shopify", "ebay", "kitengela", "verified seller", "official store", "trademark", "®", "™", "www.", "http", ".com", ".co.ke"];
const BANNED_WORDS = ["prescription", "antibiotic", "tramadol", "codeine", "diazepam", "steroid", "injection", "syringe", "gun", "firearm", "ammunition", "ivory", "rhino horn", "pangolin", "bushmeat", "leopard skin", "counterfeit", "replica", "fake", "bhang", "cannabis", "miraa", "refilled cylinder", "unbranded gas", "pesticide banned"];
const PRICE_RANGES: Record<string, [number, number]> = {
  "real-artisan": [200, 300000], agroevolution: [100, 200000], sherise: [100, 200000], "fin-clean-tech": [300, 500000], healthconnect: [100, 100000],
};

const hasWord = (text: string, word: string) => {
  const w = word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return /^[a-z]/i.test(word) ? new RegExp(`\\b${w}\\b`, "i").test(text) : text.toLowerCase().includes(word.toLowerCase());
};

export function runQualityRules(input: QualityInput) {
  const flags: QualityFlag[] = [];
  const text = `${input.name} ${input.description}`;
  const p = input.photo;
  if (!p) flags.push({ type: "photo_quality", severity: "high", detail: "Photo could not be read." });
  else {
    const shortSide = p.width && p.height ? Math.min(p.width, p.height) : 0;
    if (!shortSide) flags.push({ type: "photo_quality", severity: "medium", detail: "Photo size could not be read." });
    else if (shortSide < 500) flags.push({ type: "photo_quality", severity: "high", detail: `Photo is too small (${p.width}×${p.height}); use at least 800 px.` });
    else if (shortSide < 800) flags.push({ type: "photo_quality", severity: "medium", detail: `Photo is low resolution (${p.width}×${p.height}); 800 px or more is better.` });
    if (p.bytes < 30_000) flags.push({ type: "photo_quality", severity: "medium", detail: "Photo file is very small, so it may look blurry." });
    if (p.width && p.height && Math.max(p.width, p.height) / Math.min(p.width, p.height) > 2.5) flags.push({ type: "photo_quality", severity: "low", detail: "Photo is very stretched; a square or 4:3 photo looks best." });
  }
  for (const w of SUPPLIER_WORDS) if (hasWord(text, w)) flags.push({ type: "supplier_or_badge", severity: "medium", detail: `Contains "${w}". Use product and material names only.` });
  for (const w of BANNED_WORDS) if (hasWord(text, w)) flags.push({ type: "safety", severity: "high", detail: `Mentions "${w}", which may be unsafe or not allowed.` });
  if (/\btest\b/i.test(input.name)) flags.push({ type: "description", severity: "low", detail: "Remove placeholder words like \"test\" from the name." });
  if (input.description.trim().split(/\s+/).length < 8) flags.push({ type: "description", severity: "medium", detail: "Description is short; add materials, size and use." });
  const letters = input.name.replace(/[^a-z]/gi, "");
  if (letters.length > 5 && letters === letters.toUpperCase()) flags.push({ type: "description", severity: "low", detail: "Avoid writing the name in capitals." });
  if (/(\+?254|0)[17]\d{8}|@[a-z0-9-]+\.[a-z]/i.test(input.description)) flags.push({ type: "description", severity: "medium", detail: "Remove phone numbers or emails from the description." });
  const [lo, hi] = PRICE_RANGES[input.venture] ?? [100, 1_000_000];
  if (input.price < lo || input.price > hi) flags.push({ type: "price", severity: "medium", detail: `KES ${input.price} is outside the usual range (KES ${lo}–${hi}) for this venture.` });

  const penalty = flags.reduce((n, f) => n + (f.severity === "high" ? 35 : f.severity === "medium" ? 15 : 5), 0);
  const score = Math.max(0, 100 - penalty);
  const recommendation = flags.some((f) => f.type === "safety") ? "reject" : score >= 80 ? "approve" : "needs_changes";
  const summary = flags.length ? `Automatic checks found ${flags.length} item${flags.length > 1 ? "s" : ""} to review.` : "Automatic checks found no issues. Please still look at the photo before approving.";
  return { score, recommendation, summary, flags };
}
