// Group, Technophiles Advisory and Fundi Africa Foundation site content.
// Copy is final and should be rendered verbatim. House style: UK English, no dashes in visible text.

import { ventureShared } from './ventures';
import { getVentureRaiseLabel, formatFundingShort, nowRaisingTotalUsd, pipelineGate } from '@/lib/fundraising';

const businessRegistrationStatement = `All Technophiles Conglomerate Africa businesses are legally registered in ${ventureShared.businessRegistration.country}.`;

export type Card = { title: string; text: string };
export type Stat = { value: string; text: string };
export type Theme = { primary: string; accent: string; background: string; ink: string; headingFont: string; bodyFont: string };

export const groupContact = {
  founder: "Perminus Nyangena",
  founderTitle: "Founder, Technophiles Conglomerate Africa | Principal, Technophiles Advisory",
  email: "perminus@technophilesafrica.com",
  generalEmail: "contact@technophilesafrica.com",
  phone: "+254 722 714 516",
  city: "Nairobi, Kenya",
};

export const founderBio = [
  "Twenty years running operations across Africa, Asia and North America, with full profit and loss ownership.",
  "Former Global Director of Operations and Business Development in global artisan commerce, and Group Global Head of Manufacturing and Supply Chain in multinational clean energy manufacturing.",
  "Structured approximately USD 137M in programmes and transactions with multilateral development institutions and development partners since 2018.",
  "Mentor Director of a mentors circle for women founders across Africa.",
  "MSc studies in Operations and Technology Management and BSc Applied Mathematics and Chemistry, University of Nairobi.",
];

// ------------------------------------------------------------------ THE GROUP PAGE
export const groupPage = {
  seo: {
    title: "The Group | Technophiles Conglomerate Africa",
    description:
      "How Technophiles Conglomerate Africa is structured: a Kenyan holding company and venture studio, two ventures raising now, project financed businesses, a gated pipeline, an operating advisory business and independent nonprofit arms.",
  },
  hero: {
    eyebrow: "Group overview | Nairobi, Kenya | Founded 2024",
    title: "One group building the businesses, skills and advice that help African producers and households earn more and weather shocks.",
    lead: "Technophiles Conglomerate Africa brings together an advisory practice, seven venture companies, a foundation in formation and a youth arm. Each arm has its own job, its own accounts and its own rules.",
    status: `${businessRegistrationStatement} Advisory is operating. The seven ventures are in development, with no revenue yet. The Foundation is designed but not yet registered. YouthRise is new, with its Youth Leadership Council in place, and is building its first partnerships.`,
    ctas: [
      { label: "Meet the ventures and arms", to: "#arms" },
      { label: "Work with us", to: "#work-with-us" },
    ],
  },
  structure: {
    title: "How the group is structured",
    text: "A Kenyan holding company and venture studio. Investors put money into the company they choose, and every layer has its own job, accounts and rules.",
    layers: [
      { layer: "Parent", entity: "Technophiles Conglomerate Africa Ltd", role: "Holds founder shares in each venture, owns the group brand, sets strategy and allocates capital.", capital: "Studio investors, later, on published terms" },
      { layer: "Shared services", entity: "Written agreement with each venture", role: "Finance, legal, quality systems, technology, data and a carbon desk, charged at cost plus a disclosed margin, with an annual cap.", capital: "Not an investment vehicle" },
      { layer: "Now raising", entity: "Real Artisan Ltd and AgroEvolution Ltd", role: "Each owns its customers, contracts, code, data and licences, with its own leader, board and cap table.", capital: "Pre seed equity on a SAFE or note; working capital for orders" },
      { layer: "Project finance", entity: "AgroEvolution Processing and Fin Clean Tech", role: "Asset heavy businesses, ring fenced so lenders can see exactly what they finance.", capital: "Grants, concessional debt, results based and asset finance" },
      { layer: "Pipeline", entity: "EcoCircular, SheRise, HealthConnect, Prime Sustainable", role: "Held behind evidence gates until each has a full time leader and first customer evidence.", capital: "Grants and programme funding only" },
      { layer: "Advisory", entity: "Technophiles Advisory", role: "Operating fee business since July 2024. Funds early group costs. Client data never reaches the ventures.", capital: "Not raising" },
      { layer: "Nonprofit", entity: "Fundi Africa Foundation and YouthRise", role: "Independent boards, restricted fund accounting and no equity in any venture.", capital: "Foundations and development funders" },
    ],
    columns: { layer: "Layer", entity: "Entity", role: "Role", capital: "Capital" },
    ownership: [
      { title: "Parent stake", text: "Shown on each venture cap table as two lines: founder shares for creating the company, and investment shares for any cash the parent puts in." },
      { title: "Venture leaders", text: "Each venture that raises is led by a full time leader holding meaningful equity on a four year vest, with an option pool for early hires." },
      { title: "Technology and IP", text: "Each venture owns its core product, customer data and code. Common components are supplied by the parent as priced services under a licence that survives a sale." },
      { title: "Payments", text: "Each sale settles into the bank account of the company that sells the item. The group site acts only as a storefront." },
    ] as Card[],
  },
  governance: {
    title: "Governance investors can rely on",
    text: "Decision rights are written down before institutional capital arrives.",
    items: [
      { title: "Parent board", text: "The Founder as chair, an investor director and an independent director with finance or audit experience." },
      { title: "Investment committee", text: "Applies one rule to every venture: advance, pause or separate, based on evidence." },
      { title: "Venture boards", text: "Venture leader, parent nominee and investor nominee, adding an independent at seed." },
      { title: "Reporting", text: "Monthly management accounts, quarterly board packs and an external audit for any company that raises outside capital." },
    ] as Card[],
    gates: [
      { title: "Advance", text: "Named customer, defined transaction, compliant route to market, accountable leader and measurable unit economics. The next tranche is released." },
      { title: "Pause", text: "Demand is interest only, the product is a concept, or regulation is unresolved. Cash is protected while evidence is gathered." },
      { title: "Separate", text: "Charitable, asset heavy or highly regulated activity. Financed through grants, concessional, asset or project finance in a ring fenced entity." },
    ] as Card[],
  },
  evidence: {
    title: "How we report evidence",
    text: "Every figure on this site sits on one of four rungs, and we say which.",
    items: [
      { title: "Context", text: "Market size, policy need or the sector problem." },
      { title: "Track record", text: "What the Founder delivered in earlier roles, not at Technophiles." },
      { title: "Interest", text: "Expressions of interest, orders awaiting financing and professional sign ups." },
      { title: "Performance", text: "Activated customers, revenue, repeat use, margin and cash. Today only Advisory reports performance." },
    ] as Card[],
  },
  gaps: {
    title: "The same three gaps, in every sector",
    text: "Artisans, farmers, waste collectors and health workers keep running into the same walls.",
    items: [
      { title: "No quality signal", text: "Good work goes unseen. Buyers far away cannot check quality, so they pay less or walk away." },
      { title: "No credit record", text: "With no financial history, people cannot borrow for materials, seed, equipment or stock." },
      { title: "No route to market", text: "Middlemen take most of the value, or there is simply no way to reach a buyer who pays more." },
    ] as Card[],
  },
  arms: {
    title: "One parent, seven ventures, three group arms",
    text: "Each arm has its own job, its own accounts and its own rules.",
    items: [
      {
        name: "Technophiles Advisory",
        status: "Operating since July 2024",
        text: "Advice on climate, supply chain, finance, export manufacturing and hiring.",
        role: "Funds the group's first wave of work.",
        to: "/advisory",
        cta: "Visit Technophiles Advisory",
      },
      {
        name: "Technophiles Ventures",
        status: "Two raising now, the rest behind evidence gates",
        text: "Seven companies, each built to stand alone, with its own leader, board and accounts.",
        role: `${formatFundingShort(nowRaisingTotalUsd)} now raising across Real Artisan and AgroEvolution.`,
        to: "#ventures",
        cta: "See the seven ventures",
      },
      {
        name: "Fundi Africa Foundation",
        status: "Nonprofit in formation, a company limited by guarantee",
        text: "A training model for producers, with results backed by auditable data.",
        role: "Seeking founding partners.",
        to: "/fundi-africa-foundation",
        cta: "Visit the Foundation",
      },
      {
        name: "YouthRise",
        status: "New, with its Youth Leadership Council in place",
        text: "Youth driven enterprise and funding across every sector, led by young people under 34.",
        role: "Building its first partnerships.",
        to: "/youthrise",
        cta: "Visit YouthRise",
      },
    ],
    rule: "Advisory clients are never steered to the ventures, and the Foundation is never a sales channel.",
  },
  ventures: {
    title: "Seven companies, one standard",
    text: `Each company is legally registered in ${ventureShared.businessRegistration.country} and remains in development, with no revenue yet. We raise for one or two companies at a time. ${pipelineGate}`,
    columns: { company: "Company", does: "What it does", preSeed: "Capital stage" },
    items: [
      { name: "AgroEvolution", does: "Circular farm inputs, farm data and a direct farm to buyer market across all types of farming", preSeed: getVentureRaiseLabel("agroevolution"), to: "/agroevolution" },
      { name: "Real Artisan", does: "Export ready craft through compliant materials and AI quality control", preSeed: getVentureRaiseLabel("real-artisan"), to: "/real-artisan" },
      { name: "EcoCircular", does: "Waste data, a recycling marketplace and verified diversion credits", preSeed: getVentureRaiseLabel("ecocircular"), to: "/ecocircular" },
      { name: "SheRise", does: "Income, credit, learning and cover for women run micro businesses", preSeed: getVentureRaiseLabel("sherise"), to: "/sherise" },
      { name: "HealthConnect", does: "AI triage, telemedicine and lifestyle medicine", preSeed: getVentureRaiseLabel("healthconnect"), to: "/healthconnect" },
      { name: "Fin Clean Tech", does: "The model combines LPG distribution, improved cookstoves (ICS), solar lighting and clean water, with Prime Sustainable funding support and SheRise funding access and women's enterprise opportunities through licensed partners", preSeed: getVentureRaiseLabel("fin-clean-tech"), to: "/fin-clean-tech" },
      { name: "Prime Sustainable", does: "Fair credit and micro insurance for people with no credit file", preSeed: getVentureRaiseLabel("prime-sustainable"), to: "/prime-sustainable" },
    ],
  },
  fit: {
    title: "Separate companies, shared discipline",
    text: "The arms share standards and a founder, never customers or client information.",
    items: [
      { title: "Advisory funds the start", text: "Fee income from Advisory pays for the group's first wave of work, before outside capital." },
      { title: "Ventures build the products", text: "Each company focuses on one product for one customer, with its own team and board." },
      { title: "The Foundation builds skills", text: "The training model assesses producers against market standards and leaves them free to sell anywhere." },
      { title: "One way of working", text: "Quality systems, SOPs, honest reporting and written conflict rules apply everywhere." },
    ] as Card[],
    closing: "Every system here has been run before, at scale, by the person now building it.",
  },
  exportManufacturing: {
    title: "Made in Africa, sold to the world",
    text: "Four venture models focus on making things for export. Two more help producers get there.",
    items: [
      { title: "Real Artisan", text: "Export craft production in shared hubs, with REACH and Prop 65 compliance built in." },
      { title: "AgroEvolution", text: "Export grade aggregation, avocado oil and processed fruit, and circular farm inputs." },
      { title: "EcoCircular", text: "Recycled materials processed to the specifications manufacturers pay for." },
      { title: "Fin Clean Tech", text: "Local assembly of solar and water units, supplied into East African markets." },
    ] as Card[],
    support: "The SheRise model helps women led producers become export ready. The Prime Sustainable model provides working capital for exporters through licensed lenders.",
    note: "Duty free lanes: the US under AGOA, extended to 31 December 2028, and the EU under the EU Kenya Economic Partnership Agreement, in force since 1 July 2024.",
  },
  beliefs: {
    title: "What the group believes",
    items: [
      "Advice is only as good as the operations behind it.",
      "Every business should stand on its own numbers.",
      "Women belong in every role, at every level.",
      "Report what is true, including what has not happened yet.",
    ],
  },
  record: {
    title: "The founder's operating record",
    items: [
      { value: "USD 137M", text: "approximately, in programmes and transactions structured since 2018 with multilateral development institutions" },
      { value: "1M+", text: "pay as you go customers served across twelve countries in clean cooking" },
      { value: "3,000", text: "artisan hubs supporting over 15,000 artisan families, in a certified ethical supply chain" },
      { value: "Under 1%", text: "defect rate, down from 8%, under ISO 9001:2015, with on time delivery above 99%" },
    ] as Stat[],
  },
  status: {
    title: "Where the group is today",
    summary: `${businessRegistrationStatement} Advisory is operating. The seven ventures are in development, with no revenue yet. The Foundation is designed but not yet registered. YouthRise is new, with its Youth Leadership Council in place, and is building its first partnerships.`,
    note: "Everything after today is a plan, not a result.",
    roadmap: [
      { period: "Today", items: [businessRegistrationStatement, "Advisory serving clients since July 2024", "Seven venture plans and decks ready", "Foundation blueprint complete", "YouthRise Youth Leadership Council in place"] },
      { period: "Next 30 days", items: ["Group structure and parent ownership note in writing", "Data room opened for Real Artisan and AgroEvolution", "Foundation registration started"] },
      { period: "Next 90 days", items: ["Shareholders agreements, vesting and IP assignments signed", "Venture leads and a founding engineer recruited", "First working capital facility for artisan orders"] },
      { period: "Next 12 months", items: ["First financed order cycles completed and repaid", "AgroEvolution platform pilot live", "Next pipeline venture opened only on a named leader and evidence"] },
    ],
  },
  team: {
    title: "Who is leading the group",
    founderName: "Perminus Nyangena",
    founderTitle: "Founder, Technophiles Conglomerate Africa | Principal, Technophiles Advisory",
    addingTitle: "Who we are adding",
    adding: [
      { title: "Venture leads", when: "Per company", text: "A full time leader for each company as it launches." },
      { title: "Technical cofounders", when: "Per company", text: "Product and data leadership where it matters most." },
      { title: "Independent directors", when: "Board seats", text: "Governance, finance and safeguarding for the group and the Foundation." },
    ],
  },
  work: {
    title: "Ways to work with us",
    amount: formatFundingShort(nowRaisingTotalUsd),
    amountText: "Now raising across two companies, Real Artisan and AgroEvolution, each against its own milestones. AgroEvolution Processing and Fin Clean Tech are financed with grants, concessional debt and asset finance.",
    ways: [
      { title: "Invest in one company", text: "Pre seed in Real Artisan or AgroEvolution, on a SAFE or convertible note." },
      { title: "Fund the Foundation", text: "Back the first pilot cohort and its outcome data." },
      { title: "Engage the Advisory", text: "Diagnostics, structuring, market entry and hiring." },
      { title: "Join a founding team", text: "Venture lead and technical cofounder roles." },
    ] as Card[],
    possibleTitle: "What this makes possible",
    possible: [
      "Financed artisan order cycles, repaid and measured",
      "An AgroEvolution platform pilot with farmer groups transacting",
      "A Foundation that proves skills with real data",
      "Local field and distribution jobs as pilots grow",
    ],
    investorNote: "This page is a summary. It is not an offer of securities. Full information is shared with qualified investors on request.",
  },
  needs: {
    title: "What moves the group forward",
    text: "Money matters, but these come first.",
    groups: [
      { title: "People", items: ["Full time venture leads", "Technical cofounders", "Independent directors for the group and the Foundation"] },
      { title: "Partners", items: ["Pilot counties and cooperatives", "Licensed lenders and insurers", "Foundations and development funders", "Climate focused pre seed investors"] },
      { title: "Setup", items: ["Shareholders agreements, vesting and IP assignment in every company", "Group governance and conflict policies in writing", "One set of numbers used in every document"] },
    ],
  },
  contactTitle: "Contact",
  contactText: "Write to Perminus Nyangena at perminus@technophilesafrica.com, or call or WhatsApp +254 722 714 516.",
};

// ------------------------------------------------------------------ TECHNOPHILES ADVISORY
// Owner-approved search presentation for the existing supply chain practice.
export const advisorySupplyChainSearch = {
  title: "Supply chain consulting in Kenya | Technophiles Advisory",
  description: "Nairobi based supply chain consulting for Kenya and African markets: diagnostics, ISO 9001 readiness, last mile distribution and health supply chains. Enquire with Technophiles Advisory.",
  heading: "Supply chain consulting in Kenya",
  location: "Nairobi, Kenya | African markets",
  context: "Technophiles Advisory is based in Nairobi. Our supply chain consulting covers manufacturing, sourcing, distribution and public health supply chains in Kenya and African markets.",
  diagnosticTitle: "Start with a supply chain diagnostic",
  diagnosticText: "Tell us about your supply chain challenge and the support you need: diagnostics and redesign, ISO 9001 readiness, last mile distribution or health supply chain partnerships. We will discuss the scope and defined deliverables before agreeing a mandate.",
  enquiryLabel: "Enquire about supply chain consulting",
};

export const advisoryPracticeSlugAliases: Record<string, string> = {
  "operations-mobility-ev": "operations-set-up-execution",
};

export const advisory = {
  slug: "advisory",
  name: "Technophiles Advisory",
  byline: "The advisory arm of Technophiles Conglomerate Africa",
  theme: { primary: "#12263F", accent: "#D9A441", background: "#F7F5EF", ink: "#12263F", headingFont: "Libre Baskerville", bodyFont: "Public Sans" } as Theme,
  nav: { home: "Home", practices: "Practices", record: "Track record", engage: "Engage us" },
  seo: {
    title: "Technophiles Advisory | Operator led advisory for African markets and development capital",
    description:
      "Technophiles Advisory gives operator led advice on climate and energy access, supply chains, results based finance, export manufacturing, hiring, critical minerals value addition, and operations set up and execution, from Nairobi since July 2024.",
  },
  hero: {
    eyebrow: "Operating since July 2024 | Nairobi, Kenya",
    title: "Operator led advisory for African markets and development capital.",
    lead: "Advice from someone who has run the operations it describes, for founders, funds, development partners and governments working in African markets.",
    status: "Technophiles Advisory has served clients since July 2024. Fixed fee against defined deliverables is our default.",
    ctas: [
      { label: "Start with a diagnostic", to: "/advisory/engage" },
      { label: "See our practices", to: "/advisory/practices" },
    ],
  },
  problem: {
    title: "Advice that does not survive operations",
    text: "Strategies are sound on paper, then meet the real world.",
    items: [
      { title: "The customs delay", text: "A plan that assumed smooth logistics stalls on the first delayed container." },
      { title: "The unverifiable condition", text: "A disbursement condition nobody can measure holds up money meant for results." },
      { title: "The quality failure", text: "A defect found two containers deep undoes a year of market building." },
    ] as Card[],
  },
  practicesIntro: {
    title: "Eight practices, deliberately few",
    text: "Each anchored in work the Principal has personally delivered.",
    closing: "A firm that claims expertise in everything is claiming expertise in nothing.",
  },
  fundManagementProposal: {
    title: "Proposed capital access partnership",
    rationale: "Several engagements with entrepreneurs have highlighted the need to complement advisory support with access to suitable capital. The proposed model brings both sides together: preparing entrepreneurs for investment, and understanding fund managers' mandates so it can link each entrepreneur with the best fit.",
    status: "Proposal only. Technophiles Advisory is not a licensed fund manager and does not manage, hold or accept investor money. The proposed model introduces prepared entrepreneurs to fund managers, each of which holds its own licence and makes its own investment decisions. This page is not an investment offer and does not accept investment commitments or funds.",
    items: [
      { title: "Prepare entrepreneurs", text: "The proposed initiative combines business readiness, financial planning and operational support to help entrepreneurs prepare for suitable financing." },
      { title: "Work with fund managers", text: "The proposed model centres on understanding fund managers' mandates and investment criteria, so every introduction starts from what the fund manager is actually looking for." },
      { title: "Link on best fit", text: "The proposed model links each prepared entrepreneur with the fund manager best suited to their sector, stage and financing need. Fund managers make their own investment decisions, and no exclusivity is implied." },
      { title: "Support ESG readiness", text: "The proposed initiative also draws on expertise across environmental, social and governance categories, preparing entrepreneurs to report against recognised frameworks such as the ISSB standards, GRI and CDP, so they can meet the ESG standards that fund managers, investors and buyers increasingly expect." },
      { title: "Protect independence", text: "The proposed structure requires independent investment decisions, conflict disclosures and safeguards for confidential information. Advisory clients are never steered towards group ventures." },
    ],
    collaboration: "The proposed partnership brings together Technophiles Advisory and licensed fund managers whose mandates suit the entrepreneurs it prepares.",
    collaborationCta: "Fund managers interested in exploring this are invited to send an enquiry through the form on this page.",
  },
  practices: [
    {
      slug: "climate-carbon-energy-access",
      number: "01",
      name: "Climate, carbon and energy access",
      summary: "Clean cooking markets, carbon feasibility and verification, pay as you go design.",
      headline: "Energy access that pays for itself, and carbon value that holds up to verification.",
      intro: [
        "We help companies, funds and programmes design clean cooking and energy access businesses that customers can afford and investors can underwrite.",
        "Where carbon or results based revenue is part of the case, we test feasibility early and design the measurement and verification that the revenue depends on.",
      ],
      services: [
        "Clean cooking and energy access market assessment",
        "Carbon feasibility, and the measurement, reporting and verification design behind it",
        "Pay as you go product, pricing and collections design",
      ],
      grounding: [
        "Built pay as you go clean cooking across twelve countries, serving over one million customers.",
        "Supply chain behind approximately USD 22M in revenue, with cost of goods cut by 35%.",
        "Designed carbon linked revenue, and the verification behind it, with bilateral donors and climate funds.",
      ],
    },
    {
      slug: "supply-chain-market-systems",
      number: "02",
      name: "Supply chain and market systems",
      summary: "Last mile distribution, ISO 9001 readiness, health supply chain partnerships.",
      headline: "Supply chains that deliver on time, to standard, at the last mile.",
      intro: [
        "We rebuild supply chains and quality systems so that products reach customers on time and to standard, from the factory to the last mile.",
        "Our work covers manufacturing, sourcing, distribution and public health supply chains.",
      ],
      services: [
        "Supply chain diagnostics and redesign",
        "ISO 9001 readiness and quality systems",
        "Last mile distribution and franchise supply models",
        "Health supply chain partnerships with government and private partners",
      ],
      grounding: [
        "Defect rate cut to under 1% from 8% under ISO 9001:2015, with on time delivery above 99%.",
        "Integrated 3,000 artisan hubs supporting over 15,000 artisan families into a certified ethical supply chain.",
        "Rebuilt a water franchise supply chain across Rwanda, Congo and Uganda.",
        "Structured approximately USD 60M in public private partnerships for government health supply chains.",
      ],
    },
    {
      slug: "capital-results-based-finance",
      number: "03",
      name: "Capital and results based finance",
      summary: "Outcome contracts, blended finance, investment readiness and fund structuring.",
      headline: "Capital structured around results that can be measured.",
      intro: [
        "We design outcome contracts, blended and concessional structures, and investment cases that hold up when the money arrives.",
        "We prepare founders and fund managers for investment, and help development partners pay for results they can verify.",
      ],
      services: [
        "Outcome contracts and results based finance design",
        "Blended and concessional finance structures",
        "Investment readiness and investor narrative",
        "Fund structuring and proposal evaluation",
      ],
      grounding: [
        "Structured approximately USD 137M in World Bank sponsored, UN backed and health supply chain programmes and transactions since 2018.",
        "Structured approximately USD 35M in United Nations backed empowerment programmes between 2021 and 2026.",
        "Has led treasury and finance committees in clean energy manufacturing and artisan commerce.",
      ],
    },
    {
      slug: "export-manufacturing-market-entry",
      number: "04",
      name: "Export manufacturing and market entry",
      summary: "Export readiness, compliance, buyer offtake, go to market and channel design, and AGOA and EU access.",
      headline: "From a good product to a buyer who reorders.",
      intro: [
        "We help manufacturers and producers become export ready, meet buyer and chemical compliance rules, secure offtake and choose the channels that carry them to market.",
        "We also advise on market entry and commercial growth, including duty free access to the US under AGOA and to the EU under the EU Kenya Economic Partnership Agreement.",
      ],
      services: [
        "Export readiness and compliance, including REACH and Prop 65 chemical rules",
        "Buyer offtake and supply agreements",
        "Go to market, channel design and commercial growth",
        "AGOA and EU market access",
      ],
      grounding: [
        "Negotiated multi season supply and offtake with Fortune 500 retail partners.",
        "Grew global artisan operations from USD 0.8M to USD 10M, with margins up over 30% and fourteen new markets entered.",
        "Deep chemicals and compliance knowledge from artisan export and from tyre and rubber manufacturing.",
      ],
    },
    {
      slug: "hr-hiring",
      number: "05",
      name: "HR and hiring that holds under growth",
      summary: "Hiring systems, workforce planning, HR policies and gender balanced progression.",
      headline: "Hiring and people systems that hold when the business grows.",
      intro: [
        "We help founders and growing organisations hire the right people at the right time, and build the systems that keep them.",
        "Our work starts with the role and the workload, and ends with managers who can run the system without us.",
      ],
      services: [
        "Hiring systems: job descriptions, screening, reference checks and 30, 60 and 90 day targets",
        "Workforce planning and organisation design, sized to workload and deliverables",
        "HR policies, SOPs, training academies and performance reviews for managers and country leads",
        "Gender balanced recruitment and progression, from intake to leadership",
      ],
      grounding: [
        "Led a workforce of 1,300 in multinational clean energy manufacturing, about 70% in sales and service.",
        "Kept women at 40 to 60% of roles since 2013, with recruitment and progression systems to sustain it.",
        "Cut workforce needs by 30% by automating order allocation, fulfilment and reporting.",
        "Delivered Hiring That Holds, a paid hiring workshop for entrepreneurs in Kenya, in 2026.",
      ],
    },
    {
      slug: "critical-minerals-value-addition",
      number: "06",
      name: "Critical minerals value addition",
      summary: "Processing readiness, mineral supply chains, deal structuring, ESG traceability and recovery.",
      headline: "Africa's critical minerals, processed at home by plants, supply chains and deals that work.",
      intro: [
        "Africa's critical minerals are moving from raw ore exports to processing at home. Kenya has declared 14 minerals strategic and critical, including rare earths, coltan, copper, lithium, niobium and nickel, and has directed that minerals no longer be exported in raw form. Investors from the United States and Europe are now looking for processing partners rather than raw supply.",
        "The gap is no longer geology alone. It is bankable projects, reliable plants, resilient supply chains and traceability that buyers and financiers trust. We work alongside licensed operators and rights holders and hold no mining or exploration rights ourselves, which keeps our advice independent.",
        "We work with processing and beneficiation investors, project developers, development finance institutions and funds, national and county government agencies, and artisanal mining groups and the buyers who want to source from them responsibly. Engagements run as fixed scope diagnostics, transaction support mandates, embedded operations leadership through plant start up, or delivery of donor funded programmes.",
      ],
      services: [
        "Processing readiness: process flow, plant layout, commissioning and Lean Six Sigma for beneficiation and refining plants",
        "Supply chain and logistics: reagents and consumables, inbound and outbound logistics, warehousing and export readiness",
        "Deal structuring and capital readiness: investment cases, project and blended finance, investor materials and capital matching",
        "ESG, traceability and compliance: chain of custody, responsible sourcing, community benefit and licensing support",
        "Artisanal and small scale mining: organised groups with safety standards, traceability, fair pricing and reliable buyers",
        "Recovery and recycling: battery and electronic waste recovery that returns critical minerals to use",
      ],
      grounding: [
        "Over two decades leading manufacturing, process operations, imports, supply chain and distribution across Africa.",
        "Ran factory floors and process operations, applying Lean Six Sigma hands on in production.",
        "Structured approximately USD 137M in consulting programmes with multilateral partners.",
        "BSc Applied Mathematics and Chemistry; MSc studies in Operations and Technology Management.",
      ],
    },
    {
      slug: "operations-set-up-execution",
      number: "07",
      name: "Operations set up and execution",
      summary: "New business and start up due diligence, market scan and go to market, systems, governance structures, KPIs and OKRs, through launch execution and handover.",
      headline: "Operations that are built to run, from the first day of trading to scale.",
      intro: [
        "We help companies, investors and programmes assess a new business or start up through due diligence and a market scan, shape its go to market plan, then set up the operating structure and lead execution until the team can run it without us.",
        "The work is the same whatever the sector: systems, functions, roles, reporting lines, governance structures, policies and procedures, then the plans and measures that make the first day of trading work. We define key performance indicators (KPIs) and objectives and key results (OKRs), with clear ownership and review routines. What changes is the detail. A plant floor, a distribution network, a fleet or a service desk each need their own processes, so we build the one in front of us rather than a template.",
        "Mobility and electric vehicles is one of the sectors we now work in, alongside manufacturing, distribution and services: assembly or import operations, spare parts and battery supply, charging or battery swap networks, trained technicians and financing that lets riders and fleet owners pay over time. We work alongside licensed manufacturers, assemblers, importers and fleet operators and do not build, sell or operate vehicles ourselves, which keeps our advice independent.",
      ],
      services: [
        "New business and start up due diligence: business model, commercial assumptions, operating readiness and risks",
        "Market scan and go to market (GTM): customer needs, competition, positioning, channels and launch plans",
        "Operating model and organisation structure: functions, roles, reporting lines, policies and SOPs",
        "Systems and governance structures: operating systems, decision rights, accountability, controls and reporting",
        "Performance management: key performance indicators (KPIs), objectives and key results (OKRs), ownership and review routines",
        "Launch and execution: operations plans, start up leadership and handover",
        "Process and quality: Lean Six Sigma, standard work, defect and cost reduction",
        "Supply chain and inventory: sourcing, warehousing, inbound and outbound logistics",
        "Mobility and EV operations: assembly, import and parts, charging and battery swap networks, fleet and rider after sales",
        "Compliance and market entry: standards, import rules and incentives, investor and partner readiness",
      ],
      grounding: [
        "Over two decades leading manufacturing, process operations, imports, supply chain and distribution across Africa.",
        "Led a workforce of 1,300 in multinational clean energy manufacturing, about 70% in sales and service.",
        "Built pay as you go across twelve countries, serving over one million customers.",
        "Defect rate cut to under 1% from 8% under ISO 9001:2015, with on time delivery above 99%.",
      ],
    },
    {
      slug: "value-addition",
      number: "08",
      name: "Value addition across sectors",
      summary: "Value chain diagnostics, processing, product development, quality systems and market readiness.",
      headline: "Local resources, turned into products buyers value.",
      intro: [
        "We show producers and businesses where processing, product design and quality can add value, then build the case and support delivery. Each mandate starts with buyer demand, costs and the standards to meet.",
        "Our advice stays independent: clients are never steered towards group ventures, and financiers decide their own investments. Critical minerals processing sits in our dedicated critical minerals practice.",
      ],
      services: [
        "Value chain diagnostics: demand, material flows, costs and margins",
        "Agriculture and food processing: grading, drying, milling, packaging and use of by products",
        "Crafts, design and women's enterprise: product development, finishing, costing and routes to market",
        "Circular materials, clean energy and health supply: recycled inputs, assembly readiness and compliant storage",
        "Quality and market readiness: plant set up, food safety and certification, buyer requirements, offtake and working capital",
      ],
      grounding: [],
    },
  ],
  practiceLabels: { services: "What we do", grounding: "Grounded in", cta: "Discuss a mandate", all: "All practices", previous: "Previous", next: "Next" },
  record: {
    title: "Results delivered by the Principal",
    text: "Approximate programme totals. Named references supplied confidentially on request.",
    items: [
      { value: "USD 137M", text: "Capital structured since 2018 in World Bank sponsored, UN backed and health supply chain transactions." },
      { value: "1M+", text: "Pay as you go customers across twelve countries, behind about USD 22M in revenue." },
      { value: "3,000 hubs", text: "Certified sourcing from 3,000 artisan hubs supporting over 15,000 artisan families." },
      { value: "Under 1%", text: "Defect rate, down from 8% under ISO 9001:2015, with on time delivery above 99%." },
    ] as Stat[],
    note: "We do not publish client names. Past performance is verified directly with evaluators, with client consent.",
  },
  method: {
    title: "One method, four stages",
    principle: "The weighting changes by mandate. The sequence does not.",
    stages: [
      { title: "Diagnose", items: ["Primary evidence, not reported positions", "A quantified problem statement"] },
      { title: "Structure", items: ["Incentives, verification and terms", "Models and SOPs, stress tested"] },
      { title: "Mobilise", items: ["Business case and investor narrative", "Negotiation support"] },
      { title: "Embed", items: ["Systems, training and handover", "No permanent dependence on us"] },
    ],
  },
  formats: {
    title: "Ways to work with us",
    text: "Fixed fee against defined deliverables is our default.",
    columns: { format: "Format", duration: "Typical duration", suited: "Best suited to" },
    items: [
      { format: "Diagnostic", duration: "4 to 8 weeks", suited: "Finding what is genuinely wrong before capital is committed" },
      { format: "Structuring mandate", duration: "8 to 20 weeks", suited: "Designing a transaction, mechanism or partnership to signature" },
      { format: "Implementation support", duration: "3 to 12 months", suited: "Standing beside a team through expansion or a systems build" },
      { format: "Consortium delivery", duration: "Per programme", suited: "A defined work package within a partner led programme" },
      { format: "Advisory retainer", duration: "6 to 12 months", suited: "Ongoing counsel to a board, founder or investment committee" },
    ],
  },
  independence: {
    title: "Conflicts, stated plainly",
    text: "The group builds ventures in sectors we advise on. We manage that openly.",
    groups: [
      { title: "We declare", items: ["A written declaration of group interests in every proposal", "Updated declarations on request"] },
      { title: "We decline", items: ["Mandates that touch selection or funding of a competitor to a group venture", "Mandates that affect a group venture's prospects"] },
      { title: "We separate", items: ["Client information never passes to the venture arm", "Recusal, with an independent specialist at our cost"] },
    ],
  },
  leadership: {
    title: "Senior led, honestly staffed",
    principalName: "Perminus Nyangena",
    principalTitle: "Principal, Technophiles Advisory | Founder, Technophiles Conglomerate Africa",
    bio: [
      "Twenty years across Africa, Asia and North America with full profit and loss ownership.",
      "Group Global Head of Manufacturing and Supply Chain in multinational clean energy manufacturing.",
      "Global Director of Operations and Business Development in global artisan commerce.",
      "Mentor Director for women founders, and board director of a WASH organisation.",
      "MSc studies in Operations and Technology Management; BSc Applied Mathematics and Chemistry.",
    ],
    benchTitle: "Associate bench",
    bench: [
      { title: "Finance and modelling", when: "Per mandate", text: "Blended structures and outcome linked disbursement." },
      { title: "MEL and verification", when: "Per mandate", text: "Field surveys, carbon MRV and independent verification." },
      { title: "Health, legal, research", when: "Per mandate", text: "Public supply chains, procurement law and desk analysis." },
    ],
  },
  engage: {
    title: "Let's build it",
    lead: "Operator led advice for mandates where delivery matters.",
    howTitle: "How to engage",
    how: [
      { title: "Diagnostic", text: "Start small, define the real problem." },
      { title: "Consortium partner", text: "Senior local expertise on your bid." },
      { title: "Named senior expert", text: "CV and availability to your format." },
      { title: "Advisory retainer", text: "Ongoing counsel to boards and funds." },
    ] as Card[],
    valueTitle: "Where we add most value",
    value: [
      "Results based and blended finance design",
      "Clean energy, carbon and circular markets",
      "Supply chain rebuilds and quality systems",
      "Export manufacturing and market entry",
      "Hiring and people systems that hold",
    ],
    partnersTitle: "Who we want to work with",
    partnersText: "The partners and capacity that turn a strong record into steady mandates.",
    partners: [
      { title: "Partners", items: ["International consultancies needing local senior expertise", "Implementing partners on DFI and UN bids", "Fund managers preparing African raises"] },
      { title: "Listings", items: ["Framework and roster listings with DFIs and UN agencies", "Prequalification with foundations and climate funds", "Government supplier registration"] },
    ],
    form: {
      title: "Tell us about your mandate",
      types: ["Founder or company", "Fund or investor", "Development partner or donor", "Government or county", "Consultancy or implementing partner", "Other"],
      typeLabel: "I am a",
      interestLabel: "Practice area or mandate",
      consent: "I agree that Technophiles Advisory may store these details to respond to my enquiry.",
      success: "Thank you. Your enquiry has been received and saved. We will reply by email or phone.",
      failure: "Sorry, your enquiry could not be saved. Please try again, or email perminus@technophilesafrica.com.",
    },
  },
  footer: "Technophiles Advisory is the advisory arm of Technophiles Conglomerate Africa. Advisory clients are never steered to the group's ventures.",
};

// ------------------------------------------------------------------ FUNDI AFRICA FOUNDATION
export const foundation = {
  slug: "fundi-africa-foundation",
  name: "Fundi Africa Foundation",
  byline: "Nonprofit in formation | Company limited by guarantee",
  theme: { primary: "#23614A", accent: "#E2B04A", background: "#F6F3EA", ink: "#1D2A24", headingFont: "Source Serif 4", bodyFont: "Source Sans 3" } as Theme,
  nav: { home: "Home", method: "The Fundi Method", programmes: "Programmes", governance: "Governance", partner: "Partner with us" },
  seo: {
    title: "Fundi Africa Foundation | Training African producers to the standard markets pay for",
    description:
      "Fundi Africa Foundation is a nonprofit in formation in Kenya. Its training model brings artisans, smallholders, recovery workers and community health workers together through one method, with auditable outcome data.",
  },
  hero: {
    eyebrow: "Nonprofit in formation | Nairobi, Kenya",
    title: "Training African producers to the standard markets pay for, and proving they reached it.",
    lead: "The Fundi Africa Foundation training model brings artisans, smallholders, waste recovery workers and community health workers together through one method. It measures results in income and quality, not attendance.",
    status: "In formation. Not yet registered. No cohorts delivered yet. Everything on this site is the plan.",
    seeking: "Seeking founding partners.",
    ctas: [
      { label: "Partner with us", to: "/fundi-africa-foundation/partner" },
      { label: "The Fundi Method", to: "/fundi-africa-foundation/method" },
    ],
  },
  problem: {
    title: "Three gaps hold producers back",
    text: "An artisan, a smallholder, a waste picker and a health worker all meet the same walls.",
    items: [
      { title: "No quality signal", text: "Producers cannot prove quality to a distant buyer. Inspection is manual and subjective, so buyers discount or refuse." },
      { title: "No credit record", text: "With no formal financial history, producers cannot borrow for materials, seed, equipment or stock." },
      { title: "No market access", text: "An intermediary captures most of the value, or there is no route to a buyer who pays more." },
    ] as Card[],
  },
  method: {
    title: "One curriculum, four strands",
    text: "The same core in every programme, with sector specific technical content.",
    strands: [
      { title: "Technical craft", text: "The hands on skill and design sense of the trade, taught to the standard buyers and regulators expect." },
      { title: "Standards and compliance", text: "Quality, safety and chemical rules that decide whether goods are accepted." },
      { title: "Digital and record keeping", text: "Simple digital records that become a trading and credit history." },
      { title: "Enterprise", text: "Costing, pricing, customers and cash, so skills turn into income." },
    ] as Card[],
    closing: "Assessment covers every strand, giving funders results they can trust.",
  },
  artisticInnovation: {
    title: "Where skill meets good design",
    text: "Skill earns most when it meets good design. The Fundi Method treats creativity as a skill that can be taught, practised and assessed, in every sector where it adds value.",
    items: [
      { title: "Design in the curriculum", text: "Fundi Craft is designed to teach contemporary design, colour, form and finishing alongside traditional technique." },
      { title: "Design with technology", text: "The curriculum is designed to introduce learners to digital sketching, 3D modelling and AI assisted pattern work, using tools that run on a phone." },
      { title: "Creative pathways", text: "Routes into design, product development, photography and creative enterprise, so learners can earn from their ideas as well as their hands." },
      { title: "Design challenges and showcases", text: "Planned design challenges and graduate showcases, assessed on quality, where learners present new work to buyers. Graduates remain free to sell anywhere." },
    ] as Card[],
  },
  programmesIntro: {
    title: "Four sectors, one method",
    text: "We are preparing to start with one programme. Evidence guides the choice of what comes next.",
    rule: "Graduates are free to sell anywhere. The Foundation is never a customer channel for any company.",
  },
  programmes: [
    {
      slug: "fundi-craft",
      name: "Fundi Craft",
      audience: "Artisans",
      sector: "Craft and export manufacturing",
      summary: "Export grade production, compliant materials and costing.",
      headline: "Craft skills to the standard export buyers pay for.",
      intro: [
        "The Fundi Craft curriculum equips artisans to produce export grade work, develop original designs, use compliant materials and price their work so that it pays.",
        "Assessment focuses on the quality of what learners make. Graduates are free to sell to any buyer.",
      ],
      strands: [
        { title: "Technical craft", text: "Export grade production techniques, contemporary design and finishing." },
        { title: "Standards and compliance", text: "Compliant materials, and the chemical and safety rules buyers apply." },
        { title: "Digital and record keeping", text: "Records of production, quality and sales." },
        { title: "Enterprise", text: "Costing, pricing and finding customers." },
      ] as Card[],
    },
    {
      slug: "fundi-farm",
      name: "Fundi Farm",
      audience: "Smallholders",
      sector: "Agriculture",
      summary: "Climate smart practice, post harvest handling and records.",
      headline: "Farming skills for a changing climate.",
      intro: [
        "The Fundi Farm curriculum equips smallholders in climate smart practice, post harvest handling and simple farm records.",
        "The model measures outcomes as yield, quality and income, not attendance.",
      ],
      strands: [
        { title: "Technical craft", text: "Climate smart practice in the field." },
        { title: "Standards and compliance", text: "Post harvest handling to the standards buyers set." },
        { title: "Digital and record keeping", text: "Farm records that build a trading and credit history." },
        { title: "Enterprise", text: "Costing, selling and managing farm cash." },
      ] as Card[],
    },
    {
      slug: "fundi-circular",
      name: "Fundi Circular",
      audience: "Recovery workers",
      sector: "Waste and circular economy",
      summary: "Safe sorting, grading and fair trading for collectors.",
      headline: "Safer, better paid recovery work.",
      intro: [
        "The Fundi Circular curriculum equips waste collectors and recovery workers in safe sorting and grading, and in trading their materials fairly.",
        "Better grading means better prices, and safe handling protects health.",
      ],
      strands: [
        { title: "Technical craft", text: "Sorting and grading recovered materials." },
        { title: "Standards and compliance", text: "Safe handling, and the grades buyers accept." },
        { title: "Digital and record keeping", text: "Records of what is collected, sold and earned." },
        { title: "Enterprise", text: "Fair trading and managing income." },
      ] as Card[],
    },
    {
      slug: "fundi-health",
      name: "Fundi Health",
      audience: "Health workers",
      sector: "Community health",
      summary: "Protocols, records and digital tools for community care.",
      headline: "Tools and protocols for community health workers.",
      intro: [
        "The Fundi Health curriculum equips community health workers in protocols, records and digital tools for community care.",
        "The Foundation model focuses on training and assessment, not clinical services.",
      ],
      strands: [
        { title: "Technical craft", text: "Community care protocols." },
        { title: "Standards and compliance", text: "Following protocols, safeguarding and data protection." },
        { title: "Digital and record keeping", text: "Accurate records and digital tools." },
        { title: "Enterprise", text: "Organising work and reporting." },
      ] as Card[],
    },
  ],
  programmeLabels: { strands: "How the four strands apply", assessment: "Assessment covers every strand. Reporting focuses on income and quality.", status: "This programme is in development. No cohorts have been delivered yet.", cta: "Partner on this programme", all: "All programmes" },
  different: {
    title: "Evidence, not certificates",
    commitmentsTitle: "Our design commitments",
    commitments: [
      "Machine assisted quality assessment that produces auditable outcome data.",
      "A gender commitment built into cohort composition and design in every programme.",
      "Outcomes measured as income and quality, not attendance.",
      "Graduates free to sell anywhere, with no tie to any company.",
    ],
    recordTitle: "Why this founder",
    record: [
      { value: "3,000", text: "artisan hubs supporting over 15,000 artisan families, in a certified ethical supply chain" },
      { value: "USD 35M", text: "approximately, in United Nations backed empowerment programmes, 2021 to 2026" },
      { value: "Across Africa", text: "Mentor Director of a mentors circle for women founders across Africa" },
      { value: "Under 1%", text: "defect rate, down from 8%, under ISO 9001:2015, with on time delivery above 99%" },
    ] as Stat[],
  },
  governance: {
    title: "Built to be trusted",
    text: "Independence is designed in from the first document.",
    groups: [
      { title: "Structure", items: ["Kenyan company limited by guarantee", "No share capital, no distribution of surplus", "Independent board with finance and safeguarding skills"] },
      { title: "Safeguards", items: ["Written conflict of interest policy", "Full disclosure of founder business interests", "Safeguarding standards for every cohort"] },
      { title: "What we do not do", items: ["Act as a sales channel for any company", "Deliver clinical services or extend credit", "Take any share of graduate earnings"] },
    ],
  },
  steps: {
    title: "How the Foundation starts",
    status: "In formation. Not yet registered. No cohorts delivered yet. Everything below is the plan.",
    items: [
      { title: "Step 1", items: ["Register the company limited by guarantee", "Appoint an independent board"] },
      { title: "Step 2", items: ["Sign a founding funder", "Sign a delivery partner"] },
      { title: "Step 3", items: ["Run one pilot cohort", "Assess and publish outcome data"] },
      { title: "Step 4", items: ["Decide the next programme on evidence", "Seek multi year funding"] },
    ],
  },
  leadership: {
    title: "Who is building it",
    founderName: "Perminus Nyangena",
    founderTitle: "Founder",
    bio: [
      "Integrated 3,000 artisan hubs supporting over 15,000 artisan families into a certified ethical supply chain.",
      "About 90% of his artisan commerce work was rooted in Kibera's artisan trade.",
      "Structured approximately USD 35M in United Nations backed empowerment programmes.",
      "Mentor Director of a mentors circle for women founders across Africa.",
      "Built training academies, SOPs and quality systems where none existed.",
    ],
    rolesTitle: "Roles we are filling",
    roles: [
      { title: "Programme Director", when: "At launch", text: "Curriculum delivery, cohorts and partnerships." },
      { title: "Assessment lead", when: "At launch", text: "Machine assisted assessment and outcome data." },
      { title: "Independent trustees", when: "Before registration", text: "Finance, safeguarding and sector expertise." },
    ],
  },
  partner: {
    title: "Partner with us",
    lead: "Two core roles, programme funder or delivery partner, plus two supporting roles.",
    options: [
      { title: "Programme funder", text: "Funds the first cohort, assessment and outcome reporting." },
      { title: "Consortium or delivery partner", text: "Joint delivery through an existing programme or institution." },
      { title: "Assessment technology partner", text: "Supports the machine assisted quality engine." },
      { title: "Pro bono counsel", text: "Registration, governance and safeguarding policies." },
    ] as Card[],
    unlocksTitle: "What partnership unlocks",
    unlocks: ["Registration and an independent board", "A first cohort trained and assessed", "Published, auditable outcome data", "The evidence to decide the next programme"],
    needsTitle: "What it takes to launch",
    needsText: "The Foundation needs people and partners before it needs scale.",
    needs: [
      { title: "People", items: ["Independent trustees", "A Programme Director", "An assessment and data lead"] },
      { title: "Partners", items: ["A founding programme funder", "A TVET or training institution", "Community groups for recruitment", "An assessment technology partner"] },
      { title: "Setup", items: ["Company registration", "Governance and safeguarding policies", "Data protection registration with the ODPC"] },
    ],
    form: {
      title: "Talk to us about partnering",
      types: ["Programme funder", "Delivery partner or training institution", "Assessment technology partner", "Pro bono counsel", "Community group", "Prospective trustee", "Other"],
      typeLabel: "I am a",
      interestLabel: "Programme or area of interest",
      note: "The Foundation is not yet registered and is not yet accepting learners or donations through this site.",
      consent: "I agree that Fundi Africa Foundation may store these details to respond to my enquiry.",
      success: "Thank you. Your details have been received and saved. We will be in touch soon.",
      failure: "Sorry, your details could not be saved. Please try again, or email perminus@technophilesafrica.com.",
    },
  },
  footer: "Fundi Africa Foundation is a nonprofit in formation within the Technophiles Conglomerate Africa family. It is designed to be independent, and is never a sales channel for any company.",
};

// ------------------------------------------------------------------ YOUTHRISE
export const youthrise = {
  slug: "youthrise",
  name: "YouthRise",
  byline: "The youth arm of Technophiles Conglomerate Africa",
  theme: { primary: "#0C4A57", accent: "#D9A441", background: "#F5F4EE", ink: "#0C4A57", headingFont: "Sora", bodyFont: "Karla" } as Theme,
  nav: { home: "Home", focus: "Focus areas", leadership: "Leadership", work: "Work with us" },
  seo: {
    title: "YouthRise | The youth arm of Technophiles Conglomerate Africa",
    description:
      "YouthRise is the youth arm of Technophiles Conglomerate Africa, led entirely by young Africans under 34. Its model spans youth driven enterprise and youth funding across every sector.",
  },
  hero: {
    eyebrow: "The youth arm of Technophiles Conglomerate Africa | Nairobi, Kenya",
    title: "Led by young Africans, for every part of young African life.",
    lead: "The YouthRise model spans youth driven enterprise and youth funding of every kind, across every sector and across Africa, as applicant, partner, builder and convenor.",
    status: "YouthRise is new. Its leadership and Youth Leadership Council are in place, and we are building our first partnerships. Nothing on this page is a track record.",
    ctas: [
      { label: "Work with us", to: "/youthrise/work-with-us" },
      { label: "What we work on", to: "/youthrise/focus-areas" },
    ],
  },
  standWith: {
    title: "Who we stand with",
    text: "YouthRise exists for every young person, with first attention to those a system is most likely to miss.",
    items: [
      "Orphans and children without family care",
      "Street connected children",
      "Children and young people with disabilities",
      "Teenage mothers",
      "Out of school children",
      "Refugees and displaced families",
      "Young people in informal settlements and remote rural areas",
    ],
    note: "The model supports children without placing them in leadership roles. Leadership stays with adults under 34.",
  },
  focusIntro: {
    title: "Twelve focus areas, one promise",
    text: "If it touches a young person's life, it belongs here. Enterprise is one route among several.",
  },
  focusAreas: [
    { title: "Climate action", text: "Green enterprise and community climate solutions led by young people." },
    { title: "Jobs and skills", text: "Routes into work that pays, and the skills that keep it." },
    { title: "Agribusiness", text: "Young people earning from the land, from production to market." },
    { title: "Digital and creative work", text: "Skills for the digital economy and the creative industries, from design and animation to content and code." },
    { title: "Health", text: "The physical and mental health of young people." },
    { title: "Education", text: "Staying in school, and learning what counts for life and work." },
    { title: "Voice and leadership", text: "Young people in the rooms where decisions are made." },
    { title: "Money and inclusion", text: "Savings, credit and financial skills for people the banks overlook." },
    { title: "Sport, arts and culture", text: "Talent in sport, music, visual art and performance as a route to income, confidence and community." },
    { title: "Life skills, family and community", text: "The foundations of a steady life, built early." },
    { title: "Boy child, girl child and vulnerable populations", text: "Mentoring, school retention, protection, life skills and safe spaces." },
    { title: "Gender vulnerability", text: "Reducing the risks that come with being a girl or a boy, a woman or a man." },
  ] as Card[],
  artisticInnovation: {
    title: "Creative talent, new opportunities",
    text: "Young Africans are shaping music, fashion, film, design and digital art. The YouthRise model treats that talent as a route to income, voice and enterprise.",
    items: [
      { title: "Creative careers", text: "Pathways into music, film, fashion, visual arts, design and content creation, with the business skills to earn from them." },
      { title: "Creative technology", text: "Digital design, animation, 3D, game design and AI assisted creative tools for young people building new work." },
      { title: "Youth craft and design", text: "We are designing a route for young makers to bring new design to traditional crafts, alongside the group's Real Artisan venture." },
      { title: "Showcases and challenges", text: "We are planning creative showcases, design challenges and exhibitions where young people present their work to audiences, buyers and funders." },
    ] as Card[],
  },
  boyGirl: {
    title: "Boy child, girl child",
    text: "Supporting vulnerable boys and girls is a stated purpose of YouthRise, through its own structure and Council.",
    items: [
      { title: "YouthRise leads on the boy child", text: "Mentoring, school retention, protection, life skills and safe spaces for boys and young men." },
      { title: "The girl child", text: "Protection, school retention and safe spaces for girls and young women under 34." },
      { title: "Honest counting", text: "We count and fund each programme once, with clear reporting to funders." },
    ] as Card[],
  },
  gender: {
    title: "Gender vulnerability",
    text: "The risks a person faces because they are a girl or a boy, a woman or a man. The YouthRise model addresses both, bringing families and communities together.",
    groups: [
      { title: "Girls and young women", items: ["Gender based violence", "Early and forced marriage and harmful practices", "Teenage pregnancy and period poverty", "Being kept out of school or work"] },
      { title: "Boys and young men", items: ["School dropout and child labour", "Substance use", "Being drawn into crime and gangs", "Too few mentors and safe places to ask for help"] },
      { title: "The response", items: ["Prevention and awareness", "Safe spaces and economic alternatives", "Referral to qualified services"] },
    ],
  },
  takePart: {
    title: "How we take part",
    text: "The YouthRise model matches each opportunity to the role that fits it.",
    items: [
      { title: "Applicant", text: "Applying for youth funding in its own right, led by its young Council." },
      { title: "Host and fiscal sponsor", text: "Holding grants for informal youth groups that cannot yet receive funds directly." },
      { title: "Venture builder", text: "Building youth led enterprises alongside the group's ventures." },
      { title: "Consortium partner", text: "Joining partner led programmes with a defined work package." },
      { title: "Supplier", text: "Delivering youth expertise to organisations that need it." },
      { title: "Convenor", text: "Bringing young people, funders and partners into the same room." },
    ] as Card[],
  },
  commitments: {
    title: "Our commitments",
    items: [
      "A written child safeguarding policy before any work with children begins, covering vetting of adults, guardian consent and a clear reporting route.",
      "Cases of violence or abuse will be kept confidential and referred to health, counselling, legal aid and the authorities. We will support and refer. We will not investigate.",
      "We give funders honest reporting, including what has not happened yet.",
      "Young people hold the decisions. The Patron mentors and does not vote.",
    ],
  },
  leadership: {
    title: "Who leads YouthRise",
    executiveName: "Mark Bruce Okeyo",
    executiveTitle: "Executive Director, YouthRise",
    executiveBio: [
      "Leads YouthRise alongside its Youth Leadership Council.",
      "YouthRise is led entirely by young people under the age of 34.",
    ],
    councilTitle: "Youth Leadership Council",
    councilText: "The Council holds the decisions of YouthRise. Its members are all under 34.",
    patronName: "Perminus Nyangena",
    patronTitle: "Patron and Mentor",
    patronText: "The founder of Technophiles Conglomerate Africa sits with YouthRise as Patron and Mentor, with no vote.",
  },
  work: {
    title: "Work with us",
    lead: "We are building our first YouthRise partnerships with the people and organisations below.",
    options: [
      { title: "Youth groups", text: "Bring your idea or your group. We are building a model for joint applications, hosting and connections through YouthRise." },
      { title: "Funders", text: "Back youth led work whose leadership is genuinely young." },
      { title: "Companies", text: "Work with young Africans on the programmes your customers and staff care about." },
      { title: "Organisations", text: "If you serve children, women or vulnerable communities, let us run the work jointly." },
    ] as Card[],
    form: {
      title: "Talk to us",
      types: ["Youth group or young person", "Funder or donor", "Company", "Organisation serving children, women or vulnerable communities", "Government or county", "Other"],
      typeLabel: "I am a",
      interestLabel: "Focus area or opportunity",
      note: "YouthRise is new, with its Youth Leadership Council in place, and is building its first partnerships. Every enquiry is read by the team.",
      consent: "I agree that YouthRise may store these details to respond to my enquiry.",
      success: "Thank you. Your enquiry has been received and saved. We will reply by email or phone.",
      failure: "Sorry, your enquiry could not be saved. Please try again, or email contact@technophilesafrica.com.",
    },
  },
  footer: "YouthRise is the independent youth arm of Technophiles Conglomerate Africa, with its own structure and leadership. It is new, and everything after today is a plan, not a result.",
};
