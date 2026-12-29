import { useState } from 'react';
import { Link, NavLink, Outlet, useOutletContext, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Menu, X } from 'lucide-react';
import { advisory as a, advisoryPracticeSlugAliases, advisorySupplyChainSearch as supplySearch, foundation as f, groupContact } from '@/data/groupSites';
import { EcosystemLinks, ParentStrip, ScrollToTop, usePageMeta } from '@/components/subsite/shared';
import { Button } from '@/components/ui/button';
import ArmEnquiryForm from '@/components/group/ArmEnquiryForm';
import { ventureLogo } from '@/lib/venture-logos';
import { Cards, Columns, CTA, Hero, List, Notice, PageHeading, Roles, Section, Stats } from '@/components/group/presentation';

type Context = { foundationSite: boolean };
const useArm = () => useOutletContext<Context>();
export function ArmLayout({ foundationSite = false }: { foundationSite?: boolean }) {
  const site = foundationSite ? f : a;
  const base = `/${site.slug}`;
  const [open, setOpen] = useState(false);
  const nav = foundationSite ? [
    { label: f.nav.home, to: base, end: true }, { label: f.nav.method, to: `${base}/method` }, { label: f.nav.programmes, to: `${base}/programmes` }, { label: f.nav.governance, to: `${base}/governance` }, { label: f.nav.partner, to: `${base}/partner` },
  ] : [
    { label: a.nav.home, to: base, end: true }, { label: a.nav.practices, to: `${base}/practices` }, { label: a.nav.record, to: `${base}/track-record` }, { label: a.nav.engage, to: `${base}/engage` },
  ];
  const navClass = ({ isActive }: { isActive: boolean }) => `text-sm font-semibold px-3 py-2 rounded-lg ${isActive ? 'bg-primary text-primary-foreground' : 'hover:bg-secondary'}`;
  return <div className={`arm-theme ${foundationSite ? 'foundation-theme' : 'advisory-theme'} min-h-screen`}>
    <ScrollToTop/><ParentStrip text={site.byline} back="Back to Technophiles"/>
    <header className="sticky top-0 z-40 bg-background/95 backdrop-blur border-b border-border"><div className="max-w-6xl mx-auto px-5 py-4 flex items-center justify-between gap-4">
      <Link to={base} className="min-w-0 flex items-center gap-3">{ventureLogo(site.slug) && <img src={ventureLogo(site.slug)} alt={`${site.name} logo`} className="w-11 h-11 rounded-lg bg-white object-contain p-1 shrink-0" />}<span className="min-w-0"><p className="arm-heading text-xl sm:text-2xl font-bold leading-tight">{site.name}</p><p className="text-xs text-muted-foreground mt-2 max-w-xs">{site.byline}</p></span></Link>
      <nav className="hidden lg:flex gap-1" aria-label={site.name}>{nav.map(n => <NavLink className={navClass} end={n.end} key={n.to} to={n.to}>{n.label}</NavLink>)}</nav>
      <Button className="lg:hidden shrink-0" size="icon" variant="ghost" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</Button>
    </div>{open && <nav className="lg:hidden flex flex-col gap-2 px-5 py-4 border-t border-border">{nav.map(n => <NavLink key={n.to} to={n.to} end={n.end} className={navClass} onClick={() => setOpen(false)}>{n.label}</NavLink>)}</nav>}</header>
    <main className="max-w-6xl mx-auto px-5"><Outlet context={{ foundationSite } satisfies Context}/></main>
    <div className="mt-12"><EcosystemLinks current={site.slug} kind="arm"/></div>
    <footer className="border-t border-border bg-secondary"><div className="max-w-6xl mx-auto px-5 py-8 sm:py-12 grid gap-6 sm:gap-8 md:grid-cols-3"><div><h2 className="arm-heading text-xl font-bold mb-4">{site.name}</h2><p className="text-muted-foreground text-sm leading-relaxed">{site.footer}</p></div><nav className="flex flex-col gap-3">{nav.map(n => <Link key={n.to} to={n.to} className="text-sm underline underline-offset-4">{n.label}</Link>)}</nav><div className="flex flex-col gap-4 text-sm"><p>Enquiries: <a className="underline break-all" href={`mailto:${groupContact.generalEmail}`}>{groupContact.generalEmail}</a></p><Link className="underline" to="/">Back to Technophiles</Link></div></div></footer>
  </div>;
}
function Practices({ heading = true }: { heading?: boolean }) {
  return <>{heading && <PageHeading title={a.practicesIntro.title} text={a.practicesIntro.text}/>}<div className="grid gap-3 sm:gap-4 md:grid-cols-2">{a.practices.map(p => <Link key={p.slug} to={`/advisory/practices/${p.slug}`} className="border border-border rounded-lg bg-card p-5 sm:p-6 hover:border-primary transition-colors"><p className="text-sm text-primary mb-5">{p.number}</p><h2 className="arm-heading text-xl font-bold mb-4">{p.name}</h2><p className="text-muted-foreground leading-relaxed">{p.summary}</p></Link>)}</div><p className="mt-7 max-w-3xl leading-relaxed">{a.practicesIntro.closing}</p></>;
}
function Programmes({ heading = true }: { heading?: boolean }) {
  return <>{heading && <PageHeading title={f.programmesIntro.title} text={f.programmesIntro.text}/>}<div className="grid gap-4 md:grid-cols-2">{f.programmes.map(p => <Link key={p.slug} to={`/${f.slug}/programmes/${p.slug}`} className="border border-border rounded-lg bg-card p-6 hover:border-primary transition-colors"><p className="text-sm text-primary mb-5">{p.audience} | {p.sector}</p><h2 className="arm-heading text-2xl font-bold mb-4">{p.name}</h2><p className="text-muted-foreground leading-relaxed">{p.summary}</p></Link>)}</div><Notice>{f.programmesIntro.rule}</Notice></>;
}
function FoundationMethod() { return <Section title={f.method.title} text={f.method.text}><Cards items={f.method.strands} numbered columns={4}/><p className="mt-7">{f.method.closing}</p></Section>; }
function FoundationCreative() { return <Section title={f.artisticInnovation.title} text={f.artisticInnovation.text}><Cards items={f.artisticInnovation.items} columns={2}/></Section>; }
function FoundationSteps() { return <Section title={f.steps.title}><Notice>{f.steps.status}</Notice><div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">{f.steps.items.map(x => <div key={x.title}><h3 className="arm-heading font-bold text-xl mb-4">{x.title}</h3><List items={x.items}/></div>)}</div></Section>; }
export function ArmHome() {
  const { foundationSite } = useArm();
  const site = foundationSite ? f : a;
  usePageMeta(site.seo.title, site.seo.description);
  return <><Hero hero={site.hero}/><Section title={site.problem.title} text={site.problem.text}><Cards items={site.problem.items} columns={3}/></Section>{foundationSite ? <>
    <FoundationMethod/><div className="pb-8"><CTA secondary to={`/${f.slug}/method`}>{f.nav.method}</CTA></div>
    <FoundationCreative/>
    <Section title={f.programmesIntro.title} text={f.programmesIntro.text}><Programmes heading={false}/></Section>
    <Section title={f.different.title}><h3 className="arm-heading font-bold text-xl mb-5">{f.different.commitmentsTitle}</h3><List items={f.different.commitments}/><h3 className="arm-heading font-bold text-xl mt-10 mb-6">{f.different.recordTitle}</h3><Stats items={f.different.record}/></Section><FoundationSteps/>
  </> : <>
    <Section title={a.practicesIntro.title} text={a.practicesIntro.text}><Practices heading={false}/></Section>
    <Section id="fund-management-proposal" title={a.fundManagementProposal.title} text={a.fundManagementProposal.rationale}><Notice>{a.fundManagementProposal.status}</Notice><Cards items={a.fundManagementProposal.items} columns={4}/><p className="mt-6 text-muted-foreground">{a.fundManagementProposal.collaboration} <a href="#fund-manager-enquiry" className="text-primary font-medium underline underline-offset-4">{a.fundManagementProposal.collaborationCta}</a></p><div id="fund-manager-enquiry" className="scroll-mt-24"><ArmEnquiryForm foundationSite={false}/></div></Section>
    <Section title={a.method.title}><div className="grid gap-3 sm:gap-4 sm:grid-cols-2 lg:grid-cols-4">{a.method.stages.map((s,i) => <article key={s.title} className="border border-border bg-card rounded-lg p-5 sm:p-6"><p className="text-sm text-primary mb-5">{String(i+1).padStart(2,'0')}</p><h3 className="arm-heading font-bold text-xl mb-4">{s.title}</h3><List items={s.items}/></article>)}</div><p className="mt-7">{a.method.principle}</p></Section>
    <Section title={a.independence.title} text={a.independence.text}><Columns groups={a.independence.groups}/></Section>
  </>}</>;
}
export function AdvisoryPractices() { usePageMeta(`Consulting Practices in Kenya: ${a.name}`, a.seo.description); return <div className="pb-12"><Practices/></div>; }
export function AdvisoryPractice() {
  const { slug } = useParams();
  const requested = advisoryPracticeSlugAliases[slug ?? ""] ?? slug;
  const idx = a.practices.findIndex(p => p.slug === requested);
  const p = a.practices[idx];
  const supplyChain = requested === 'supply-chain-market-systems';
  usePageMeta(supplyChain ? supplySearch.title : `${p?.name ?? a.nav.practices} in Kenya: ${a.name}`, supplyChain ? supplySearch.description : p ? `${p.summary} Independent, operator led consulting from Nairobi for organisations working across Africa.` : a.seo.description);
  if (!p) return <div className="py-16"><PageHeading title={a.nav.practices}/><p className="mb-6">Practice not found.</p><CTA to="/advisory/practices">{a.practiceLabels.all}</CTA></div>;
  const previous = a.practices[idx-1], next = a.practices[idx+1];
  const enquiry = `/advisory/engage?practice=${p.slug}${supplyChain ? '#advisory-enquiry' : ''}`;
  return <article className="py-12 max-w-4xl">
    <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground mb-7"><Link to="/advisory" className="underline">{a.name}</Link> / <Link to="/advisory/practices" className="underline">{a.nav.practices}</Link> / {p.name}</nav>
    <p className="text-sm text-primary font-semibold mb-4">{p.number} | {p.name}</p>
    {supplyChain && <p className="text-sm text-muted-foreground mb-4">{supplySearch.location}</p>}
    <h1 className="arm-heading font-bold text-3xl sm:text-4xl leading-tight mb-7">{supplyChain ? supplySearch.heading : p.headline}</h1>
    {supplyChain && <><p className="text-lg font-semibold mb-5 leading-relaxed">{p.headline}</p><p className="text-lg text-muted-foreground mb-5 leading-relaxed">{supplySearch.context}</p></>}
    {p.intro.map(t => <p key={t} className="text-lg text-muted-foreground mb-5 leading-relaxed">{t}</p>)}
    {supplyChain && <div className="pt-2 pb-8"><CTA to={enquiry}>{supplySearch.enquiryLabel}</CTA></div>}
    <Section title={a.practiceLabels.services}><List items={p.services}/></Section>
    {p.grounding.length > 0 && <Section title={a.practiceLabels.grounding}><List items={p.grounding}/></Section>}
    {supplyChain ? <Section title={supplySearch.diagnosticTitle} text={supplySearch.diagnosticText}><CTA to={enquiry}>{supplySearch.enquiryLabel}</CTA></Section> : <CTA to={enquiry}>{a.practiceLabels.cta}</CTA>}
    <nav className="border-t border-border mt-12 pt-6 flex flex-wrap gap-5 justify-between text-sm">{previous && <Link className="inline-flex items-center gap-2 underline" to={`/advisory/practices/${previous.slug}`}><ArrowLeft size={16}/>{a.practiceLabels.previous}</Link>}<Link className="underline" to="/advisory/practices">{a.practiceLabels.all}</Link>{next && <Link className="inline-flex items-center gap-2 underline" to={`/advisory/practices/${next.slug}`}>{a.practiceLabels.next}<ArrowRight size={16}/></Link>}</nav>
  </article>;
}
export function AdvisoryRecord() {
  usePageMeta(`${a.nav.record} | ${a.name}`, a.record.text);
  return <><PageHeading title={a.record.title}/><Stats items={a.record.items}/><p className="mt-6">{a.record.text}</p><p className="text-sm text-muted-foreground mt-3">{a.record.note}</p>
    <Section title={a.formats.title} text={a.formats.text}><table className="hidden md:table w-full text-left"><thead><tr>{Object.values(a.formats.columns).map(x => <th key={x} className="p-4 border-b border-border text-primary">{x}</th>)}</tr></thead><tbody>{a.formats.items.map(x => <tr key={x.format}><th className="p-4 border-b border-border">{x.format}</th><td className="p-4 border-b border-border whitespace-nowrap">{x.duration}</td><td className="p-4 border-b border-border text-muted-foreground">{x.suited}</td></tr>)}</tbody></table><div className="md:hidden grid gap-4">{a.formats.items.map(x => <article key={x.format} className="border border-border rounded-lg bg-card p-5"><h3 className="arm-heading text-xl font-bold mb-3">{x.format}</h3><p className="text-primary text-sm mb-3">{x.duration}</p><p className="text-muted-foreground">{x.suited}</p></article>)}</div></Section>
    <Section title={a.leadership.title}><h3 className="arm-heading text-2xl font-bold">{a.leadership.principalName}</h3><p className="text-primary mt-3 mb-6">{a.leadership.principalTitle}</p><List items={a.leadership.bio}/><h3 className="arm-heading text-xl font-bold mt-10 mb-5">{a.leadership.benchTitle}</h3><Roles items={a.leadership.bench}/></Section></>;
}
export function AdvisoryEngage() {
  usePageMeta(`${a.nav.engage} | ${a.name}`, a.engage.lead);
  return <><PageHeading title={a.engage.title} text={a.engage.lead}/><Section title={a.engage.howTitle}><Cards items={a.engage.how} columns={4}/></Section><Section title={a.engage.valueTitle}><List items={a.engage.value}/></Section><Section title={a.engage.partnersTitle} text={a.engage.partnersText}><Columns groups={a.engage.partners}/></Section><ArmEnquiryForm foundationSite={false}/></>;
}
export function FoundationMethodPage() { usePageMeta(`${f.nav.method} | ${f.name}`, f.method.text); return <><PageHeading title={f.method.title} text={f.method.text}/><Cards items={f.method.strands} numbered columns={4}/><p className="mt-7 pb-4">{f.method.closing}</p><div className="pb-12"><FoundationCreative/></div></>; }
export function FoundationProgrammes() { usePageMeta(`${f.nav.programmes} | ${f.name}`, f.programmesIntro.text); return <div className="pb-12"><Programmes/></div>; }
export function FoundationProgramme() {
  const { slug } = useParams();
  const p = f.programmes.find(p => p.slug === slug);
  usePageMeta(`${p?.name ?? f.nav.programmes} | ${f.name}`, p?.summary ?? f.programmesIntro.text);
  if (!p) return <div className="py-16"><PageHeading title={f.nav.programmes}/><p className="mb-6">Programme not found.</p><CTA to={`/${f.slug}/programmes`}>{f.programmeLabels.all}</CTA></div>;
  return <article className="py-12"><nav className="text-sm text-muted-foreground mb-7"><Link to={`/${f.slug}`} className="underline">{f.name}</Link> / <Link to={`/${f.slug}/programmes`} className="underline">{f.nav.programmes}</Link> / {p.name}</nav><p className="text-primary text-sm mb-4">{p.name} | {p.audience} | {p.sector}</p><h1 className="arm-heading font-bold text-3xl sm:text-4xl max-w-4xl leading-tight mb-7">{p.headline}</h1>{p.intro.map(t => <p key={t} className="text-lg text-muted-foreground mb-5 max-w-3xl leading-relaxed">{t}</p>)}<Section title={f.programmeLabels.strands}><Cards items={p.strands} columns={4}/></Section><p>{f.programmeLabels.assessment}</p><Notice>{f.programmeLabels.status}</Notice><CTA to={`/${f.slug}/partner?programme=${p.slug}`}>{f.programmeLabels.cta}</CTA><div className="mt-10"><Link className="underline" to={`/${f.slug}/programmes`}>{f.programmeLabels.all}</Link></div></article>;
}
export function FoundationGovernance() {
  usePageMeta(`${f.nav.governance} | ${f.name}`, f.governance.text);
  return <><PageHeading title={f.governance.title} text={f.governance.text}/><Columns groups={f.governance.groups}/><FoundationSteps/><Section title={f.leadership.title}><h3 className="arm-heading text-2xl font-bold">{f.leadership.founderName}</h3><p className="text-primary mt-3 mb-6">{f.leadership.founderTitle}</p><List items={f.leadership.bio}/><h3 className="arm-heading text-xl font-bold mt-10 mb-5">{f.leadership.rolesTitle}</h3><Roles items={f.leadership.roles}/></Section></>;
}
export function FoundationPartner() {
  usePageMeta(`${f.nav.partner} | ${f.name}`, f.partner.lead);
  return <><PageHeading title={f.partner.title} text={f.partner.lead}/><div className="pb-12"><Cards items={f.partner.options} columns={4}/></div><Section title={f.partner.unlocksTitle}><List items={f.partner.unlocks}/></Section><Section title={f.partner.needsTitle} text={f.partner.needsText}><Columns groups={f.partner.needs}/></Section><ArmEnquiryForm foundationSite/></>;
}
