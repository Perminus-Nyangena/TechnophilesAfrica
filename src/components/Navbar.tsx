import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Link, useLocation, useNavigate } from "react-router-dom";
import officialLogoSrc from "@/assets/technophiles_official_logo.png";
import { goToDemo } from "@/components/EcosystemSection";
import { armSites, ventureSites, type SiteEntry } from "@/lib/site-directory";

const officialLogo = { url: officialLogoSrc };

const navLinks = [
  { label: "Dashboard", href: "#dashboard" },
  { label: "Problem", href: "#problem" },
  { label: "Ecosystem", href: "#ecosystem" },
  { label: "Marketplace", href: "#marketplace" },
  { label: "Payments", href: "#payments" },
  { label: "Invest", href: "#investor" },
  { label: "AI Advisor", href: "#advisor" },
  { label: "Team", href: "#leadership" },
  { label: "Contact", href: "#contact" },
];

function MenuSite({ site, onPick, compact = false }: { site: SiteEntry; onPick: () => void; compact?: boolean }) {
  return (
    <Link
      to={site.to}
      onClick={onPick}
      className={`flex items-center gap-2.5 rounded-lg border border-transparent px-2.5 py-2 hover:border-border hover:bg-secondary ${compact ? "" : "min-h-12"}`}
    >
      {site.logo && <img src={site.logo} alt="" width={32} height={32} className="size-8 shrink-0 rounded-md bg-background object-contain p-0.5" />}
      <span className="min-w-0">
        <span className="block text-[0.85rem] font-semibold leading-tight text-foreground">{site.name}</span>
        <span className="block text-[0.7rem] leading-snug text-muted-foreground">{site.sector}</span>
      </span>
    </Link>
  );
}

export default function Navbar() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [sitesOpen, setSitesOpen] = useState(false);
  const sitesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!sitesOpen) return;
    const onDown = (e: MouseEvent) => { if (!sitesRef.current?.contains(e.target as Node)) setSitesOpen(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setSitesOpen(false); };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("mousedown", onDown); document.removeEventListener("keydown", onKey); };
  }, [sitesOpen]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const closeAll = () => { setMenuOpen(false); setSitesOpen(false); };

  const handleNav = (href: string) => {
    setMenuOpen(false);
    if (pathname !== "/") { navigate(`/${href}`); return; }
    if (href.startsWith("#demo-")) {
      goToDemo(href.slice(1));
      return;
    }
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) {
      const navHeight = document.querySelector("nav")?.getBoundingClientRect().height ?? 90;
      window.scrollTo({ top: window.scrollY + el.getBoundingClientRect().top - navHeight - 16, behavior: "smooth" });
    }
  };

  return (
    <>
      <nav
        aria-label="Main navigation"
        className={`fixed left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "top-0 px-0" : "top-8 px-[4vw]"
        }`}
      >
        <div
          className={`flex items-center justify-between gap-3 px-5 py-3.5 transition-all duration-300 ${
            scrolled
              ? "bg-darker/85 backdrop-blur-xl border-b border-border"
              : "bg-card/85 backdrop-blur-xl border border-border"
          }`}
        >
          <a
            href="#"
            className="flex shrink-0 items-center gap-1.5"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            <span className="logo-plate">
              <img src={officialLogo.url} alt="Technophiles Conglomerate Africa" width={1089} height={300} className="w-[158px] sm:w-[186px] h-auto" />
            </span>
          </a>

          {/* Desktop: ventures and arms first */}
          <div className="hidden lg:flex items-center gap-1.5">
            <div ref={sitesRef} className="relative">
              <button
                type="button"
                aria-expanded={sitesOpen}
                aria-controls="sites-menu"
                onClick={() => setSitesOpen((o) => !o)}
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-primary px-4 py-2 font-body text-[0.72rem] font-semibold uppercase tracking-[0.06em] text-primary hover:bg-secondary"
              >
                Ventures &amp; Arms
                <span aria-hidden className={`transition-transform ${sitesOpen ? "rotate-180" : ""}`}>▾</span>
              </button>
              {sitesOpen && (
                <div id="sites-menu" className="absolute left-0 top-full pt-2">
                  <div className="grid w-[min(640px,calc(100vw-4rem))] grid-cols-2 gap-5 rounded-2xl border border-border bg-card p-4 shadow-lg">
                    <div>
                      <div className="mb-1 px-2.5 text-xs font-semibold text-primary">Seven ventures</div>
                      <ul>{ventureSites.map((s) => <li key={s.slug}><MenuSite site={s} onPick={closeAll} compact /></li>)}</ul>
                    </div>
                    <div>
                      <div className="mb-1 px-2.5 text-xs font-semibold text-primary">Three group arms</div>
                      <ul>{armSites.map((s) => <li key={s.slug}><MenuSite site={s} onPick={closeAll} compact /></li>)}</ul>
                      <div className="mt-4 border-t border-border pt-3 px-2.5 grid gap-2 text-[0.85rem]">
                        <Link to="/group" onClick={closeAll} className="font-semibold hover:text-primary">The Group →</Link>
                        <Link to="/shop" onClick={closeAll} className="font-semibold hover:text-primary">Shop →</Link>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
            <Link
              to="/advisory"
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-secondary px-4 py-2 font-body text-[0.72rem] font-semibold uppercase tracking-[0.06em] text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              Advisory
            </Link>
          </div>

          {/* Desktop page links */}
          <ul className="hidden 2xl:flex gap-3.5 list-none">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Button variant="ghost"
                  onClick={() => handleNav(l.href)}
                  className="h-auto whitespace-nowrap p-0 font-body text-[0.7rem] uppercase text-muted-foreground hover:bg-transparent hover:text-primary transition-colors"
                >
                  {l.label}
                </Button>
              </li>
            ))}
          </ul>

          <div className="hidden lg:flex items-center gap-2">
            <Link
              to="/shop"
              className="font-body text-[0.68rem] tracking-[0.1em] uppercase text-primary px-2 py-2.5 hover:text-gold-light transition-colors"
            >
              Shop
            </Link>
            <button
              onClick={() => handleNav("#contact")}
              className="whitespace-nowrap font-body text-[0.68rem] tracking-[0.1em] uppercase bg-primary text-primary-foreground px-5 py-2.5 font-medium hover:bg-primary/90 hover:-translate-y-px transition-all"
            >
              Partner With Us
            </button>
            <button
              className="2xl:hidden flex flex-col gap-[5px] p-1 ml-1"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Open full menu"
            >
              <span className="block w-5 h-0.5 bg-foreground" />
              <span className="block w-5 h-0.5 bg-foreground" />
              <span className="block w-5 h-0.5 bg-foreground" />
            </button>
          </div>

          {/* Phone burger */}
          <button
            className="lg:hidden flex flex-col gap-[5px] p-1"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span className={`block w-5 h-0.5 bg-foreground transition-all ${menuOpen ? "rotate-45 translate-y-[7px]" : ""}`} />
            <span className={`block w-5 h-0.5 bg-foreground transition-all ${menuOpen ? "opacity-0" : ""}`} />
            <span className={`block w-5 h-0.5 bg-foreground transition-all ${menuOpen ? "-rotate-45 -translate-y-[7px]" : ""}`} />
          </button>
        </div>
      </nav>

      {/* Full menu: ventures and arms at the top */}
      {menuOpen && (
        <div role="dialog" aria-modal="true" aria-label="Menu" className="fixed inset-0 z-[999] overflow-y-auto bg-background 2xl:hidden">
          <div className="sticky top-0 z-10 flex items-center justify-between border-b border-border bg-background/95 px-5 py-4 backdrop-blur">
            <span className="font-mono text-[0.65rem] uppercase tracking-[0.14em] text-primary">Menu</span>
            <button className="text-2xl leading-none text-foreground" aria-label="Close menu" onClick={() => setMenuOpen(false)}>✕</button>
          </div>
          <div className="mx-auto max-w-3xl px-5 pb-12 pt-5">
            <Link
              to="/advisory"
              onClick={closeAll}
              className="mb-6 flex items-center justify-between gap-3 rounded-xl border border-primary bg-primary/[0.06] px-4 py-3"
            >
              <span>
                <span className="block font-heading text-lg font-bold leading-tight">Technophiles Advisory</span>
                <span className="block text-[0.8rem] text-muted-foreground">Operating since July 2024 · working with clients</span>
              </span>
              <span aria-hidden className="text-primary text-xl">→</span>
            </Link>

            <div className="mb-2 text-sm font-semibold text-primary">Seven ventures</div>
            <ul className="mb-6 grid grid-cols-1 gap-1 min-[400px]:grid-cols-2">
              {ventureSites.map((s) => <li key={s.slug}><MenuSite site={s} onPick={closeAll} /></li>)}
            </ul>

            <div className="mb-2 text-sm font-semibold text-primary">Three group arms</div>
            <ul className="mb-6 grid grid-cols-1 gap-1 min-[400px]:grid-cols-2">
              {armSites.map((s) => <li key={s.slug}><MenuSite site={s} onPick={closeAll} /></li>)}
            </ul>

            <div className="mb-6 flex flex-wrap gap-2">
              <Link to="/group" onClick={closeAll} className="rounded-full border border-border px-4 py-2 text-sm font-semibold hover:text-primary">The Group</Link>
              <Link to="/shop" onClick={closeAll} className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">Shop</Link>
              <button onClick={() => handleNav("#contact")} className="rounded-full border border-primary px-4 py-2 text-sm font-semibold text-primary">Partner With Us</button>
            </div>

            <div className="border-t border-border pt-4">
              <div className="mb-2 text-sm font-semibold text-muted-foreground">On the home page</div>
              <div className="flex flex-wrap gap-2">
                {navLinks.map((l) => (
                  <button key={l.href} onClick={() => handleNav(l.href)} className="rounded-lg border border-border px-3 py-2 text-sm hover:text-primary">
                    {l.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
