import { describe, expect, it } from 'vitest';
import { ventures } from '@/data/ventures';
import { homePage as realArtisanHome } from '@/data/realArtisan';
import { founderFundedProgrammeValidation } from '@/data/programme-validation';

const expectedSlugs = ['agroevolution', 'ecocircular', 'fin-clean-tech', 'healthconnect', 'real-artisan'];

describe('founder funded programme validation', () => {
  it('shows the approved statement on exactly the five named ventures', () => {
    const statements: Record<string, string | undefined> = {
      ...Object.fromEntries(ventures.map((venture) => [venture.slug, venture.home.programmeValidation])),
      'real-artisan': realArtisanHome.programmeValidation,
    };

    expect(Object.keys(statements).filter((slug) => statements[slug]).sort()).toEqual(expectedSlugs);
    for (const slug of expectedSlugs) expect(statements[slug]).toBe(founderFundedProgrammeValidation);
  });

  it('keeps programme validation distinct from platform launch', () => {
    expect(founderFundedProgrammeValidation).toContain('tested and proven');
    expect(founderFundedProgrammeValidation).toContain('founder’s own money through bootstrapping');
    expect(founderFundedProgrammeValidation).toContain('digital platform remains in development');
  });
});
