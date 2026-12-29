import { beforeEach, describe, expect, it, vi } from 'vitest';
import { canTrack, saveChoices } from '@/lib/consent';
import { reportHealthConnectEnquiry, loadGoogleAds } from '@/lib/ad-consent';
beforeEach(()=>{localStorage.clear();(window as unknown as {consentAskEverywhere:boolean}).consentAskEverywhere=true;window.gtag=vi.fn();document.querySelectorAll('script[data-google-ads]').forEach(s=>s.remove());});
describe('Worldwide opt in consent',()=>{
 it('denies advertising before any answer',async()=>{expect(await canTrack('advertising')).toBe(false);await loadGoogleAds();expect(document.querySelector('script[data-google-ads]')).toBeNull();});
 it('keeps analytics permission separate from advertising',async()=>{saveChoices({analytics:'granted',advertising:'denied'});expect(await canTrack('analytics')).toBe(true);expect(await canTrack('advertising')).toBe(false);});
 it('does not report an enquiry after rejection',async()=>{saveChoices({advertising:'denied'});await reportHealthConnectEnquiry();expect(window.gtag).not.toHaveBeenCalledWith('event','conversion',expect.anything());});
 it('honours withdrawal after acceptance',async()=>{saveChoices({advertising:'granted'});expect(await canTrack('advertising')).toBe(true);saveChoices({advertising:'denied'});await reportHealthConnectEnquiry();expect(await canTrack('advertising')).toBe(false);expect(window.gtag).not.toHaveBeenCalledWith('event','conversion',expect.anything());});
});
