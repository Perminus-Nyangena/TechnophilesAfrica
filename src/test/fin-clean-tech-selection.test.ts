import { describe, expect, it } from 'vitest';
import { getVenture, selectedInvolveType } from '@/lib/ventures';

describe('Fin Clean Tech offering and enquiry selection', () => {
  it('resolves the LPG distribution offering alongside the existing solar and cooking route', () => {
    const venture = getVenture('fin-clean-tech');
    expect(venture?.offerings.filter(item => item.slug === 'lpg-distribution')).toHaveLength(1);
    expect(venture?.offerings.filter(item => item.slug === 'solar-and-cooking')).toHaveLength(1);
    expect(venture?.offerings.map(item => item.slug)).toEqual([
      'solar-and-cooking', 'lpg-distribution', 'clean-water', 'smart-meters', 'carbon-finance',
    ]);
  });

  it('accepts an LPG supplier or distributor as an enquiry role', () => {
    const types = getVenture('fin-clean-tech')?.involve.types ?? [];
    expect(selectedInvolveType(types, 'LPG supplier or distributor')).toBe('LPG supplier or distributor');
  });

  it('accepts women entrepreneurs or groups as an enquiry role', () => {
    const types = getVenture('fin-clean-tech')?.involve.types ?? [];
    expect(selectedInvolveType(types, 'Woman entrepreneur or group')).toBe('Woman entrepreneur or group');
  });
});