import { describe, expect, it } from 'vitest';
import { ventures } from '@/data/ventures';
import { venturePreSeedTotalUsd, ventureRaises } from '@/lib/fundraising';

const eco = ventures.find(v => v.slug === 'ecocircular')!;

describe('Separately scoped EcoCircular electronic waste programme', () => {
  it('retains the USD 500,000 venture equity ask', () => {
    expect(eco.investors.ask).toBe('USD 500,000');
    expect(ventureRaises.find(v => v.slug === 'ecocircular')?.amountUsd).toBe(500_000);
  });
  it('funds USD 450,000 with USD 250,000 equity and USD 200,000 catalytic capital', () => {
    const p = eco.investors.programme!;
    expect(p.totalUsd).toBe(450_000);
    expect(p.equityUsd).toBe(250_000);
    expect(p.catalyticUsd).toBe(200_000);
    expect(p.equityUsd + p.catalyticUsd).toBe(p.totalUsd);
  });
  it('allocates the proposal budget exactly without rounded percentage errors', () => {
    const p = eco.investors.programme!;
    expect(p.useOfFunds.map(row => row.amountUsd)).toEqual([90_000, 30_000, 25_000, 45_000, 25_000, 60_000, 155_000, 20_000]);
    expect(p.useOfFunds.reduce((sum, row) => sum + row.amountUsd, 0)).toBe(p.totalUsd);
  });
  it('does not add the separate programme to the seven venture total', () => {
    expect(ventureRaises).toHaveLength(7);
    expect(venturePreSeedTotalUsd).toBe(1_850_000);
  });
});