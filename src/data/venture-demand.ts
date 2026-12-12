// Owner confirmed demand, 1 December 2026. Not sales, receipts or deployments.
export const agroEvolutionDemand = {
  trend: 'rising',
  demandCount: null,
  financingSecured: false,
  broaderSupplyExecuted: false,
  partnerSecured: false,
};

export const agroEvolutionDemandSummary = 'Demand for a diverse supply of farming needs keeps rising. Financial constraints are holding back execution of the broader supply offering. We are seeking a like minded partner and are hopeful of finding one soon. Financing and a partnership are not yet secured; the founder’s existing offline trade remains separate from the planned platform.';

export const realArtisanDemand = {
  artisansWithConfirmedOrders: 586,
  activeCustomers: true,
  categories: ['Artisan materials', 'Tools', 'Equipment'],
  listingAvailableFromOwner: true,
  financingSecured: false,
  fulfilled: false,
};

export const finCleanTechDemand = {
  categories: [
    { key: 'home-water', count: 172, need: 'Small home use water purification systems' },
    { key: 'commercial-water', count: 13, need: 'Commercial water purification systems' },
    { key: 'solar-lighting', count: 204, need: 'Solar lighting systems' },
    { key: 'improved-cooking', count: 261, need: 'Improved cooking methods' },
  ],
  payingCustomers: true,
  payingCustomerCount: null,
  financingSecured: false,
  fulfilled: false,
  uniqueCustomerTotal: null,
};

export const realArtisanDemandSummary = `We have ${realArtisanDemand.artisansWithConfirmedOrders} active artisan customers with confirmed orders for different materials, tools and equipment, with a detailed needs listing available. Financing is the challenge: these orders are awaiting financing, not fulfilled sales.`;

export const finCleanTechDemandItems = finCleanTechDemand.categories.map(
  ({ count, need }) => `${count} customers: ${need.toLowerCase()}`,
);

export const finCleanTechDemandSummary = `Our customer needs list records ${finCleanTechDemandItems.join('; ')}. Some of these customers have already paid; the rest are recorded needs and requests, not completed sales or installations, and categories may overlap. Financing is the challenge.`;