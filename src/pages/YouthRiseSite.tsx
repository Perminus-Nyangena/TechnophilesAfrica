import youthriseLogo from '@/assets/ventures/youthrise-logo.png';
import { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { youthrise as y, groupContact } from '@/data/groupSites';
import { EcosystemLinks, ParentStrip, ScrollToTop, usePageMeta } from '@/components/subsite/shared';
import { Button } from '@/components/ui/button';
import ArmEnquiryForm from '@/components/group/ArmEnquiryForm';
import { Cards, Columns, CTA, Hero, List, Notice, PageHeading, Section } from '@/components/group/presentation';
import { leaderPhoto } from '@/lib/leader-photos';

const base = `/${y.slug}`;
const nav = [
  { label: y.nav.home, to: base, end: true },
  { label: y.nav.focus, to: `${base}/focus-areas` },
  { label: y.nav.leadership, to: `${base}/leadership` },
  { label: y.nav.work, to: `${base}/work-with-us` },
];

export function YouthRiseLayout() {
  const [open, setOpen] = useState(false);
  const navClass = ({ isActive }: { isActive: boolean }) => `text-sm font-semibold px-3 py-2 rounded-lg ${isActive ? 'bg-primary text-primary-foreground' : 'hover:bg-secondary'}`;
  return <div className="arm-theme youthrise-theme min-h-screen">
    <ScrollToTop/><ParentStrip text={y.byline} back="Back to Technophiles"/>
    <header className="sticky top-0 z-40 bg-background/95 backdrop-blur border-b border-border"><div className="max-w-6xl mx-auto px-5 py-4 flex items-center justify-between gap-4">
      <Link to={base} className="min-w-0 flex items-center gap-3"><img src={youthriseLogo} alt={`${y.name} logo`} width={44} height={44} className="w-11 h-11 rounded-lg bg-white object-contain p-0.5 shrink-0"/><span className="min-w-0"><p className="arm-heading text-xl sm:text-2xl font-bold leading-tight">{y.name}</p><p className="text-xs text-muted-foreground mt-2 max-w-xs">{y.byline}</p></span></Link>
      <nav className="hidden lg:flex gap-1" aria-label={y.name}>{nav.map(n => <NavLink className={navClass} end={n.end} key={n.to} to={n.to}>{n.label}</NavLink>)}</nav>
      <Button className="lg:hidden shrink-0" size="icon" variant="ghost" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</Button>
    </div>{open && <nav className="lg:hidden flex flex-col gap-2 px-5 py-4 border-t border-border">{nav.map(n => <NavLink key={n.to} to={n.to} end={n.end} className={navClass} onClick={() => setOpen(false)}>{n.label}</NavLink>)}</nav>}</header>
    <main className="max-w-6xl mx-auto px-5"><Outlet/></main>
    <div className="mt-12"><EcosystemLinks current={y.slug} kind="arm"/></div>
    <footer className="border-t border-border bg-secondary"><div className="max-w-6xl mx-auto px-5 py-8 sm:py-12 grid gap-6 sm:gap-8 md:grid-cols-3"><div><h2 className="arm-heading text-xl font-bold mb-4">{y.name}</h2><p className="text-muted-foreground text-sm leading-relaxed">{y.footer}</p></div><nav className="flex flex-col gap-3">{nav.map(n => <Link key={n.to} to={n.to} className="text-sm underline underline-offset-4">{n.label}</Link>)}</nav><div className="flex flex-col gap-4 text-sm"><p>Enquiries: <a className="underline break-all" href={`mailto:${groupContact.generalEmail}`}>{groupContact.generalEmail}</a></p><Link className="underline" to="/">Back to Technophiles</Link></div></div></footer>
  </div>;
}

function Person({ name, title, text }: { name: string; title: string; text: string[] }) {
  const photo = leaderPhoto(name);
  return <article className="border border-border bg-card rounded-lg p-5 sm:p-6 flex flex-col sm:flex-row gap-5">
    {photo && <img src={photo} alt={name} loading="lazy" className="w-28 h-28 rounded-lg object-cover shrink-0"/>}
    <div><h3 className="arm-heading text-xl font-bold">{name}</h3><p className="text-sm text-primary font-semibold mb-3">{title}</p>{text.map(t => <p key={t} className="text-muted-foreground leading-relaxed mb-2">{t}</p>)}</div>
  </article>;
}

export function YouthRiseHome() {
  usePageMeta(y.seo.title, y.seo.description);
  return <>
    <Hero hero={y.hero}/>
    <Section title={y.standWith.title} text={y.standWith.text}><List items={y.standWith.items}/><Notice>{y.standWith.note}</Notice></Section>
    <Section title={y.focusIntro.title} text={y.focusIntro.text}><Cards items={y.focusAreas.slice(0, 6)} columns={3}/><div className="mt-7"><CTA secondary to={`${base}/focus-areas`}>See all twelve focus areas</CTA></div></Section>
    <Section title={y.artisticInnovation.title} text={y.artisticInnovation.text}><Cards items={y.artisticInnovation.items} columns={2}/></Section>
    <Section title={y.takePart.title} text={y.takePart.text}><Cards items={y.takePart.items} numbered columns={3}/></Section>
    <Section title={y.leadership.title}><div className="grid gap-4 md:grid-cols-2"><Person name={y.leadership.executiveName} title={y.leadership.executiveTitle} text={y.leadership.executiveBio}/></div><div className="mt-7"><CTA to={`${base}/leadership`}>{y.nav.leadership}</CTA></div></Section>
    <Section title={y.commitments.title}><List items={y.commitments.items}/></Section>
    <div className="py-10"><CTA to={`${base}/work-with-us`}>{y.nav.work}</CTA></div>
  </>;
}

export function YouthRiseFocus() {
  usePageMeta(`${y.nav.focus} | ${y.name}`, y.focusIntro.text);
  return <div className="pb-12"><PageHeading title={y.focusIntro.title} text={y.focusIntro.text}/><Cards items={y.focusAreas} numbered columns={3}/>
    <Section title={y.artisticInnovation.title} text={y.artisticInnovation.text}><Cards items={y.artisticInnovation.items} columns={2}/></Section>
    <Section title={y.boyGirl.title} text={y.boyGirl.text}><Cards items={y.boyGirl.items} columns={3}/></Section>
    <Section title={y.gender.title} text={y.gender.text}><Columns groups={y.gender.groups}/></Section>
    <div className="pt-4"><CTA to={`${base}/work-with-us`}>{y.nav.work}</CTA></div></div>;
}

export function YouthRiseLeadership() {
  const l = y.leadership;
  usePageMeta(`${y.nav.leadership} | ${y.name}`, l.councilText);
  return <div className="pb-12"><PageHeading title={l.title} text={l.executiveBio[1]}/>
    <div className="grid gap-4 md:grid-cols-2"><Person name={l.executiveName} title={l.executiveTitle} text={l.executiveBio}/></div>
    <Section title={l.councilTitle} text={l.councilText}><Notice>{y.standWith.note}</Notice></Section>
    <Section title={l.patronTitle}><Person name={l.patronName} title={l.patronTitle} text={[l.patronText]}/></Section>
    <Section title={y.commitments.title}><List items={y.commitments.items}/></Section></div>;
}

export function YouthRiseWork() {
  usePageMeta(`${y.nav.work} | ${y.name}`, y.work.lead);
  return <div className="pb-12"><PageHeading title={y.work.title} text={y.work.lead}/><Cards items={y.work.options} columns={2}/><div className="mt-8"><ArmEnquiryForm youthriseSite/></div></div>;
}
