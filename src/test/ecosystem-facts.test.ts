import { describe, expect, it } from 'vitest';
import { ecosystemArms, ecosystemVentures, ventureCount } from '@/lib/ecosystem-facts';

describe('Approved ecosystem classification', () => {
  it('counts exactly seven ventures, excluding Advisory and Foundation', () => {
    expect(ventureCount).toBe(7);
    expect(ecosystemVentures.map(v => v.slug).sort()).toEqual([
      'agroevolution', 'ecocircular', 'fin-clean-tech', 'healthconnect',
      'prime-sustainable', 'real-artisan', 'sherise',
    ]);
  });
  it('keeps all seven ventures pre-launch', () => {
    expect(ecosystemVentures).toHaveLength(7);
    expect(ecosystemVentures.every(v => v.status === 'pre-launch')).toBe(true);
  });
  it('classifies Advisory alone as operating and Foundation and YouthRise as planned, without changing the venture count', () => {
    expect(ecosystemArms).toEqual([
      { slug: 'advisory', status: 'operating' },
      { slug: 'fundi-africa-foundation', status: 'planned' },
      { slug: 'youthrise', status: 'planned' },
    ]);
    expect(ventureCount).toBe(7);
  });
});