import { applySignals, canTrack, readChoice } from '@/lib/consent';
declare global { interface Window { dataLayer: unknown[]; gtag?: (...args: unknown[]) => void; } }
export const STORAGE_KEY = 'cookie_consent';
export const GOOGLE_ADS_TAG_ID = 'AW-18534277087';
export const HEALTHCONNECT_ENQUIRY_SEND_TO = 'AW-18534277087/BdHfCOCOr6gdEN-_6oVF';
export const isConsentRequiredRegion = async () => true;
export const hasAdConsent = async () => readChoice('advertising') === 'granted';
export const canTrackAds = () => canTrack('advertising');
export function updateConsent(decision: 'granted'|'denied'){applySignals('advertising',decision);}
/** Basic consent route: no advertising tag before an explicit permission. */
export async function loadGoogleAds(_consentModeRoute = false): Promise<void>{
 if (!(await canTrackAds())) return;
 window.dataLayer=window.dataLayer||[];
 window.gtag=window.gtag||function(){window.dataLayer.push(arguments);};
 updateConsent('granted');
 if(document.querySelector('script[data-google-ads]'))return;
 window.gtag('set','developer_id.dZjgwMW',true);
 window.gtag('js',new Date());window.gtag('config',GOOGLE_ADS_TAG_ID);
 const script=document.createElement('script');script.src=`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ADS_TAG_ID}`;script.async=true;script.dataset.googleAds='';document.head.appendChild(script);
}
/** Only newly confirmed enquiries with advertising permission are reported. */
export async function reportHealthConnectEnquiry():Promise<void>{
 if(!(await canTrackAds()))return;
 await loadGoogleAds();
 if(!(await canTrackAds()))return;
 window.gtag?.('event','conversion',{send_to:HEALTHCONNECT_ENQUIRY_SEND_TO});
}
