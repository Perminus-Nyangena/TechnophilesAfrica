import { leaderPhoto } from '@/lib/leader-photos';
import type { InvestorLabels, Investors } from '@/data/ventures';
import { Cards, Columns, List, Notice, PageHeading, Section } from '@/components/group/presentation';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
export default function InvestorContent({data,labels,to,status}:{data:Investors;labels:InvestorLabels;to:string;status?:string}) {
  return <article className="investor-page pb-12"><PageHeading title={labels.title} text={labels.lead}/>{status && <Notice>{status}</Notice>}
    <Section title={labels.ask}><p className="arm-heading text-3xl sm:text-4xl font-bold text-primary mb-4">{data.ask}</p><p>{data.askText}</p></Section>
    <Section title={labels.useOfFunds}><div className="space-y-6">{data.useOfFunds.map(row=><div key={row.title} className="grid gap-4 sm:grid-cols-[8rem_1fr]"><div><p className="text-xl font-bold text-primary mb-2">{row.share}</p><progress max={100} value={parseFloat(row.share)} aria-label={row.title} className="fund-share w-full h-2"/></div><div><h3 className="arm-heading text-xl font-bold mb-2">{row.title}</h3><p className="text-muted-foreground">{row.text}</p></div></div>)}</div></Section>
    {data.programme && <Section title={data.programme.title}>
      <p className="arm-heading text-3xl font-bold text-primary mb-4">USD {data.programme.totalUsd.toLocaleString('en-US')}</p>
      <p className="mb-4">USD {data.programme.equityUsd.toLocaleString('en-US')} equity plus USD {data.programme.catalyticUsd.toLocaleString('en-US')} grants and catalytic capital.</p>
      <Notice>{data.programme.note}</Notice>
      <h3 className="arm-heading text-xl font-bold mt-8 mb-5">Programme use of funds</h3>
      <Cards items={data.programme.useOfFunds.map(row => ({title: row.title, text: `USD ${row.amountUsd.toLocaleString('en-US')}`}))} columns={4}/>
    </Section>}
    <Section title={labels.unlocks}><List items={data.unlocks}/></Section>
    <Section title={labels.revenue}><Cards items={data.revenue} columns={4}/><p className="text-sm text-muted-foreground mt-6">{labels.revenueNote}</p></Section>
    {data.gtm && <Section title={data.gtm.title} text={data.gtm.lead}><Cards items={data.gtm.items} columns={3}/></Section>}
    <Section title={labels.milestones}>{labels.milestonesNote && <Notice>{labels.milestonesNote}</Notice>}<div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">{data.milestones.map(m=><div key={m.period}><h3 className="arm-heading text-xl font-bold mb-4">{m.period}</h3><List items={m.items}/></div>)}</div></Section>
    <Section title={labels.team}><h3 className="arm-heading text-xl font-bold mb-5">{labels.founder}</h3><List items={data.founder}/>{data.leaders?.map(l=><div key={l.name} className="mt-8 flex gap-4 items-start">{leaderPhoto(l.name) && <img src={leaderPhoto(l.name)} alt={l.name} loading="lazy" className="w-20 h-20 rounded-lg object-cover shrink-0"/>}<div><h3 className="arm-heading text-xl font-bold">{l.name}</h3><p className="text-sm text-primary mb-2">{l.role}</p><p className="text-muted-foreground">{l.text}</p></div></div>)}<h3 className="arm-heading text-xl font-bold mt-10 mb-5">{labels.hiring}</h3><div className="grid gap-4 md:grid-cols-3">{data.hiring.map(h=><article key={h.role} className="rounded-lg border border-border bg-card p-5"><p className="text-sm text-primary mb-3">{h.when}</p><h4 className="arm-heading text-xl font-bold mb-3">{h.role}</h4><p className="text-muted-foreground">{h.text}</p></article>)}</div></Section>
    <Section title={labels.needs} text={data.needsText}><Columns groups={data.needs}/></Section>
    {to.startsWith('mailto:')?<Button asChild size="lg" className="h-auto min-h-12 whitespace-normal py-3"><a href={to}>{labels.cta}</a></Button>:<Button asChild size="lg" className="h-auto min-h-12 whitespace-normal py-3"><Link to={to}>{labels.cta}</Link></Button>}<p className="text-sm text-muted-foreground mt-7 max-w-3xl">{labels.disclaimer}</p>
  </article>;
}