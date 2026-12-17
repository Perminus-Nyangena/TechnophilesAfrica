import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { groupPage as g, founderBio, groupContact } from "@/data/groupSites";
import { ScrollToTop, usePageMeta } from "@/components/subsite/shared";
import { Cards, Columns, CTA, Hero, List, Notice, Roles, Section, Stats } from "@/components/group/presentation";

export default function GroupPage() {
  const { hash } = useLocation();
  usePageMeta(g.seo.title, g.seo.description);
  useEffect(() => { if (hash) document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' }); }, [hash]);
  const contact = g.contactText.split(groupContact.email);
  return <div className="group-page"><ScrollToTop/><Navbar/><main className="max-w-6xl mx-auto px-5 pt-32">
    <Hero hero={g.hero}/>
    <Section id="structure" title={g.structure.title} text={g.structure.text}>
      <div className="overflow-x-auto"><table className="w-full text-left min-w-[720px]"><thead><tr>{Object.values(g.structure.columns).map(x => <th key={x} className="p-4 border-b border-border text-sm text-primary">{x}</th>)}</tr></thead><tbody>{g.structure.layers.map(x => <tr key={x.layer} className="align-top"><th className="p-4 border-b border-border font-semibold whitespace-nowrap">{x.layer}</th><td className="p-4 border-b border-border font-medium">{x.entity}</td><td className="p-4 border-b border-border text-muted-foreground">{x.role}</td><td className="p-4 border-b border-border text-sm">{x.capital}</td></tr>)}</tbody></table></div>
      <div className="mt-10"><Cards items={g.structure.ownership} columns={4}/></div>
    </Section>
    <Section id="governance" title={g.governance.title} text={g.governance.text}><Cards items={g.governance.items} numbered columns={4}/><h3 className="font-heading text-xl font-bold mt-10 mb-5">The decision rule for every venture</h3><Cards items={g.governance.gates} columns={3}/></Section>
    <Section id="evidence" title={g.evidence.title} text={g.evidence.text}><Cards items={g.evidence.items} numbered columns={4}/></Section>
    <Section title={g.gaps.title} text={g.gaps.text}><Cards items={g.gaps.items} columns={3}/></Section>
    <Section id="arms" title={g.arms.title} text={g.arms.text}><div className="grid gap-4 lg:grid-cols-3">{g.arms.items.map(x => <article key={x.name} className="flex flex-col border border-border bg-card rounded-lg p-6"><h3 className="font-heading text-xl font-bold mb-3">{x.name}</h3><p className="text-primary text-sm mb-4">{x.status}</p><p className="text-muted-foreground mb-4">{x.text}</p><p className="font-semibold mb-6">{x.role}</p><div className="mt-auto"><CTA to={x.to}>{x.cta}</CTA></div></article>)}</div><Notice>{g.arms.rule}</Notice></Section>
    <Section id="ventures" title={g.ventures.title} text={g.ventures.text}>
      <table className="hidden md:table w-full text-left"><thead><tr>{Object.values(g.ventures.columns).map(x => <th key={x} className="p-4 border-b border-border text-sm text-primary">{x}</th>)}</tr></thead><tbody>{g.ventures.items.map(x => <tr key={x.name}><th className="p-4 border-b border-border font-semibold"><Link to={x.to} className="underline underline-offset-4">{x.name}</Link></th><td className="p-4 border-b border-border text-muted-foreground">{x.does}</td><td className="p-4 border-b border-border whitespace-nowrap">{x.preSeed}</td></tr>)}</tbody></table>
      <div className="grid gap-4 md:hidden">{g.ventures.items.map(x => <article key={x.name} className="border border-border bg-card rounded-lg p-5"><h3 className="text-xl font-bold mb-3"><Link to={x.to} className="underline underline-offset-4">{x.name}</Link></h3><p className="text-muted-foreground mb-4">{x.does}</p><p className="text-primary">{g.ventures.columns.preSeed}: {x.preSeed}</p></article>)}</div>
    </Section>
    <Section title={g.fit.title} text={g.fit.text}><Cards items={g.fit.items} numbered columns={4}/><p className="mt-7">{g.fit.closing}</p></Section>
    <Section title={g.exportManufacturing.title} text={g.exportManufacturing.text}><Cards items={g.exportManufacturing.items} columns={4}/><p className="mt-7">{g.exportManufacturing.support}</p><p className="text-sm text-muted-foreground mt-4">{g.exportManufacturing.note}</p></Section>
    <div className="grid gap-10 lg:grid-cols-2 border-t border-border py-12"><div><h2 className="font-heading text-2xl font-bold mb-6">{g.beliefs.title}</h2><List items={g.beliefs.items}/></div><div><h2 className="font-heading text-2xl font-bold mb-6">{g.record.title}</h2><div className="group-record"><Stats items={g.record.items}/></div></div></div>
    <Section title={g.status.title} text={g.status.summary}><p className="text-sm text-muted-foreground mb-7">{g.status.note}</p><div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{g.status.roadmap.map(x => <div key={x.period}><h3 className="text-primary font-bold mb-4">{x.period}</h3><List items={x.items}/></div>)}</div></Section>
    <Section title={g.team.title}><h3 className="font-heading text-2xl font-bold">{g.team.founderName}</h3><p className="text-primary mt-2 mb-6">{g.team.founderTitle}</p><List items={founderBio}/><h3 className="font-heading text-xl font-bold mt-10 mb-5">{g.team.addingTitle}</h3><Roles items={g.team.adding}/></Section>
    <Section id="work-with-us" title={g.work.title}><p className="font-heading text-4xl sm:text-5xl font-bold text-primary mb-4">{g.work.amount}</p><p className="text-muted-foreground mb-8">{g.work.amountText}</p><Cards items={g.work.ways} columns={4}/><h3 className="font-heading text-xl font-bold mt-10 mb-5">{g.work.possibleTitle}</h3><List items={g.work.possible}/><p className="text-sm text-muted-foreground mt-7">{g.work.investorNote}</p></Section>
    <Section title={g.needs.title} text={g.needs.text}><Columns groups={g.needs.groups}/></Section>
    <Section title={g.contactTitle}><p className="leading-relaxed break-words">{contact[0]}<a className="text-primary underline" href={`mailto:${groupContact.email}`}>{groupContact.email}</a>{contact[1]}</p></Section>
  </main><Footer/></div>;
}
