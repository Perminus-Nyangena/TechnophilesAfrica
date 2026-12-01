import { describe, expect, it } from 'vitest';
import { investorType, selectedInvolveType } from '@/lib/ventures';
describe('Investor enquiry type selection', () => {
  it('selects the full type containing Investor rather than an invented Investor option', () => {
    expect(investorType(['Doctor', 'Investor or partner'])).toBe('Investor or partner');
  });
  it('preselects the matching role query', () => {
    expect(selectedInvolveType(['Doctor', 'Investor or partner'], 'Investor or partner')).toBe('Investor or partner');
  });
  it('does not preselect a type outside the approved options', () => {
    expect(selectedInvolveType(['Doctor', 'Investor or partner'], 'Investor')).toBe('');
  });
});