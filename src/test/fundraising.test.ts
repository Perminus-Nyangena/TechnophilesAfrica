import { describe, expect, it } from 'vitest';
import { agroEvolutionPitch } from '@/data/ventures';
import { formatFundingShort, parseFundingUsd, processingRaise, venturePreSeedTotalUsd, ventureRaises } from '@/lib/fundraising';

describe('Approved fundraising figures', () => {
  it.each([
    ['agroevolution', 200_000], ['real-artisan', 200_000], ['ecocircular', 500_000],
    ['sherise', 300_000], ['healthconnect', 250_000], ['fin-clean-tech', 150_000], ['prime-sustainable', 250_000],
  ])('%s retains its approved USD ask', (slug, amount) => {
    expect(ventureRaises.find(v => v.slug === slug)?.amountUsd).toBe(amount);
  });
  it('totals only the seven original venture rounds', () => {
    expect(ventureRaises).toHaveLength(7);
    expect(venturePreSeedTotalUsd).toBe(1_850_000);
    expect(formatFundingShort(venturePreSeedTotalUsd)).toBe('USD 1.85M');
  });
  it('keeps Processing separate while overlap is unconfirmed', () => {
    expect(processingRaise.amountUsd).toBe(850_000);
    expect(processingRaise.overlap).toBe('unconfirmed');
    expect(ventureRaises.some(v => v.slug === 'processing')).toBe(false);
  });
  it.each(ventureRaises)('$slug allocates exactly its full round', v => {
    const shares = v.allocations.map(a => Number(a.share.replace('%', '')));
    expect(shares.every(share => share > 0 && share <= 100)).toBe(true);
    expect(shares.reduce((sum, share) => sum + share, 0)).toBe(100);
    expect(shares.reduce((sum, share) => sum + v.amountUsd * share / 100, 0)).toBe(v.amountUsd);
  });
  it('matches AgroEvolution’s five approved cash allocations to its round', () => {
    expect(agroEvolutionPitch.allocations.map(a => a.amountUsd)).toEqual([70_000, 60_000, 30_000, 20_000, 20_000]);
    expect(agroEvolutionPitch.allocations.reduce((sum, a) => sum + a.amountUsd, 0)).toBe(200_000);
    for (const a of agroEvolutionPitch.allocations) expect(a.amountUsd).toBe(agroEvolutionPitch.raiseUsd * a.share / 100);
  });
  it('does not treat sought venture building support as extra cash', () => {
    expect(agroEvolutionPitch.catalystCashUsd).toBe(150_000);
    expect(agroEvolutionPitch.catalystVentureBuildingUsd).toBe(50_000);
    expect(agroEvolutionPitch.catalystCashUsd + agroEvolutionPitch.catalystVentureBuildingUsd).toBe(200_000);
  });
  it('rejects ambiguous or malformed funding amounts', () => {
    for (const ask of ['USD 200K', 'USD 200,00', 'KES 200,000', 'USD -200,000']) expect(() => parseFundingUsd(ask)).toThrow();
  });
});
import { getRaiseStage, getVentureRaiseLabel, nowRaising, nowRaisingTotalUsd, pipelineVentures, projectFinanceRaises, raiseStages } from '@/lib/fundraising';

describe('Capital stages', () => {
  it('assigns a stage to every venture raise', () => {
    for (const v of ventureRaises) expect(raiseStages[v.slug]).toBeDefined();
  });
  it('raises now for Real Artisan first, then AgroEvolution', () => {
    expect(nowRaising.map(v => v.slug)).toEqual(['real-artisan', 'agroevolution']);
    expect(nowRaisingTotalUsd).toBe(400_000);
  });
  it('finances Fin Clean Tech as project finance and holds four ventures in the pipeline', () => {
    expect(projectFinanceRaises.map(v => v.slug)).toEqual(['fin-clean-tech']);
    expect(pipelineVentures).toHaveLength(4);
    expect(getRaiseStage('healthconnect')).toBe('pipeline');
  });
  it('never shows an ask for a pipeline venture', () => {
    for (const v of pipelineVentures) expect(getVentureRaiseLabel(v.slug)).not.toMatch(/USD/);
    expect(getVentureRaiseLabel('real-artisan')).toBe('USD 200K pre seed');
  });
});
