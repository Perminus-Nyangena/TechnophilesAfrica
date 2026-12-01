import { Link } from "react-router-dom";
import { advisory } from "@/data/groupSites";
import { armSites, ventureSites, type SiteEntry } from "@/lib/site-directory";
import WhatsAppButton from "@/components/WhatsAppButton";

function SiteTile({ site, featured = false }: { site: SiteEntry; featured?: boolean }) {
  return (
    <Link
      to={site.to}
      className={`group flex min-h-[4.5rem] items-center gap-3 rounded-xl border px-3 py-3 transition-colors hover:border-primary hover:bg-secondary ${
        featured ? "border-primary bg-primary/[0.06]" : "border-border bg-card"
      }`}
    >
      {site.logo && (
        <img src={site.logo} alt="" width={40} height={40} loading="lazy" className="size-10 shrink-0 rounded-lg bg-background object-contain p-1" />
      )}
      <span className="min-w-0 flex-1">
        <span className="block font-heading text-[0.95rem] font-semibold leading-tight text-foreground group-hover:text-primary">{site.name}</span>
        <span className="mt-0.5 block text-[0.75rem] leading-snug text-muted-foreground">{site.sector}</span>
        <span className={`mt-1 block font-mono text-[0.58rem] uppercase tracking-[0.1em] ${featured ? "text-primary" : "text-muted-foreground/80"}`}>{site.status}</span>
      </span>
      <span aria-hidden className="text-primary transition-transform group-hover:translate-x-0.5">→</span>
    </Link>
  );
}

export default function SectorDock() {
  return (
    <section id="explore-sites" aria-labelledby="explore-sites-title" className="px-[5vw] pb-16 lg:pb-24">
      {/* Advisory: the part of the group already working with clients */}
      <div className="mb-10 grid gap-5 rounded-2xl border border-primary bg-primary/[0.06] p-5 sm:p-7 lg:grid-cols-[1.3fr_1fr] lg:items-center">
        <div>
          <div className="mb-2 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-primary">{advisory.hero.eyebrow}</div>
          <h2 className="font-heading text-2xl font-bold leading-tight sm:text-3xl">Technophiles Advisory</h2>
          <p className="mt-2 max-w-[560px] text-[0.95rem] leading-relaxed text-foreground/70">{advisory.hero.lead}</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link to="/advisory" className="inline-flex min-h-11 items-center rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-gold-light">
              Visit Technophiles Advisory →
            </Link>
            <Link to="/advisory/engage" className="inline-flex min-h-11 items-center rounded-full border border-border bg-card px-5 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary">
              Start with a diagnostic
            </Link>
            <WhatsAppButton message="Hello Technophiles Advisory, I would like to discuss an advisory engagement." />
          </div>
        </div>
        <div>
          <div className="mb-2 text-xs font-semibold text-muted-foreground">All seven practices</div>
          <ul className="grid gap-2">
            {advisory.practices.map((p) => (
              <li key={p.slug}>
                <Link to={`/advisory/practices/${p.slug}`} className="flex items-center justify-between gap-3 rounded-lg border border-border bg-card px-3 py-2 text-[0.85rem] hover:border-primary hover:text-primary">
                  <span>{p.name}</span>
                  <span aria-hidden className="text-primary">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mb-5">
        <div className="mb-2 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-primary">Go straight to a site</div>
        <h2 id="explore-sites-title" className="font-heading text-2xl font-bold leading-tight sm:text-3xl">Every venture and arm, one tap away</h2>
      </div>

      <h3 className="mb-3 text-sm font-semibold text-muted-foreground">Seven ventures</h3>
      <ul className="mb-8 grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
        {ventureSites.map((s) => <li key={s.slug}><SiteTile site={s} /></li>)}
      </ul>

      <h3 className="mb-3 text-sm font-semibold text-muted-foreground">Three group arms</h3>
      <ul className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 md:grid-cols-3">
        {armSites.map((s) => <li key={s.slug}><SiteTile site={s} featured={s.slug === "advisory"} /></li>)}
      </ul>
    </section>
  );
}
