export type AlertOpportunity = { title: string; summary: string; sectors: string[]; page_path: string };
export function matchesInterest(interest: { alerts_consent: boolean; sectors: string[] }, opportunity: AlertOpportunity) {
  return interest.alerts_consent === true && interest.sectors.some(sector => opportunity.sectors.includes(sector));
}
export function approvedPreview(token: string | undefined, stored: string | null, expires: string | null, now = Date.now()) {
  return Boolean(token && stored && token === stored && expires && Date.parse(expires) > now);
}
export function alertMessage(opportunity: AlertOpportunity) {
  return {
    subject: `Technophiles: ${opportunity.title}`,
    body: `Hello,\n\n${opportunity.title}\n\n${opportunity.summary}\n\nThis update concerns a planned opportunity. It is not an offer of securities, a funding commitment or confirmation of current venture sales.\n\nView details or make an enquiry:\nhttps://technophilesafrica.com${opportunity.page_path}\n\nYou opted in to alerts for matching sectors. To stop alerts, sign in and uncheck email consent:\nhttps://technophilesafrica.com/#investor-alerts\n\nPerminus Nyangena\nFounder, Technophiles Conglomerate Africa\nInvestor enquiries: perminus@technophilesafrica.com`,
  };
}
export function rawAlert(to: string, subject: string, body: string) {
  if (!/^[^\s@\r\n]+@[^\s@\r\n]+\.[^\s@\r\n]+$/.test(to)) throw new Error('Invalid recipient');
  const b64 = (s: string) => btoa(Array.from(new TextEncoder().encode(s), b => String.fromCharCode(b)).join(''));
  const header = `=?UTF-8?B?${b64(subject)}?=`;
  return b64([`To: ${to}`, `Subject: ${header}`, 'MIME-Version: 1.0', 'Content-Type: text/plain; charset=UTF-8', '', body].join('\r\n')).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}