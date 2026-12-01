import { describe, expect, it, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import { authenticatedCaller } from '../../supabase/functions/_shared/require-user';

describe('submission authentication', () => {
  const request = (token?: string) => new Request('https://example.invalid', { headers: token ? { authorization: `Bearer ${token}` } : {} });
  it('blocks missing credentials without querying auth', async () => {
    const getUser = vi.fn();
    expect(await authenticatedCaller(request(), { auth: { getUser } })).toBe(false);
    expect(getUser).not.toHaveBeenCalled();
  });
  it('blocks forged, expired and publishable credentials', async () => {
    const getUser = vi.fn().mockResolvedValue({ data: { user: null }, error: new Error('invalid') });
    expect(await authenticatedCaller(request('invalid'), { auth: { getUser } })).toBe(false);
    expect(getUser).toHaveBeenCalledWith('invalid');
  });
  it('blocks anonymous accounts and auth server failures', async () => {
    const getUser = vi.fn().mockResolvedValue({ data: { user: { id: 'id', is_anonymous: true } }, error: null });
    expect(await authenticatedCaller(request('anonymous'), { auth: { getUser } })).toBe(false);
    getUser.mockRejectedValue(new Error('unavailable'));
    expect(await authenticatedCaller(request('token'), { auth: { getUser } })).toBe(false);
  });
  it('allows verified regular signed-in users without requiring owner access', async () => {
    const getUser = vi.fn().mockResolvedValue({ data: { user: { id: 'customer', is_anonymous: false } }, error: null });
    expect(await authenticatedCaller(request('valid'), { auth: { getUser } })).toBe(true);
  });
  it('paystack-initialize checks authentication before any data processing', () => {
    const source = readFileSync('supabase/functions/paystack-initialize/index.ts', 'utf8');
    expect(source.indexOf('if (!user)')).toBeGreaterThan(0);
    expect(source.indexOf('if (!user)')).toBeLessThan(source.indexOf('await req.json()'));
    expect(source).toContain('401');
  });
  // Owner decision 18 Nov 2026: enquiry forms open to signed-out visitors; payments, selling and alerts keep sign-in.
  for (const name of ['venture-enquiry', 'investor-advisor']) {
    it(`${name} accepts signed-out visitors`, () => {
      const source = readFileSync(`supabase/functions/${name}/index.ts`, 'utf8');
      expect(source).not.toContain('authenticatedCaller');
      expect(source).toContain('consumeEnquiryLimit');
    });
  }
  for (const file of ['src/pages/SellPage.tsx', 'src/components/PaymentsSection.tsx', 'src/components/InvestorAlertPreferences.tsx']) {
    it(`${file} still requires sign-in`, () => {
      expect(readFileSync(file, 'utf8')).toContain('<SubmissionSignIn');
    });
  }
  for (const file of ['src/pages/VentureSite.tsx', 'src/pages/RealArtisanSite.tsx', 'src/components/group/ArmEnquiryForm.tsx', 'src/components/InvestorAdvisor.tsx']) {
    it(`${file} enquiry form opens without sign-in`, () => {
      expect(readFileSync(file, 'utf8')).not.toContain('SubmissionSignIn');
    });
  }
});
