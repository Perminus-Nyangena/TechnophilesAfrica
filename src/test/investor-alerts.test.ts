import { describe, it, expect } from 'vitest';
import { matchesInterest, approvedPreview } from '../../supabase/functions/_shared/investor-alert-rules';
const opportunity = { title: 'Planned opportunity', summary: 'Approved plans', sectors: ['agriculture'], page_path: '/agroevolution' };
describe('Investor alert safeguards', () => {
  it('only selects investors who opted in', () => { expect(matchesInterest({ alerts_consent: false, sectors: ['agriculture'] }, opportunity)).toBe(false); expect(matchesInterest({ alerts_consent: true, sectors: ['agriculture'] }, opportunity)).toBe(true); });
  it('requires a matching sector', () => expect(matchesInterest({ alerts_consent: true, sectors: ['health'] }, opportunity)).toBe(false));
  it('requires the preview approval token before sending', () => { expect(approvedPreview(undefined, 'token', '2026-11-10T18:30:00Z', Date.parse('2026-11-10T18:12:00Z'))).toBe(false); expect(approvedPreview('token', 'token', '2026-11-10T18:30:00Z', Date.parse('2026-11-10T18:12:00Z'))).toBe(true); });
  it('rejects changed or expired approvals', () => { expect(approvedPreview('other', 'token', '2026-11-10T18:30:00Z', Date.parse('2026-11-10T18:12:00Z'))).toBe(false); expect(approvedPreview('token', 'token', '2026-11-10T18:10:00Z', Date.parse('2026-11-10T18:12:00Z'))).toBe(false); });
});