import { useParams } from 'react-router-dom';
import { ventureShared } from '@/data/ventures';
import { raPlatform } from '@/data/realArtisanPlatform';
import { getVenture, investorType } from '@/lib/ventures';
import { usePageMeta } from '@/components/subsite/shared';
import InvestorContent from '@/components/subsite/InvestorContent';
import { processingFundingNote, processingRaise, getRaiseStage, raiseStageLabels, raiseConditions, pipelineGate } from '@/lib/fundraising';
import { StatusNote } from '@/components/group/presentation';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

export default function VentureInvestors({ realArtisan = false }: { realArtisan?: boolean }) {
  const { venture = '' } = useParams();
  const v = getVenture(venture);
  const r = raPlatform.investors;
  usePageMeta(realArtisan ? r.seoTitle : `${ventureShared.investorLabels.title} | ${v?.name ?? ''}`, realArtisan ? r.seoDescription : ventureShared.investorLabels.lead);
  if (realArtisan) return <><div className="mx-auto max-w-6xl px-4 pt-8"><StatusNote label={raiseStageLabels['now-raising']}>{raiseConditions['real-artisan']}</StatusNote></div><InvestorContent data={r} status={r.status} to="mailto:perminus@technophilesafrica.com?subject=Real%20Artisan%20investment" labels={{title:r.title,lead:r.lead,ask:r.askLabel,useOfFunds:r.useOfFundsTitle,unlocks:r.unlocksTitle,revenue:r.revenueTitle,revenueNote:r.revenueNote,milestones:r.milestonesTitle,team:r.teamTitle,founder:r.founderTitle,hiring:r.hiringTitle,needs:r.needsTitle,cta:r.cta,disclaimer:r.disclaimer}}/></>;
  if (!v) return null;
  const stage = getRaiseStage(v.slug);
  const stageNote = stage === 'pipeline'
    ? `${v.name} is in the pipeline and is not raising today. ${pipelineGate} The figures below are the planned budget, shown for transparency, not an open round.`
    : raiseConditions[v.slug];
  return <>
    <div className="mx-auto max-w-6xl px-4 pt-8"><StatusNote label={raiseStageLabels[stage]}>{stageNote}</StatusNote></div>
    {v.slug === 'agroevolution' && <div className="mx-auto max-w-6xl px-4 pt-4"><StatusNote label="Platform round">{processingFundingNote}</StatusNote><Button asChild variant="link" className="whitespace-normal h-auto"><Link to={processingRaise.to}>View Processing funding →</Link></Button></div>}
    <InvestorContent data={v.investors} labels={{...ventureShared.investorLabels, ...v.investors.labels, ...(stage === 'pipeline' ? { lead: `${v.name} is not raising today. This page sets out the planned budget so investors can see the thinking.`, ask: 'Planned budget, not an open round' } : {})}} to={`/${v.slug}/get-involved?role=${encodeURIComponent(investorType(v.involve.types))}`}/>
  </>;
}