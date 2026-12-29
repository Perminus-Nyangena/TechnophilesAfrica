import { useEffect, type ReactNode } from "react";
import { getPortfolio } from '@/data/institutional';
import { useMetaSetter } from "@/components/PageMetaProvider";
import { Link, useLocation } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import officialLogoSrc from "@/assets/technophiles_official_logo.png";
const officialLogo = { url: officialLogoSrc };
import { ventureShared } from "@/data/ventures";

export function usePageMeta(title: string, description: string) {
  const setMeta = useMetaSetter();
  useEffect(() => { setMeta({title: title.replace(/\s*[—–|]\s*/g, ": "), description}); }, [title, description, setMeta]);
}

export function ScrollToTop() {
  const { pathname, search, hash, key } = useLocation();
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      let id = hash.slice(1);
      try { id = decodeURIComponent(id); } catch { /* Treat malformed fragments as literal IDs. */ }
      const target = id ? document.getElementById(id) : null;
      if (target) target.scrollIntoView({ block: "start", behavior: "instant" });
      else window.scrollTo(0, 0);
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname, search, hash, key]);
  return null;
}

export function ParentStrip({ text, back }: { text: string; back: string }) {
  return (
    <div className="bg-foreground text-background">
      <div className="mx-auto max-w-6xl px-4 py-2 flex items-center justify-between gap-3 text-[0.75rem]">
        <span className="flex items-center gap-2 min-w-0">
          <span className="logo-plate shrink-0">
            <img src={officialLogo.url} alt="Technophiles Conglomerate Africa" width={1089} height={300} className="w-[84px] h-auto" />
          </span>
          <span className="truncate hidden sm:inline">{text}</span>
        </span>
        <Link to="/" className="font-semibold underline underline-offset-4 shrink-0">{back}</Link>
      </div>
    </div>
  );
}

/** One-tap route to the group arm already working with clients, shown in every venture header. */
export function AdvisoryHeaderLink() {
  return (
    <Link
      to="/advisory"
      aria-label="Technophiles Advisory, operating since July 2024"
      className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full border border-primary px-2 py-1.5 min-[360px]:px-2.5 text-[0.68rem] font-semibold uppercase tracking-[0.06em] text-primary transition-colors hover:bg-secondary sm:px-4 sm:py-2 sm:text-[0.72rem]"
    >
      <span className="hidden sm:inline">Technophiles </span>Advisory
      <span aria-hidden className="hidden min-[360px]:inline">→</span>
    </Link>
  );
}

/** Reads the server's own reason from a failed function call, if it gave one. */
export async function serverReason(error: unknown): Promise<string | undefined> {
  const context = (error as { context?: Response } | null)?.context;
  if (!context || typeof context.json !== "function") return undefined;
  const body = await context.clone().json().catch(() => null);
  return typeof body?.error === "string" && body.error ? body.error : undefined;
}

export async function submitEnquiry(payload: Record<string, unknown>): Promise<{ ok: boolean; reason?: string }> {
  try {
    const { data, error } = await supabase.functions.invoke("venture-enquiry", { body: payload });
    if (!error && Boolean((data as { ok?: boolean } | null)?.ok)) return { ok: true };
    return { ok: false, reason: (await serverReason(error)) ?? ((data as { error?: unknown } | null)?.error as string | undefined) };
  } catch {
    return { ok: false };
  }
}

export const inputCls =
  "w-full rounded-lg border border-input bg-card px-3.5 py-3 text-[0.95rem] text-foreground outline-none focus:border-ring focus:ring-2 focus:ring-ring/30";

export function Field({ label, required, children }: { label: string; required?: boolean; children: ReactNode }) {
  return (
    <label className="block">
      <span className="block text-[0.85rem] font-semibold mb-1.5">{label}{required && <span aria-hidden> *</span>}</span>
      {children}
    </label>
  );
}

/** Hidden field that only bots fill in. */
export function Honeypot({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
      <label>Website<input tabIndex={-1} autoComplete="off" value={value} onChange={(e) => onChange(e.target.value)} /></label>
    </div>
  );
}

export const contactEmail = ventureShared.contactEmail;

/** Every venture and group arm, so each site links to the whole ecosystem from one place. */
export const ECOSYSTEM_LINKS: { slug: string; name: string; to: string }[] = [
  { slug: "agroevolution", name: "AgroEvolution", to: "/agroevolution" },
  { slug: "real-artisan", name: "Real Artisan", to: "/real-artisan" },
  { slug: "ecocircular", name: "EcoCircular", to: "/ecocircular" },
  { slug: "sherise", name: "SheRise", to: "/sherise" },
  { slug: "healthconnect", name: "HealthConnect", to: "/healthconnect" },
  { slug: "fin-clean-tech", name: "Fin Clean Tech", to: "/fin-clean-tech" },
  { slug: "prime-sustainable", name: "Prime Sustainable", to: "/prime-sustainable" },
  { slug: "group", name: "The Group", to: "/group" },
  { slug: "advisory", name: "Technophiles Advisory", to: "/advisory" },
  { slug: "fundi-africa-foundation", name: "Fundi Africa Foundation", to: "/fundi-africa-foundation" },
  { slug: "youthrise", name: "YouthRise", to: "/youthrise" },
];

/** Cross-links to the rest of the ecosystem; shown on every venture and arm page. */
export function EcosystemLinks({ current, kind = 'venture' }: { current: string; kind?: 'venture' | 'arm' }) {
  const others = ECOSYSTEM_LINKS.filter((l) => l.slug !== current);
  return (
    <section aria-label="The Technophiles ecosystem" className="border-t border-border bg-secondary/40">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <h2 className="font-heading font-extrabold text-[1.15rem] mb-2">Focused companies, clear responsibilities</h2>
        <p className="text-muted-foreground text-[0.9rem] max-w-2xl mb-5">
          Each company has its own role, its own lead and its own next gate. The impact arms are funded and governed separately.
        </p>
        <ul className="flex flex-wrap gap-2">
          {others.map((l) => (
            <li key={l.slug}>
              <Link to={l.to} className="inline-block rounded-full border border-border bg-card px-4 py-2 text-[0.85rem] font-semibold hover:border-primary hover:text-primary transition-colors">
                {l.name}{getPortfolio(l.slug) && <span className="block text-xs font-normal text-muted-foreground mt-1">{getPortfolio(l.slug)!.role}</span>}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
