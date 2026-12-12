import { describe, expect, it } from 'vitest';
import { agroEvolutionDemand, finCleanTechDemand, realArtisanDemand } from '@/data/venture-demand';

describe('Owner confirmed demand awaiting financing', () => {
  it('records rising AgroEvolution demand without inventing a count', () => {
    expect(agroEvolutionDemand.trend).toBe('rising');
    expect(agroEvolutionDemand.demandCount).toBeNull();
  });
  it('keeps broader AgroEvolution supply execution awaiting financing', () => {
    expect(agroEvolutionDemand.financingSecured).toBe(false);
    expect(agroEvolutionDemand.broaderSupplyExecuted).toBe(false);
  });
  it('does not treat the hoped for AgroEvolution partner as secured', () => {
    expect(agroEvolutionDemand.partnerSecured).toBe(false);
  });
  it('records confirmed input orders from 586 artisans', () => {
    expect(realArtisanDemand.artisansWithConfirmedOrders).toBe(586);
    expect(realArtisanDemand.categories).toEqual(['Artisan materials', 'Tools', 'Equipment']);
    expect(realArtisanDemand.listingAvailableFromOwner).toBe(true);
  });
  it('records the 586 artisans as active customers', () => {
    expect(realArtisanDemand.activeCustomers).toBe(true);
  });
  it('records 172 home water purification customers', () => {
    expect(finCleanTechDemand.categories.find(c => c.key === 'home-water')?.count).toBe(172);
  });
  it('records 13 commercial water purification customers', () => {
    expect(finCleanTechDemand.categories.find(c => c.key === 'commercial-water')?.count).toBe(13);
  });
  it('records 204 solar lighting requests', () => {
    expect(finCleanTechDemand.categories.find(c => c.key === 'solar-lighting')?.count).toBe(204);
  });
  it('records 261 improved cooking needs', () => {
    expect(finCleanTechDemand.categories.find(c => c.key === 'improved-cooking')?.count).toBe(261);
    expect(finCleanTechDemand.categories).toHaveLength(4);
  });
  it('records that some Fin Clean Tech customers have already paid, without inventing a count', () => {
    expect(finCleanTechDemand.payingCustomers).toBe(true);
    expect(finCleanTechDemand.payingCustomerCount).toBeNull();
  });
  it('keeps financing unsecured for both ventures', () => {
    expect(realArtisanDemand.financingSecured).toBe(false);
    expect(finCleanTechDemand.financingSecured).toBe(false);
  });
  it('does not treat demand as fulfilled orders or installations', () => {
    expect(realArtisanDemand.fulfilled).toBe(false);
    expect(finCleanTechDemand.fulfilled).toBe(false);
  });
  it('does not invent a unique total across potentially overlapping needs', () => {
    expect(finCleanTechDemand.uniqueCustomerTotal).toBeNull();
  });
});