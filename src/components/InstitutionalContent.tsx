import { Link } from 'react-router-dom';
import { institutionalLinks, portfolio, evidence, asAt, currentFocus, milestoneRound, type ContentBlock } from '@/data/institutional';
import { getVentureRaiseShort } from '@/lib/fundraising';
import { Button } from '@/components/ui/button';
import MessageDialog from '@/components/MessageDialog';

const eyebrow = 'font-mono text-xs text-primary uppercase tracking-wider';

export function InstitutionBlock({ block }: { block: ContentBlock }) {
  return (
    <section className="py-10 sm:py-14 border-t border-border">
      <h2 className="font-heading text-2xl sm:text-3xl font-semibold tracking-tight mb-5">{block.title}</h2>
      {block.text && <p className="text-muted-foreground leading-relaxed max-w-3xl">{block.text}</p>}
      {block.items && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {block.items.map(item => (
            <article key={item.title} className="rounded-xl border border-border bg-card p-6">
              <h3 className="font-heading text-lg font-semibold mb-3">{item.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{item.text}</p>
            </article>
          ))}
        </div>
      )}
      {block.list && (
        <ul className="grid gap-3 sm:grid-cols-2 text-muted-foreground list-disc pl-5">
          {block.list.map(item => <li key={item} className="pl-1 leading-relaxed">{item}</li>)}
        </ul>
      )}
    </section>
  );
}

function Fact({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="border-t border-border pt-3">
      <dt className="text-xs font-semibold mb-1">{label}</dt>
      <dd className="text-sm text-muted-foreground leading-relaxed">{children}</dd>
    </div>
  );
}

export function PortfolioCards() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {portfolio.map(v => (
        <article key={v.slug} className="rounded-2xl border border-border bg-card p-6 flex flex-col">
          <div className="flex items-center justify-between gap-3 mb-5">
            {v.logo && <img src={v.logo} alt="" className="w-12 h-12 rounded-lg object-contain bg-background" />}
            <span className="font-mono text-[0.65rem] text-primary uppercase tracking-wider text-right">{v.role}</span>
          </div>
          <h3 className="font-heading text-xl font-semibold mb-3">
            <Link to={v.to} className="hover:text-primary underline-offset-4 hover:underline">{v.name}</Link>
          </h3>
          <p className="text-sm leading-relaxed mb-5">{v.problem}</p>
          <dl className="grid gap-3 mb-5">
            <Fact label="Status">In development, as at {asAt}. {v.leader}.</Fact>
            <Fact label="How it earns">{v.model}</Fact>
            <Fact label="Next evidence gate">{v.gate}</Fact>
            <Fact label="Capital that fits">{v.capital}</Fact>
          </dl>
          {v.tier === 'Now raising' && <p className="text-sm font-semibold mb-5">Planning ask: {getVentureRaiseShort(v.slug)}, sought and not secured.</p>}
          <MessageDialog topic="Partnership enquiry" detail={`${v.name}: ${v.cta}`} title={`${v.cta}: ${v.name}`}>
            <button type="button" className="mt-auto text-left text-sm font-semibold text-primary underline underline-offset-4">{v.cta}</button>
          </MessageDialog>
        </article>
      ))}
    </div>
  );
}

export function EvidenceStrip() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {evidence.map(item => (
        <article key={item.title} className="border-t-2 border-primary bg-card p-5 flex flex-col">
          <p className="font-mono text-[0.6rem] uppercase tracking-widest text-primary mb-4">{item.label}</p>
          <p className="font-heading text-3xl font-semibold mb-2">{item.value}</p>
          <h3 className="font-semibold text-sm mb-3">{item.title}</h3>
          <p className="text-xs leading-relaxed text-muted-foreground mb-4">{item.text}</p>
          <p className="mt-auto text-[0.7rem] leading-relaxed text-muted-foreground border-t border-border pt-3">{item.source}</p>
        </article>
      ))}
    </div>
  );
}

export function FocusBlock() {
  return (
    <aside aria-label="Current focus" className="rounded-2xl border border-primary bg-card p-6 sm:p-7">
      <p className={`${eyebrow} mb-3`}>Our current focus</p>
      <p className="font-heading text-2xl font-semibold mb-5">
        <Link to={currentFocus.to} className="hover:text-primary">{currentFocus.name}</Link>
        <span className="block text-sm font-normal text-muted-foreground mt-1">Lead venture</span>
      </p>
      <dl className="grid gap-3 mb-6">
        {currentFocus.rows.map(row => <Fact key={row.label} label={row.label}>{row.text}</Fact>)}
      </dl>
      <MessageDialog topic="Investor enquiry" detail="Request for the Real Artisan investor pack" title="Request the investor pack">
        <Button className="rounded-full w-full min-h-12">Request the investor pack</Button>
      </MessageDialog>
    </aside>
  );
}

export function MilestoneRound() {
  return (
    <section className="py-10 sm:py-14 border-t border-border">
      <h2 className="font-heading text-2xl sm:text-3xl font-semibold tracking-tight mb-3">{milestoneRound.title}</h2>
      <p className="text-muted-foreground leading-relaxed max-w-3xl mb-7">{milestoneRound.note}</p>
      <dl className="grid gap-px bg-border border border-border rounded-xl overflow-hidden sm:grid-cols-2">
        {milestoneRound.fields.map(field => (
          <div key={field.label} className="bg-card p-5">
            <dt className={`${eyebrow} mb-2`}>{field.label}</dt>
            <dd className="text-sm leading-relaxed">{field.text}</dd>
          </div>
        ))}
      </dl>
      <div className="flex flex-wrap gap-3 mt-7">
        <MessageDialog topic="Investor enquiry" detail="Request for the Real Artisan investor pack and data room" title="Request the investor pack">
          <Button className="rounded-full min-h-12 px-6">Request the investor pack</Button>
        </MessageDialog>
        <Button asChild variant="outline" className="rounded-full min-h-12 px-6"><Link to="/real-artisan/investors">Read the Real Artisan investor page</Link></Button>
      </div>
    </section>
  );
}

export function ReadinessTable() {
  return (
    <section className="py-10 sm:py-14 border-t border-border">
      <h2 className="font-heading text-2xl sm:text-3xl font-semibold tracking-tight mb-3">Where every venture stands</h2>
      <p className="text-muted-foreground leading-relaxed max-w-3xl mb-7">One row per venture, as at {asAt}. Only Real Artisan and AgroEvolution are raising. The rest show what must be true before they ask for capital.</p>
      <div className="grid gap-4 lg:hidden">
        {portfolio.map(v => (
          <article key={v.slug} className="rounded-xl border border-border bg-card p-5">
            <h3 className="font-heading text-lg font-semibold">{v.name}</h3>
            <p className="font-mono text-[0.65rem] text-primary uppercase tracking-wider mt-1 mb-4">{v.role}</p>
            <dl className="grid gap-3">
              <Fact label="Customer problem">{v.problem}</Fact>
              <Fact label="Proof so far">{v.proof}</Fact>
              <Fact label="Still needed">{v.leader}.</Fact>
              <Fact label="Next gate">{v.gate}</Fact>
              <Fact label="Capital type">{v.capital}</Fact>
            </dl>
          </article>
        ))}
      </div>
      <div className="hidden lg:block rounded-xl border border-border overflow-hidden">
        <table className="w-full text-sm text-left align-top">
          <thead className="bg-secondary">
            <tr>{['Venture', 'Customer problem', 'Proof so far', 'Still needed', 'Next gate', 'Capital type'].map(h => <th key={h} scope="col" className="p-4 font-semibold">{h}</th>)}</tr>
          </thead>
          <tbody>
            {portfolio.map(v => (
              <tr key={v.slug} className="border-t border-border bg-card align-top">
                <th scope="row" className="p-4 font-semibold"><Link to={v.to} className="hover:text-primary">{v.name}</Link><span className="block font-mono text-[0.6rem] text-primary uppercase tracking-wider font-normal mt-1">{v.role}</span></th>
                <td className="p-4 text-muted-foreground">{v.problem}</td>
                <td className="p-4 text-muted-foreground">{v.proof}</td>
                <td className="p-4 text-muted-foreground">{v.leader}.</td>
                <td className="p-4 text-muted-foreground">{v.gate}</td>
                <td className="p-4 text-muted-foreground">{v.capital}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

const groupParts = [
  { title: 'Cash engine', text: 'Technophiles Advisory', note: 'Fee earning and operating', to: '/advisory' },
  { title: 'Lead ventures', text: 'Real Artisan and AgroEvolution', note: 'Equity against milestones', to: '/portfolio' },
  { title: 'Project finance', text: 'Processing and Fin Clean Tech', note: 'Ring fenced and contract backed', to: '/agroevolution/processing' },
  { title: 'Staged pipeline', text: 'EcoCircular, SheRise, HealthConnect and Prime Sustainable', note: 'Each waits for its gate', to: '/portfolio' },
];
export function StructureDiagram() {
  return (
    <section aria-label="How the group fits together" className="rounded-2xl border border-border bg-card p-5 sm:p-8">
      <div className="text-center border border-primary rounded-xl p-6 mb-7">
        <p className={`${eyebrow} mb-2`}>The parent</p>
        <h2 className="font-heading text-xl font-semibold">Technophiles Conglomerate Africa</h2>
        <p className="text-sm text-muted-foreground mt-2">Strategy · Capital allocation · Governance · Shared services</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {groupParts.map(x => (
          <Link key={x.title} to={x.to} className="rounded-xl border border-border p-5 hover:border-primary">
            <p className="font-mono text-[0.65rem] text-primary mb-3 uppercase tracking-wider">{x.title}</p>
            <p className="text-sm font-semibold mb-2">{x.text}</p>
            <p className="text-xs text-muted-foreground">{x.note}</p>
          </Link>
        ))}
      </div>
      <p className="text-xs text-muted-foreground mt-6 leading-relaxed">
        Impact arms: <Link to="/fundi-africa-foundation" className="underline">Fundi Africa Foundation</Link> and <Link to="/youthrise" className="underline">YouthRise</Link>. Funded by grants and partners, with their own governance and accounts, and never by diluting commercial equity.
      </p>
    </section>
  );
}

export function InstitutionalLinks() {
  return (
    <div className="flex flex-wrap gap-3">
      {institutionalLinks.map(x => <Button key={x.to} asChild variant="outline" className="rounded-full"><Link to={x.to}>{x.label}</Link></Button>)}
    </div>
  );
}
