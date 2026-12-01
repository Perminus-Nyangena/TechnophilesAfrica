/**
 * Google Ads consent + tag loading for the HealthConnect enquiry campaign.
 * Banner route: visitors in consent-required regions choose before advertising
 * storage is granted; everyone else is measured normally. The Google tag loads
 * with Consent Mode (advanced) so denied visitors send only limited cookieless
 * pings. Consent choices are stored in localStorage under STORAGE_KEY.
 */

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export const STORAGE_KEY = "cookie_consent";
export const GOOGLE_ADS_TAG_ID = "AW-18534277087";
export const HEALTHCONNECT_ENQUIRY_SEND_TO = "AW-18534277087/BdHfCOCOr6gdEN-_6oVF";

const CONSENT_COUNTRIES = [
  "AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR",
  "HU", "IE", "IT", "LV", "LT", "LU", "MT", "NL", "PL", "PT", "RO", "SK",
  "SI", "ES", "SE", "IS", "LI", "NO", "GB", "CH", "CA",
];

let consentRegion: Promise<boolean> | undefined;

export function isConsentRequiredRegion(): Promise<boolean> {
  return (consentRegion ??= lookupConsentRegion());
}

async function lookupConsentRegion(): Promise<boolean> {
  try {
    const res = await fetch("/cdn-cgi/trace", { signal: AbortSignal.timeout(2000) });
    if (!res.ok) return true;
    const country = (await res.text()).match(/^loc=([A-Z0-9]{2})$/m)?.[1];
    if (!country || country === "XX" || country === "T1") return true;
    return CONSENT_COUNTRIES.includes(country);
  } catch {
    return true;
  }
}

export async function hasAdConsent(): Promise<boolean> {
  return localStorage.getItem(STORAGE_KEY) === "granted";
}

export async function canTrackAds(): Promise<boolean> {
  const choice = localStorage.getItem(STORAGE_KEY);
  if (choice !== null) return choice === "granted";
  const required = await isConsentRequiredRegion();
  const latest = localStorage.getItem(STORAGE_KEY);
  return latest !== null ? latest === "granted" : !required;
}

export function updateConsent(decision: "granted" | "denied") {
  if (decision === "denied") window.gtag?.("set", "user_data", null);
  window.gtag?.("consent", "update", {
    ad_storage: decision,
    ad_user_data: decision,
    ad_personalization: decision,
  });
}

/**
 * Loads the Google tag once, honouring the consent route. With
 * consentModeRoute=true (the chosen banner route) the tag loads with Consent
 * Mode signals even for denied visitors, who then send only limited cookieless
 * pings; acceptance upgrades measurement via updateConsent.
 */
export async function loadGoogleAds(consentModeRoute = true): Promise<void> {
  const allowed = await canTrackAds();
  if (!consentModeRoute && !allowed) return;
  window.dataLayer = window.dataLayer || [];
  window.gtag =
    window.gtag ||
    function () {
      window.dataLayer.push(arguments);
    };
  updateConsent(allowed ? "granted" : "denied");
  if (document.querySelector("script[data-google-ads]")) return;
  window.gtag("set", "developer_id.dZjgwMW", true);
  window.gtag("js", new Date());
  window.gtag("config", GOOGLE_ADS_TAG_ID);
  const script = document.createElement("script");
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ADS_TAG_ID}`;
  script.async = true;
  script.dataset.googleAds = "";
  document.head.appendChild(script);
}

/**
 * Reports a successful HealthConnect interest enquiry. On the banner route the
 * tag is already loaded with current consent signals, so the event is sent
 * without gating on canTrackAds (denied visitors send a limited cookieless
 * ping). Never queues events for later replay.
 */
export async function reportHealthConnectEnquiry(): Promise<void> {
  await loadGoogleAds(true);
  window.gtag?.("event", "conversion", { send_to: HEALTHCONNECT_ENQUIRY_SEND_TO });
}
