import { ventures } from '@/data/ventures';

// Real Artisan has its own approved content file; all other ventures share ventures.ts.
export const ecosystemVentures = [
  ...ventures.map(({ slug }) => ({ slug, status: 'pre-launch' as const })),
  { slug: 'real-artisan', status: 'pre-launch' as const },
];
export const ventureCount = ecosystemVentures.length;
export const ecosystemArms = [
  { slug: 'advisory', status: 'operating' },
  { slug: 'fundi-africa-foundation', status: 'planned' },
  { slug: 'youthrise', status: 'planned' },
] as const;