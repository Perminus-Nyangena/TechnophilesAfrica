import { ventureSites } from '@/lib/site-directory';
import { agroEvolutionPitch } from './ventures';
import { raPlatform } from './realArtisanPlatform';
import { realArtisanDemand, finCleanTechDemandSummary } from './venture-demand';

export type PortfolioTier = 'Now raising' | 'Project finance' | 'Pipeline';
type Priority = { tier: PortfolioTier; role: string; problem: string; model: string; gate: string; capital: string; leader: string; cta: string; proof: string };

/** Month of the owner's latest confirmation of the records behind public figures and statuses. */
export const asAt = 'December 2026';

const priorities: Record<string, Priority> = {
  'real-artisan': {
    tier: 'Now raising', role: 'Lead venture',
    problem: 'Artisans hold confirmed orders for materials, tools and equipment, but cannot finance them.',
    model: 'Materials supply and export craft production. Working capital comes first; platform equity follows milestones.',
    gate: 'One financed order cycle completed, with documented gross margin, buyer acceptance, fulfilment time, defect rate and repayment.',
    capital: 'Equity for the platform. Trade and receivables finance for orders.',
    leader: 'Venture Lead being recruited', cta: 'Become an anchor buyer',
    proof: `${realArtisanDemand.artisansWithConfirmedOrders} active artisan customers with confirmed orders awaiting financing.`,
  },
  agroevolution: {
    tier: 'Now raising', role: 'Conditional second path',
    problem: 'Farmers need a dependable supply of inputs and a buyer who is ready when the harvest is.',
    model: 'Group input orders, buyer matching and farmer records, starting with one crop and one corridor.',
    gate: 'One crop and corridor, one field lead, one technical owner, a firm or conditional offtake, and the Founder’s offline trade moved onto recorded transactions.',
    capital: 'Pre seed equity for trading. Project finance for the Processing arm.',
    leader: 'Technical cofounder and Field Lead being recruited', cta: 'Join the pilot',
    proof: `${agroEvolutionPitch.repeatCustomersMinimum}+ repeat farmer customers in the Founder’s offline trade. 210 expressions of interest, counted separately.`,
  },
  'fin-clean-tech': {
    tier: 'Project finance', role: 'Pipeline, project finance',
    problem: 'Households and small businesses have asked for clean water, lighting and better cooking, and need a way to finance them.',
    model: 'Clean energy and water devices, paid for through results based finance, receivables and distributor credit.',
    gate: 'A narrow paid installation and repayment pilot, with a licensed finance partner and after sales service in place.',
    capital: 'Equipment and receivables finance.',
    leader: 'Product and operations lead being recruited', cta: 'Discuss financing',
    proof: 'A recorded needs list. Some of these customers have already paid.',
  },
  ecocircular: {
    tier: 'Pipeline', role: 'Pipeline',
    problem: 'Institutions, producers and households lack a traceable route for electronic, agricultural and household waste.',
    model: 'Collection, electronic waste take back, refurbishment and traceable material recovery. Programme funding first.',
    gate: 'A recovery lead appointed, approvals in place and a first paying producer or institutional client.',
    capital: 'Grant and project finance first.',
    leader: 'Recovery and compliance lead being recruited', cta: 'Discuss a recovery programme',
    proof: 'Programme design and budget prepared.',
  },
  healthconnect: {
    tier: 'Pipeline', role: 'Pipeline',
    problem: 'Reliable health guidance is hard to reach for many households outside major towns.',
    model: 'Digital health, including women’s health, delivered through qualified clinical partners.',
    gate: 'Clinical and technical leadership, clinical governance and a certification map for one narrow use case.',
    capital: 'Grant or strategic partner.',
    leader: 'Clinical lead and technical lead being recruited', cta: 'Partner on clinical delivery',
    proof: '23 health professionals have expressed interest.',
  },
  'prime-sustainable': {
    tier: 'Pipeline', role: 'Pipeline, partner led',
    problem: 'Producers with a real trading history still struggle to show a lender that they are creditworthy.',
    model: 'Credit data and referrals for producer transactions. Not a lender or wallet in the first phase.',
    gate: 'A signed partnership with a licensed lender, and a consent based data and referral model.',
    capital: 'Partner revenue share.',
    leader: 'Partner lead and technical lead being recruited', cta: 'Partner as a licensed lender',
    proof: 'Model in design.',
  },
  sherise: {
    tier: 'Pipeline', role: 'Pipeline',
    problem: 'Women producers and traders are too often the last to reach markets, finance and training.',
    model: 'A women’s customer and distribution channel, referring health, finance and training to the responsible providers.',
    gate: 'Confirm whether SheRise runs as a venture, a distribution channel or a programme, then measure participation and income outcomes.',
    capital: 'To follow the model decision.',
    leader: 'Programme builders being recruited', cta: 'Partner on women’s enterprise',
    proof: 'Model in design.',
  },
};
const order = ['real-artisan', 'agroevolution', 'fin-clean-tech', 'ecocircular', 'sherise', 'healthconnect', 'prime-sustainable'];
export const portfolio = ventureSites.map(site => ({ ...site, ...priorities[site.slug] })).sort((a, b) => order.indexOf(a.slug) - order.indexOf(b.slug));
export const activeRaiseSlugs = portfolio.filter(v => v.tier === 'Now raising').map(v => v.slug);
export const getPortfolio = (slug: string) => portfolio.find(v => v.slug === slug);

export const homeTitle = 'Africa’s producers have the skill. We build the businesses that get them paid.';
export const homeLead = 'We start with orders customers have already placed, prove the numbers on one transaction, then bring in the technology and capital to repeat it.';
export const groupDescription = `Technophiles Conglomerate Africa builds and backs transaction led businesses for Africa’s producers. ${homeLead}`;
export const advisoryLine = 'Technophiles Advisory pays for this work. It helps companies, investors and development partners design, finance and deliver operations across Africa, and its fees fund our ventures before outside capital does.';
export const entryPaths = [
  { label: 'Work with Technophiles Advisory', to: '/advisory' },
  { label: 'Source verified African goods', to: '/shop' },
  { label: 'Invest in our current milestone', to: '/investors' },
];

const sourceNote = `Owner supplied record, confirmed ${asAt}. Not independently audited.`;
export const evidence = [
  { value: String(realArtisanDemand.artisansWithConfirmedOrders), title: 'Artisan customers', label: 'Confirmed orders', text: 'Active customers with confirmed orders for materials, tools and equipment, awaiting financing. These are not fulfilled sales.', source: sourceNote },
  { value: `${agroEvolutionPitch.repeatCustomersMinimum}+`, title: 'Repeat farmer customers', label: 'Founder’s offline trade', text: `From the Founder’s own trade since ${agroEvolutionPitch.offlineSince}. Counted separately from platform users and from the 210 expressions of interest.`, source: sourceNote },
  { value: 'July 2024', title: 'Advisory serving clients', label: 'Operating business', text: 'Our fee earning business, led by operators. Venture results are reported separately.', source: `Operating status as at ${asAt}.` },
  { value: 'Recorded needs', title: 'Clean infrastructure', label: 'Requests, partly paid', text: finCleanTechDemandSummary, source: sourceNote },
];

export const whyWeWin = [
  { title: 'Built by someone who has run it', text: 'Our Founder has led manufacturing, supply chain, distribution and commercial growth across African markets in clean energy, water, industrial manufacturing, artisan commerce and agribusiness. Buyers and partners take the first meeting because he has done the work before.' },
  { title: 'Advisory opens the right doors', text: 'Every advisory mandate earns fees and references, and puts us in the room with the corporates, NGOs and development finance partners who can become buyers, cofunders or offtakers for our ventures.' },
  { title: 'The demand is already here', text: 'Artisans hold confirmed orders that are waiting on finance. Farmers buy again and again through the Founder’s offline trade. What comes next is execution and finance, not guesswork.' },
  { title: 'Technology when it pays', text: 'We build payments, data and intelligence once a lead venture proves volume, and share them with the next venture only when that saves real money.' },
];

const ra = raPlatform.investors;
export const currentFocus = {
  name: 'Real Artisan',
  to: '/real-artisan',
  rows: [
    { label: 'Customer problem', text: priorities['real-artisan'].problem },
    { label: 'Next milestone', text: priorities['real-artisan'].gate },
    { label: 'Capital required', text: `${ra.ask} planning ask. Sought, not secured.` },
    { label: 'Accountable lead', text: 'The Founder today. A Venture Lead is being recruited.' },
  ],
};
export const milestoneRound = {
  title: 'Real Artisan: the current milestone round',
  note: 'A venture level planning ask. It is not a committed or closed round, and it is not an offer of securities.',
  fields: [
    { label: 'Amount', text: `${ra.ask}, sought and not yet secured.` },
    { label: 'Instrument', text: 'Pre seed equity in Real Artisan as a standalone company. Trade and receivables finance is welcome for confirmed orders. Final terms are by agreement.' },
    { label: 'Use of funds', text: ra.useOfFunds.map(row => `${row.share} ${row.title.toLowerCase()}`).join(', ') + '.' },
    { label: 'Duration', text: 'Twelve months.' },
    { label: 'Accountable owner', text: 'The Founder today. A Venture Lead is being recruited.' },
    { label: 'The gate it buys', text: priorities['real-artisan'].gate },
    { label: 'Reporting', text: 'A monthly scorecard to investors, reconciled to the same ledger as the data room.' },
    { label: 'What it unlocks', text: 'Platform and quality control investment, released against the evidence from that first order cycle.' },
  ],
};
export const investorFaq = [
  { title: 'Which legal entities exist?', text: 'All Technophiles businesses are legally registered in Kenya. Registration records are shared in the data room. Regulated activity such as lending, clinical care and insurance runs through licensed partners.' },
  { title: 'Who owns what?', text: 'Ownership records and a cap table for each investable company are shared after a short qualification step. We do not publish percentages on a public page.' },
  { title: 'Does Advisory earn revenue?', text: 'Yes. Technophiles Advisory has served clients since July 2024, on fixed fees against defined deliverables. Its accounts are kept separately and fee figures are shared in diligence.' },
  { title: 'How do you handle conflicts?', text: 'Advisory declares group interests, declines competing mandates and keeps client data away from the ventures. Related party arrangements need written terms and clear approval.' },
  { title: 'Who owns the technology and brand?', text: 'Each venture is designed to own its product and its customer data. Assignments and licences are being documented and are shared in diligence.' },
  { title: 'How is the group governed?', text: 'We are preparing the governance framework set out on our Governance page. Appointments and executed agreements are confirmed through the data room, not implied by this website.' },
  { title: 'How often will you report?', text: 'A monthly scorecard for each lead venture, with one question at its centre: has the next milestone earned its capital?' },
  { title: 'What is not yet audited?', text: 'The demand figures on this website are owner supplied records and have not been independently audited. We say so wherever a number appears.' },
];

export const founderProfile = 'Perminus Nyangena is the Founder of Technophiles Conglomerate Africa. He has spent two decades running manufacturing, supply chain and distribution operations across Africa, including 14 years in startup and growth stage businesses. His MSc studies in Operations and Technology Management at the University of Nairobi focused on digital transformation in supply chains. He holds a BSc in Applied Mathematics and Chemistry from the same university.';
export const builderRoles = [
  { title: 'Founding Full Stack Engineer', text: 'Build one reliable producer transaction workflow alongside the lead ventures. Ownership and vesting are discussed openly, not promised on a web page.' },
  { title: 'Venture Lead for Real Artisan', text: 'Own the first financed order cycle: buyer validation, quality control and unit economics you can show an investor.' },
  { title: 'Field Lead for AgroEvolution', text: 'Build the farmer relationships, input coordination and field evidence a focused platform pilot depends on.' },
];

export type ContentBlock = { title: string; text?: string; items?: { title: string; text: string }[]; list?: string[] };
export type InstitutionalPageData = { title: string; description: string; eyebrow: string; lead: string; blocks: ContentBlock[] };
export const institutionalPages: Record<string, InstitutionalPageData> = {
  about: {
    title: 'Built by operators. Led by evidence.', eyebrow: 'About Technophiles',
    description: 'Technophiles Conglomerate Africa builds and backs transaction led businesses for Africa’s producers, starting with what customers already do.',
    lead: `${groupDescription} ${advisoryLine}`,
    blocks: [
      { title: 'How we work', items: [
        { title: 'One transaction at a time', text: 'Qualified supply, a verified order, the right finance, fulfilment and a repeat purchase. We prove that loop before we widen the platform.' },
        { title: 'One accountable lead', text: 'Each venture is designed to stand on its own, with a leader who answers for its customers, contracts and results.' },
        { title: 'Support that earns its place', text: 'Finance, quality, governance and technology serve the ventures under written terms, with clear scope, pricing and data boundaries.' },
      ] },
      { title: 'Why Technophiles can win', items: whyWeWin },
      { title: 'How ventures are chosen and funded', text: 'Every venture is scored against records rather than optimism: a specific customer, an accountable lead, a compliant route and economics we can measure. A low score does not end a venture. It means that venture waits for growth capital until the gap is closed.' },
      { title: 'Founder: Perminus Nyangena', text: founderProfile },
      { title: 'Keeping interests separate', text: 'Advisory declares group interests, declines competing mandates and keeps client data away from the ventures. Related party arrangements need written terms and clear approval.' },
    ],
  },
  'group-structure': {
    title: 'One parent. Focused companies. Clear boundaries.', eyebrow: 'Group structure',
    description: 'How Technophiles is organised: a parent, an operating Advisory business, lead ventures, project finance and separate impact arms.',
    lead: 'One group map, five clear parts. This page describes how we are organising the group. Legal agreements and board appointments are confirmed in the data room as they are completed.',
    blocks: [
      { title: 'The five parts of the group', items: [
        { title: 'Technophiles Conglomerate Africa', text: 'The parent. Strategy, capital allocation, portfolio oversight, governance, shared services and investor relations.' },
        { title: 'Technophiles Advisory', text: 'Fee earning professional services, and our first cash and credibility engine. Designed to run on its own accounts, conflicts policy and engagement terms.' },
        { title: 'Lead ventures', text: 'Real Artisan leads. AgroEvolution is the conditional second path. Each is being built around a specific customer workflow, with its own budget and a monthly scorecard.' },
        { title: 'Project and programme finance', text: 'Processing capacity, equipment, receivables and installation programmes. Ring fenced and contract backed, so it never reads like a venture equity round.' },
        { title: 'Impact arms', text: 'Fundi Africa Foundation and YouthRise. Separate governance, accounts and messaging, funded by grants, development partners and corporate giving. Never by diluting commercial equity.' },
      ] },
      { title: 'The right money for each need', list: ['Equity for platforms that can scale', 'Trade and receivables finance for inventory and orders', 'Project finance for processing assets', 'Grants for the Foundation and youth programmes'] },
      { title: 'Regulated work, through licensed partners', text: 'Payments, lending, insurance and health data run through licensed partners. Technophiles originates, serves and shares data with consent. The licensed partner holds deposits, underwrites and carries the regulated obligations.' },
      { title: 'What investors can ask us for', list: ['Incorporation records and statutory ownership filings', 'Cap tables and a parent ownership note', 'IP assignments and brand licences', 'Shared services pricing and related party approvals', 'Separate company accounts and approved funding instruments'] },
    ],
  },
  portfolio: {
    title: 'A focused portfolio, not seven bets at once.', eyebrow: 'Portfolio',
    description: 'Every Technophiles venture with its role, status, next evidence gate and the kind of capital that fits it.',
    lead: 'The breadth is the vision. The order is the discipline. We lead with one cash engine and one lead venture, prove a repeatable transaction with clean numbers, then widen the story. Every venture stays visible here, with an honest status and a clear next step.',
    blocks: [
      { title: 'How a venture moves forward', items: [
        { title: 'Advance', text: 'A defined transaction, a named customer, an accountable leader, a compliant route and unit economics we can measure.' },
        { title: 'Hold', text: 'Demand is still interest only, the product is still a concept, or regulatory and cost questions are open.' },
        { title: 'Separate', text: 'Charitable, asset heavy or regulated work gets its own governance and the capital that suits it.' },
      ] },
    ],
  },
  technology: {
    title: 'Technology serves the transaction.', eyebrow: 'Technology',
    description: 'An honest map of what Technophiles technology does today and what is still being built.',
    lead: 'We care first about verified supply, quality, export compliance and producer income. Technology earns its place when it makes those work better. A working website is not proof of a working venture, so here is exactly where things stand.',
    blocks: [
      { title: 'What exists and what is planned', items: [
        { title: 'Working today', text: 'Public venture pages, protected enquiry capture and owner only review screens. These are website capabilities, not venture revenue or customer usage.' },
        { title: 'Next to pilot', text: 'The lead venture transaction workflow: qualified supply, orders, finance and fulfilment, tested before anything is scaled.' },
        { title: 'In development', text: 'Venture marketplaces, farmer records, recovery traceability and partner referral models. Commercial validation is still ahead.' },
        { title: 'Planned', text: 'Automated grading, forecasting and credit tools. They need validated inputs and permissioned data first, so none is presented as live.' },
      ] },
      { title: 'Code, data and hosting', text: 'The website runs on managed cloud hosting with connected source control. Each venture is designed to own its product and its customer data, and shared services need documented licences and boundaries. A planned move to AWS has not happened yet.' },
      { title: 'What we put in place before scale', list: ['Documented ownership of repositories, domains and IP', 'Separate customer data with role based access', 'Shared services terms, published once approved', 'Tested security, recovery and partner access'] },
    ],
  },
  governance: {
    title: 'Decision rights before growth.', eyebrow: 'Governance',
    description: 'The governance framework Technophiles is preparing: board design, policies, regulatory route and the monthly review.',
    lead: 'Good governance is cheaper to build before the money arrives. This is the framework we are preparing. Director appointments, shareholdings and executed agreements are confirmed through the data room, not implied here.',
    blocks: [
      { title: 'How oversight is designed', items: [
        { title: 'The parent', text: 'Founder, investor and independent oversight, supported by investment and audit and risk reviews. Appointments are in preparation.' },
        { title: 'Each venture', text: 'A responsible venture lead, clear delegation and direct reporting on customer evidence, cash and risk.' },
        { title: 'The impact arms', text: 'Independent governance and restricted fund accounting. No investor equity and no pooled investor funds.' },
      ] },
      { title: 'Policies we are putting in place', list: ['Conflicts of interest and related party approval', 'Delegated authority, procurement and payment approval', 'Anti bribery and responsible business conduct', 'Data protection and customer consent', 'Safeguarding for women, young people and programme participants', 'Environmental and social risk management', 'Separate books, monthly accounts and rolling cash forecasts'] },
      { title: 'Our regulatory route', text: 'Licensed partners provide lending and clinical services. Waste and battery handling and food processing need their own sector approvals. We name a licence, certification or lender only once it is in hand.' },
      { title: 'Four questions, every month', list: ['What became true?', 'What is still unverified?', 'What changed in the risk register?', 'Has the next milestone earned its capital?'] },
    ],
  },
  impact: {
    title: 'Measure outcomes. Label the evidence.', eyebrow: 'Impact and evidence',
    description: 'How Technophiles defines, dates and labels every public figure, and what each lead venture will measure.',
    lead: 'Credibility takes the longest to build and is the quickest to lose. So every number we publish carries its definition, its date and its source, and we never fold interest, orders and sales into one headline figure.',
    blocks: [
      { title: 'Words with fixed meanings', items: [
        { title: 'Expression of interest', text: 'A named party has told us they are interested. Nothing more.' },
        { title: 'Recorded need', text: 'A logged request from a named party. Where records may overlap, we say so.' },
        { title: 'Confirmed order', text: 'A specific order agreed with a named buyer. Not yet fulfilled.' },
        { title: 'Paid', text: 'Money received.' },
        { title: 'Completed', text: 'Delivered and accepted.' },
        { title: 'Repeat', text: 'The same customer, on a second or later paid transaction.' },
      ] },
      { title: 'What each lead venture will measure', items: [
        { title: 'Real Artisan', text: 'Financed and fulfilled order cycles, quality acceptance, margin, repeat buying and repayment. Baselines come from the pilot.' },
        { title: 'AgroEvolution', text: 'Farmers transacting, repeat orders, produce matched to buyers and farmer outcomes read against the season. Offline trade is reported separately.' },
        { title: 'Processing and Fin Clean Tech', text: 'Accepted products, paid installations, repayment, safety and documented environmental outcomes. A needs list is not a deployment count.' },
      ] },
      { title: 'Our reporting standard', text: 'We will publish a board reviewed scorecard as evidence becomes available, with definitions, method notes and reporting periods. We do not double count customers or materials. Today’s figures are owner supplied records and have not been independently audited.' },
    ],
  },
  investors: {
    title: 'Capital follows evidence.', eyebrow: 'For investors',
    description: 'The Technophiles investment thesis, the current Real Artisan milestone round, a readiness table for every venture and how to request the data room.',
    lead: 'We are not asking you to back seven ventures at once. Back one milestone, in a venture whose customers have already placed their orders, and let it earn the next one.',
    blocks: [
      { title: 'The thesis', text: `${groupDescription} ${advisoryLine}` },
      { title: 'Why Technophiles can win', items: whyWeWin },
    ],
  },
  careers: {
    title: 'We hire builders before executives.', eyebrow: 'Careers',
    description: 'Priority builder roles at Technophiles, Real Artisan and AgroEvolution.',
    lead: 'Three roles matter most right now: a Founding Full Stack Engineer, a Venture Lead for Real Artisan and a Field Lead for AgroEvolution. If you would rather own a result than a title, we would like to hear from you.',
    blocks: [
      { title: 'Roles we are filling first', items: builderRoles },
      { title: 'How we work', text: 'Focused pilots, clear ownership of results and honest reporting. Pay, equity, vesting and start dates are agreed with each person individually.' },
    ],
  },
};
export const investorClosing: ContentBlock[] = [
  { title: 'What the investor pack contains', list: ['Group profile and parent ownership note', 'Lead venture investor brief and deck', 'Milestone budget and documented assumptions', 'Processing project information', 'Scorecard template and risk register'] },
  { title: 'Investor questions, answered plainly', items: investorFaq },
  { title: 'In plain terms', text: 'Funding amounts are sought, not secured. Nothing on this page is an offer of securities or a promise of returns. Terms are subject to diligence and agreement.' },
];
export const institutionalLinks = [{ label: 'About', to: '/about' }, { label: 'Group structure', to: '/group-structure' }, { label: 'Portfolio', to: '/portfolio' }, { label: 'Technology', to: '/technology' }, { label: 'Governance', to: '/governance' }, { label: 'Impact', to: '/impact' }, { label: 'Investors', to: '/investors' }, { label: 'Careers', to: '/careers' }];
