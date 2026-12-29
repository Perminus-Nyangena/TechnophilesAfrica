import { useState, type FormEvent } from "react";
import ApprovedProducts from "@/components/ApprovedProducts";
import RealArtisanProductCatalogue from "@/components/RealArtisanProductCatalogue";
import { Link, NavLink, Outlet, useParams, useSearchParams } from "react-router-dom";
import { Menu, X, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import iconSrc from "@/assets/real-artisan/icon-160.webp";
const icon = { url: iconSrc };
import emblemSrc from "@/assets/real-artisan/emblem-512.webp";
const emblem = { url: emblemSrc };
import monogramSrc from "@/assets/real-artisan/monogram-512.webp";
const monogram = { url: monogramSrc };
import {
  RA, homePage, craftsPage, departmentPage, departments, buyersPage, artisansPage, impactPage, enquirePage, artisticInnovation,
} from "@/data/realArtisan";
import { AdvisoryHeaderLink, EcosystemLinks, Field, Honeypot, ParentStrip, ScrollToTop, inputCls, submitEnquiry, usePageMeta } from "@/components/subsite/shared";
import { raPlatform, raNav } from '@/data/realArtisanPlatform';
import { ExportManufacturing, WhyUs } from '@/components/subsite/VentureSections';
import { Cards as PlatformCards, StatusNote } from '@/components/group/presentation';
import cAllBags from "@/assets/real-artisan/categories/all-bags.webp";
import cToteBags from "@/assets/real-artisan/categories/tote-bags.webp";
import cLeatherBags from "@/assets/real-artisan/categories/leather-bags.webp";
import cJewellery from "@/assets/real-artisan/categories/jewellery.webp";
import cBeadwork from "@/assets/real-artisan/categories/beadwork.webp";
import cBasketry from "@/assets/real-artisan/categories/basketry.webp";
import cRecycledGlass from "@/assets/real-artisan/categories/recycled-glass.webp";
import cSoapstone from "@/assets/real-artisan/categories/soapstone.webp";
import cWoodCarving from "@/assets/real-artisan/categories/wood-carving.webp";
import cTextiles from "@/assets/real-artisan/categories/textiles.webp";
import cCeramics from "@/assets/real-artisan/categories/ceramics.webp";
import cLeathercraft from "@/assets/real-artisan/categories/leathercraft.webp";
import cMetalBrass from "@/assets/real-artisan/categories/metal-brass.webp";

const categoryPhotos = [
  { src: cAllBags, caption: "Bags" },
  { src: cToteBags, caption: "Tote bags" },
  { src: cLeatherBags, caption: "Leather bags" },
  { src: cJewellery, caption: "Jewellery" },
  { src: cBeadwork, caption: "Beadwork" },
  { src: cBasketry, caption: "Basketry" },
  { src: cRecycledGlass, caption: "Recycled glass" },
  { src: cSoapstone, caption: "Soapstone" },
  { src: cWoodCarving, caption: "Wood carving" },
  { src: cTextiles, caption: "Textiles and weaving" },
  { src: cCeramics, caption: "Pottery and ceramics" },
  { src: cLeathercraft, caption: "Leathercraft" },
  { src: cMetalBrass, caption: "Recycled metal and brass" },
];

const craftPhotos: Record<string, { src: string; caption: string }> = {
  jewellery: { src: cJewellery, caption: "Jewellery" },
  beadwork: { src: cBeadwork, caption: "Beadwork" },
  'wood-craft': { src: cWoodCarving, caption: "Wood carving" },
  'stone-and-soapstone': { src: cSoapstone, caption: "Soapstone" },
  'baskets-and-natural-fibre': { src: cBasketry, caption: "Basketry" },
  textiles: { src: cTextiles, caption: "Textiles and weaving" },
  leather: { src: cLeathercraft, caption: "Leathercraft" },
  'pottery-and-ceramics': { src: cCeramics, caption: "Pottery and ceramics" },
  glass: { src: cRecycledGlass, caption: "Recycled glass" },
  metal: { src: cMetalBrass, caption: "Recycled metal and brass" },
};

const H = "ra-heading";
const btn = "rounded-full";

function Cards({ items, numbered }: { items: { title: string; text: string }[]; numbered?: boolean }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((it, i) => (
        <div key={it.title} className="rounded-2xl border border-border bg-card p-5">
          {numbered && <div className={`${H} text-[1.6rem] text-primary leading-none mb-2`}>{i + 1}</div>}
          <h3 className={`${H} text-[1.35rem] mb-1.5`}>{it.title}</h3>
          <p className="text-muted-foreground leading-relaxed">{it.text}</p>
        </div>
      ))}
    </div>
  );
}

function Checklist({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((t) => (
        <li key={t} className="flex gap-3"><Check className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden /><span>{t}</span></li>
      ))}
    </ul>
  );
}

function DeptCard({ d }: { d: (typeof departments)[number] }) {
  return (
    <Link to={`/real-artisan/crafts/${d.slug}`} className="block rounded-2xl border border-border bg-card p-5 hover:border-primary transition-colors">
      <div className="text-[0.75rem] font-bold text-muted-foreground mb-1">{String(d.number).padStart(2, "0")}</div>
      <h3 className={`${H} text-[1.3rem] text-primary mb-1`}>{d.name}</h3>
      <p className="text-muted-foreground text-[0.92rem]">{d.tagline}</p>
    </Link>
  );
}

function ArtisticInnovation() {
  return (
    <section className="py-12 border-t border-border" aria-labelledby="ra-artistic-innovation">
      <h2 id="ra-artistic-innovation" className={`${H} text-[1.9rem] sm:text-[2.3rem] leading-tight mb-4`}>{artisticInnovation.title}</h2>
      <p className="text-muted-foreground max-w-2xl mb-6">{artisticInnovation.text}</p>
      <div className="grid gap-4 sm:grid-cols-2">
        {artisticInnovation.items.map((it) => (
          <div key={it.title} className="rounded-2xl border border-border bg-card p-5">
            <h3 className={`${H} text-[1.35rem] mb-1.5`}>{it.title}</h3>
            <p className="text-muted-foreground leading-relaxed">{it.text}</p>
          </div>
        ))}
      </div>
      <p className="text-sm text-muted-foreground mt-6 max-w-2xl">{artisticInnovation.note}</p>
    </section>
  );
}

const Title = ({ children }: { children: React.ReactNode }) => (
  <h1 className={`${H} text-[2.4rem] sm:text-[3.4rem] leading-[1.05] mb-4`}>{children}</h1>
);
const H2 = ({ children }: { children: React.ReactNode }) => (
  <h2 className={`${H} text-[1.9rem] sm:text-[2.3rem] leading-tight mb-4`}>{children}</h2>
);

export function RealArtisanLayout() {
  const [open, setOpen] = useState(false);
  const link = ({ isActive }: { isActive: boolean }) =>
    `px-3 py-2 rounded-full text-[0.92rem] font-semibold transition-colors ${isActive ? "bg-primary text-primary-foreground" : "hover:bg-muted"}`;
  return (
    <div className="ra-theme min-h-screen">
      <ScrollToTop />
      <ParentStrip text={RA.parentStrip} back={RA.backToParent} />
      <header className="sticky top-0 z-40 bg-background/95 backdrop-blur border-b border-border">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between gap-2">
          <Link to="/real-artisan" className="min-w-0 flex items-center gap-2 sm:gap-2.5">
            <img src={icon.url} alt="Real Artisan" width={44} height={44} className="w-10 h-10 sm:w-11 sm:h-11 shrink-0 rounded-full bg-card" />
            <span>
              <span className={`${H} block text-[1.3rem] sm:text-[1.5rem] leading-none text-primary`}>{RA.name}</span>
              <span className="block text-[0.72rem] text-muted-foreground">{RA.byline}</span>
            </span>
          </Link>
          <div className="flex items-center gap-1 sm:gap-2">
            <nav className="hidden lg:flex gap-1">
              {[...RA.nav.filter(n => n.to !== raNav.investors.to).slice(0,-1), raNav.investors, RA.nav[RA.nav.length-1]].map((n) => <NavLink key={n.to} to={n.to} end={n.to === "/real-artisan"} className={link}>{n.label}</NavLink>)}
            </nav>
            <AdvisoryHeaderLink />
            <button className="lg:hidden p-2" aria-label="Menu" onClick={() => setOpen(!open)}>
              {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
        {open && (
          <nav className="lg:hidden border-t border-border px-4 py-3 flex flex-col gap-1">
            <Link to="/advisory" onClick={() => setOpen(false)} className="mb-1 flex items-center justify-between gap-3 rounded-xl border border-primary bg-primary/[0.06] px-4 py-3">
              <span>
                <span className="block font-heading text-lg font-bold leading-tight">Technophiles Advisory</span>
                <span className="block text-[0.8rem] text-muted-foreground">Operating since July 2024 · working with clients</span>
              </span>
              <span aria-hidden className="text-primary text-xl">→</span>
            </Link>
            {[...RA.nav.filter(n => n.to !== raNav.investors.to).slice(0,-1), raNav.investors, RA.nav[RA.nav.length-1]].map((n) => <NavLink key={n.to} to={n.to} end={n.to === "/real-artisan"} className={link} onClick={() => setOpen(false)}>{n.label}</NavLink>)}
          </nav>
        )}
      </header>
      <main className="mx-auto max-w-6xl px-4"><Outlet /></main>
      <div className="mt-12"><EcosystemLinks current="real-artisan" /></div>
      <footer className="border-t border-border bg-muted/70">
        <div className="mx-auto max-w-6xl px-4 py-10 grid gap-8 md:grid-cols-3 text-[0.92rem]">
          <div>
            <img src={emblem.url} alt="Real Artisan by Technophiles" width={120} height={120} className="w-28 h-28 rounded-full bg-card mb-3" />
            <p className="text-muted-foreground">{RA.footer.about}</p>
          </div>
          <ul className="space-y-1.5">{[...RA.nav.filter(n => n.to !== raNav.investors.to).slice(0,-1), raNav.investors, RA.nav[RA.nav.length-1]].map((n) => <li key={n.to}><Link to={n.to} className="hover:underline">{n.label}</Link></li>)}</ul>
          <div>
            <p className="font-semibold">{RA.footer.contactLabel}</p>
            <a href={`mailto:${RA.contactEmail}`} className="text-primary underline font-semibold">{RA.contactEmail}</a>
            <div><Link to="/" className="inline-block mt-4 underline font-semibold">{RA.backToParent}</Link></div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export function RAHome() {
  usePageMeta(homePage.seoTitle, homePage.seoDescription);
  return (
    <>
      <section className="py-12 sm:py-16 grid gap-8 lg:grid-cols-[1.4fr_1fr] items-center relative">
        <img src={monogram.url} alt="" aria-hidden className="pointer-events-none absolute right-0 top-4 w-40 opacity-[0.07] hidden sm:block" />
        <div>
          <p className="text-[0.85rem] font-bold text-primary mb-3">{homePage.eyebrow}</p>
          <Title>{homePage.title}</Title>
          <p className="text-[1.08rem] leading-relaxed text-muted-foreground mb-5">{homePage.lead}</p>
          <div className="mb-6"><StatusNote>{homePage.status}</StatusNote></div>
          {homePage.programmeValidation && <p className="max-w-2xl text-sm font-medium leading-relaxed mb-5">{homePage.programmeValidation}</p>}
          <div className="flex flex-col sm:flex-row gap-3">
            {homePage.ctas.map((c, i) => (
              <Button key={c.to} asChild size="lg" variant={i === 0 ? "default" : "outline"} className={btn}><Link to={c.to}>{c.label}</Link></Button>
            ))}
            <Button asChild size="lg" variant="secondary" className={btn}>
              <Link to="/shop">Open Marketplace</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className={btn}>
              <a href="https://technophiles-artisan-market.lovable.app/dashboard/artisan" target="_blank" rel="noopener noreferrer">Open Workshop Dashboard</a>
            </Button>
          </div>
        </div>
        <img src={emblem.url} alt="Real Artisan by Technophiles" width={512} height={512} className="mx-auto w-56 sm:w-72 rounded-full bg-card shadow-lg" />
      </section>
      <section className="py-12 border-t border-border" aria-labelledby="ra-products">
        <h2 id="ra-products" className={`${H} text-[1.9rem] sm:text-[2.3rem] leading-tight mb-3`}>Products</h2>
        <p className="text-muted-foreground max-w-2xl mb-6">Explore bags, jewellery, beadwork, basketry, recycled glass, soapstone, wood carving, textiles, pottery, leathercraft and recycled metal. Explore the planned collections and enquire about future retail, wholesale or custom orders through Real Artisan.</p>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {categoryPhotos.map((p) => (
            <figure key={p.caption} className="rounded-2xl border border-border bg-card overflow-hidden">
              <img src={p.src} alt={p.caption} loading="lazy" className="aspect-square w-full object-cover" />
              <figcaption className="px-3 py-2 text-[0.88rem] font-semibold">{p.caption}</figcaption>
            </figure>
          ))}
        </div>
        <RealArtisanProductCatalogue />
        <Button asChild size="lg" className={`${btn} mt-6 w-full sm:w-auto`}>
          <Link to="/shop">Open Marketplace</Link>
        </Button>
      </section>
      <section className="py-12 border-t border-border"><H2>{raPlatform.problem.title}</H2><p className="text-muted-foreground mb-6">{raPlatform.problem.text}</p><Cards items={raPlatform.problem.items}/></section>
      <section className="py-12 border-t border-border"><H2>{homePage.pillarsTitle}</H2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {homePage.pillars.map((p) => (
            <div key={p.title} className="rounded-2xl border border-border bg-card p-5">
              <h3 className={`${H} text-[1.3rem] mb-1.5`}>{p.title}</h3><p className="text-muted-foreground">{p.text}</p>
            </div>
          ))}
        </div>
      </section>
      <ArtisticInnovation />
      <section className="py-12 border-t border-border"><H2>{raPlatform.platform.title}</H2><p className="text-muted-foreground mb-6">{raPlatform.platform.text}</p><PlatformCards items={raPlatform.platform.items} columns={4} numbered/><p className="text-sm text-muted-foreground mt-6">{raPlatform.platform.note}</p></section>
      <section className="py-12 border-t border-border">
        <H2>{homePage.craftsTitle}</H2>
        <p className="text-muted-foreground max-w-2xl mb-6">{homePage.craftsText}</p>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{departments.map((d) => <DeptCard key={d.slug} d={d} />)}</div>
        <Button asChild size="lg" className={`${btn} mt-6`}><Link to="/real-artisan/crafts">{homePage.craftsCta}</Link></Button>
      </section>
      <ExportManufacturing data={raPlatform.exportManufacturing}/>
      <WhyUs {...raPlatform.whyUs}/>
      <section className="py-12 border-t border-border">
        <H2>{homePage.waysTitle}</H2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {buyersPage.pathways.map((p) => (
            <Link key={p.title} to="/real-artisan/buyers" className="rounded-2xl border border-border bg-card p-5 hover:border-primary transition-colors">
              <h3 className={`${H} text-[1.3rem] text-primary mb-1.5`}>{p.title}</h3><p className="text-muted-foreground">{p.text}</p>
            </Link>
          ))}
        </div>
      </section>
      <section className="py-12 border-t border-border">
        <div className="rounded-3xl bg-primary text-primary-foreground p-7 sm:p-10">
          <h2 className={`${H} text-[1.9rem] mb-3`}>{homePage.artisanTitle}</h2>
          <p className="max-w-2xl mb-6 opacity-95">{homePage.artisanText}</p>
          <Button asChild size="lg" variant="secondary" className={btn}><Link to="/real-artisan/artisans">{homePage.artisanCta}</Link></Button>
        </div>
      </section>
      <ApprovedProducts venture="real-artisan" />
    </>
  );
}

export function RACrafts() {
  usePageMeta(craftsPage.seoTitle, craftsPage.seoDescription);
  return (
    <section className="py-12">
      <Title>{craftsPage.title}</Title>
      <p className="text-muted-foreground max-w-2xl mb-8">{craftsPage.lead}</p>
      {(["craft", "edit"] as const).map((g) => (
        <div key={g} className="mb-10">
          <H2>{craftsPage.groups[g].title}</H2>
          <p className="text-muted-foreground mb-5">{craftsPage.groups[g].text}</p>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {departments.filter((d) => d.group === g).map((d) => <DeptCard key={d.slug} d={d} />)}
          </div>
        </div>
      ))}
    </section>
  );
}

const Chips = ({ items }: { items: string[] }) => (
  <div className="flex flex-wrap gap-2">{items.map((t) => <span key={t} className="rounded-full border border-border bg-card px-3 py-1.5 text-[0.88rem]">{t}</span>)}</div>
);

export function RADepartment() {
  const { slug = "" } = useParams();
  const idx = departments.findIndex((d) => d.slug === slug);
  const d = departments[idx];
  usePageMeta(d ? `${d.name} sourcing enquiries | Real Artisan` : craftsPage.seoTitle, d ? `Explore ${d.name.toLowerCase()} for planned Real Artisan collections. ${d.tagline}. Register sourcing interest; sales and ordering are not open.` : craftsPage.seoDescription);
  const L = departmentPage.labels;
  if (!d) return (
    <section className="py-16">
      <Title>{craftsPage.title}</Title>
      <p className="text-muted-foreground mb-5">We could not find that craft.</p>
      <Button asChild className={btn}><Link to="/real-artisan/crafts">{L.allCrafts}</Link></Button>
    </section>
  );
  const prev = departments[idx - 1], next = departments[idx + 1];
  const photo = craftPhotos[d.slug];
  return (
    <article className="py-10 max-w-4xl">
      <nav className="text-[0.82rem] text-muted-foreground mb-4">
        <Link to="/real-artisan" className="hover:underline">Real Artisan</Link> / <Link to="/real-artisan/crafts" className="hover:underline">Crafts</Link> / {d.name}
      </nav>
      <p className="font-bold text-primary mb-1">{String(d.number).padStart(2, "0")}</p>
      <Title>{d.name}</Title>
      <p className={`${H} text-[1.5rem] text-primary mb-4`}>{d.tagline}</p>
      <p className="leading-relaxed text-muted-foreground mb-4">{departmentPage.sourcingLead}</p>
      <p className="rounded-xl border border-primary/30 bg-card px-4 py-3 text-[0.9rem] my-6">{departmentPage.availability}</p>
      <Button asChild size="lg" className={`${btn} h-auto min-h-12 py-3 whitespace-normal w-full sm:w-auto mb-8`}><Link to={`/real-artisan/enquire?type=buyer&craft=${d.slug}`}>{L.cta}</Link></Button>
      {photo && <figure className="mb-10"><img src={photo.src} alt={photo.caption} className="w-full max-w-xl aspect-[4/3] object-contain bg-card rounded-lg"/><figcaption className="text-sm text-muted-foreground mt-3">{photo.caption}</figcaption></figure>}
      {d.slug === "jewellery" && <RealArtisanProductCatalogue />}
      <H2>{L.whatWeMake}</H2>
      <div className="grid gap-3 sm:grid-cols-2 mb-10">
        {d.subcategories.map((s) => (
          <div key={s.name} className="rounded-2xl border border-border bg-card p-4"><p className="font-bold mb-1">{s.name}</p><p className="text-muted-foreground text-[0.92rem]">{s.examples}</p></div>
        ))}
      </div>
      <div className="grid gap-8 sm:grid-cols-2 mb-10">
        <div><h2 className={`${H} text-[1.6rem] mb-3`}>{L.materials}</h2><Chips items={d.materials} /></div>
        <div><h2 className={`${H} text-[1.6rem] mb-3`}>{L.techniques}</h2><Chips items={d.techniques} /></div>
      </div>
      {d.traditions && d.traditions.length > 0 && (
        <div className="mb-10">
          <h2 className={`${H} text-[1.6rem] mb-3`}>{L.traditions}</h2>
          <Chips items={d.traditions} />
          <p className="text-[0.82rem] text-muted-foreground mt-3">{departmentPage.traditionsNote}</p>
        </div>
      )}
      <div className="grid gap-8 sm:grid-cols-2 mb-10">
        <div><h2 className={`${H} text-[1.6rem] mb-3`}>{L.buyers}</h2><ul className="list-disc pl-5 space-y-1.5">{d.buyers.map((b) => <li key={b}>{b}</li>)}</ul></div>
        <div><h2 className={`${H} text-[1.6rem] mb-3`}>{L.standards}</h2><Checklist items={d.standards} /></div>
      </div>
      <section className="border-t border-border pt-8 mb-8">
        <H2>{departmentPage.sourcingTitle}</H2>
        <p className="text-muted-foreground leading-relaxed mb-6">{departmentPage.sourcingText}</p>
        <h3 className={`${H} text-[1.6rem] mb-3`}>{departmentPage.orderingTitle}</h3>
        <ol className="list-decimal pl-5 space-y-3 mb-6">{departmentPage.orderingSteps.map(step => <li key={step}>{step}</li>)}</ol>
        <Button asChild size="lg" className={`${btn} h-auto min-h-12 py-3 whitespace-normal w-full sm:w-auto`}><Link to={`/real-artisan/enquire?type=buyer&craft=${d.slug}`}>{L.cta}</Link></Button>
      </section>
      <div className="flex flex-wrap justify-between gap-3 mt-10 text-[0.92rem] font-semibold">
        {prev ? <Link className="underline" to={`/real-artisan/crafts/${prev.slug}`}>{L.previous}: {prev.name}</Link> : <span />}
        <Link className="underline" to="/real-artisan/crafts">{L.allCrafts}</Link>
        {next ? <Link className="underline" to={`/real-artisan/crafts/${next.slug}`}>{L.next}: {next.name}</Link> : <span />}
      </div>
    </article>
  );
}

export function RABuyers() {
  const p = buyersPage;
  usePageMeta(p.seoTitle, p.seoDescription);
  return (
    <section className="py-12">
      <Title>{p.title}</Title>
      <p className="text-muted-foreground max-w-2xl mb-10">{p.lead}</p>
      <H2>{p.pathwaysTitle}</H2><Cards items={p.pathways} />
      <div className="mt-12"><H2>{p.stepsTitle}</H2><Cards items={p.steps} numbered /></div>
      <div className="mt-12"><H2>{p.receiveTitle}</H2><Checklist items={p.receive} /></div>
      <Button asChild size="lg" className={`${btn} mt-8 w-full sm:w-auto`}><Link to="/real-artisan/enquire?type=buyer">{p.cta}</Link></Button>
    </section>
  );
}

export function RAArtisans() {
  const p = artisansPage;
  usePageMeta(p.seoTitle, p.seoDescription);
  return (
    <section className="py-12">
      <Title>{p.title}</Title>
      <p className="text-muted-foreground max-w-2xl mb-10">{p.lead}</p>
      <H2>{p.journeyTitle}</H2><Cards items={p.journey} numbered />
      <div className="mt-12"><H2>{p.levelsTitle}</H2><Cards items={p.levels} /></div>
      <div className="mt-12 grid gap-10 md:grid-cols-2">
        <div><H2>{p.codeTitle}</H2><Checklist items={p.code} /></div>
        <div><H2>{p.supportTitle}</H2><Checklist items={p.support} /></div>
      </div>
      <div className="mt-12"><ArtisticInnovation /></div>
      <Button asChild size="lg" className={`${btn} mt-8 w-full sm:w-auto`}><Link to="/real-artisan/enquire?type=artisan">{p.cta}</Link></Button>
    </section>
  );
}

export function RAImpact() {
  const p = impactPage;
  usePageMeta(p.seoTitle, p.seoDescription);
  return (
    <section className="py-12 max-w-4xl">
      <Title>{p.title}</Title>
      <p className="text-muted-foreground mb-10 text-[1.05rem]">{p.lead}</p>
      <H2>{p.traceTitle}</H2>
      <div className="grid gap-4 sm:grid-cols-2">
        {p.trace.map((t) => <div key={t.title} className="rounded-2xl border border-border bg-card p-5"><h3 className={`${H} text-[1.3rem] mb-1`}>{t.title}</h3><p className="text-muted-foreground">{t.text}</p></div>)}
      </div>
      <div className="mt-12"><H2>{p.measuresTitle}</H2><Checklist items={p.measures} /></div>
      <div className="rounded-3xl bg-primary text-primary-foreground p-7 mt-12">
        <h2 className={`${H} text-[1.7rem] mb-2`}>{p.pledgeTitle}</h2><p className="leading-relaxed">{p.pledge}</p>
      </div>
      <p className="mt-6 text-muted-foreground">{p.report}</p>
    </section>
  );
}

function CraftPicker({ value, onChange }: { value: string[]; onChange: (v: string[]) => void }) {
  return (
    <div className="flex flex-wrap gap-2 max-h-64 overflow-y-auto p-1">
      {departments.map((d) => {
        const on = value.includes(d.slug);
        return (
          <button type="button" key={d.slug} aria-pressed={on}
            onClick={() => onChange(on ? value.filter((x) => x !== d.slug) : [...value, d.slug])}
            className={`rounded-full border px-3 py-1.5 text-[0.85rem] ${on ? "bg-primary text-primary-foreground border-primary" : "bg-card border-border"}`}>
            {d.name}
          </button>
        );
      })}
    </div>
  );
}

function RAForm({ kind, initialCraft }: { kind: "buyer" | "artisan"; initialCraft?: string }) {
  const p = enquirePage;
  const valid = initialCraft && departments.some((d) => d.slug === initialCraft) ? [initialCraft] : [];
  const [f, setF] = useState({ name: "", email: "", phone: "", organisation: "", country: "", region: "", buyer_type: "", quantities: "", target_price: "", delivery_date: "", artisan_count: "", monthly_capacity: "", message: "", consent: false, website: "" });
  const [crafts, setCrafts] = useState<string[]>(valid);
  const [submissionId] = useState(() => crypto.randomUUID());
  const [failReason, setFailReason] = useState<string | null>(null);
  const [state, setState] = useState<"idle" | "sending" | "ok" | "fail">("idle");
  const [craftErr, setCraftErr] = useState(false);
  const set = (k: keyof typeof f) => (e: { target: { value: string } }) => setF({ ...f, [k]: e.target.value });
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (kind === "artisan" && crafts.length === 0) { setCraftErr(true); return; }
    setState("sending");
    const { ok, reason } = await submitEnquiry({ submissionId, target: "real-artisan", kind, ...f, artisan_count: f.artisan_count ? Number(f.artisan_count) : null, crafts, page_path: window.location.pathname + window.location.search });
    setFailReason(reason ?? null);
    setState(ok ? "ok" : "fail");
  };
  if (state === "ok") return <p role="status" className="rounded-2xl border border-primary/40 bg-card p-6 font-semibold">{p.success}</p>;
  const buyer = kind === "buyer";
  return (
    <form onSubmit={submit} className="relative space-y-4 rounded-2xl border border-border bg-card p-5 sm:p-7">
      <Honeypot value={f.website} onChange={(x) => setF({ ...f, website: x })} />
      <Field label="Name" required><input required maxLength={120} value={f.name} onChange={set("name")} className={inputCls} autoComplete="name" /></Field>
      {buyer ? (
        <>
          <Field label="Email" required><input required type="email" maxLength={254} value={f.email} onChange={set("email")} className={inputCls} autoComplete="email" /></Field>
          <Field label="Phone"><input type="tel" maxLength={40} value={f.phone} onChange={set("phone")} className={inputCls} autoComplete="tel" /></Field>
          <Field label="Company or organisation"><input maxLength={200} value={f.organisation} onChange={set("organisation")} className={inputCls} /></Field>
          <Field label="Country" required><input required maxLength={100} value={f.country} onChange={set("country")} className={inputCls} /></Field>
          <Field label="Buyer type" required>
            <select required value={f.buyer_type} onChange={set("buyer_type")} className={inputCls}>
              <option value="" disabled>Buyer type</option>
              {p.buyerTypes.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
          </Field>
          <Field label="Crafts of interest"><CraftPicker value={crafts} onChange={setCrafts} /></Field>
          <Field label="Quantities"><input maxLength={200} value={f.quantities} onChange={set("quantities")} className={inputCls} /></Field>
          <Field label="Target price"><input maxLength={120} value={f.target_price} onChange={set("target_price")} className={inputCls} /></Field>
          <Field label="Required delivery date"><input type="date" value={f.delivery_date} onChange={set("delivery_date")} className={inputCls} /></Field>
          <Field label="Message" required><textarea required maxLength={4000} rows={4} value={f.message} onChange={set("message")} className={inputCls} /></Field>
        </>
      ) : (
        <>
          <Field label="Phone or WhatsApp" required><input required type="tel" maxLength={40} value={f.phone} onChange={set("phone")} className={inputCls} autoComplete="tel" /></Field>
          <Field label="Email"><input type="email" maxLength={254} value={f.email} onChange={set("email")} className={inputCls} autoComplete="email" /></Field>
          <Field label="Group or hub name"><input maxLength={200} value={f.organisation} onChange={set("organisation")} className={inputCls} /></Field>
          <Field label="Country" required><input required maxLength={100} value={f.country} onChange={set("country")} className={inputCls} /></Field>
          <Field label="County or region"><input maxLength={120} value={f.region} onChange={set("region")} className={inputCls} /></Field>
          <Field label="Crafts" required>
            <CraftPicker value={crafts} onChange={(v) => { setCrafts(v); setCraftErr(false); }} />
            {craftErr && <span role="alert" className="block text-destructive text-[0.85rem] mt-1">Please choose at least one craft.</span>}
          </Field>
          <Field label="Number of artisans"><input type="number" min={1} max={1000000} value={f.artisan_count} onChange={set("artisan_count")} className={inputCls} /></Field>
          <Field label="Monthly capacity"><input maxLength={200} value={f.monthly_capacity} onChange={set("monthly_capacity")} className={inputCls} /></Field>
          <Field label="Message"><textarea maxLength={4000} rows={4} value={f.message} onChange={set("message")} className={inputCls} /></Field>
        </>
      )}
      <label className="flex gap-3 items-start text-[0.92rem]">
        <input type="checkbox" required checked={f.consent} onChange={(e) => setF({ ...f, consent: e.target.checked })} className="mt-1 w-4 h-4 accent-[hsl(var(--primary))]" />
        <span>{p.consent}</span>
      </label>
      {state === "fail" && <p role="alert" className="text-destructive text-[0.9rem]">{failReason ?? p.failure}</p>}
      <Button type="submit" size="lg" disabled={state === "sending"} className={`${btn} w-full`}>
        {buyer ? buyersPage.cta : artisansPage.cta}
      </Button>
    </form>
  );
}

export function RAEnquire() {
  const p = enquirePage;
  usePageMeta(p.seoTitle, p.seoDescription);
  const [params, setParams] = useSearchParams();
  const tab = params.get("type") === "artisan" ? "artisan" : "buyer";
  const craft = params.get("craft") ?? undefined;
  const selectedCraft = departments.find(d => d.slug === craft);
  return (
    <section className="py-12 max-w-2xl">
      <Title>{p.title}</Title>
      <p className="text-muted-foreground mb-6">{tab === 'buyer' ? departmentPage.sourcingText : p.lead}</p>
      {tab === 'buyer' && <><p className="border-l-4 border-primary bg-secondary p-4 text-sm leading-relaxed mb-6">{departmentPage.availability}</p>{selectedCraft && <p className="font-semibold mb-6">Crafts of interest: {selectedCraft.name}</p>}</>}
      <div role="tablist" className="grid grid-cols-2 gap-1 rounded-full bg-muted p-1 mb-6">
        {(["buyer", "artisan"] as const).map((t) => (
          <button key={t} role="tab" aria-selected={tab === t} onClick={() => setParams({ type: t })}
            className={`rounded-full py-2.5 text-[0.9rem] font-semibold ${tab === t ? "bg-primary text-primary-foreground" : ""}`}>
            {p.tabs[t]}
          </button>
        ))}
      </div>
      <RAForm key={tab} kind={tab} initialCraft={craft} />
    </section>
  );
}
