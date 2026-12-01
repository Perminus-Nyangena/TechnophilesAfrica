import { ventures } from '@/data/ventures';
export const getVenture = (slug: string) => ventures.find(v => v.slug === slug);
export const investorType = (types: string[]) => types.find(type => type.includes('Investor')) ?? '';
export const selectedInvolveType = (types: string[], requested: string | null) => requested && types.includes(requested) ? requested : '';