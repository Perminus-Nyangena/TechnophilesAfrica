// Exact project-owned origins only; paths, credentials and lookalike subdomains cannot broaden this list.
const APPROVED_ORIGINS = new Set([
  "https://technophilesafrica.com",
  "https://www.technophilesafrica.com",
  "https://technophilesafrica.lovable.app",
  "https://id-preview--c0faef41-37eb-41b1-a46f-2c6704cd53ec.lovable.app",
]);

export function paymentReturnUrl(value: unknown): string | null {
  if (value === undefined) return "https://technophilesafrica.com/payment/confirmation";
  if (typeof value !== "string") return null;
  try {
    const url = new URL(value);
    if (url.username || url.password || !APPROVED_ORIGINS.has(url.origin)) return null;
    return `${url.origin}/payment/confirmation`;
  } catch {
    return null;
  }
}