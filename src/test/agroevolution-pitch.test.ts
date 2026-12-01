import { describe, expect, it } from 'vitest';
import { agroEvolutionPitch } from '@/data/ventures';
import { getVenture } from '@/lib/ventures';

describe('Approved AgroEvolution pitch facts', () => {
  it('keeps the complete three county scope', () => {
    expect(agroEvolutionPitch.counties).toEqual(['Narok', 'Kisii', 'Nyamira']);
    expect(getVenture('agroevolution')?.home.focus?.groups[0].items).toEqual(agroEvolutionPitch.counties);
  });
  it('records that AgroEvolution covers all types of farming', () => {
    expect(agroEvolutionPitch.farmingScope).toBe('All types of farming');
    const venture = getVenture('agroevolution');
    expect(venture?.seo.description).toContain('all types of farming');
    expect(venture?.home.lead).toContain('all types of farming');
    expect(venture?.home.focus?.groups[1].title).toBe('Crops in the founder’s current trade');
    expect(venture?.home.focus?.note).toContain('all types of farming');
    expect(venture?.involve.lead).toContain('all types of farming');
    expect(venture?.involve.interestLabel).toBe('Farming, crops or inputs of interest');
  });
  it('keeps all six crops', () => {
    expect(agroEvolutionPitch.crops).toEqual(['Irish potatoes', 'Onions', 'Tomatoes', 'Maize', 'Beans', 'Peas']);
    expect(getVenture('agroevolution')?.home.focus?.groups[1].items).toEqual(agroEvolutionPitch.crops);
  });
  it('keeps all three input categories', () => {
    expect(agroEvolutionPitch.inputs).toEqual(['Fertilisers', 'Animal feeds', 'Crop inputs']);
    expect(getVenture('agroevolution')?.home.focus?.groups[2].items).toEqual(agroEvolutionPitch.inputs);
  });
  it('records 200 as the minimum repeat offline customer count, distinct from 210 expressions of interest', () => {
    expect(agroEvolutionPitch.repeatCustomersMinimum).toBe(200);
  });
  it('dates the offline trade to July 2024', () => {
    expect(agroEvolutionPitch.offlineSince).toBe('July 2024');
  });
  it('keeps the offline input margin between 5 and 10 percent', () => {
    expect(agroEvolutionPitch.marginPercent).toEqual({ min: 5, max: 10 });
  });
  it('keeps the USD 200000 round and USD 4M valuation', () => {
    expect(agroEvolutionPitch.raiseUsd).toBe(200_000);
    expect(agroEvolutionPitch.valuationUsd).toBe(4_000_000);
  });
  it('keeps the sought package at USD 150000 cash and USD 50000 venture building', () => {
    expect(agroEvolutionPitch.catalystCashUsd).toBe(150_000);
    expect(agroEvolutionPitch.catalystVentureBuildingUsd).toBe(50_000);
    expect(agroEvolutionPitch.catalystCashUsd + agroEvolutionPitch.catalystVentureBuildingUsd).toBe(agroEvolutionPitch.raiseUsd);
  });
  it.each([
    [0, 35, 70_000], [1, 30, 60_000], [2, 15, 30_000], [3, 10, 20_000], [4, 10, 20_000],
  ])('keeps allocation %i at %i percent and USD %i', (index, share, amountUsd) => {
    const allocation = agroEvolutionPitch.allocations[index];
    expect(allocation.share).toBe(share);
    expect(allocation.amountUsd).toBe(amountUsd);
    expect(allocation.amountUsd).toBe(agroEvolutionPitch.raiseUsd * allocation.share / 100);
    expect(Number.parseFloat(getVenture('agroevolution')?.investors.useOfFunds[index].share ?? '')).toBe(share);
  });
  it('allocates the entire round without changing its size', () => {
    expect(agroEvolutionPitch.allocations.reduce((sum, a) => sum + a.amountUsd, 0)).toBe(200_000);
    expect(agroEvolutionPitch.allocations.reduce((sum, a) => sum + a.share, 0)).toBe(100);
  });
});