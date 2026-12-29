import { useEffect, useState, type ReactNode } from 'react';
import { Link, NavLink, Navigate, useParams } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { StatusNote } from '@/components/group/presentation';
import { usePageMeta } from '@/components/subsite/shared';
import * as D from '@/data/agroevolution-processing';
import { processingFundingNote } from '@/lib/fundraising';
import { AgroEvolutionPhotos, AgroEvolutionProductPhoto } from '@/components/subsite/AgroEvolutionPhotos';
import { agroEvolutionPhotos } from '@/lib/agroevolution-photos';

const { AGP_BASE: B, agpForm: form, AGP_ROLES: R } = D;

function Cta({ to, children, outline }: { to: string; children: ReactNode; outline?: boolean }) {
  return <Button asChild size="lg" variant={outline ? 'outline' : 'default'}><Link to={to}>{children}</Link></Button>;
}
function Head({ title, lead }: { title: string; lead?: string }) {
  return <><h1 className="font-heading font-extrabold text-[2rem] sm:text-[2.8rem] leading-tight mb-4">{title}</h1>{lead && <p className="text-muted-foreground text-[1.05rem] max-w-3xl mb-8">{lead}</p>}</>;
}
function H2({ children }: { children: ReactNode }) { return <h2 className="font-heading font-bold text-2xl mt-10 mb-4">{children}</h2>; }
function Pairs({ items }: { items: (readonly string[])[] }) {
  return <ul className="grid gap-3 sm:grid-cols-2">{items.map(([t, x]) => <li key={t} className="rounded-lg border border-border bg-card p-5"><strong>{t}</strong>{x && <> {x}</>}</li>)}</ul>;
}
function Bullets({ items }: { items: string[] }) { return <ul className="space-y-2 list-disc pl-5 max-w-3xl">{items.map(i => <li key={i}>{i}</li>)}</ul>; }
const Row = ({ children }: { children: ReactNode }) => <div className="flex flex-wrap gap-3 mt-8">{children}</div>;

function Home() {
  const h = D.agpHome;
  return <>
    <section className="py-12 sm:py-16">
      <p className="text-accent font-semibold text-sm mb-3">AgroEvolution Processing</p>
      <Head title={h.headline} lead={h.sub} />
      <Row><Cta to={form(R.buyer)}>Request samples</Cta><Cta outline to={form(R.investor)}>Partner with us</Cta></Row>
    </section>
    <AgroEvolutionPhotos />
    <p className="border-l-4 border-accent bg-secondary p-5 rounded-r-lg max-w-3xl">{h.problem}</p>
    <H2>Three divisions</H2>
    <div className="grid gap-4 md:grid-cols-3">{h.divisions.map(d => <Link key={d.slug} to={`${B}/${d.slug}`} className={`rounded-lg border border-border bg-card p-6 hover:border-primary transition-colors ${d.slug === 'insect-protein' ? 'agp-insect' : ''}`}><h3 className="font-heading font-bold text-xl mb-2 text-primary">{d.title}</h3><p className="text-muted-foreground">{d.text}</p></Link>)}</div>
    <H2>Value Addition Factory</H2>
    <Link to={`${B}/value-addition-factory`} className="block rounded-lg border border-border bg-card p-6 hover:border-primary transition-colors max-w-3xl"><h3 className="font-heading font-bold text-xl mb-2 text-primary">{h.factory.title}</h3><p className="text-muted-foreground">{h.factory.text}</p></Link>
    <H2>Farm to buyer</H2>
    <ol className="flex flex-wrap gap-2">{h.steps.map((s, i) => <li key={s} className="rounded-full bg-primary text-primary-foreground px-4 py-2 text-sm font-semibold">{i + 1}. {s}</li>)}</ol>
    <H2>Our promise</H2><p className="max-w-3xl">{h.promise}</p>
    <div className="grid gap-3 sm:grid-cols-3 my-10">{h.numbers.map(n => <p key={n} className="rounded-lg bg-primary text-primary-foreground p-5 font-semibold">{n}</p>)}</div>
    <section className="rounded-xl bg-secondary p-6 sm:p-8 mb-12"><p className="font-heading font-bold text-xl mb-4">{h.closing}</p><Cta to={form(R.buyer)}>Talk to our team</Cta></section>
  </>;
}

function Products() {
  const p = D.agpProducts;
  return <section className="py-12"><Head title="Export Products" lead={p.intro} />
    {p.items.map(i => <article key={i.title} className="mb-10 max-w-3xl"><h2 className="font-heading font-bold text-2xl mb-2">{i.title}</h2>{agroEvolutionPhotos.filter(photo => photo.title === i.title).map(photo => <AgroEvolutionProductPhoto key={photo.id} photo={photo} />)}<p className="text-muted-foreground mb-4">{i.text}</p>
      {i.specs.length > 0 && <table className="w-full text-sm border border-border"><caption className="sr-only">{i.title} specification</caption><tbody>{i.specs.map(([k, v]) => <tr key={k} className="border-b border-border"><th scope="row" className="text-left p-3 bg-muted w-2/5">{k}</th><td className="p-3">{v}</td></tr>)}</tbody></table>}</article>)}
    <H2>Coming next</H2><p className="max-w-3xl">{p.next}</p>
    <StatusNote>{p.specNote}</StatusNote>
    <Row><Cta to={form(R.buyer)}>Request specification sheets</Cta></Row></section>;
}

function Healthy() {
  const h = D.agpHealthy;
  return <section className="py-12"><p className="text-accent font-semibold text-sm mb-3">Healthy Living Foods</p><Head title={h.headline} lead={h.intro} />
    <H2>The range</H2><Pairs items={h.range} />
    <H2>For schools, hospitals and wellness centres</H2><p className="max-w-3xl">{h.institutions}</p>
    <Row><Cta to={form(R.buyer)}>Order now</Cta><Cta outline to={form(R.buyer)}>Open an institutional account</Cta></Row>
    <H2>Cook with us</H2><p className="max-w-3xl">{h.cook}</p></section>;
}

function Insect() {
  const x = D.agpInsect;
  return <section className="agp-insect py-12"><p className="text-accent font-semibold text-sm mb-3">Insect Protein</p><Head title={x.headline} lead={x.intro} />
    <H2>For livestock and fish farmers</H2><Pairs items={x.livestock} />
    <H2>For food makers</H2><Pairs items={x.food} />
    <p className="max-w-3xl mt-6">{x.clean}</p>
    <p role="note" className="border-l-4 border-primary bg-secondary p-4 my-6 max-w-3xl"><strong>Allergy note:</strong> {x.allergy}</p>
    <H2>Grow with us</H2><p className="max-w-3xl">{x.grow}</p>
    <Row><Cta to={form(R.buyer)}>Order feed or fertiliser</Cta><Cta outline to={form(R.farmer)}>Join the cricket network</Cta></Row></section>;
}

function Factory() {
  const f = D.agpFactory;
  return <section className="py-12"><p className="text-accent font-semibold text-sm mb-3">Value Addition Factory</p><Head title={f.headline} lead={f.lead} />
    <AgroEvolutionPhotos group="factory" />
    <H2>Low to high grade processing</H2><Pairs items={f.grades} />
    <H2>How we group the output</H2>
    <div className="grid gap-4 sm:grid-cols-2">{f.groupings.map(g => <article key={g.title} className="rounded-lg border border-border bg-card p-6"><h3 className="font-heading font-bold text-xl mb-1 text-primary">{g.title}</h3><p className="text-accent text-sm font-semibold mb-3">{g.best}</p><p className="text-muted-foreground">{g.text}</p></article>)}</div>
    <StatusNote label="Factory">{f.note}</StatusNote>
    <Row><Cta to={form(R.buyer)}>Talk to our team</Cta><Cta outline to={form(R.investor)}>Partner with us</Cta></Row></section>;
}

function Values() { return <section className="py-12"><Head title="Guided by Biblical health principles." /><Pairs items={D.agpValues} /></section>; }

function Buyers() {
  const b = D.agpBuyers;
  return <section className="py-12"><Head title={b.headline} lead={b.lead} /><H2>Why buy from us</H2><Pairs items={b.why} />
    <H2>How ordering works</H2><ol className="space-y-2 list-decimal pl-5 max-w-3xl">{b.steps.map(s => <li key={s}>{s}</li>)}</ol>
    <Row><Cta to={form(R.buyer)}>Request a quote</Cta></Row></section>;
}

function Farmers() {
  const f = D.agpFarmers;
  return <section className="py-12"><Head title={f.headline} lead={f.lead} /><H2>What we offer farmers and groups</H2><Pairs items={f.offer} />
    <H2>Who we buy from</H2><p className="max-w-3xl">{f.who}</p>
    <p lang="sw" className="italic border-l-4 border-accent pl-4 my-6 max-w-3xl">{f.swahili}</p>
    <Row><Cta to={form(R.farmer)}>Become a supplier</Cta></Row></section>;
}

function Impact() {
  const i = D.agpImpact;
  return <section className="py-12"><Head title={i.headline} lead={i.lead} /><H2>Our goals by 2031</H2><Bullets items={i.goals} />
    <StatusNote label="Goals">{i.report}</StatusNote></section>;
}

function Quality() { return <section className="py-12"><Head title="Safe, consistent, traceable." /><Bullets items={D.agpQuality} /><Row><Cta to={form(R.buyer)}>Ask for our quality file</Cta></Row></section>; }

function Invest() {
  const v = D.agpInvest;
  return <section className="py-12"><Head title={v.headline} lead={v.lead} /><StatusNote label="Funding scope">{processingFundingNote} No allocation breakdown or equity, debt and grant split is stated here.</StatusNote><H2>Why partner with us</H2><Bullets items={v.why} />
    <p className="max-w-3xl mt-6">{v.also}</p>
    <Row><Cta to={form(R.investor)}>Book a meeting</Cta><Cta outline to={form(R.investor)}>Request the investor pack</Cta></Row></section>;
}

function Contact() {
  const c = D.agpContact;
  return <section className="py-12"><Head title="Let us talk." lead="Whether you buy dried fruit, grow it or want to invest in it, we would like to hear from you." />
    <ul className="space-y-2 mb-6"><li><strong>Email:</strong> <a className="underline" href={`mailto:${c.email}`}>{c.email}</a></li><li><strong>Phone and WhatsApp:</strong> <a className="underline" href={`https://wa.me/${c.whatsapp}`} target="_blank" rel="noreferrer">{c.phone}</a></li><li><strong>Location:</strong> {c.location}</li></ul>
    <Row><Cta to={form(R.buyer)}>Send a message</Cta></Row>
    <H2>Frequently asked questions</H2>
    <div className="max-w-3xl space-y-3">{D.agpFaq.map(([q, a]) => <details key={q} className="rounded-lg border border-border bg-card p-4"><summary className="font-semibold cursor-pointer">{q}</summary><p className="mt-2 text-muted-foreground">{a}</p></details>)}</div></section>;
}

const pages: Record<string, () => JSX.Element> = { '': Home, 'export-products': Products, 'healthy-living-foods': Healthy, 'insect-protein': Insect, 'value-addition-factory': Factory, values: Values, buyers: Buyers, farmers: Farmers, impact: Impact, quality: Quality, invest: Invest, contact: Contact };

export default function AgroEvolutionProcessing() {
  const { page = '' } = useParams();
  const [open, setOpen] = useState(false);
  useEffect(() => { window.scrollTo(0, 0); }, [page]);
  const Page = pages[page];
  const meta = D.agpMeta[page] ?? D.agpMeta[''];
  usePageMeta(meta[0], meta[1]);
  if (!Page) return <Navigate replace to={B} />;
  const link = ({ isActive }: { isActive: boolean }) => `block rounded-md px-3 py-2 text-sm ${isActive ? 'bg-primary text-primary-foreground' : 'hover:bg-muted'}`;
  const nav = D.agpNav.map(n => <NavLink key={n.slug} end to={n.slug ? `${B}/${n.slug}` : B} className={link} onClick={() => setOpen(false)}>{n.label}</NavLink>);
  return <div className="agp-theme min-h-screen bg-background text-foreground">
    <p className="bg-primary text-primary-foreground text-xs text-center px-4 py-2">A processing arm of <Link to="/agroevolution" className="underline">AgroEvolution</Link>, a venture of Technophiles Conglomerate Africa</p>
    <header className="sticky top-0 z-30 border-b border-border bg-background/95 backdrop-blur">
      <div className="mx-auto max-w-6xl px-4 h-14 flex items-center justify-between">
        <Link to={B} className="font-heading font-extrabold text-primary">AgroEvolution <span className="text-accent">Processing</span></Link>
        <button className="lg:hidden p-2" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </div>
      <nav aria-label="Processing" className="hidden lg:flex flex-wrap gap-1 mx-auto max-w-6xl px-4 pb-2">{nav}</nav>
      {open && <nav aria-label="Processing" className="lg:hidden border-t border-border px-4 py-3 grid gap-1">{nav}</nav>}
    </header>
    <main className="mx-auto max-w-6xl px-4"><Page /></main>
    <footer className="border-t border-border mt-8 py-8 text-sm text-muted-foreground"><div className="mx-auto max-w-6xl px-4 flex flex-wrap gap-4 justify-between"><p>AgroEvolution Processing · Nairobi, Kenya</p><Link to="/agroevolution" className="underline">Back to AgroEvolution</Link></div></footer>
  </div>;
}
