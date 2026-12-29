import { useParams } from 'react-router-dom';
import { getPortfolio } from '@/data/institutional';
import { Section, Cards, Notice, PageHeading } from '@/components/group/presentation';
import { ventureShared } from '@/data/ventures';
import { raPlatform } from '@/data/realArtisanPlatform';
import { getVenture, investorType } from '@/lib/ventures';
import { usePageMeta } from '@/components/subsite/shared';
import InvestorContent from '@/components/subsite/InvestorContent';
import { processingFundingNote, processingRaise } from '@/lib/fundraising';
import { StatusNote } from '@/components/group/presentation';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

export default function VentureInvestors({ realArtisan = false }: { realArtisan?: boolean }) {
  const { venture = '' } = useParams();
  const v = getVenture(venture);
  const r = raPlatform.investors;
  usePageMeta(realArtisan ? r.seoTitle : `${ventureShared.investorLabels.title} | ${v?.name ?? ''}`, realArtisan ? r.seoDescription : ventureShared.investorLabels.lead);
  if (realArtisan) return <InvestorContent data={r} status={r.status} to="mailto:perminus@technophilesafrica.com?subject=Real%20Artisan%20investment" labels={{title:r.title,lead:r.lead,ask:r.askLabel,useOfFunds:r.useOfFundsTitle,unlocks:r.unlocksTitle,revenue:r.revenueTitle,revenueNote:r.revenueNote,milestones:r.milestonesTitle,team:r.teamTitle,founder:r.founderTitle,hiring:r.hiringTitle,needs:r.needsTitle,cta:r.cta,disclaimer:r.disclaimer}}/>;
  if (!v) return null;
  const portfolio = getPortfolio(v.slug);
  if (portfolio?.tier === 'Pipeline') return <article className="pb-12">
    <PageHeading title="Pipeline: evidence before equity" text={portfolio.model}/>
    <Section title="Evidence gate"><Notice>{portfolio.gate}</Notice><p className="text-muted-foreground mt-6">No active equity raise is shown for this pipeline venture. A responsible leader, validated demand and the required approvals come before activation.</p></Section>
    {v.slug === 'ecocircular' && <Section title="Electronic waste programme planning"><p className="mb-4">The earlier {v.investors.ask} venture planning reference is not an active equity solicitation. The separately scoped USD {v.investors.programme?.totalUsd.toLocaleString("en-US")} programme remains a planning reference: USD {v.investors.programme?.equityUsd.toLocaleString("en-US")} equity and USD {v.investors.programme?.catalyticUsd.toLocaleString("en-US")} grants and catalytic capital. These scopes are not combined. Programme funding and producer responsibility services come first; any equity raise is gated by leadership and a paying client.</p><Cards items={v.investors.revenue}/></Section>}
    {v.slug === 'ecocircular' && v.investors.programme && <Section title="Programme budget planning"><p className="text-muted-foreground mb-6">The eight budget lines from the proposal total USD {v.investors.programme.totalUsd.toLocaleString('en-US')}. This is an unfinanced planning budget, not capital received.</p><Cards items={v.investors.programme.useOfFunds.map(row => ({title:row.title,text:`USD ${row.amountUsd.toLocaleString('en-US')}`}))}/></Section>}
    <Section title="Activation priorities"><Cards items={v.investors.needs.map(n => ({title:n.title,text:n.items.join('; ')}))}/></Section>
    <Button asChild className="rounded-full"><Link to={`/${v.slug}/get-involved`}>Discuss a programme or partnership</Link></Button>
  </article>;
  const investorData = portfolio?.tier === 'Project finance' ? {...v.investors,askText:'Project finance planning reference. Prioritise results based finance, receivables and distributor credit for a narrow product pilot; not an active pre seed equity offer.'} : v.investors;
  return <>
    {v.slug === 'agroevolution' && <div className="mx-auto max-w-6xl px-4 pt-8"><StatusNote label="Platform round">{processingFundingNote}</StatusNote><Button asChild variant="link" className="whitespace-normal h-auto"><Link to={processingRaise.to}>View Processing funding →</Link></Button></div>}
    <InvestorContent data={investorData} labels={{...ventureShared.investorLabels, ...v.investors.labels, ...(portfolio?.tier === "Project finance" ? {ask:"Project finance planning",useOfFunds:"Planning allocation"} : {})}} to={`/${v.slug}/get-involved?role=${encodeURIComponent(investorType(v.involve.types))}`}/>
  </>;
}