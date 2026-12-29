import { Link, useLocation } from 'react-router-dom';
import { institutionalPages, investorClosing, homeTitle, homeLead, groupDescription, advisoryLine, entryPaths, whyWeWin, builderRoles, asAt } from '@/data/institutional';
import { InstitutionBlock, PortfolioCards, EvidenceStrip, StructureDiagram, InstitutionalLinks, FocusBlock, MilestoneRound, ReadinessTable } from '@/components/InstitutionalContent';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ContactSection from '@/components/ContactSection';
import MessageDialog from '@/components/MessageDialog';
import PaymentsSection from '@/components/PaymentsSection';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { ScrollToTop, usePageMeta } from '@/components/subsite/shared';
import { Button } from '@/components/ui/button';

const eyebrow = 'font-mono text-xs text-primary uppercase tracking-wider mb-4';
const h2 = 'font-heading text-3xl sm:text-4xl font-semibold tracking-tight';

function Home() {
  return (
    <>
      <header className="grid gap-10 lg:grid-cols-[1.5fr_1fr] items-start pb-14 sm:pb-20">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary mb-6">Nairobi, Kenya · Built by operators</p>
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.1] tracking-tight mb-7">{homeTitle}</h1>
          <p className="text-lg sm:text-xl leading-relaxed max-w-2xl mb-5">{homeLead}</p>
          <p className="text-base text-muted-foreground leading-relaxed max-w-2xl">{advisoryLine}</p>
          <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 mt-8">
            {entryPaths.map((path, i) => (
              <Button key={path.to} asChild variant={i === 2 ? 'default' : 'outline'} className="rounded-full h-auto min-h-12 px-6 py-3 whitespace-normal">
                <Link to={path.to}>{path.label}</Link>
              </Button>
            ))}
          </div>
        </div>
        <FocusBlock />
      </header>

      <section id="dashboard" className="py-14 sm:py-20 border-t border-border">
        <p className={eyebrow}>Proof, as at {asAt}</p>
        <h2 className={`${h2} mb-4`}>The demand is already on record.</h2>
        <p className="text-muted-foreground max-w-3xl mb-8 leading-relaxed">These are the numbers we stand behind today. Each one says exactly what it counts, and we never add interest, orders and sales into a single figure.</p>
        <EvidenceStrip />
      </section>

      <section className="py-14 sm:py-20 border-t border-border">
        <p className={eyebrow}>Why Technophiles can win</p>
        <h2 className={`${h2} mb-8`}>We have run these supply chains. Now we are building our own.</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {whyWeWin.map(item => (
            <article key={item.title} className="rounded-xl border border-border bg-card p-6">
              <h3 className="font-heading text-lg font-semibold mb-3">{item.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="py-14 sm:py-20 border-t border-border">
        <p className={eyebrow}>How the group fits together</p>
        <h2 className={`${h2} mb-4`}>One parent. The right capital for each part.</h2>
        <p className="text-muted-foreground max-w-3xl mb-8 leading-relaxed">Advisory earns fees today. The lead ventures raise equity against milestones. Assets and programmes are financed on their own terms, so no investor is asked to fund everything at once.</p>
        <StructureDiagram />
      </section>

      <section id="ecosystem" className="border-t border-border py-14 sm:py-20">
        <p className={eyebrow}>The portfolio</p>
        <h2 className={`${h2} mb-4`}>Seven ventures, each with a role and a next gate.</h2>
        <p className="text-muted-foreground max-w-3xl mb-8 leading-relaxed">The breadth is the vision. The order is the discipline. Every venture shows the problem it solves, where it stands today and what must be true before it scales.</p>
        <PortfolioCards />
        <Link to="/agroevolution/processing" className="inline-block mt-6 text-primary font-semibold underline">See AgroEvolution Processing and the Value Addition Factory</Link>
      </section>

      <section id="investor" className="py-14 sm:py-20 border-t border-border">
        <p className={eyebrow}>For investors</p>
        <h2 className={`${h2} mb-4`}>Back one milestone, not seven ventures.</h2>
        <p className="text-muted-foreground mb-6 max-w-3xl leading-relaxed">Start with Real Artisan: confirmed orders, a defined first order cycle and a budget you can hold us to. Company records are shared through the data room after a short conversation.</p>
        <div className="flex flex-wrap gap-3">
          <Button asChild className="rounded-full min-h-12 px-6"><Link to="/investors">See the current milestone round</Link></Button>
          <MessageDialog topic="Investor enquiry" detail="Request to discuss financing" title="Discuss financing">
            <Button variant="outline" className="rounded-full min-h-12 px-6">Discuss financing</Button>
          </MessageDialog>
        </div>
      </section>

      <section id="careers" className="py-14 sm:py-20 border-t border-border">
        <p className={eyebrow}>Careers</p>
        <h2 className={`${h2} mb-6`}>Builders before executives.</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          {builderRoles.map(role => (
            <article key={role.title} className="bg-card border border-border rounded-xl p-5">
              <h3 className="font-semibold mb-3">{role.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{role.text}</p>
            </article>
          ))}
        </div>
        <Button asChild variant="outline" className="rounded-full min-h-12 px-6 mt-6"><Link to="/careers">Join the team</Link></Button>
      </section>
      <InstitutionalLinks />
    </>
  );
}

export default function InstitutionalPage({ pageKey }: { pageKey?: string }) {
  const ref = useScrollReveal();
  const { pathname } = useLocation();
  const key = pageKey ?? pathname.slice(1);
  const data = institutionalPages[key];
  usePageMeta(
    data ? `${data.eyebrow}: Technophiles Conglomerate Africa` : 'Technophiles: Building the Businesses That Get Africa’s Producers Paid',
    data?.description ?? groupDescription,
  );
  return (
    <div ref={ref} className="min-h-screen bg-background text-foreground">
      <ScrollToTop />
      <Navbar />
      <main className="mx-auto max-w-6xl px-5 pt-32 sm:pt-40 pb-16">
        {data ? (
          <>
            <header className="max-w-4xl pb-12 sm:pb-16">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary mb-5">{data.eyebrow}</p>
              <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.12] tracking-tight mb-7">{data.title}</h1>
              <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-3xl">{data.lead}</p>
            </header>
            {key === 'group-structure' && <StructureDiagram />}
            {key === 'portfolio' && <PortfolioCards />}
            {key === 'impact' && <div className="pb-10"><EvidenceStrip /></div>}
            {data.blocks.map(b => <InstitutionBlock key={b.title} block={b} />)}
            {key === 'investors' && (
              <>
                <MilestoneRound />
                <ReadinessTable />
                <section className="py-10 sm:py-14 border-t border-border">
                  <h2 className="font-heading text-2xl sm:text-3xl font-semibold tracking-tight mb-5">Request the data room</h2>
                  <p className="text-muted-foreground leading-relaxed max-w-3xl mb-6">Tell us who you are, your mandate and your usual ticket. The Founder reviews every request personally. Confidential terms, models and customer records stay behind that step.</p>
                  <MessageDialog topic="Investor enquiry" detail="Request for data room access" title="Request the data room">
                    <Button className="rounded-full min-h-12 px-6">Request the data room</Button>
                  </MessageDialog>
                  <p className="mt-5 text-sm"><a className="text-primary underline" href="mailto:perminus@technophilesafrica.com">perminus@technophilesafrica.com</a> · <a href="tel:+254722714516">+254 722 714 516</a></p>
                </section>
                {investorClosing.map(b => <InstitutionBlock key={b.title} block={b} />)}
              </>
            )}
            {key === 'careers' && (
              <MessageDialog topic="Job application" title="Join the team">
                <Button className="rounded-full min-h-12 px-6">Join the team</Button>
              </MessageDialog>
            )}
          </>
        ) : <Home />}
      </main>
      {!data && <><ContactSection /><PaymentsSection /></>}
      <Footer />
    </div>
  );
}
