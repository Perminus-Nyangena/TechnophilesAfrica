export const ventureEnquirySites = [
  { slug: 'advisory', name: 'Technophiles Advisory' },
  { slug: 'fundi-africa-foundation', name: 'Fundi Africa Foundation' },
  { slug: 'youthrise', name: 'YouthRise' },
  { slug: 'agroevolution', name: 'AgroEvolution' },
  { slug: 'healthconnect', name: 'HealthConnect' },
  { slug: 'ecocircular', name: 'EcoCircular' },
  { slug: 'sherise', name: 'SheRise' },
  { slug: 'fin-clean-tech', name: 'Fin Clean Tech' },
  { slug: 'prime-sustainable', name: 'Prime Sustainable' },
];
export function filterVentureEnquiries<T extends { venture: string }>(rows: T[], venture: string): T[] {
  return venture ? rows.filter(row => row.venture === venture) : rows;
}