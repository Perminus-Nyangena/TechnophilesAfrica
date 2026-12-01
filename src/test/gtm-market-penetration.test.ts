import { describe, expect, it } from 'vitest';
import { ventures } from '@/data/ventures';
import { raPlatform } from '@/data/realArtisanPlatform';

describe('GTM market penetration wording', () => {
  it('gives every venture a go to market section relying on established distributor networks', () => {
    const all = [
      ...ventures.map(v => ({ slug: v.slug, gtm: v.investors.gtm })),
      { slug: 'real-artisan', gtm: raPlatform.investors.gtm },
    ];
    expect(all).toHaveLength(7);
    for (const v of all) {
      expect(v.gtm, `${v.slug} is missing a gtm section`).toBeDefined();
      expect(v.gtm!.title).toBe('Go to market');
      const card = v.gtm!.items.find(i => i.title === 'Market penetration');
      expect(card, `${v.slug} is missing a Market penetration card`).toBeDefined();
      expect(card!.text).toContain('distributor networks');
      expect(card!.text).not.toMatch(/[—–-]/);
    }
  });
});
