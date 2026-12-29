// Real Artisan additions from the Technophiles Full Pack (October 2026).
// Adds the platform, export manufacturing, why now and investor content to the existing Real Artisan site.
// Copy is final and should be rendered verbatim. House style: UK English, no dashes in visible text.

import { realArtisanDemandSummary } from './venture-demand';

export const raNav = { investors: { label: "Investors", to: "/real-artisan/investors" } };

export const raPlatform = {
  problem: {
    title: "Great craft, failing at the border",
    text: "African artisans have the skill. The system around them loses the value.",
    items: [
      { title: "Value lost to intermediaries", text: "Most of the price of a handmade piece is captured between the workshop and the buyer." },
      { title: "Materials fail compliance", text: "Glazes, dyes and metals often fail US Prop 65 and EU REACH chemical rules, so good work gets rejected." },
      { title: "No working capital", text: "Compliant materials are hard to find locally and unaffordable without credit." },
    ],
  },
  platform: {
    title: "From workshop to global shelf",
    text: "Compliant inputs, verified quality, finance and direct sales in one chain.",
    items: [
      { title: "Compliant materials supply", text: "Bulk import of REACH and Prop 65 compliant glazes, dyes and brass, sold at fair margins." },
      { title: "Quality control", text: "Workshop checks, documented quality and lab testing before export. Automated inspection remains a planned tool, not a deployed certification system." },
      { title: "Verified direct marketplace", text: "Artisan stories, QR provenance certificates and direct checkout with buyers." },
      { title: "Embedded materials finance", text: "Two to four month materials credit through a licensed lender, underwritten by order history and quality pass rates." },
    ],
    note: "A working platform prototype and demo already exist.",
  },
  exportManufacturing: {
    title: "Export manufacturing, built for small workshops",
    text: "Shared production so small makers can fill large, compliant orders.",
    items: [
      { title: "Production hubs", text: "Shared workshops with compliant materials, tooling and quality control for bulk orders." },
      { title: "Compliance built in", text: "REACH and Prop 65 compliant inputs, lab testing and documented quality before shipping." },
      { title: "Order to shipment", text: "Costing, sampling, bulk production, packing and export documents run as one flow." },
      { title: "Duty free lanes", text: "US access under AGOA, extended to 31 December 2028, duty free EU access under the EU Kenya Economic Partnership Agreement, and zero tariff access to China since 1 May 2026." },
    ],
    note: "Founder record: 3,000 artisan hubs supporting over 15,000 artisan families, integrated into a certified export supply chain.",
  },
  whyUs: {
    title: "Why Real Artisan, and why now",
    whyNowTitle: "Why now",
    whyNow: [
      "Retail buyers face tighter chemical and due diligence rules on supply chains.",
      "Shoppers pay for provenance they can verify.",
      "Direct cross border selling tools are now cheap to run.",
      "Compliant materials are the bottleneck, and they can be imported in bulk.",
    ],
    recordTitle: "The founder has done this before",
    record: [
      { value: "Fortune 500", text: "multi season supply and offtake negotiated with Fortune 500 retail partners" },
      { value: "3,000", text: "artisan hubs supporting over 15,000 artisan families, in a certified ethical supply chain" },
      { value: "USD 0.8M to 10M", text: "global artisan operations grown, with margins up over 30% and fourteen new markets" },
      { value: "Under 1%", text: "defect rate, down from 8%, under ISO 9001:2015, with on time delivery above 99%" },
    ],
  },
  investors: {
    seoTitle: "For investors | Real Artisan",
    seoDescription: "The Real Artisan pre seed round: the ask, use of funds, milestones, team and what it takes to launch.",
    title: "For investors",
    lead: `A summary of the Real Artisan pre seed round for prospective investors. ${realArtisanDemandSummary}`,
    status: "In development. Platform prototype and demo video built. No revenue yet. Every milestone below is a plan for this round, not a result. Q4 2026 is launch preparedness. Real launch starts in Q1 2027, once funding is secured.",
    askLabel: "The ask",
    ask: "USD 200,000",
    askText: "Pre seed equity for Real Artisan as a standalone company.",
    useOfFundsTitle: "Use of funds",
    useOfFunds: [
      { share: "50%", title: "Materials import", text: "REACH and Prop 65 compliant supply chain" },
      { share: "25%", title: "Quality control technology", text: "AI system build and deployment" },
      { share: "15%", title: "Marketplace", text: "Platform build and buyer activation" },
      { share: "10%", title: "Operations", text: "Team, legal and compliance" },
    ],
    unlocksTitle: "What this round unlocks",
    unlocks: [
      "First compliant materials import landed",
      "Quality control pilot validated in partner workshops",
      "First retail buyer contract",
      "500 artisans onboarded",
    ],
    revenueTitle: "How the revenue model works",
    revenueNote: "These revenue lines form the model, not current earnings. Testing with the first buyers is still to come. Pricing assumptions are shared with investors on request.",
    revenue: [
      { title: "Materials import", text: "Compliant materials sold below retail alternatives." },
      { title: "Export marketplace", text: "Commission earned on verified buyer to artisan orders." },
      { title: "Design and compliance", text: "Design optimisation and chemical compliance support, per project." },
      { title: "Materials finance", text: "Short term credit for compliant materials, with a licensed lender." },
    ],
    gtm: { title: "Go to market", items: [{ title: "Market penetration", text: "The Real Artisan model uses established distributor networks to move compliant materials to artisan hubs and finished goods to retail buyers." }] },
    milestonesTitle: "The next twelve months",
    milestones: [
      { period: "Q4 2026", items: ["Quality control system prepared for deployment", "100 artisans prepared and trained", "Buyer conversations opened"] },
      { period: "Q1 2027", items: ["Marketplace launched, once funding is secured", "First compliant materials import, once funding is secured", "First buyer contract signed, once funding is secured"] },
      { period: "Q2 2027", items: ["300 active artisans", "First major retail order targeted", "500 units exported"] },
      { period: "Q3 2027", items: ["Ghana and Nigeria scoping", "Seed round readiness"] },
    ],
    teamTitle: "The team we are building",
    founderTitle: "Founder: Perminus Nyangena",
    founder: [
      "Former Global Director of Operations and Business Development in global artisan commerce.",
      "Integrated 3,000 artisan hubs supporting over 15,000 artisan families into a certified ethical supply chain.",
      "Negotiated multi season supply and offtake with Fortune 500 retail partners.",
      "Grew global operations from USD 0.8M to USD 10M and entered fourteen new markets.",
      "Deep chemicals and compliance knowledge from artisan export and tyre and rubber manufacturing.",
    ],
    hiringTitle: "Leadership we are hiring",
    hiring: [
      { role: "CTO", when: "Hiring", text: "Computer vision quality control and platform. Ideally a technical cofounder." },
      { role: "COO", when: "Hiring", text: "Supply chain, materials import and export operations." },
      { role: "CMO", when: "Hiring", text: "Buyer acquisition and artisan growth." },
    ],
    needsTitle: "Beyond capital: what it takes to launch",
    needsText: "Financing is the immediate challenge in meeting confirmed artisan input orders. Export also needs certified partners at every step.",
    needs: [
      { title: "People", items: ["A computer vision engineer or technical cofounder", "An export operations lead", "Artisan cluster coordinators"] },
      { title: "Partners", items: ["An accredited lab for REACH and Prop 65 testing", "A freight forwarder and customs agent", "Artisan groups in Kibera, Dandora and Rongai", "A first anchor retail buyer"] },
      { title: "Capital and approvals", items: ["Company and export registration", "A working capital line for materials stock", "Materials supplier agreements abroad"] },
    ],
    cta: "Talk to us about investing",
    disclaimer: "This page is a summary for prospective investors. It is not an offer of securities. Full information is shared with qualified investors on request.",
  },
};
