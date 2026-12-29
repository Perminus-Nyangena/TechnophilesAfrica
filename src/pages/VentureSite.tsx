import { useState, type FormEvent } from "react";
import { getPortfolio, asAt } from '@/data/institutional';
import ApprovedProducts from "@/components/ApprovedProducts";
import { isSellerVenture } from "@/lib/seller-products";
import { Link, NavLink, Outlet, useParams, useOutletContext, useSearchParams, Navigate } from "react-router-dom";
import { Menu, X, Check } from "lucide-react";
import NotFound from "@/pages/NotFound";
import { Button } from "@/components/ui/button";
import { ventureShared as VS, type Card, type Venture } from "@/data/ventures";
import { AdvisoryHeaderLink, EcosystemLinks, Field, Honeypot, ParentStrip, ScrollToTop, inputCls, submitEnquiry, usePageMeta } from "@/components/subsite/shared";
import { getVenture, selectedInvolveType } from '@/lib/ventures';
import { reportHealthConnectEnquiry } from "@/lib/ad-consent";
import { ventureLogo } from '@/lib/venture-logos';
import { leaderPhoto } from '@/lib/leader-photos';
import { ExportManufacturing, WhyUs } from '@/components/subsite/VentureSections';
import { Columns, Notice, StatusNote } from '@/components/group/presentation';
import { FarmingCategoryBrowser } from '@/components/subsite/FarmingCategoryBrowser';
import { AgroEvolutionMarket } from '@/components/subsite/AgroEvolutionMarket';
import { AgroEvolutionPhotos } from '@/components/subsite/AgroEvolutionPhotos';
type Item = string | Card;

type Ctx = { v: Venture; base: string };
const useV = () => useOutletContext<Ctx>();

const itemTitle = (i: Item) => (typeof i === "string" ? null : i.title);
const itemText = (i: Item) => (typeof i === "string" ? i : i.text);

function Cards({ items, numbered }: { items: Item[]; numbered?: boolean }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {items.map((it, i) => (
        <div key={i} className="rounded-lg border border-border bg-card p-5">
          {numbered && <div className="text-primary font-heading font-bold text-sm mb-2">{i + 1}</div>}
          {itemTitle(it) && <h3 className="font-heading font-bold text-[1.05rem] mb-1.5">{itemTitle(it)}</h3>}
          <p className="text-muted-foreground text-[0.95rem] leading-relaxed">{itemText(it)}</p>
        </div>
      ))}
    </div>
  );
}

function Section({ title, text, children }: { title: string; text?: string; children: React.ReactNode }) {
  return (
    <section className="py-12 border-t border-border">
      <h2 className="font-heading font-extrabold text-[1.6rem] sm:text-[2rem] leading-tight mb-3">{title}</h2>
      {text && <p className="text-muted-foreground max-w-2xl mb-6">{text}</p>}
      <div className={text ? "" : "mt-6"}>{children}</div>
    </section>
  );
}

function Checklist({ items }: { items: Item[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((it, i) => (
        <li key={i} className="flex gap-3">
          <Check className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden />
          <span>{itemTitle(it) && <strong>{itemTitle(it)}: </strong>}{itemText(it)}</span>
        </li>
      ))}
    </ul>
  );
}

export function VentureLayout() {
  const { venture = "" } = useParams();
  const v = getVenture(venture);
  const [open, setOpen] = useState(false);
  if (!v) return <NotFound />;
  const base = `/${v.slug}`;
  const nav = [
    { label: VS.navLabels.home, to: base, end: true },
    { label: VS.navLabels.solutions, to: `${base}/solutions` },
    { label: VS.navLabels.impact, to: `${base}/impact` },
    { label: VS.navLabels.investors, to: `${base}/investors` },
    ...(v.slug === 'agroevolution' ? [{ label: 'Market', to: `${base}/market` }] : []),
    { label: VS.navLabels.involve, to: `${base}/get-involved` },
  ];
  const link = ({ isActive }: { isActive: boolean }) =>
    `px-3 py-2 rounded-full text-[0.9rem] font-semibold transition-colors ${isActive ? "bg-primary text-primary-foreground" : "hover:bg-secondary"}`;
  return (
    <div className="venture-theme min-h-screen font-body" data-venture={v.slug}>
      <ScrollToTop />
      <ParentStrip text={VS.parentStrip} back={VS.backToParent} />
      <header className="sticky top-0 z-40 bg-background/95 backdrop-blur border-b border-border">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between gap-2">
          <Link to={base} className="min-w-0 flex items-center gap-2 sm:gap-3">
            {ventureLogo(v.slug) && (
              <img src={ventureLogo(v.slug)} alt={`${v.name} logo`} className="w-10 h-10 sm:w-11 sm:h-11 rounded-lg bg-white object-contain p-1 shrink-0" />
            )}
            <span className="min-w-0">
              <div className="font-heading font-extrabold text-[0.85rem] min-[360px]:text-[0.95rem] min-[400px]:text-[1.05rem] sm:text-[1.25rem] text-primary leading-tight sm:leading-none">{v.name}</div>
              <div className="text-[0.72rem] text-muted-foreground mt-1">{v.byline}</div>
            </span>
          </Link>
          <div className="flex items-center gap-1 sm:gap-2">
            <nav className="hidden md:flex gap-1">
              {nav.map((n) => <NavLink key={n.to} to={n.to} end={n.end} className={link}>{n.label}</NavLink>)}
            </nav>
            <AdvisoryHeaderLink />
            <Button variant="ghost" size="icon" className="md:hidden" aria-label="Menu" onClick={() => setOpen(!open)}>
              {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>
        </div>
        {open && (
          <nav className="md:hidden border-t border-border px-4 py-3 flex flex-col gap-1">
            <Link to="/advisory" onClick={() => setOpen(false)} className="mb-1 flex items-center justify-between gap-3 rounded-xl border border-primary bg-primary/[0.06] px-4 py-3">
              <span>
                <span className="block font-heading text-lg font-bold leading-tight">Technophiles Advisory</span>
                <span className="block text-[0.8rem] text-muted-foreground">Operating since July 2024 · working with clients</span>
              </span>
              <span aria-hidden className="text-primary text-xl">→</span>
            </Link>
            {nav.map((n) => <NavLink key={n.to} to={n.to} end={n.end} className={link} onClick={() => setOpen(false)}>{n.label}</NavLink>)}
          </nav>
        )}
      </header>
      <main className="mx-auto max-w-6xl px-4">
        <Outlet context={{ v, base } satisfies Ctx} />
      </main>
      <div className="mt-12"><EcosystemLinks current={v.slug} /></div>
      <footer className="border-t border-border bg-secondary/60">
        <div className="mx-auto max-w-6xl px-4 py-10 grid gap-6 md:grid-cols-3 text-[0.9rem]">
          <div>
            <div className="font-heading font-extrabold text-primary text-lg mb-2">{v.name}</div>
            <p className="text-muted-foreground">{v.name} {VS.parentAbout}</p>
          </div>
          <ul className="space-y-1.5">
            {nav.map((n) => <li key={n.to}><Link to={n.to} className="hover:underline">{n.label}</Link></li>)}
          </ul>
          <div>
            <p>{VS.contactLabel}: <a className="text-primary font-semibold underline" href={`mailto:${VS.contactEmail}`}>{VS.contactEmail}</a></p>
            <Link to="/" className="inline-block mt-3 font-semibold underline">{VS.backToParent}</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

export function VentureHome() {
  const { v, base } = useV();
  const h = v.home;
  usePageMeta(v.seo.title, v.seo.description);
  return <>
    <section className="py-12 sm:py-20">
      {ventureLogo(v.slug) && (
        <img src={ventureLogo(v.slug)} alt={`${v.name} logo`} className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-white object-contain p-2 mb-6 shadow-sm" />
      )}
      <p className="text-primary font-semibold text-sm mb-3">{h.eyebrow}</p>
      <h1 className="font-heading font-extrabold text-3xl sm:text-5xl leading-tight max-w-3xl mb-5">{h.title}</h1>
      <p className="text-muted-foreground text-lg max-w-3xl leading-relaxed mb-6">{h.lead}</p>
      <div className="max-w-3xl"><StatusNote>{h.status}</StatusNote></div>
      {h.programmeValidation && <p className="max-w-3xl text-sm sm:text-[0.95rem] font-medium leading-relaxed mt-4">{h.programmeValidation}</p>}
      {h.safetyNotice && <p role="note" className="rounded-lg border border-destructive/40 bg-destructive/5 px-4 py-3 text-sm max-w-3xl mb-3">{h.safetyNotice}</p>}
      <div className="flex flex-col sm:flex-row gap-3 mt-6">{h.ctas.map((c,i)=><Button key={c.to} asChild size="lg" variant={i?'outline':'default'} className="rounded-full h-auto min-h-12 py-3 whitespace-normal"><Link to={c.to}>{c.label}</Link></Button>)}</div>
    </section>
    {getPortfolio(v.slug) && <Section title="Where this venture stands"><StatusNote label={getPortfolio(v.slug)!.role}>In development, as at {asAt}. Next gate: {getPortfolio(v.slug)!.gate} Capital that fits: {getPortfolio(v.slug)!.capital}</StatusNote></Section>}
    {h.focus && <Section title={h.focus.title}>{v.slug === 'agroevolution' ? <><Columns groups={h.focus.groups.slice(0, 1)} /><div className="mt-8"><FarmingCategoryBrowser /></div></> : <Columns groups={h.focus.groups}/>}<p className="text-sm text-muted-foreground mt-6">{h.focus.note}</p></Section>}
    {v.slug === 'agroevolution' && <><AgroEvolutionPhotos /><AgroEvolutionMarket base={base} /><div className="pb-10"><Button asChild size="lg"><Link to={`${base}/market`}>Open AgroEvolution Market</Link></Button> <Button asChild size="lg" variant="outline" className="mt-3 sm:mt-0 sm:ml-3"><Link to="/agroevolution/processing">Visit AgroEvolution Processing</Link></Button></div></>}
    <Section title={h.problemTitle} text={h.problemText}><Cards items={h.problems}/></Section>
    <Section title={h.offeringsTitle} text={h.offeringsText}><OfferingCards v={v} base={base}/><p className="text-sm text-muted-foreground mt-6">{h.offeringsNote}</p></Section>
    <Section title={h.stepsTitle}><Cards items={h.steps} numbered/></Section>
    {v.artisticInnovation && <Section title={v.artisticInnovation.title} text={v.artisticInnovation.text}><Cards items={v.artisticInnovation.items}/>{v.artisticInnovation.note && <p className="text-sm text-muted-foreground mt-6">{v.artisticInnovation.note}</p>}</Section>}
    {v.exportManufacturing && <ExportManufacturing data={v.exportManufacturing} eyebrow={VS.exportLabel}/>}
    <WhyUs title={VS.whyUsLabels.title} whyNowTitle={VS.whyUsLabels.whyNow} {...v.whyUs} recordTitle={v.whyUs.recordTitle ?? VS.whyUsLabels.record}/>
    <Section title={h.audiencesTitle}><div className="grid gap-4 sm:grid-cols-2">{h.audiences.map(a=><Link key={a.title} to={`${base}/get-involved`} className="rounded-lg border border-border bg-card p-5 hover:border-primary"><h3 className="font-heading text-xl font-bold mb-3">{a.title}</h3><p className="text-muted-foreground">{a.text}</p></Link>)}</div></Section>
    <Section title={h.principlesTitle}><Cards items={h.principles}/></Section>
    {v.investors.leaders?.length ? <Section title="Leadership"><div className="grid gap-4 md:grid-cols-2">{v.investors.leaders.map(l=><article key={l.name} className="rounded-lg border border-border bg-card p-5 flex gap-4 items-start">{leaderPhoto(l.name) && <img src={leaderPhoto(l.name)} alt={l.name} loading="lazy" width={112} height={112} className="w-24 h-24 sm:w-28 sm:h-28 rounded-lg object-cover shrink-0"/>}<div className="min-w-0"><h3 className="font-heading text-xl font-bold">{l.name}</h3><p className="text-sm text-primary mb-2">{l.role}</p><p className="text-muted-foreground">{l.text}</p></div></article>)}</div></Section> : null}
    {isSellerVenture(v.slug) && <ApprovedProducts venture={v.slug} />}
  </>;
}
function OfferingCards({v,base}:{v:Venture;base:string}) {
 return <div className="grid gap-4 sm:grid-cols-2">{v.offerings.map(o=><Link key={o.slug} to={`${base}/solutions/${o.slug}`} className="rounded-lg border border-border bg-card p-6 hover:border-primary"><h2 className="font-heading font-bold text-xl text-primary mb-3">{o.name}</h2><p className="text-muted-foreground">{o.tagline}</p></Link>)}</div>;
}

export function VentureSolutions() {
 const {v,base}=useV();
 usePageMeta(`${VS.navLabels.solutions} | ${v.name}`,v.home.offeringsText);
 return <section className="py-12"><h1 className="font-heading font-extrabold text-3xl sm:text-4xl mb-4">{v.home.offeringsTitle}</h1><p className="text-muted-foreground mb-8 max-w-3xl">{v.home.offeringsText}</p><OfferingCards v={v} base={base}/><p className="text-sm text-muted-foreground mt-6">{v.home.offeringsNote}</p></section>;
}

export function VentureService() {
  const { v, base } = useV();
  const { service = "" } = useParams();
  const idx = v.offerings.findIndex((s) => s.slug === service);
  const s = v.offerings[idx];
  usePageMeta(s ? `${s.name} | ${v.name}` : v.name, s ? s.tagline : v.home.lead);
  if (v.slug === "sherise" && ["women-health-femtech", "health-and-care-cover"].includes(service)) return <Navigate replace to="/healthconnect/solutions/women-health-femtech" />;
  if (v.slug === "prime-sustainable" && service === "digital-wallet") return <Navigate replace to="/prime-sustainable/solutions/credit-engine" />;
  if (!s) return <Navigate replace to={`${base}/solutions`} />;
  const prev = v.offerings[idx - 1], next = v.offerings[idx + 1];
  return (
    <article className="py-12 max-w-3xl">
      <nav className="text-[0.8rem] text-muted-foreground mb-4">
        <Link to={base} className="hover:underline">{v.name}</Link> / <Link to={`${base}/solutions`} className="hover:underline">{VS.navLabels.solutions}</Link> / {s.name}
      </nav>
      <p className="text-primary font-semibold mb-2">{s.name}</p>
      <h1 className="font-heading font-extrabold text-[2rem] sm:text-[2.6rem] leading-tight mb-5">{s.headline}</h1>
      {s.intro.map((p, i) => <p key={i} className="text-[1.02rem] leading-relaxed text-muted-foreground mb-4">{p}</p>)}
      <h2 className="font-heading font-bold text-xl mt-8 mb-4">{VS.offeringLabels.features}</h2>
      {v.slug === 'agroevolution' && s.slug === 'circular-inputs' ? <><FarmingCategoryBrowser /><div className="mt-6"><Cards items={s.features.filter(feature => feature.title === 'Distributor networks')} /></div></> : <Cards items={s.features} />}
      <h2 className="font-heading font-bold text-xl mt-8 mb-4">{VS.offeringLabels.standards}</h2>
      <Checklist items={s.standards} />
      <Button asChild size="lg" className="rounded-full mt-8 w-full sm:w-auto"><Link to={`${base}/get-involved`}>{VS.offeringLabels.cta}</Link></Button>
      <div className="flex flex-wrap justify-between gap-3 mt-10 text-[0.9rem] font-semibold">
        {prev ? <Link to={`${base}/solutions/${prev.slug}`} className="underline">{VS.solutionsPage.previous}: {prev.name}</Link> : <span />}
        <Link to={`${base}/solutions`} className="underline">{VS.navLabels.solutions}</Link>
        {next ? <Link to={`${base}/solutions/${next.slug}`} className="underline">{VS.solutionsPage.next}: {next.name}</Link> : <span />}
      </div>
    </article>
  );
}

export function VentureImpact() {
  const { v } = useV();
  usePageMeta(`${v.impact.title} | ${v.name}`, v.impact.lead);
  return (
    <section className="py-12 max-w-3xl">
      <h1 className="font-heading font-extrabold text-[2rem] sm:text-[2.8rem] mb-3">{v.impact.title}</h1>
      <p className="text-muted-foreground text-[1.05rem] mb-8">{v.impact.lead}</p>
      <h2 className="font-heading font-bold text-xl mb-4">{v.impact.measuresTitle}</h2>
      <Checklist items={v.impact.measures} />
      <div className="rounded-lg bg-primary text-primary-foreground p-6 mt-10">
        <h2 className="font-heading font-bold text-xl mb-2">{v.impact.pledgeTitle}</h2>
        <p className="leading-relaxed">{v.impact.pledge}</p>
      </div>
      <p className="mt-6 text-muted-foreground">{v.impact.footer ?? VS.impactFooter}</p>
    </section>
  );
}

export function VentureInvolve() {
  const { v } = useV();
  const i = v.involve;
  const [params] = useSearchParams();
  usePageMeta(`${i.title}`, i.lead);
  const [f, setF] = useState({ role: selectedInvolveType(i.types, params.get("role")), name: "", phone: "", email: "", organisation: "", country: "", region: "", interest: "", message: "", consent: false, website: "" });
  const [submissionId] = useState(() => crypto.randomUUID());
  const [failReason, setFailReason] = useState<string | null>(null);
  const [state, setState] = useState<"idle" | "sending" | "ok" | "fail">("idle");
  const set = (k: keyof typeof f) => (e: { target: { value: string } }) => setF({ ...f, [k]: e.target.value });
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setState("sending");
    const { ok, reason } = await submitEnquiry({ submissionId, target: "venture", venture: v.slug, ...f, page_path: window.location.pathname });
    setFailReason(reason ?? null);
    setState(ok ? "ok" : "fail");
    if (ok && v.slug === "healthconnect") void reportHealthConnectEnquiry();
  };
  return (
    <section className="py-12 max-w-2xl">
      <h1 className="font-heading font-extrabold text-[2rem] sm:text-[2.6rem] mb-3">{i.title}</h1>
      <p className="text-muted-foreground mb-6">{i.lead}</p>
      {i.note && <p role="note" className="rounded-xl border border-destructive/40 bg-destructive/5 px-4 py-3 text-[0.9rem] mb-6">{i.note}</p>}
      {state === "ok" ? (
        <p role="status" className="rounded-lg border border-primary/40 bg-primary/5 p-6 font-semibold">{i.success}</p>
      ) : (
        <form onSubmit={submit} className="relative space-y-4 rounded-lg border border-border bg-card p-5 sm:p-7">
          <Honeypot value={f.website} onChange={(x) => setF({ ...f, website: x })} />
          <Field label={"I am a"} required>
            <select required value={f.role} onChange={set("role")} className={inputCls}>
              <option value="" disabled>{"I am a"}</option>
              {i.types.map((r) => <option key={r} value={r}>{r}</option>)}
            </select>
          </Field>
          <Field label="Name" required><input required maxLength={120} value={f.name} onChange={set("name")} className={inputCls} autoComplete="name" /></Field>
          <Field label="Phone or WhatsApp" required><input required maxLength={40} type="tel" value={f.phone} onChange={set("phone")} className={inputCls} autoComplete="tel" /></Field>
          <Field label="Email"><input type="email" maxLength={254} value={f.email} onChange={set("email")} className={inputCls} autoComplete="email" /></Field>
          <Field label="Organisation or group"><input maxLength={200} value={f.organisation} onChange={set("organisation")} className={inputCls} /></Field>
          <Field label="Country" required><input required maxLength={100} value={f.country} onChange={set("country")} className={inputCls} autoComplete="country-name" /></Field>
          <Field label="County or region"><input maxLength={120} value={f.region} onChange={set("region")} className={inputCls} /></Field>
          <Field label={i.interestLabel}><input maxLength={500} value={f.interest} onChange={set("interest")} className={inputCls} /></Field>
          <Field label="Message"><textarea maxLength={4000} rows={4} value={f.message} onChange={set("message")} className={inputCls} /></Field>
          <label className="flex gap-3 items-start text-[0.9rem]">
            <input type="checkbox" required checked={f.consent} onChange={(e) => setF({ ...f, consent: e.target.checked })} className="mt-1 w-4 h-4 accent-[hsl(var(--primary))]" />
            <span>{i.consent}</span>
          </label>
          {state === "fail" && <p role="alert" className="text-destructive text-[0.9rem]">{failReason ?? i.failure}</p>}
          <Button type="submit" size="lg" disabled={state === "sending"} className="rounded-full w-full">{VS.offeringLabels.cta}</Button>
        </form>
      )}
    </section>
  );
}

export function VentureMarket() {
  const { v, base } = useV();
  usePageMeta(`Market | ${v.name}`, 'Browse the AgroEvolution market of farm inputs, machinery, tools, equipment and services.');
  if (v.slug !== 'agroevolution') return <Navigate replace to={base} />;
  return <AgroEvolutionMarket base={base} standalone />;
}
