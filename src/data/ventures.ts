// Venture sites content, aligned with the Technophiles Full Pack (October 2026).
// Copy is final and should be rendered verbatim. House style: UK English, no dashes in visible text.

import { agroEvolutionDemandSummary, finCleanTechDemandItems, finCleanTechDemandSummary } from './venture-demand';
import { founderFundedProgrammeValidation } from './programme-validation';

export type Card = { title: string; text: string };
export type Stat = { value: string; text: string };

export type VentureOffering = {
  slug: string;
  name: string;
  tagline: string;
  headline: string;
  intro: string[];
  features: Card[];
  standards: string[];
};

export type InvestorLabels = {
  title: string; lead: string; ask: string; useOfFunds: string; unlocks: string;
  revenue: string; revenueNote: string; milestones: string; milestonesNote?: string;
  team: string; founder: string; hiring: string; needs: string; cta: string; disclaimer: string;
};

export type Investors = {
  labels?: Partial<InvestorLabels>;
  ask: string;
  askText: string;
  programme?: {
    title: string; totalUsd: number; equityUsd: number; catalyticUsd: number;
    note: string; useOfFunds: { title: string; amountUsd: number }[];
  };
  useOfFunds: { share: string; title: string; text: string }[];
  unlocks: string[];
  revenue: Card[];
  gtm?: { title: string; lead?: string; items: Card[] };
  milestones: { period: string; items: string[] }[];
  founder: string[];
  leaders?: { name: string; role: string; text: string }[];
  hiring: { role: string; when: string; text: string }[];
  needsText: string;
  needs: { title: string; items: string[] }[];
};

export type Venture = {
  slug: string;
  name: string;
  byline: string;
  category: string;
  theme: { primary: string; accent: string; background: string; ink: string; headingFont: string; bodyFont: string };
  seo: { title: string; description: string };
  home: {
    eyebrow: string;
    title: string;
    lead: string;
    status: string;
    programmeValidation?: string;
    safetyNotice?: string;
    focus?: { title: string; groups: { title: string; items: string[] }[]; note: string };
    ctas: { label: string; to: string }[];
    problemTitle: string;
    problemText: string;
    problems: Card[];
    offeringsTitle: string;
    offeringsText: string;
    offeringsNote: string;
    stepsTitle: string;
    steps: Card[];
    audiencesTitle: string;
    audiences: Card[];
    principlesTitle: string;
    principles: Card[];
  };
  exportManufacturing?: { title: string; text: string; items: Card[]; note: string; source?: string };
  artisticInnovation?: { title: string; text: string; items: Card[]; note?: string };
  whyUs: { recordTitle?: string; whyNow: string[]; record: Stat[] };
  offerings: VentureOffering[];
  impact: { title: string; lead: string; measuresTitle: string; measures: string[]; pledgeTitle: string; pledge: string; footer?: string };
  investors: Investors;
  involve: {
    title: string;
    lead: string;
    types: string[];
    interestLabel: string;
    note?: string;
    consent: string;
    success: string;
    failure: string;
  };
};

export const ventureShared = {
  businessRegistration: { status: 'registered', country: 'Kenya' } as const,
  parentStrip: "Part of Technophiles Conglomerate Africa",
  backToParent: "Back to Technophiles",
  parentAbout:
    "is a venture of Technophiles Conglomerate Africa, a Nairobi based group building businesses that create jobs and incomes across the continent.",
  contactEmail: "contact@technophilesafrica.com",
  contactLabel: "Enquiries",
  navLabels: { home: "Home", solutions: "Solutions", impact: "Impact", investors: "Investors", involve: "Get involved" },
  solutionsPage: { title: "What we are building", allLabel: "All solutions", previous: "Previous", next: "Next" },
  offeringLabels: { features: "What it includes", standards: "Our standards", cta: "Register interest" },
  whyUsLabels: { title: "Why now, and why us", whyNow: "Why now", record: "The founder has done this before" },
  exportLabel: "Export manufacturing",
  impactFooter: "We publish an annual impact report with notes on how every figure was collected.",
  investorLabels: {
    title: "For investors",
    lead: "A summary of the round for prospective investors.",
    ask: "The ask",
    useOfFunds: "Use of funds",
    unlocks: "What this round unlocks",
    revenue: "How it earns",
    revenueNote: "These revenue models are designed for testing in the pilot. Pricing assumptions are shared with investors on request.",
    milestones: "The next twelve months",
    milestonesNote: "In development, with no revenue yet. Every milestone below is a plan for this round, not a result. Q4 2026 is launch preparedness. Real launch starts in Q1 2027, once funding is secured.",
    team: "The team we are building",
    founder: "Founder: Perminus Nyangena",
    hiring: "Leadership we are hiring",
    needs: "Beyond capital: what it takes to launch",
    cta: "Talk to us about investing",
    disclaimer: "This page is a summary for prospective investors. It is not an offer of securities. Full information is shared with qualified investors on request.",
  },
};

const PRE_LAUNCH = `Legally registered in ${ventureShared.businessRegistration.country}. In development, with no revenue yet.`;

// Approved November 2026 pitch facts; offline trade is not platform traction.
export const agroEvolutionPitch = {
  regions: ['Western', 'Rift Valley', 'Nyanza'],
  // Owner confirmed 1 December 2026: AgroEvolution covers all types of farming.
  // Historical pitch crops are not a limit on the venture's scope.
  farmingScope: 'All types of farming',
  crops: ['Irish potatoes', 'Onions', 'Tomatoes', 'Maize', 'Beans', 'Peas'],
  inputs: ['Fertilisers', 'Animal feeds', 'Crop inputs'],
  offlineSince: 'July 2024',
  repeatCustomersMinimum: 200,
  marginPercent: { min: 5, max: 10 },
  raiseUsd: 200_000,
  valuationUsd: 4_000_000,
  catalystCashUsd: 150_000,
  catalystVentureBuildingUsd: 50_000,
  allocations: [
    { share: 35, amountUsd: 70_000, title: 'Platform and AI build' },
    { share: 30, amountUsd: 60_000, title: 'Technology and field leads' },
    { share: 15, amountUsd: 30_000, title: 'Farmer onboarding, field agents' },
    { share: 10, amountUsd: 20_000, title: 'Working capital, group orders' },
    { share: 10, amountUsd: 20_000, title: 'Impact study and compliance' },
  ],
};

// Farming scope and examples, not an in-stock or currently supplied catalogue.
export const agroEvolutionFarmingCategories = [
  { title: "Field crops", items: ["Maize", "Wheat", "Rice", "Sorghum", "Millet", "Beans", "Peas", "Groundnuts", "Irish potatoes", "Cassava", "Sweet potatoes"] },
  { title: "Vegetables and herbs", items: ["Onions", "Tomatoes", "Cabbages", "Kale", "Carrots", "Capsicum", "Coriander", "Basil"] },
  { title: "Fruit farming", items: ["Avocados", "Mangoes", "Bananas", "Citrus", "Passion fruit", "Pineapples", "Papayas"] },
  { title: "Cash and industrial crops", items: ["Tea", "Coffee", "Sugarcane", "Cotton", "Sunflower", "Sesame", "Pyrethrum"] },
  { title: "Floriculture and nurseries", items: ["Cut flowers", "Ornamental plants", "Vegetable seedlings", "Fruit tree seedlings", "Tree nurseries"] },
  { title: "Livestock farming", items: ["Dairy cattle", "Beef cattle", "Goats", "Sheep", "Pigs", "Rabbits", "Camels"] },
  { title: "Poultry farming", items: ["Layers", "Broilers", "Indigenous chickens", "Ducks", "Turkeys", "Quail"] },
  { title: "Aquaculture", items: ["Tilapia", "Catfish", "Fish ponds", "Cage farming", "Hatcheries"] },
  { title: "Beekeeping", items: ["Apiaries", "Bee colonies", "Honey production", "Beeswax", "Pollination"] },
  { title: "Agroforestry and pasture", items: ["Farm trees", "Fruit and timber intercropping", "Fodder trees", "Pasture grasses", "Hay", "Silage"] },
  { title: "Specialist farming", items: ["Mushrooms", "Hydroponics", "Aquaponics", "Greenhouse growing", "Insect farming for feed"] },
  { title: "Farming systems and activities", items: ["Rainfed farming", "Irrigated farming", "Mixed farming", "Organic farming", "Regenerative farming", "Land preparation", "Planting", "Feeding", "Crop and animal care", "Harvesting"] },
  { title: "Seeds, planting materials and soil inputs", items: ["Seeds", "Seedlings", "Cuttings", "Fertilisers", "Compost", "Manure", "Lime", "Soil testing kits"] },
  { title: "Crop protection", items: ["Pest traps", "Biological controls", "Approved crop protection products", "Sprayers", "Protective clothing", "Crop netting"] },
  { title: "Animal, poultry and fish inputs", items: ["Animal feeds", "Poultry feeds", "Fish feeds", "Mineral supplements", "Feeders", "Drinkers", "Animal health supplies through licensed providers"] },
  { title: "Farm machinery", items: ["Tractors", "Power tillers", "Ploughs", "Harrows", "Planters", "Seed drills", "Cultivators", "Combine harvesters", "Threshers", "Chaff cutters", "Balers", "Farm trailers"] },
  { title: "Hand tools and workshop equipment", items: ["Hoes", "Spades", "Shovels", "Rakes", "Forks", "Pangas", "Pruning shears", "Wheelbarrows", "Tool sharpening equipment", "Farm repair tools"] },
  { title: "Irrigation, water and farm energy", items: ["Drip irrigation", "Sprinklers", "Water pumps", "Pipes and hoses", "Water tanks", "Rainwater harvesting", "Solar pumps", "Biogas equipment"] },
  { title: "Farm structures and production equipment", items: ["Greenhouses", "Shade nets", "Livestock sheds", "Poultry houses", "Fencing", "Milking machines", "Incubators", "Beehives", "Bee suits", "Honey extractors", "Fish aerators"] },
  { title: "Harvest, storage and processing", items: ["Harvest crates", "Grain dryers", "Hermetic bags", "Silos", "Cold storage", "Milk coolers", "Milling equipment", "Grading equipment", "Weighing scales", "Packaging materials"] },
  { title: "Farm services and market access", items: ["Agronomy advice", "Veterinary services through licensed providers", "Machinery hire", "Equipment maintenance", "Produce aggregation", "Transport", "Buyer matching", "Finance and insurance referrals through licensed partners"] },
];

export const ventures: Venture[] = [
  // ---------------------------------------------------------------- AgroEvolution
  {
    slug: "agroevolution",
    name: "AgroEvolution",
    byline: "by Technophiles",
    category: "Agriculture",
    theme: { primary: "#2F6B3A", accent: "#C9A227", background: "#F6F4EC", ink: "#1F2A1F", headingFont: "DM Serif Display", bodyFont: "DM Sans" },
    seo: {
      title: "Farming Inputs and Market Access in Kenya: AgroEvolution",
      description: "In development: farming inputs and buyer links across Western, Rift Valley and Nyanza, with a Processing arm preparing Kenyan coffee and bulk macadamia nuts.",
    },
    home: {
      eyebrow: "A Technophiles Conglomerate Africa venture",
      title: "Inputs on time and a buyer at harvest.",
      lead: `Your seed, fertiliser and feed before the rains, and a buyer ready when you harvest. We are building one platform from soil to sale for smallholder farmers across the Western, Rift Valley and Nyanza regions, with seasonal group orders, buyers lined up in advance and simple phone access, all working towards a steadier farm income. AgroEvolution covers all types of farming. ${agroEvolutionDemandSummary}`,
      status: "The platform has no users or revenue yet. Farmers, buyers and partners can register interest now.",
      programmeValidation: founderFundedProgrammeValidation,
      ctas: [
        { label: "See what we are building", to: "/agroevolution/solutions" },
        { label: "Register interest", to: "/agroevolution/get-involved" },
      ],
      focus: {
        title: "Farming activities, inputs and equipment",
        groups: [
          { title: "Regions", items: [...agroEvolutionPitch.regions] },
          ...agroEvolutionFarmingCategories,
        ],
        note: "AgroEvolution covers all types of farming. These examples span the activities, inputs, machinery, tools and services we are preparing to connect through the platform; they are not a current stock or delivery list. Execution of the broader supply offering depends on financing and suitable partners.",
      },
      problemTitle: "Erratic rain, uncertain buyers",
      problemText: "Farmers need inputs before the rains and a buyer before the glut. When harvests arrive together, produce can spoil or sell for less than it cost to grow.",
      problems: [
        { title: "30 to 40% lost or wasted", text: "Estimated losses of fruits and vegetables in Kenya’s smallholder dominated food system. Source: Frontiers in Horticulture (2024), doi: 10.3389/fhort.2024.1489192." },
        { title: "A harvest that swings with the weather", text: "Kenya harvested 2.1 million tonnes of potatoes in 2021, 1.7 million in 2022 and about 2.1 million in 2024. Experts cite climate change among the challenges. Sources: Nation, quoting the National Potato Council of Kenya; FAOSTAT." },
        { title: "Market problems come first", text: "85% of farmers in a Kiambu study cited market problems as a cause of post harvest loss. This is a study finding, not an AgroEvolution result. Source: Kilelu, Musyoka and Kalele (2024), Frontiers in Horticulture 3:1474056." },
        { title: "Rainy season gluts", text: "Tomato losses peak in rainy seasons when harvests reach markets together. Finding a buyer before harvest is central to the model. Source: TechnoServe, Tomato Value Chain Analysis, Kenya (2024)." },
      ],
      offeringsTitle: "One platform from soil to sale",
      offeringsText: "We are bringing seasonal input orders, buyer matching, phone access and farmer records into one service. Forecasting and automated matching remain planned tools, not deployed services.",
      offeringsNote: "Every platform feature is planned for this round and deployment once funding is secured. Today’s trade is the founder’s offline activity, not platform sales.",
      stepsTitle: "From the season plan to the buyer",
      steps: [
        { title: "Group the orders", text: "Aggregate farmer demand by group and season, so inputs can cost less and arrive before the rains." },
        { title: "Line up a buyer", text: "Match produce with processors, schools and retailers before harvest, rather than waiting for a glut." },
        { title: "Reach every farmer", text: "Use SMS, WhatsApp, calls and field agents, including for farmers without smartphones." },
        { title: "Build a useful record", text: "Keep purchase and sales histories that can support credit and insurance through licensed partners." },
      ],
      audiencesTitle: "Who AgroEvolution is for",
      audiences: [
        { title: "Farmers and farmer groups", text: "AgroEvolution covers all types of farming. Tell us what you grow or keep, and help shape seasonal input orders and buyer matching." },
        { title: "Cooperatives", text: "Bring organised farmer groups into the first season and help gather reliable results." },
        { title: "Input and equipment partners", text: "Work with us on seeds, fertilisers, feeds, farming machinery, tools, irrigation and production equipment aligned with farmers’ needs." },
        { title: "Anchor buyers", text: "Processors, schools and retailers can discuss volumes and buying agreements ahead of harvest." },
        { title: "Licensed lenders and insurers", text: "Explore finance and insurance referrals built on farmer purchase and sales records, with consent." },
        { title: "County partners and investors", text: "Support field access, evidence gathering and the funded platform build across the Western, Rift Valley and Nyanza regions." },
      ],
      principlesTitle: "A steadier income, season after season",
      principles: [
        { title: "Inputs before the rains", text: "We are designing group orders around the planting window, not after it has passed." },
        { title: "Healthier crops", text: "The model brings the right fertiliser and feed together at a lower group cost." },
        { title: "Sold before the glut", text: "Buyer matching is designed to reduce the produce left unsold at harvest." },
        { title: "Income that holds up", text: "We are testing whether better timing and buyer access can make income steadier when rains are erratic." },
      ],
    },
    whyUs: {
      recordTitle: "The model already works, offline",
      whyNow: [
        "Erratic rains make the timing of inputs more important.",
        "Harvest gluts make buyer agreements before harvest essential.",
        "SMS, WhatsApp, calls and field agents reach farmers without requiring a smartphone.",
        "The founder’s order book, receipts and customer list provide a starting point for the funded platform.",
      ],
      record: [
        { value: `${agroEvolutionPitch.repeatCustomersMinimum}+`, text: `repeat farmer customers in the founder’s offline trade since ${agroEvolutionPitch.offlineSince}, across the Western, Rift Valley and Nyanza regions` },
        { value: `${agroEvolutionPitch.marginPercent.min} to ${agroEvolutionPitch.marginPercent.max}%`, text: "margin on inputs supplied in the founder’s offline trade, with no outside capital, platform or marketing budget" },
        { value: "Founder led", text: "trade runs in Perminus Nyangena’s own name, with casual field workers; market linkage and logistics are coordinated for farmers" },
        { value: "210", text: "farmers have separately expressed interest in AgroEvolution; this is not the offline customer count or a count of platform users" },
      ],
    },
    offerings: [
      {
        slug: "monitoring",
        name: "Phone First Access and Farmer Records",
        tagline: "SMS, WhatsApp, calls and field agents, with purchase and sales histories",
        headline: "A useful service, with or without a smartphone.",
        intro: [
          "We are designing access through SMS, WhatsApp, calls and field agents so farmers without smartphones are reached too.",
          "Each farmer’s purchase and sales history is designed to build a track record for credit and insurance through licensed partners. These platform features are planned for the funded build.",
        ],
        features: [
          { title: "SMS", text: "Simple messages for farmers using basic phones." },
          { title: "WhatsApp", text: "A familiar channel for group orders and buyer conversations." },
          { title: "Calls", text: "Direct conversations when a message is not enough." },
          { title: "Field agents", text: "Local support for access and farmer records." },
          { title: "Purchase and sales histories", text: "Records that can support future finance and insurance referrals." },
        ],
        standards: ["Farmers share their records only with consent.", "Credit and insurance are offered only through licensed partners.", "The platform has no users or revenue yet; deployment follows once funding is secured."],
      },
      {
        slug: "ai-guidance",
        name: "Demand and Buyer Matching",
        tagline: "Seasonal input forecasts, likely glut warnings and produce matched to buyers",
        headline: "Better timing, from planting to harvest.",
        intro: [
          "We are preparing AI to forecast input demand by farmer group and season, flag likely gluts from planting and weather data, and match produce to buyers.",
          "The AI work is part of this funding round. It is not a deployed service or a guarantee of yield, prices or income.",
        ],
        features: [
          { title: "Input demand", text: "Forecast group demand by season to support timely orders." },
          { title: "Likely glut warnings", text: "Use planting and weather data to flag potential market congestion." },
          { title: "Buyer matching", text: "Match available produce with processors, schools and retailers." },
        ],
        standards: ["Forecasts are guidance, not promises.", "Farmer data is used with consent.", "The AI and platform build starts with this round, once funding is secured."],
      },
      {
        slug: "circular-inputs",
        name: "Seasonal Group Input Orders",
        tagline: "Farming inputs, machinery, tools and equipment aligned with seasonal needs",
        headline: "The inputs farmers need, when they need them.",
        intro: [
          "AgroEvolution covers all types of farming, from crops, livestock and poultry to aquaculture, beekeeping, agroforestry and specialist production.",
          "We are preparing to connect farmers with inputs, machinery, tools, equipment and services across these activities. The examples below describe the scope being developed, not products currently available for purchase.",
          "We are building seasonal group orders to aggregate demand so farmers can pay less and have essentials when they need them. Digital ordering is planned, not open yet.",
          agroEvolutionDemandSummary,
        ],
        features: [
          ...agroEvolutionFarmingCategories.map(category => ({ title: category.title, text: category.items.join(", ") + "." })),
          { title: "Distributor networks", text: "Input distributors and farmer groups form the route into local communities." },
        ],
        standards: ["The platform’s group ordering feature is planned for this round.", "Offline trade and platform activity are recorded separately.", "Digital deployment follows once funding is secured."],
      },
      {
        slug: "direct-market",
        name: "A Buyer Before Harvest",
        tagline: "Produce matched with processors, schools and retailers before it leaves the farm",
        headline: "Find the buyer before the glut.",
        intro: [
          "The founder already links produce to buyers and coordinates logistics for farmers through his offline trade.",
          "We are building buyer matching into AgroEvolution so produce can be matched with processors, schools and retailers before it leaves the farm. The platform is planned for this round, with no users or revenue yet.",
        ],
        features: [
          { title: "Processors", text: "Match harvest volumes with processing demand." },
          { title: "Schools", text: "Explore planned purchasing with institutional buyers." },
          { title: "Retailers", text: "Connect produce availability with retail demand ahead of harvest." },
          { title: "Coordinated logistics", text: "Plan movement from farmer to buyer alongside the match." },
        ],
        standards: ["Buyer agreements are milestones to secure, not existing platform contracts.", "Measure the share of produce sold through matched buyers.", "Compare prices received and post harvest losses against the local market."],
      },
    ],
    impact: {
      title: "Climate resilience, measured in farm income",
      lead: "Inputs before the rains, healthier crops, a buyer before the glut and steadier income are the outcomes we are working towards. AgroEvolution covers all types of farming, and its focus is sustainable livelihoods for farmers whose income rises and falls with the rain.",
      measuresTitle: "What we are preparing to measure",
      measures: [
        "Active farmers and repeat rate, each season",
        "Share of produce sold through matched buyers",
        "Post harvest loss and prices received, against the local market",
        "Farmer income across a full season, checked by an independent impact study",
      ],
      pledgeTitle: "Evidence before claims",
      pledge: "We are preparing one full season of verified yield, price and income results, with the season’s weather context, followed by an independent impact study. Offline trading figures come from the founder’s order book, receipts and customer list. The 210 farmers who expressed interest remain a separate measure; the platform has no users or revenue yet.",
      footer: "The independent impact study is planned for months 13 to 18 after funding is secured.",
    },
    investors: {
      labels: {
        lead: `A USD 200,000 pre seed round to turn an established offline trade into a phone first platform for smallholder farmers across all types of farming. ${agroEvolutionDemandSummary}`,
        revenueNote: "The platform has no users or revenue yet. Today’s 5 to 10% input margin comes from the founder’s offline trade; platform income remains planned.",
        milestones: "The next 18 months",
        milestonesNote: "All periods run from funding being secured, not from today. Platform deployment starts no earlier than Q1 2027, once funding is secured. The founder’s existing offline trade is separate from platform activity.",
      },
      ask: `USD ${agroEvolutionPitch.raiseUsd.toLocaleString('en-US')}`,
      askText: `Proposed pre seed SAFE with a valuation cap, with final terms subject to agreement. A technical cofounder, field lead and documented offline trade transfer are conditions before the platform pilot. The round is sized for pre seed investors who pair cash with venture building support in technology, data and product work. No investor commitment has been secured. AgroEvolution is a registered Kenyan company within Technophiles Conglomerate Africa, with its own cap table. This round moves the founder’s trade and customer records into AgroEvolution Ltd.`,
      useOfFunds: agroEvolutionPitch.allocations.map(a => ({ share: `${a.share}%`, title: a.title, text: `USD ${a.amountUsd.toLocaleString('en-US')}` })),
      unlocks: [
        "The founder’s trade and customer records moved into AgroEvolution Ltd",
        "A first platform version for existing customers, using SMS and WhatsApp",
        "A technology lead and a field operations lead",
        "One full season of verified results and the first anchor buyer agreements",
        "Farmer groups across the Western, Rift Valley and Nyanza regions",
        "An independent impact study, a first finance partner pilot and seed round readiness",
      ],
      revenue: [
        { title: "Today, offline", text: "A 5 to 10% input margin, produce market linkage and coordinated logistics, built on 200+ repeat customers since July 2024. This trade runs in the founder’s own name." },
        { title: "Group input orders", text: "A planned margin on aggregated input orders, with a lower cost to each farmer." },
        { title: "Matched produce sales", text: "A planned commission on produce sold through matched buyers." },
        { title: "Later services", text: "Data services and finance referrals through licensed partners are later opportunities, not current platform revenue." },
      ],
      gtm: {
        title: "Go to market",
        lead: "Land, prove, scale: farmer groups and cooperatives, input distributors, anchor buyers, SMS, WhatsApp and field agents are the planned channels.",
        items: [
          { title: "Market penetration", text: "Land with current customers first: move the 200+ repeat offline customers onto the platform, then organised farmer groups across the Western, Rift Valley and Nyanza regions. Established input distributor networks support market penetration." },
          { title: "Prove: one season of evidence", text: "Publish verified yield, price and income results with the season’s weather context." },
          { title: "Scale: data, finance and new regions", text: "Build towards neighbouring regions, anchor buyer contracts and farm finance through licensed partners." },
        ],
      },
      milestones: [
        { period: "Months 1 to 3", items: ["Trade and customer records moved into AgroEvolution Ltd", "Monthly management accounts in place", "Technology lead hired"] },
        { period: "Months 4 to 6", items: ["First platform version live with existing customers by SMS and WhatsApp, once funding is secured", "Field operations lead hired"] },
        { period: "Months 7 to 12", items: ["One full season of verified results", "First anchor buyer agreements", "Farmer groups onboarded across all three regions"] },
        { period: "Months 13 to 18", items: ["Independent impact study published", "First finance partner pilot", "Ready to raise a seed round"] },
      ],
      founder: [
        "Two decades leading manufacturing, supply chain and distribution across African markets in clean energy, water, industrial manufacturing and artisan ecommerce.",
        "Has supported farming and agribusiness at large scale.",
        "Oversaw 3,000 artisan hubs supporting over 15,000 artisan families.",
        "Led treasury and finance committees and line managed senior country leads.",
        "Structured about USD 137M in programmes with multilateral development institutions.",
        "MSc studies in Operations and Technology Management, University of Nairobi; builds daily with AI tools.",
        "On the ground today: casual field workers work directly with the founder in his offline trade.",
      ],
      hiring: [
        { role: "Technology lead (CTO)", when: "Months 1 to 3 after funding", text: "Technology, data, AI and the first platform version." },
        { role: "Field operations lead", when: "Months 4 to 6 after funding", text: "Farmer onboarding, field agents and seasonal operations across all three regions." },
      ],
      needsText: "This round combines the platform build with the people, records and partnerships needed to test it over a full season.",
      needs: [
        { title: "People", items: ["Technology lead (CTO)", "Field operations lead", "Field agents"] },
        { title: "Partners", items: ["Farmer groups and cooperatives", "Input distributors", "Anchor buyers: processors, schools and retailers", "Licensed finance and insurance partners"] },
        { title: "Evidence and operations", items: ["Trade and customer records transferred into AgroEvolution Ltd", "Monthly management accounts", "Working capital for group orders", "Independent impact study and compliance"] },
      ],
    },
    involve: {
      title: "Get involved with AgroEvolution",
      lead: "Tell us what you farm, and about your crops, input needs or buying requirements across the Western, Rift Valley and Nyanza regions. AgroEvolution covers all types of farming. Farmers, farmer groups, cooperatives, input distributors, buyers, county partners, licensed lenders and insurers, and investors can reach us here without signing in.",
      types: ["Farmer or farmer group", "Buyer or processor", "Cooperative or agribusiness", "Input distributor", "County or partner organisation", "Lender or insurer", "Investor"],
      interestLabel: "Farming, crops or inputs of interest",
      consent: "I agree that AgroEvolution may store these details to respond to my enquiry.",
      success: "Thank you. Your details have been received and saved. We will be in touch soon.",
      failure: "Sorry, your details could not be saved. Please try again, or email contact@technophilesafrica.com.",
    },
  },

  // ---------------------------------------------------------------- HealthConnect
  {
    slug: "healthconnect",
    name: "HealthConnect",
    byline: "by Technophiles",
    category: "Digital health",
    theme: { primary: "#0E6F7E", accent: "#5BB8A8", background: "#F4F9FA", ink: "#12303A", headingFont: "Inter", bodyFont: "Inter" },
    seo: {
      title: "HealthConnect | Clinical triage, telemedicine and lifestyle medicine",
      description:
        "HealthConnect is building multilingual triage, community health worker tools, telemedicine with licensed clinicians and Health Living lifestyle medicine. In development and not yet taking patients. A Technophiles Conglomerate Africa venture.",
    },
    home: {
      eyebrow: "A Technophiles Conglomerate Africa venture",
      title: "The right care, sooner, and closer to home.",
      lead:
        "HealthConnect is building multilingual symptom guidance, better tools for community health workers, video consultations with licensed clinicians and Health Living lifestyle medicine, so families get the right advice early and a clinician when they need one.",
      status: PRE_LAUNCH + " HealthConnect is not yet taking patients. Licensed clinicians and partners can register interest now.",
      programmeValidation: founderFundedProgrammeValidation,
      safetyNotice:
        "HealthConnect does not provide emergency care. If you or someone near you is seriously ill or injured, call 999 or 112 in Kenya, or go to the nearest health facility.",
      ctas: [
        { label: "See what we are building", to: "/healthconnect/solutions" },
        { label: "Register interest", to: "/healthconnect/get-involved" },
      ],
      problemTitle: "Care is far away and expensive",
      problemText: "Most families meet the health system too late, and pay for it out of pocket.",
      problems: [
        { title: "Too few clinicians", text: "Rural and informal urban areas have far fewer doctors than they need, and travel costs time and money." },
        { title: "No health cover", text: "Many households have no cover, so one hospital visit can undo a year of saving." },
        { title: "Chronic disease rising", text: "Diabetes, hypertension and other lifestyle linked conditions are growing, and are cheapest to prevent." },
      ],
      offeringsTitle: "Triage first, prevention always",
      offeringsText: "Right advice early, a clinician when needed, and habits that keep people well.",
      offeringsNote: "Clinical safety first: every triage pathway ends with a licensed clinician.",
      stepsTitle: "How it works",
      steps: [
        { title: "Triage", text: "A guided symptom check shows how urgently care is needed and where to get it." },
        { title: "Consult", text: "A licensed clinician consults by phone, video or chat." },
        { title: "Record", text: "Consultations, prescriptions and plans are kept in a secure record." },
        { title: "Follow up", text: "Reminders, check ins and lifestyle programmes help people complete treatment and stay well." },
      ],
      audiencesTitle: "Who HealthConnect is for",
      audiences: [
        { title: "Patients and families", text: "Join the waiting list to hear when HealthConnect opens in your area." },
        { title: "Doctors and pharmacists", text: "Licensed clinicians can express interest in consulting through HealthConnect." },
        { title: "Counties, NGOs and health worker programmes", text: "Equip community health workers with guided protocols and tools." },
        { title: "Pharmacies, insurers, employers and investors", text: "Partner with us on dispensing, cover, workplace wellness and growth." },
      ],
      principlesTitle: "What we stand for",
      principles: [
        { title: "Clinicians lead", text: "Technology supports licensed professionals and never replaces them." },
        { title: "Safety first", text: "Emergencies are always directed to emergency services." },
        { title: "Privacy by design", text: "Health data is protected, shared only with consent and never sold." },
        { title: "Prevention pays", text: "Prevention costs far less than treatment, for families and for payers." },
      ],
    },
    whyUs: {
      whyNow: [
        "Chronic, lifestyle linked disease is rising alongside infectious disease.",
        "Patients and clinicians grew used to telemedicine after COVID 19.",
        "Community health worker programmes are expanding and need tools.",
        "Prevention costs far less than treatment, for families and for payers.",
      ],
      record: [
        { value: "USD 60M", text: "approximately, in public private partnerships for government health supply chains" },
        { value: "50,000+", text: "community members reached by WASH programmes overseen as a board director" },
        { value: "10,000+", text: "households reached with launched solutions, and 200+ direct last mile jobs created" },
        { value: "USD 137M", text: "approximately, in programmes and transactions structured since 2018 with the multilateral development institutions" },
      ],
    },
    offerings: [
      {
        slug: "multilingual-triage",
        name: "Multilingual Triage",
        tagline: "Symptom guidance starting in Swahili and English, adding more African languages",
        headline: "The right level of care, sooner, in your own language.",
        intro: [
          "A guided symptom check, starting in Swahili and English, helps people understand how urgently they need care and where to get it. The design allows for more African languages.",
          "Automated decision support is planned, not deployed; clinicians must design and review the pathways. The tool never gives a diagnosis on its own, and every pathway ends with a licensed clinician.",
        ],
        features: [
          { title: "Guided symptom check", text: "Questions in plain language, designed with clinicians." },
          { title: "Urgency guidance", text: "Clear advice on whether to seek emergency care, book a consultation or manage at home." },
          { title: "Handover to a clinician", text: "Every pathway ends with a licensed clinician." },
        ],
        standards: [
          "Emergency warning signs always point to emergency care first.",
          "Clinical validation of every pathway before launch.",
          "Every AI tool checked against the regulatory requirements that apply before it goes live.",
        ],
      },
      {
        slug: "health-worker-tools",
        name: "Community Health Worker Tools",
        tagline: "Guided protocols on tablets for the health workers families already trust",
        headline: "Better tools for the people already caring for communities.",
        intro: [
          "Community health workers are often a family's first contact with care. HealthConnect’s model equips them with guided protocols on tablets, so they can assess, advise and refer with confidence.",
          "The tools are designed for counties and NGOs running health worker programmes.",
        ],
        features: [
          { title: "Guided protocols", text: "Step by step protocols on tablets for common conditions and referrals." },
          { title: "Referral to clinicians", text: "Links to licensed clinicians and nearby facilities when a case needs more." },
          { title: "Programme reporting", text: "Simple reports for the counties and NGOs that run health worker programmes." },
        ],
        standards: [
          "Protocols reviewed by qualified clinicians.",
          "Patient data protected and shared only as the law allows.",
          "Training and support for every health worker before use.",
        ],
      },
      {
        slug: "telemedicine-and-cover",
        name: "Telemedicine and Cover",
        tagline: "Video consultations, prescriptions filled by partner pharmacies, and cover through licensed insurers",
        headline: "See a clinician without leaving home.",
        intro: [
          "Video consultations with licensed doctors and pharmacists, with digital prescriptions filled by partner pharmacies near the patient.",
          "The model offers affordable health cover through licensed insurers, so one visit does not undo a year of saving.",
        ],
        features: [
          { title: "Video consultations", text: "Consultations by video, with phone options for basic handsets." },
          { title: "Digital prescriptions", text: "Prescriptions issued in line with Kenyan regulations and filled by partner pharmacies." },
          { title: "Health cover", text: "Low cost cover offered through licensed insurers." },
          { title: "Secure records", text: "Consultations and plans kept in a secure record, shared only with consent." },
        ],
        standards: [
          "Only licensed clinicians consult.",
          "Facility and telemedicine licensing in place before launch.",
          "Cover only through licensed insurers.",
          "Patients referred for in person care whenever it is needed.",
        ],
      },
      {
        slug: "health-living",
        name: "Health Living Lifestyle Medicine",
        tagline: "Clinics, plant based food and NEWSTART based programmes that prevent chronic disease",
        headline: "Small changes, supported over time.",
        intro: [
          "Health Living’s model helps people prevent and manage diabetes, high blood pressure and other lifestyle linked conditions through clinics, plant based food and NEWSTART based programmes.",
          "Health Living’s food model centres on local production to Kenyan food safety standards. Export is a later option, not part of this round.",
        ],
        features: [
          { title: "Lifestyle programmes", text: "Practical plans for diet, activity, sleep and stress, guided by clinicians." },
          { title: "Health Living clinic and cafe", text: "A clinic and cafe where people can learn, eat well and be reviewed." },
          { title: "Plant based food", text: "Packaged plant based food products made locally." },
        ],
        standards: [
          "Programmes based on accepted clinical guidance, overseen by a Medical Director.",
          "No miracle claims and no unproven treatments.",
          "Medication decisions stay with the patient's clinician.",
          "Food made to Kenyan food safety standards.",
        ],
      },
      {
        slug: "women-health-femtech",
        name: "Women's Health and Femtech",
        tagline: "HealthConnect’s planned clinical pathway, reached through SheRise and other referral channels",
        headline: "Women's health, reached through the groups women already trust.",
        intro: [
          "HealthConnect owns the planned women’s health clinical pathway. SheRise is a distribution and referral channel, not a separate clinical venture. Clinical leadership, licensed providers and required approvals come before launch.",
          "The model connects screening, referral and follow up at the point of care. It supports mothers from pregnancy through a child's first 1,000 days and offers private reproductive health guidance and maternal mental wellbeing support in Swahili and English.",
          "Structured, anonymised insight, shared only with consent, helps counties and partners plan maternal and child health services and supplies.",
        ],
        features: [
          { title: "Screening, referral and follow up", text: "Community health workers guided through affordable screening, such as anaemia, with referral to clinicians and facilities and follow up until care is complete." },
          { title: "First 1,000 days", text: "Continuity of care from antenatal and postnatal visits to newborn and child health, including remote follow up on low bandwidth." },
          { title: "Reproductive health guidance", text: "Private, plain language information and counselling, ending with a licensed clinician whenever care is needed." },
          { title: "Maternal mental wellbeing", text: "Screening and decision support for health workers, with referral to specialists when needed." },
          { title: "Consent first data", text: "Women decide how their health information is collected and used, and it is never sold." },
        ],
        standards: [
          "Clinicians design and review every pathway, and AI never gives a diagnosis on its own.",
          "Safety by design, with privacy, consent and safeguarding built in from the start.",
          "Emergencies always directed to emergency services.",
          "Facility, telemedicine and data protection approvals in place before launch.",
        ],
      },
    ],
    impact: {
      title: "Impact and measurement",
      lead: "HealthConnect’s measurement framework tracks whether people get the right care sooner, and stay well afterwards.",
      measuresTitle: "What we measure and publish",
      measures: [
        "People reached and consultations completed",
        "Time and travel saved for patients",
        "Patients completing follow up and treatment",
        "Changes in blood pressure, blood sugar and other markers in lifestyle programmes, reported only in aggregate",
      ],
      pledgeTitle: "Our reporting pledge",
      pledge:
        "We publish only verified figures and say exactly what each one counts. Interest from clinicians is reported as interest, never as an active clinical team, and no individual's health information is ever published.",
    },
    investors: {
      ask: "USD 250,000",
      askText: "Pre seed equity for HealthConnect as a standalone company.",
      useOfFunds: [
        { share: "40%", title: "AI and language engine", text: "Multilingual triage and clinical validation" },
        { share: "25%", title: "Health Living launch", text: "First clinic, cafe and food products" },
        { share: "20%", title: "Health workers and telemedicine", text: "Tablets, training and pharmacy network" },
        { share: "15%", title: "Cover pilot", text: "Product launch with a licensed insurer" },
      ],
      unlocks: [
        "Triage live in five languages",
        "1,000+ telemedicine consultations a month",
        "First Health Living clinic, cafe and food line",
        "Cover pilot with 500+ enrollees",
      ],
      revenue: [
        { title: "Telemedicine", text: "Fees for video consultations and triage sessions." },
        { title: "Health worker platform", text: "Subscriptions for counties and NGOs running health worker programmes." },
        { title: "Health Living", text: "Lifestyle programmes and plant based food products." },
        { title: "Cover", text: "Commission on cover distributed for licensed insurers." },
      ],
      gtm: {
        title: "Go to market",
        items: [
          { title: "Market penetration", text: "HealthConnect’s model relies on established distributor networks, including pharmacies and community health distributors, to place its products and reach households, clinics and workplaces." },
        ],
      },
      milestones: [
        { period: "Q4 2026", items: ["Triage engine v1 built and clinically validated", "Health worker tablet programme prepared", "Telemedicine beta tested with partners"] },
        { period: "Q1 2027", items: ["Patient services launch, once funding is secured", "Pharmacy network of 50+", "First Health Living clinic and cafe"] },
        { period: "Q2 2027", items: ["County health worker contract pursued", "First packaged food products", "Cover pilot launched"] },
        { period: "Q3 2027", items: ["Tanzania scoping", "Corporate wellness contracts", "Seed round readiness"] },
      ],
      founder: [
        "Structured approximately USD 60M in public private partnerships for government health supply chains.",
        "Positioned affordable medical devices in ministry, NGO and donor procurement pathways.",
        "Oversaw WASH programmes reaching over 50,000 community members as a board director.",
        "Led last mile distribution reaching 10,000+ households, creating 200+ direct jobs.",
        "Twenty years of operations across Africa, Asia and North America.",
      ],
      hiring: [
        { role: "Medical Director", when: "Q1 2027", text: "Clinical governance and lifestyle medicine protocols." },
        { role: "CTO", when: "Q1 2027", text: "AI, language models and platform." },
        { role: "COO", when: "Q2 2027", text: "Health worker network, food supply and operations." },
      ],
      needsText: "Health is regulated for good reason. These come before scale.",
      needs: [
        { title: "People", items: ["A Medical Director", "Licensed clinicians for telemedicine", "A technical cofounder for AI and language"] },
        { title: "Partners", items: ["A county health department", "A pharmacy network", "A licensed health insurer", "A clinical data partner with ethics approval"] },
        { title: "Licences and assets", items: ["Facility and telemedicine licensing", "Data protection registration with the ODPC", "A clinic and cafe site"] },
      ],
    },
    involve: {
      title: "Get involved with HealthConnect",
      lead: "Tell us who you are and how you would like to take part. We read every message and will reply by email or phone.",
      types: [
        "Patient or family member (waiting list)",
        "Doctor",
        "Pharmacist",
        "Other health professional",
        "County, NGO or health worker programme",
        "Clinic, pharmacy or laboratory",
        "Employer or insurer",
        "Investor or partner",
      ],
      interestLabel: "Area of interest or speciality",
      note: "Please do not share any medical details in this form. HealthConnect is not yet taking patients and cannot give medical advice here.",
      consent: "I agree that HealthConnect may store these details to respond to my enquiry.",
      success: "Thank you. Your details have been received and saved. We will be in touch soon.",
      failure: "Sorry, your details could not be saved. Please try again, or email contact@technophilesafrica.com.",
    },
  },

  // ---------------------------------------------------------------- EcoCircular
  {
    slug: "ecocircular",
    name: "EcoCircular",
    byline: "by Technophiles",
    category: "Circular economy",
    theme: { primary: "#1D6B57", accent: "#7FB069", background: "#F3F7F2", ink: "#14261F", headingFont: "Fraunces", bodyFont: "Inter" },
    seo: {
      title: "EcoCircular: Waste Recovery, Electronic Waste and Circular Value in Kenya",
      description:
        "EcoCircular is developing electronic waste recovery, refurbishment and traceable recycling alongside agricultural, household and commercial waste in Kenya.",
    },
    home: {
      eyebrow: "A Technophiles Conglomerate Africa venture",
      title: "Recover waste. Restore value. Build a circular economy.",
      lead:
        "Your old laptops, phones and waste still have value. We are building a collection, reuse and recovery business for electronic, agricultural, household and commercial waste. Starting with institutional electronic waste in Nairobi, we will connect secure take back, repair and graded materials with the data buyers and producers need.",
      status: PRE_LAUNCH + " Collectors, recyclers, producers, counties and partners can register interest now.",
      programmeValidation: founderFundedProgrammeValidation,
      focus: {
        title: "More waste streams. More routes to value.",
        groups: [
          { title: "Electronic waste", items: ["Computers, phones and appliances", "Solar equipment and batteries", "Secure asset recovery, repair and material grading"] },
          { title: "Agricultural waste", items: ["Crop residues and farm organics", "Compost and suitable insect feed inputs", "Traceable recovery into productive farm inputs"] },
          { title: "Household waste", items: ["Separated food and garden organics", "Plastics, paper, metals and glass", "Collection and sorting for reuse and recycling"] },
          { title: "Commercial waste", items: ["Retail and hospitality packaging", "Office equipment and food organics", "Scheduled collection and recovery reporting"] },
          { title: "Industrial waste", items: ["Manufacturing offcuts and packaging", "Recoverable plastics and metals", "Graded inputs matched to licensed recovery partners"] },
        ],
        note: "These are planned recovery pathways, not operating services. Streams stay separate; hazardous materials and batteries require specialist handling and licensed partners.",
      },
      ctas: [
        { label: "See what we are building", to: "/ecocircular/solutions" },
        { label: "Register interest", to: "/ecocircular/get-involved" },
      ],
      problemTitle: "City waste is value thrown away",
      problemText: "Recoverable materials lose value when collection, sorting and reliable buyers are missing.",
      problems: [
        { title: "Dumpsites, not recovery", text: "Most municipal waste is dumped, with health, carbon and economic costs, while recyclable value is lost." },
        { title: "Collectors without support", text: "Informal waste pickers and aggregators recover value with no data, finance or fair prices." },
        { title: "Producers without data", text: "New producer responsibility rules need traceable recovery data that barely exists today." },
      ],
      offeringsTitle: "Collection that creates commercial value",
      offeringsText: "Secure take back. Repair first. Recover materials. Prove every handover.",
      offeringsNote: "One traceability layer supports every stream. Electronic waste adds corporate contracts and refurbishment to the wider recycling marketplace.",
      stepsTitle: "How it works",
      steps: [
        { title: "Collection", text: "Collectors record what they gather, by material, weight and place." },
        { title: "Sort", text: "The model classifies, sorts and grades materials at aggregation points." },
        { title: "Trace", text: "The model records every handover from collector to recycler." },
        { title: "Recover value", text: "Prioritise repair, match graded materials to buyers and produce auditable recovery records." },
      ],
      audiencesTitle: "Who EcoCircular is for",
      audiences: [
        { title: "Waste collectors and aggregators", text: "Sell sorted materials at fair, transparent prices to regular buyers." },
        { title: "Recyclers and manufacturers", text: "Source steady, graded supplies of recovered materials made to specification." },
        { title: "Producers and brands", text: "Build traceable recovery evidence for producer responsibility reporting." },
        { title: "Institutions and device buyers", text: "Explore secure equipment take back and access to graded, repaired devices once services launch." },
        { title: "Counties, cities and investors", text: "Plan services with real data, and back a model built on proof." },
      ],
      principlesTitle: "What we stand for",
      principles: [
        { title: "Proof over promises", text: "Every claim is backed by records that can be checked." },
        { title: "Fair to collectors", text: "The people who do the work share fairly in its value, with safe working conditions." },
        { title: "Circular by design", text: "Materials are kept in use for as long as possible." },
        { title: "Open methods", text: "How we count is documented and open to audit." },
      ],
    },
    exportManufacturing: {
      title: "Recycled materials, made to specification",
      text: "We are developing separate pathways for reusable devices, graded recyclables and organic farm inputs.",
      items: [
        { title: "Sorted, baled and flaked", text: "Clean, graded recyclables processed to the specifications buyers set." },
        { title: "Recycled content supply", text: "Traceable recycled inputs for manufacturers meeting producer responsibility and buyer targets." },
        { title: "Organic waste to farm inputs", text: "Agricultural and household organics collected and sorted for suitable processing partners; specialist organic processing and insect protein sit with AgroEvolution Processing." },
        { title: "Electronic material recovery", text: "Dismantled equipment graded into metals, plastics and circuit boards for licensed downstream operators. No smelting or refining is planned in the first phase." },
        { title: "Regional trade", text: "Develop buyer relationships across Africa as collection quality and volumes are proven." },
      ],
      note: "Kenya's Extended Producer Responsibility Regulations took effect on 4 November 2024, requiring producers to register with NEMA and fund take back and recycling.",
      source: "Sustainable Waste Management (Extended Producer Responsibility) Regulations, 2024",
    },
    whyUs: {
      whyNow: [
        "Producer responsibility rules are arriving in several African markets, including Kenya.",
        "Corporate buyers want traceable recycled content and verified credits.",
        "Cities are growing faster than their waste systems.",
        "Computer vision and low cost sensors make sorting data affordable.",
      ],
      record: [
        { value: "Millions", text: "of dollars a year in carbon linked revenue, designed with bilateral donors and climate funds" },
        { value: "65%", text: "gross margins on core lines after turning crop residue into a paying output for farm suppliers" },
        { value: "1M+", text: "pay as you go customers served across twelve countries in clean cooking" },
        { value: "USD 137M", text: "approximately, in programmes and transactions structured since 2018 with the multilateral development institutions" },
      ],
    },
    offerings: [
      {
        slug: "electronic-waste-take-back",
        name: "Electronic Waste Take Back",
        tagline: "Planned secure equipment collection and IT asset disposition for institutions in Kenya",
        headline: "Retired equipment. Recoverable value.",
        intro: [
          "We are developing scheduled take back for banks, telcos, universities, hospitals, public institutions, solar distributors and electric mobility businesses.",
          "One planned service brings together collection, asset records, secure data sanitisation and recovery evidence. Institutional contracts anchor the electronic waste network alongside our wider waste streams.",
        ],
        features: [
          { title: "Scheduled collection", text: "Contracted pickups with an inventory and recorded chain of custody." },
          { title: "Secure data handling", text: "Data sanitisation and destruction records through qualified personnel and validated processes before service launch." },
          { title: "Recovery reporting", text: "Weight, equipment category and final destination recorded for corporate and producer responsibility reporting." },
        ],
        standards: ["Sector licences and a secure site are required before operations.", "No certification or signed customer contract is claimed today.", "Hazardous fractions go only to licensed treatment partners."],
      },
      {
        slug: "repair-refurbishment",
        name: "Repair First Refurbishment",
        tagline: "Planned device grading, repair and resale for households, schools and businesses",
        headline: "A second life before recycling.",
        intro: ["We are building a repair first pathway for laptops, phones, inverters and appliances that can safely return to use.", "Grading, repair and clear warranty terms are designed to earn buyer trust while preserving more value than selling every device as scrap."],
        features: [
          { title: "Assess and grade", text: "Test condition and repair potential before choosing reuse or material recovery." },
          { title: "Repair and test", text: "Qualified technicians, replacement parts and documented quality checks." },
          { title: "Resale channels", text: "Develop retail and bulk buyer relationships with households, schools and smaller businesses." },
        ],
        standards: ["No devices are offered as available stock today.", "Data sanitisation precedes resale of data bearing equipment.", "Warranty and grading standards must be validated before sales begin."],
      },
      {
        slug: "materials-battery-recovery",
        name: "Materials and Battery Recovery",
        tagline: "Planned material grading and specialist second life battery pilots",
        headline: "Recover the material. Respect the risk.",
        intro: ["Equipment unsuitable for reuse is planned for safe dismantling into graded copper, aluminium, steel, plastics and circuit boards for licensed buyers.", "A separate second life battery pilot requires a specialist technology partner, cell testing and safety validation. We are building collection and preparation capacity first, not a smelter or refinery."],
        features: [
          { title: "Graded fractions", text: "Separate and document recoverable materials to downstream buyer specifications." },
          { title: "Licensed treatment", text: "Route hazardous and uneconomic fractions to suitable licensed operators." },
          { title: "Battery pilot", text: "Assess healthy cells for storage applications only after specialist testing and safety approval." },
        ],
        standards: ["Batteries require segregated storage and fire safety procedures.", "No battery product, treatment licence or offtake agreement is claimed as secured.", "Any hazardous export requires applicable approvals and compliant downstream handling."],
      },
      {
        slug: "waste-classification",
        name: "Waste Classification",
        tagline: "Computer vision and sensors that grade waste streams and recommend sorting",
        headline: "You cannot manage what you cannot measure.",
        intro: [
          "We are developing computer vision and low cost sensor tools to grade waste streams and recommend sorting. These are planned capabilities, not deployed services.",
          "Collectors, aggregators and cities get a clear picture of what is in the waste, and what it is worth.",
        ],
        features: [
          { title: "Material grading", text: "Waste classified by material and grade at collection and drop off points." },
          { title: "Sorting recommendations", text: "Guidance on how to sort for the prices buyers pay." },
          { title: "Collection records", text: "Weights, materials and places logged for every load." },
        ],
        standards: [
          "Records checked at each handover.",
          "Data shared only with the consent of those who supply it.",
          "Methods documented so figures can be audited.",
        ],
      },
      {
        slug: "recycling-marketplace",
        name: "Digital Recycling Marketplace",
        tagline: "Generators, aggregators and recyclers trading on one verified platform",
        headline: "A fair market for recovered materials.",
        intro: [
          "Waste generators, collectors, aggregators and recyclers will trade recovered materials on one verified platform, at transparent prices.",
          "Buyers will get steady, graded supply. Sellers will get fair prices, prompt payment and a record of their work.",
        ],
        features: [
          { title: "Material listings", text: "Plastics, paper, metals, glass, agricultural and household organics, and recovered electronic materials listed by grade and volume." },
          { title: "Transparent prices", text: "Prices and grading rules visible before a sale." },
          { title: "Logistics coordination", text: "Collection and delivery arranged between sellers and buyers." },
          { title: "Mobile payment", text: "Prompt, traceable payment on delivery, paid directly to collectors." },
        ],
        standards: [
          "Grading rules published and applied consistently.",
          "No child labour, with safety equipment and training for collectors.",
          "Payment terms written down and kept.",
        ],
      },
      {
        slug: "compliance-reporting",
        name: "Compliance Reporting",
        tagline: "Material flow tracking and producer responsibility reports for producers and cities",
        headline: "Reports producers and cities can rely on.",
        intro: [
          "The model tracks every tonne recovered from collection to recycler, producing the material flow records that producer responsibility rules require.",
          "Producers, producer responsibility organisations and cities get reports built on traceable evidence.",
        ],
        features: [
          { title: "Chain of custody", text: "Every handover recorded from collector to recycler." },
          { title: "Producer reports", text: "Recovery reports that support producer responsibility obligations." },
          { title: "City dashboards", text: "Clear reports by material, area and period for counties and cities." },
        ],
        standards: [
          "No double counting: each tonne is counted once.",
          "Evidence kept for every reported tonne.",
          "Methods and evidence available for audit.",
        ],
      },
      {
        slug: "diversion-credits",
        name: "Verified Diversion Credits",
        tagline: "Measured diversion with credit potential subject to recognised methods and independent verification",
        headline: "Recovery you can prove.",
        intro: [
          "Tonnes of waste diverted from landfill form the basis for measurement and, after independent validation and verification, sale as carbon credits.",
          "Electronic waste carbon and pollution credits are not included in the proposed base case. Any future credit revenue depends on a suitable recognised methodology and independent verification.",
        ],
        features: [
          { title: "Measurement", text: "Diversion measured from the same records used for reporting." },
          { title: "Certification", text: "Carbon projects filed for certification under recognised standards." },
          { title: "Independent verification", text: "Third party validation and verification before any credit is issued." },
        ],
        standards: [
          "No credit claimed without independent verification.",
          "Carbon prices vary, and we never promise a price in advance.",
          "Methods and evidence available for audit.",
        ],
      },
    ],
    impact: {
      title: "Impact and measurement",
      lead: "Every tonne recovered, device reused and collector paid is a commercial outcome we plan to measure.",
      measuresTitle: "What we measure and publish",
      measures: [
        "Tonnes collected and recovered, by material",
        "Devices repaired and returned to use",
        "Income paid to collectors",
        "Share of recovered material recycled into new products",
        "Electronic equipment tracked to its final destination",
        "Verified diversion credits issued, only where independently approved",
      ],
      pledgeTitle: "Our reporting pledge",
      pledge: "We publish only verified figures and say exactly what each one counts. No tonne is counted twice, and no credit is claimed without independent verification.",
    },
    investors: {
      labels: {
        lead: "A collection led circular business: institutional contracts, refurbished devices and recovered materials, supported by traceable data.",
        revenueNote: "These are planned revenue lines, not current earnings. The electronic waste proposal excludes carbon and pollution credits from its base case. Pricing, margins and demand require pilot validation.",
        milestones: "Prove the model before scaling",
        milestonesNote: "All milestones are targets measured from funding and required approvals, not achieved results. EcoCircular is in development with no revenue yet.",
      },
      ask: "USD 500,000",
      askText: "Pre seed equity for EcoCircular as a standalone company.",
      programme: {
        title: "Separate electronic waste programme",
        totalUsd: 450_000,
        equityUsd: 250_000,
        catalyticUsd: 200_000,
        note: "An 18 month programme proposed for electronic waste collection, refurbishment and recovery in Nairobi. This is separately scoped from the USD 500,000 venture equity ask, not a replacement or a combined funding total. Grants and catalytic capital are sought, not secured. Programme terms remain subject to investor discussion.",
        useOfFunds: [
          { title: "Yard fit out, scales and safety", amountUsd: 90_000 },
          { title: "Refurbishment and data sanitisation", amountUsd: 30_000 },
          { title: "Battery testing and specialist pilot", amountUsd: 25_000 },
          { title: "Traceability platform and collector app", amountUsd: 45_000 },
          { title: "Licences, environmental assessment and certifications", amountUsd: 25_000 },
          { title: "Working capital", amountUsd: 60_000 },
          { title: "Operating runway", amountUsd: 155_000 },
          { title: "Contingency", amountUsd: 20_000 },
        ],
      },
      useOfFunds: [
        { share: "40%", title: "AI platform", text: "Classification engine and marketplace" },
        { share: "25%", title: "Field operations", text: "Aggregator onboarding and logistics" },
        { share: "20%", title: "Carbon certification", text: "Registration, validation and verification" },
        { share: "15%", title: "Team and legal", text: "Key hires and compliance" },
      ],
      unlocks: [
        "A licensed Nairobi collection and preparation site, subject to approvals",
        "Institutional electronic waste pilots and contracted collector pathways",
        "Device grading, refurbishment and traceable material recovery trials",
        "Buyer validation for agricultural, household, commercial and industrial recovery streams",
      ],
      revenue: [
        { title: "Corporate take back", text: "Planned recurring contracts for collection, secure IT asset disposition and recovery reporting." },
        { title: "Producer responsibility", text: "Contracted collection and auditable recovery reporting for producers and their responsibility organisations." },
        { title: "Refurbished devices", text: "Revenue from tested, graded and repaired equipment sold through retail and bulk channels." },
        { title: "Recovered materials", text: "Sales of graded electronic fractions and recyclables; organic recovery pathways developed separately." },
        { title: "Second life batteries", text: "Potential storage pack revenue only after a specialist pilot and safety validation." },
        { title: "Traceability licences", text: "A later licensing opportunity for producers and responsibility organisations once the platform is proven." },
        { title: "Recycling marketplace", text: "Planned transaction commissions connecting waste generators, collectors and material buyers across streams." },
      ],
      gtm: {
        title: "Go to market",
        lead: "Build the feedstock engine first. Start with institutional electronic waste in Nairobi and prove collection, reuse and paying buyers before expanding.",
        items: [
          { title: "Market penetration", text: "Use established distributor networks to reach households, businesses and waste partners, alongside direct institutional outreach and repair shop collection points." },
          { title: "Anchor customers", text: "Approach banks, telcos, universities, hospitals, public institutions, solar and electric mobility businesses for scheduled take back pilots." },
          { title: "Collector network", text: "Contract informal collectors and repair shop collection points with published prices, clear payment terms, protective equipment and training." },
          { title: "Downstream buyers", text: "Validate refurbishment buyers and licensed material offtakers. No customer or offtake agreement is presented as signed." },
          { title: "Wider waste streams", text: "Develop agricultural, household, commercial and industrial recovery routes around separated materials and confirmed buyer specifications." },
          { title: "Execution safeguards", text: "Secure licensing, data sanitisation procedures, battery fire controls and qualified operations and compliance staff before handling equipment." },
          { title: "Disciplined expansion", text: "Consider additional collection hubs and partnerships across Africa only after quality, feedstock volumes and unit economics are demonstrated." },
        ],
      },
      milestones: [
        { period: "Months 1 to 3", items: ["Seek site and sector approvals", "Validate institutional pilot demand", "Agree collector and downstream partner requirements"] },
        { period: "Months 4 to 6", items: ["Launch collection only after funding and approvals", "Trial traceability and secure device grading", "Establish repair shop collection points"] },
        { period: "Months 7 to 12", items: ["Validate refurbishment demand and material prices", "Measure collector payments and recovery outcomes", "Test producer reporting and wider waste pathways"] },
        { period: "Months 13 to 18", items: ["Review unit economics and expansion readiness", "Evaluate the specialist battery pilot", "Prepare the next capital phase from verified results"] },
      ],
      founder: [
        "Designed and monetised carbon linked revenue with bilateral donors and climate funds.",
        "Built agricultural residue feedstock chains that paid farm level suppliers.",
        "Scaled manufacturing and last mile distribution across twelve countries.",
        "Structured approximately USD 137M in programmes with the multilateral development institutions.",
        "Advises on circular economy and extended producer responsibility.",
      ],
      hiring: [
        { role: "CTO", when: "Hiring", text: "AI and IoT platform. Ideally a technical cofounder." },
        { role: "COO", when: "Hiring", text: "Field operations and aggregator network." },
        { role: "CFO", when: "Hiring", text: "Working capital, financial controls and development finance relations." },
      ],
      needsText: "Collection density, buyer trust and safe handling determine the economics. We are seeking these capabilities before launch.",
      needs: [
        { title: "People", items: ["A technical cofounder for traceability and AI", "An experienced operations lead", "A compliance and safety officer", "A refurbishment lead", "A business development manager"] },
        { title: "Partners", items: ["Institutional take back customers", "Waste picker and aggregator associations", "Repair shops and refurbishment buyers", "Licensed recyclers and material offtakers", "Producer responsibility organisations", "A specialist battery technology partner"] },
        { title: "Licences and assets", items: ["Required waste licences, environmental approvals and county permits", "A secure collection and preparation yard", "Scales, data sanitisation and refurbishment equipment", "Segregated battery storage and fire safety systems"] },
      ],
    },
    involve: {
      title: "Get involved with EcoCircular",
      lead: "Tell us who you are and how you would like to work with us. We read every message and will reply by email or phone.",
      types: ["Waste collector or aggregator", "Recycler or manufacturer", "Producer or brand", "County or city", "Investor or partner"],
      interestLabel: "Waste streams or services of interest",
      consent: "I agree that EcoCircular may store these details to respond to my enquiry.",
      success: "Thank you. Your details have been received and saved. We will be in touch soon.",
      failure: "Sorry, your details could not be saved. Please try again, or email contact@technophilesafrica.com.",
    },
  },

  // ---------------------------------------------------------------- SheRise
  {
    slug: "sherise",
    name: "SheRise",
    byline: "by Technophiles",
    category: "Women's enterprise",
    theme: { primary: "#7A2E5F", accent: "#E0A458", background: "#FBF6F7", ink: "#2B1724", headingFont: "Lora", bodyFont: "Inter" },
    seo: {
      title: "SheRise | Income, credit, learning and cover for women who run micro businesses",
      description:
        "SheRise is developing customer and distribution programmes that link women entrepreneurs to markets, licensed financial partners and producer training. A Technophiles Conglomerate Africa venture.",
    },
    home: {
      eyebrow: "A Technophiles Conglomerate Africa venture",
      title: "Markets, finance and training, within reach of every woman in business.",
      lead: "SheRise is developing customer and distribution programmes for women entrepreneurs alongside our lead ventures, linking them to markets, licensed financial partners and producer training. HealthConnect runs clinical services and the Foundation is the intended training provider, so SheRise does what it does best: it reaches women and refers them to the right partner, rather than building its own lending or health products.",
      status: PRE_LAUNCH + " SheRise does not lend or sell cover itself. Women entrepreneurs, groups and partners can register interest now.",
      ctas: [
        { label: "See what we are building", to: "/sherise/solutions" },
        { label: "Register interest", to: "/sherise/get-involved" },
      ],
      problemTitle: "Women's enterprise, locked out",
      problemText: "Women run a large share of micro businesses but get a small share of the tools.",
      problems: [
        { title: "Out of digital markets", text: "Many women sellers have no way to reach buyers beyond their street or market." },
        { title: "Credit at punishing rates", text: "With no formal history, women borrow from informal lenders at high cost." },
        { title: "Care burden, little cover", text: "Women carry most of the unpaid care and health load, with the least access to cover and advice." },
      ],
      offeringsTitle: "One channel, clear partner responsibilities",
      offeringsText: "Designed with women, for how they already trade and save.",
      offeringsNote: "We measure every feature on one outcome: more income, kept safely.",
      stepsTitle: "How it works",
      steps: [
        { title: "Learn", text: "Short, practical lessons and mentoring." },
        { title: "Earn", text: "Sell directly to more buyers through the marketplace." },
        { title: "Credit", text: "Fair finance through a licensed lender, based on real trading records." },
        { title: "Cover", text: "Simple protection through licensed partners." },
      ],
      audiencesTitle: "Who SheRise is for",
      audiences: [
        { title: "Women entrepreneurs", text: "Learn, sell more and access fair finance and cover as your business grows." },
        { title: "Women's groups, chamas and SACCOs", text: "Bring your group to SheRise for learning, group selling and finance." },
        { title: "NGOs, funders and companies", text: "Run skills and mentorship programmes with impact dashboards, and source from women led businesses." },
        { title: "Lenders, insurers and investors", text: "Work with us to reach women entrepreneurs responsibly." },
      ],
      principlesTitle: "What we stand for",
      principles: [
        { title: "Women lead", text: "Designed with women entrepreneurs, not just for them, and led by Isabella Nyamoita, Executive Director of SheRise." },
        { title: "Fair finance", text: "Clear costs and responsible lending, always." },
        { title: "Practical learning", text: "Lessons that pay off in the business." },
        { title: "Safeguarding and consent", text: "Women own their data and decide who sees it. A written safeguarding policy protects their rights." },
      ],
    },
    exportManufacturing: {
      title: "Export readiness for women led producers",
      text: "Helping small producers meet the standards and volumes buyers need.",
      items: [
        { title: "Export ready products", text: "Design, packaging, labelling and quality support for women led food, beauty, fashion and craft producers." },
        { title: "Pooled orders", text: "Grouping small producers so together they can meet export volumes." },
        { title: "Order backed finance", text: "Stock finance against confirmed orders, through licensed partners." },
        { title: "Standards and documents", text: "Support with standards marks and export documentation." },
      ],
      note: "Duty free access to the EU under the EU Kenya Economic Partnership Agreement, to the US under AGOA, extended to 31 December 2028, and zero tariff access to China since 1 May 2026.",
    },
    artisticInnovation: {
      title: "Creative skills, stronger businesses",
      text: "Many women build their businesses on creativity: fashion, tailoring, hair and beauty, beadwork, food and craft. SheRise is designing support that helps that creativity reach more buyers and earn more.",
      items: [
        { title: "Product and brand design", text: "Support with product design, packaging, labels and brand identity, so a woman's products stand out on a shelf or a screen." },
        { title: "Creative careers", text: "Learning paths in fashion and tailoring, hair and beauty, photography, content creation and design, paired with mentors from the same trades." },
        { title: "Design on the phone", text: "Simple phone tools, including AI assisted design and photo editing, for catalogues, social posts and product photos that sell." },
        { title: "Showcases and design challenges", text: "We are planning pop up showcases, design challenges and curated collections that introduce women makers to new buyers." },
      ],
      note: "These programmes are in development and open after launch, once funding is secured.",
    },
    whyUs: {
      whyNow: [
        "Funders now ask for measurable income, health and learning outcomes for women.",
        "Mobile money gives women a transaction record that can support fair credit.",
        "Women centred, responsible design is becoming a funding criterion.",
        "Women led micro enterprises are a large, underserved customer base.",
      ],
      record: [
        { value: "Across Africa", text: "Mentor Director of a mentors circle for women founders across Africa" },
        { value: "USD 35M", text: "approximately, in United Nations backed empowerment programmes, 2021 to 2026" },
        { value: "40 to 60%", text: "women across roles at every level, a staffing commitment kept since 2013" },
        { value: "3,000", text: "artisan hubs supporting over 15,000 artisan families, in a certified ethical supply chain" },
      ],
    },
    offerings: [
      {
        slug: "marketplace",
        name: "Women's Enterprise Marketplace",
        tagline: "Women led businesses list and sell directly, keeping the margin",
        headline: "More customers, steadier income.",
        intro: [
          "Women led businesses will be able to list and sell directly to buyers, keeping more of the margin instead of losing it to middlemen.",
          "Group selling lets small producers pool products to meet larger orders.",
          "Women can register interest in enterprise opportunities being developed with Fin Clean Tech in LPG distribution, improved cookstoves (ICS) and solar lighting.",
        ],
        features: [
          { title: "Direct listings", text: "Women list products and sell directly to buyers." },
          { title: "Group selling", text: "Pooling products to meet larger orders." },
          { title: "Sales records", text: "Every sale builds a record that can support fair credit." },
        ],
        standards: [
          "Buyer terms explained clearly before any deal.",
          "Women keep ownership of their businesses and their data.",
          "Fair, prompt payment arrangements.",
        ],
      },
      {
        slug: "inclusion-finance",
        name: "Inclusion Finance",
        tagline: "Credit scored on marketplace and mobile money activity, through a licensed lender",
        headline: "Finance designed for how women's businesses work.",
        intro: [
          "SheRise is building links to fair, affordable credit for women, scored on their marketplace and mobile money activity instead of collateral alone.",
          "SheRise does not lend directly. Credit is available in the model only through a licensed lender, with all costs shown clearly upfront.",
          "SheRise is preparing funding access for women pursuing Fin Clean Tech enterprise opportunities in LPG distribution, improved cookstoves (ICS) and solar lighting. This is through licensed lenders, alongside the finance support Prime Sustainable is developing.",
        ],
        features: [
          { title: "Records based scoring", text: "Sales and mobile money history used to show creditworthiness, with consent." },
          { title: "Clear pricing", text: "The total cost of credit shown before a woman commits." },
          { title: "Sized to the business", text: "Loan amounts and repayments matched to cash flow." },
        ],
        standards: [
          "Credit only through licensed lenders.",
          "No hidden fees.",
          "Responsible lending: no loan a business cannot repay.",
        ],
      },
      {
        slug: "skills-and-mentorship",
        name: "Skills and Mentorship",
        tagline: "Partner delivered learning, business coaching and a mentor network",
        headline: "Learning that fits a busy day.",
        intro: [
          "Short lessons by phone and in groups on bookkeeping, pricing, marketing, product design and branding, digital payments and managing money, through qualified training partners. The Foundation is the intended provider; automated personalisation is not a deployed service.",
          "Business coaching and a network of mentors who have built businesses themselves.",
        ],
        features: [
          { title: "Micro learning", text: "Bite sized lessons by phone, WhatsApp and in group sessions." },
          { title: "Business coaching", text: "Practical coaching on the next step for the business." },
          { title: "Mentor network", text: "Guidance from experienced businesswomen." },
        ],
        standards: [
          "Content tested with women entrepreneurs before launch.",
          "Lessons in local languages where possible.",
          "Progress recognised through practical results, not attendance alone.",
        ],
      },
    ],
    impact: {
      title: "Impact and measurement",
      lead: "SheRise measures whether women's businesses grow, earn more and withstand shocks.",
      measuresTitle: "What we measure and publish",
      measures: [
        "Women entrepreneurs supported",
        "Change in business income and savings",
        "Credit accessed and repaid through licensed partners",
        "Women with active cover",
      ],
      pledgeTitle: "Our reporting pledge",
      pledge: "We publish only verified figures and say exactly what each one counts. Interest is reported as interest, never as active members or loans.",
    },
    investors: {
      ask: "USD 300,000",
      askText: "Pre seed equity for SheRise as a standalone company.",
      useOfFunds: [
        { share: "40%", title: "Platform and AI", text: "Marketplace, scoring engine, skills engine" },
        { share: "25%", title: "Programmes and outreach", text: "Women centred design and delivery partners" },
        { share: "20%", title: "Finance pilot", text: "First loan book and cover pilot, with partners" },
        { share: "15%", title: "Operations", text: "Team, safeguarding and compliance" },
      ],
      unlocks: [
        "Marketplace and scoring engine live",
        "First loan book and cover pilot with partners",
        "Skills and impact dashboards for funders",
        "A credible pathway to 50,000 women",
      ],
      revenue: [
        { title: "Marketplace", text: "Commission on women led enterprise transactions." },
        { title: "Programmes", text: "Skills, mentorship and impact dashboards for NGOs, funders and corporates." },
        { title: "Inclusion finance", text: "Revenue share on scored micro loans with a licensed lender." },
        { title: "Cover commission", text: "A share of premiums from health and income cover sold through insurers." },
      ],
      gtm: {
        title: "Go to market",
        items: [
          { title: "Market penetration", text: "SheRise's distribution model uses established distributor networks to place products made by women entrepreneurs in shops, markets and online channels that already reach buyers." },
        ],
      },
      milestones: [
        { period: "Q4 2026", items: ["Marketplace MVP built", "1,000 women registered interest", "Licensed lending partner lined up"] },
        { period: "Q1 2027", items: ["Marketplace launched, once funding is secured", "First loans via a licensed partner", "Skills and mentor engine v1"] },
        { period: "Q2 2027", items: ["Health and cover pilot", "Funder partnership signed", "Impact dashboard live"] },
        { period: "Q3 2027", items: ["Three country rollout plan", "Pathway to 50,000 women", "Seed round readiness"] },
      ],
      founder: [
        "Mentor Director of a mentors circle for women founders across Africa.",
        "Structured approximately USD 35M in United Nations backed empowerment programmes.",
        "Kept women at 40 to 60% of roles at every level since 2013.",
        "Built an artisan product line supporting women in violent households.",
        "Designed consumer finance for over one million pay as you go customers.",
      ],
      leaders: [
        { name: "Isabella Nyamoita", role: "Executive Director, SheRise", text: "Leads SheRise and its own Council of women entrepreneurs and leaders." },
      ],
      hiring: [
        { role: "CTO", when: "Q1 2027", text: "Scoring engine and platform." },
        { role: "Programme Director", when: "Q1 2027", text: "Women's outcomes, safeguarding and partnerships." },
      ],
      needsText: "Trust is the product. These partners help earn it.",
      needs: [
        { title: "People", items: ["A technical cofounder", "A safeguarding and programme director"] },
        { title: "Partners", items: ["Women's groups, chamas and SACCOs", "A licensed digital lender", "A licensed insurer for cover", "NGO delivery partners", "Fin Clean Tech enterprise opportunities in development in LPG distribution, improved cookstoves (ICS) and solar lighting", "Prime Sustainable funding support in development through licensed partners"] },
        { title: "Licences and assets", items: ["Company registration", "Data protection registration with the ODPC", "A written safeguarding policy"] },
      ],
    },
    involve: {
      title: "Get involved with SheRise",
      lead: "Tell us who you are and how you would like to take part. We read every message and will reply by email or phone.",
      types: ["Woman entrepreneur", "Women's group, chama or SACCO", "NGO, funder or company", "Lender, insurer or partner", "Investor"],
      interestLabel: "Type of business or area of interest",
      consent: "I agree that SheRise may store these details to respond to my enquiry.",
      success: "Thank you. Your details have been received and saved. We will be in touch soon.",
      failure: "Sorry, your details could not be saved. Please try again, or email contact@technophilesafrica.com.",
    },
  },

  // ---------------------------------------------------------------- Fin Clean Tech
  {
    slug: "fin-clean-tech",
    name: "Fin Clean Tech",
    byline: "by Technophiles",
    category: "Clean infrastructure",
    theme: { primary: "#1F5FA8", accent: "#F2A900", background: "#F5F8FC", ink: "#13243A", headingFont: "Space Grotesk", bodyFont: "Inter" },
    seo: {
      title: "Fin Clean Tech | LPG distribution, improved cookstoves, solar lighting and clean water",
      description:
        "Fin Clean Tech is developing LPG distribution, improved cookstoves (ICS), solar lighting and clean water. Prime Sustainable is developing funding support, alongside SheRise funding access and enterprise opportunities through licensed partners. A Technophiles Conglomerate Africa venture.",
    },
    home: {
      eyebrow: "A Technophiles Conglomerate Africa venture",
      title: "Clean cooking, light and safe water that families can afford.",
      lead:
        "Cook with clean gas, light your home with solar and drink safe water, paying in small amounts as you use them. Fin Clean Tech is developing LPG distribution alongside improved cookstoves (ICS), solar lighting and safe drinking water, with funding access being prepared through Prime Sustainable, SheRise and their licensed partners. These services launch once funding and required approvals are secured.",
      status: PRE_LAUNCH + " Households, businesses, institutions and partners can register interest now.",
      programmeValidation: founderFundedProgrammeValidation,
      focus: {
        title: "Customer demand awaiting financing",
        groups: [
          { title: "Recorded needs and requests", items: finCleanTechDemandItems },
          { title: "The financing gap", items: ["Financing is not yet secured", "Funding is needed to meet these recorded needs and requests"] },
        ],
        note: "These are customer needs and requests, not completed sales or installations. The categories may overlap and are not a unique customer total.",
      },
      ctas: [
        { label: "See what we are building", to: "/fin-clean-tech/solutions" },
        { label: "Register interest", to: "/fin-clean-tech/get-involved" },
      ],
      problemTitle: "Energy and water poverty are finance problems",
      problemText: "Households already pay for energy and water. They pay too much, for too little.",
      problems: [
        { title: "Kerosene and charging costs", text: "Off grid families spend every month on kerosene and phone charging, with no asset to show for it." },
        { title: "Unsafe water", text: "Waterborne illness costs families health, school days and income." },
        { title: "No upfront finance", text: "Solar kits and purifiers pay for themselves over time, but few families can pay upfront." },
      ],
      offeringsTitle: "Clean energy and water, paid over time",
      offeringsText: "LPG distribution, improved cookstoves (ICS), solar lighting and clean water sit alongside connected devices and verified carbon finance.",
      offeringsNote: "Prime Sustainable is developing funding support through licensed partners. SheRise is preparing funding access through licensed lenders and enterprise opportunities for women in LPG distribution, improved cookstoves (ICS) and solar lighting. No funding or operating services are yet in place.",
      stepsTitle: "How it works",
      steps: [
        { title: "Choose", text: "In this model, households and businesses choose LPG, improved cookstoves (ICS), solar lighting or clean water to suit their needs." },
        { title: "Install", text: "Installation includes guidance on using the product safely." },
        { title: "Pay as you go", text: "Pay in small amounts by mobile money." },
        { title: "Own it", text: "Ownership transfers once the product is paid off, with service and support continuing." },
      ],
      audiencesTitle: "Who Fin Clean Tech is for",
      audiences: [
        { title: "Households", text: "Light, power, clean cooking and safe water, paid for in small amounts." },
        { title: "Small businesses", text: "Solar and appliance upgrades for shops and productive use." },
        { title: "Schools, health facilities and communities", text: "Community water purifiers and clean cooking." },
        { title: "Counties, partners and investors", text: "Work with us on pilots, WASH programmes, asset finance and growth." },
        { title: "Women entrepreneurs and groups", text: "SheRise is developing enterprise opportunities in LPG distribution, improved cookstoves (ICS) and solar lighting, with access to funding through licensed lenders." },
      ],
      principlesTitle: "What we stand for",
      principles: [
        { title: "Affordable by design", text: "Payments matched to what households can manage." },
        { title: "Quality products only", text: "Products that meet recognised quality standards, with real warranties." },
        { title: "Honest terms", text: "The full price shown upfront, with no hidden charges." },
        { title: "Measured impact", text: "Savings and emissions claimed only where measured." },
      ],
    },
    exportManufacturing: {
      title: "Assembled locally, sold regionally",
      text: "Local assembly and service help cut costs, lead times and import dependence.",
      items: [
        { title: "Local assembly", text: "Solar kits and water units assembled and serviced in Kenya." },
        { title: "Quality systems", text: "Quality control modelled on ISO 9001, from assembly to after sales." },
        { title: "Regional supply", text: "Units supplied to partners in East African markets once the Kenya model is proven." },
        { title: "Carbon finance", text: "Verified credits help lower unit prices across markets." },
      ],
      note: "In Sub Saharan Africa, over 560 million people lack electricity and 970 million lack clean cooking.",
      source: "Tracking SDG 7: The Energy Progress Report 2026",
    },
    whyUs: {
      whyNow: [
        "Pay as you go is a proven model for off grid energy in East Africa.",
        "Connected metering makes asset finance safer to extend.",
        "Carbon and results based finance can lower what households pay.",
        "Energy and water access are core climate adaptation priorities.",
      ],
      record: [
        { value: "1M+", text: "pay as you go customers served across twelve countries in clean cooking" },
        { value: "USD 22M", text: "approximately, in revenue behind the twelve country clean cooking supply chain" },
        { value: "Millions", text: "of dollars a year in carbon linked revenue, designed with bilateral donors and climate funds" },
        { value: "50,000+", text: "community members reached by WASH programmes overseen as a board director" },
      ],
    },
    offerings: [
      {
        slug: "solar-and-cooking",
        name: "Solar Lighting and Improved Cookstoves (ICS)",
        tagline: "Solar lighting and improved cookstoves on two to five year plans via mobile money",
        headline: "Light, power and cleaner cooking, paid over time.",
        intro: [
          "The model offers solar kits for lighting, phone charging and appliances, and improved cookstoves (ICS), on two to five year plans paid by mobile money.",
          "Customers own the product once it is paid off, with service and support continuing.",
          "Prime Sustainable is developing funding support through licensed partners. SheRise is preparing funding access through licensed lenders and enterprise opportunities for women in solar lighting and improved cookstoves (ICS).",
        ],
        features: [
          { title: "Solar lighting", text: "Solar kits provide lighting, phone charging and power for small appliances." },
          { title: "Metered lighting options", text: "The model also includes metered solar lighting plans, so households pay only for the energy they use." },
          { title: "Improved cookstoves (ICS)", text: "The model includes efficient cookstoves, with fuel savings and emissions reductions reported only where measured." },
          { title: "Mobile money plans", text: "A deposit, then small payments over two to five years." },
          { title: "Service and upgrades", text: "Repairs, appliance upgrades and support after sale." },
        ],
        standards: [
          "Products that meet recognised quality standards, with clear warranties.",
          "The total price shown upfront, and fair treatment of customers who fall behind.",
          "Solar installation licensed as required by EPRA.",
          "Responsible battery disposal at end of life.",
        ],
      },
      {
        slug: "lpg-distribution",
        name: "LPG Distribution",
        tagline: "LPG supply in development alongside improved cookstoves (ICS) and solar lighting",
        headline: "LPG access with finance and enterprise support in development.",
        intro: [
          "Fin Clean Tech is developing a model for LPG distribution for households and businesses alongside improved cookstoves (ICS), solar lighting and clean water. Operations depend on funding and required approvals being secured.",
          "The LPG model includes metered options, so households can pay for cooking gas in small amounts as they use it. Metered solar lighting follows the same flexible approach.",
          "Prime Sustainable is preparing funding access through licensed partners. SheRise is preparing funding access through licensed lenders and enterprise opportunities for women in the distribution network being developed.",
        ],
        features: [
          { title: "LPG distribution", text: "We are developing the LPG supply model around appropriately licensed suppliers and distributors." },
          { title: "Metered LPG options", text: "Metered LPG lets households pay for cooking gas in small amounts as they use it, instead of buying a full cylinder upfront." },
          { title: "Flexible supply chain", text: "We are designing a flexible and efficient supply chain around established distributor networks, to keep gas, cookstoves and lighting in stock close to customers." },
          { title: "Funding support", text: "Prime Sustainable and SheRise are preparing funding access through licensed partners, subject to affordability checks and approval." },
          { title: "Women's enterprise opportunities", text: "SheRise is developing support for women interested in LPG distribution, improved cookstove and solar lighting enterprises." },
        ],
        standards: [
          "LPG distribution begins only after required licensing and safety approvals are in place.",
          "Storage, handling and distribution comply with applicable LPG safety requirements.",
          "Funding comes only through appropriately licensed partners, with clear costs and no guarantee of approval.",
          "We claim no carbon credits or emissions reductions without measurement and independent verification.",
        ],
      },
      {
        slug: "clean-water",
        name: "Clean Drinking Water",
        tagline: "Household and community purifiers on affordable monthly plans, with quality monitoring",
        headline: "Safe water, closer and cheaper.",
        intro: [
          "Household and community water purifiers on affordable monthly plans, with water quality monitored over time.",
          "Safe water at home saves families the cost of illness, lost school days and lost income.",
          "Our needs list includes 172 customers seeking small home use water purification systems and 13 seeking commercial water purification systems. Financing is needed before these needs can be met.",
        ],
        features: [
          { title: "Household purifiers", text: "Treatment at the point of use, in the home." },
          { title: "Commercial purification systems", text: "Water purification systems for commercial use, with financing still needed to meet recorded customer demand." },
          { title: "Community purifiers", text: "Shared units for schools, health facilities and neighbourhoods." },
          { title: "Quality monitoring", text: "Regular checks that the water stays safe." },
        ],
        standards: [
          "Water quality tested regularly against national standards.",
          "Systems maintained on a schedule.",
          "Prices shown clearly per month.",
        ],
      },
      {
        slug: "smart-meters",
        name: "Smart Meter Network",
        tagline: "Connected units for predictive maintenance, usage data and payment control",
        headline: "Connected devices that stay working.",
        intro: [
          "The model connects every unit, so problems are spotted before they cause a breakdown and payments unlock the service as they are made.",
          "Usage data helps utilities, NGOs and governments plan energy and water access.",
        ],
        features: [
          { title: "Predictive maintenance", text: "Faults detected early, before a unit stops working." },
          { title: "Usage data", text: "Clear information on how energy and water are used." },
          { title: "Payment control", text: "Service unlocked as payments are made." },
        ],
        standards: [
          "Customer data protected and used only as agreed.",
          "Clear rules on what happens when payments are missed.",
          "Data shared with partners only with consent and in aggregate.",
        ],
      },
      {
        slug: "carbon-finance",
        name: "Carbon Credit Finance",
        tagline: "Verified credits from deployed units help lower the price households pay",
        headline: "Carbon value passed on to households.",
        intro: [
          "Clean cooking and solar units reduce emissions. Once measured, validated and verified, those reductions can be sold as carbon credits.",
          "Credit revenue helps lower the price households pay.",
        ],
        features: [
          { title: "Measurement", text: "Usage data from connected units supports measurement." },
          { title: "Certification", text: "Carbon projects filed for certification under recognised standards." },
          { title: "Lower prices", text: "Credit revenue used to make units more affordable." },
        ],
        standards: [
          "No credit claimed without independent validation and verification.",
          "Carbon prices vary, and we never promise a price in advance.",
          "Emissions savings claimed only where measured.",
        ],
      },
    ],
    impact: {
      title: "Impact and measurement",
      lead: "Fin Clean Tech measures the money, time and health families gain from clean energy, safe water and clean cooking.",
      measuresTitle: "What we measure and publish",
      measures: [
        "Households and businesses served",
        "Spending on kerosene and cooking fuel saved",
        "Litres of safe water delivered",
        "Emissions avoided, measured with recognised methods",
      ],
      pledgeTitle: "Our reporting pledge",
      pledge:
        "We publish only verified figures and say exactly what each one counts. Interest is reported as interest, never as customers or sales, and environmental claims are made only where they are measured.",
    },
    investors: {
      ask: "USD 150,000",
      askText: `Pre seed equity for Fin Clean Tech as a standalone company. ${finCleanTechDemandSummary}`,
      useOfFunds: [
        { share: "50%", title: "Hardware units", text: "Solar kits and water purification systems" },
        { share: "20%", title: "IoT platform", text: "Smart metering and cloud monitoring" },
        { share: "20%", title: "Field deployment", text: "Installation, training and field agents" },
        { share: "10%", title: "Carbon certification", text: "Filing, validation and verification" },
      ],
      unlocks: [
        "100 household solar and clean water pilot",
        "Smart meter monitoring platform live",
        "Carbon project filed for certification",
        "County MOU and a WASH partner",
      ],
      revenue: [
        { title: "Pay as you go plans", text: "The model uses monthly mobile money payments for solar lighting, improved cookstove (ICS) and water plans." },
        { title: "LPG distribution", text: "The revenue model centres on LPG supply through appropriately licensed distribution operations, once funding and approvals are secured." },
        { title: "Carbon credits", text: "Verified credits sold to corporate buyers. Carbon prices vary and must be tested." },
        { title: "Data services", text: "Access data for utilities, NGOs and governments." },
        { title: "After sales", text: "Repairs, appliance upgrades and repeat sales to paying customers." },
      ],
      gtm: {
        title: "Go to market",
        items: [
          { title: "Market penetration", text: "Fin Clean Tech's distribution model uses established distributor networks for LPG, improved cookstoves and solar lighting. These channels already stock and install products for households, schools and small businesses. A flexible and efficient supply chain supports metered LPG and lighting options, so customers pay in small amounts as they use the service." },
        ],
      },
      milestones: [
        { period: "Q4 2026", items: ["Supplier and installer partnerships secured", "First solar kits and water units procured", "Smart meter monitoring tested"] },
        { period: "Q1 2027", items: ["First deployments launched, once funding is secured", "Carbon project filed", "County MOU signed"] },
        { period: "Q2 2027", items: ["WASH partner signed", "300 households active", "USD 60K annual revenue run rate"] },
        { period: "Q3 2027", items: ["Three county coverage", "Debt facility for asset finance", "Seed round readiness"] },
      ],
      founder: [
        "Built pay as you go clean cooking across twelve countries, serving over one million customers.",
        "Supply chain behind approximately USD 22M in revenue, with cost of goods cut by 35%.",
        "Designed carbon linked revenue and the verification behind it with donors and climate funds.",
        "Rebuilt a water franchise supply chain across Rwanda, Congo and Uganda.",
        "Oversaw WASH programmes reaching over 50,000 community members.",
      ],
      hiring: [
        { role: "CTO", when: "Hiring", text: "IoT and smart metering platform." },
        { role: "COO", when: "Hiring", text: "Field operations and distribution network." },
        { role: "CFO", when: "Hiring", text: "Green finance, receivables and carbon credits." },
      ],
      needsText: "Financing is the immediate challenge in meeting recorded customer needs for water purification, solar lighting and improved cooking methods. Pay as you go is capital hungry. The right partners keep it safe.",
      needs: [
        { title: "People", items: ["A technical lead for IoT metering", "A field and collections manager", "A green finance lead"] },
        { title: "Partners", items: ["Solar lighting, improved cookstove (ICS) and purifier suppliers", "Licensed LPG suppliers and distributors", "Prime Sustainable funding support in development through licensed partners", "SheRise funding access and women's enterprise opportunities in development", "A county government", "A WASH implementing partner", "A carbon validation and verification body"] },
        { title: "Capital and approvals", items: ["Debt or receivables finance for units", "EPRA licensing for solar installation", "Required LPG distribution licensing and safety approvals", "Water quality testing and standards"] },
      ],
    },
    involve: {
      title: "Get involved with Fin Clean Tech",
      lead: "Tell us who you are and what you need. We read every message and will reply by email or phone.",
      types: ["Household", "Small business", "School, health facility or community", "County or partner", "Investor", "LPG supplier or distributor", "Woman entrepreneur or group"],
      interestLabel: "LPG distribution, improved cookstoves (ICS), solar lighting, water or enterprise interest",
      consent: "I agree that Fin Clean Tech may store these details to respond to my enquiry.",
      success: "Thank you. Your details have been received and saved. We will be in touch soon.",
      failure: "Sorry, your details could not be saved. Please try again, or email contact@technophilesafrica.com.",
    },
  },

  // ---------------------------------------------------------------- Prime Sustainable
  {
    slug: "prime-sustainable",
    name: "Prime Sustainable",
    byline: "by Technophiles",
    category: "Inclusive finance",
    theme: { primary: "#14365C", accent: "#2E9E6B", background: "#F5F7FA", ink: "#101C2C", headingFont: "Sora", bodyFont: "Inter" },
    seo: {
      title: "Prime Sustainable | Fair credit and micro insurance for people without a credit file",
      description:
        "Prime Sustainable is developing consent based credit records and referrals to licensed lenders and insurers, so producers with a real trading history can reach fair finance. A Technophiles Conglomerate Africa venture.",
    },
    home: {
      eyebrow: "A Technophiles Conglomerate Africa venture",
      title: "Turning a record of honest trade into a fair chance at credit.",
      lead: "Prime Sustainable is developing a consent based credit data and referral layer for Real Artisan and AgroEvolution, working with licensed lenders. In its first phase it is not a lender or a wallet. Lending decisions stay with the licensed partner, and no partnership or funded loan book is claimed as secured.",
      status:
        PRE_LAUNCH + " Prime Sustainable does not yet lend or sell insurance. Licensing comes before lending: credit is available in the model only under a licence or through a licensed lending partner, and cover only through licensed insurers. Individuals, businesses and partners can register interest now.",
      ctas: [
        { label: "See what we are building", to: "/prime-sustainable/solutions" },
        { label: "Register interest", to: "/prime-sustainable/get-involved" },
      ],
      problemTitle: "No credit file, no safety net",
      problemText: "Households and small producers face big shocks with small, expensive options.",
      problems: [
        { title: "Invisible to lenders", text: "Without a credit history or collateral, most people cannot borrow from formal lenders." },
        { title: "Informal rates", text: "Informal lenders fill the gap at rates that deepen debt instead of building assets." },
        { title: "Uninsured shocks", text: "Very few low income households hold cover, so one drought or illness wipes out savings." },
      ],
      offeringsTitle: "Credit and cover from real behaviour",
      offeringsText: "Scoring on how people already transact, delivered where they already are.",
      offeringsNote: "Fintech for climate resilience: crop and weather linked cover through licensed partners.",
      stepsTitle: "How it works",
      steps: [
        { title: "Score", text: "With consent, everyday records show what a person can comfortably repay." },
        { title: "Credit", text: "Small loans with clear costs, under licence or through licensed lenders." },
        { title: "Repay", text: "Reminders and fair options help borrowers stay on track and grow their limits." },
        { title: "Insure", text: "Simple cover through licensed insurers protects against shocks." },
      ],
      audiencesTitle: "Who Prime Sustainable is for",
      audiences: [
        { title: "Individuals and households", text: "Fair access to small loans and simple cover, with every cost shown upfront." },
        { title: "Small producers and exporters", text: "Finance sized to your cash flow and orders, and cover for crops, stock and equipment." },
        { title: "Partner platforms", text: "Embedded credit, cover and scoring for the customers you already serve." },
        { title: "Licensed lenders, insurers and investors", text: "Partner with us to reach new customers responsibly." },
      ],
      principlesTitle: "What we stand for",
      principles: [
        { title: "Licensing first", text: "No lending or cover without the licences and licensed partners the law requires." },
        { title: "Transparency", text: "Full costs shown before anyone commits." },
        { title: "Responsible lending", text: "No loan a person cannot repay without hardship." },
        { title: "Privacy and consent", text: "Data used only with clear agreement, and never sold." },
      ],
    },
    exportManufacturing: {
      title: "Finance for exporters",
      text: "Working capital for small producers selling to export buyers.",
      items: [
        { title: "Pre shipment finance", text: "Working capital against confirmed export orders, through licensed lenders." },
        { title: "Invoice finance", text: "Early payment on export invoices, so producers are not waiting months for cash." },
        { title: "Export cover", text: "Cargo and buyer credit cover through licensed insurers." },
        { title: "Scored on real trade", text: "Order history, quality records and mobile money data feed the credit score." },
      ],
      note: "In 2024, 58% of adults in Sub Saharan Africa had an account, up from 49% in 2021, so about four in ten still have none.",
      source: "World Bank Global Findex Database 2025",
    },
    whyUs: {
      whyNow: [
        "Mobile money has created transaction histories for millions with no credit file.",
        "Climate and health shocks make cover a household necessity.",
        "Partner platforms need embedded credit and cover to serve their customers.",
        "Kenya licenses digital credit providers, giving a clear compliance route.",
      ],
      record: [
        { value: "1M+", text: "pay as you go customers served across twelve countries in clean cooking" },
        { value: "USD 22M", text: "approximately, in revenue behind the twelve country clean cooking supply chain" },
        { value: "USD 137M", text: "approximately, in programmes and transactions structured since 2018 with the multilateral development institutions" },
        { value: "10,000+", text: "households reached with launched solutions, and 200+ direct last mile jobs created" },
      ],
    },
    offerings: [
      {
        slug: "credit-engine",
        name: "Behavioural Credit Engine",
        tagline: "Scores from mobile money, marketplace and farm data, with no bank account required",
        headline: "Credit decisions based on real lives.",
        intro: [
          "With a person's consent, mobile money, marketplace and farm records are used to understand what they can comfortably repay. No bank account is required.",
          "The proposed layer supplies permissioned records and referrals to licensed lenders, who make the credit decisions. It is designed for fair access, not an in house loan book.",
        ],
        features: [
          { title: "Consent first", text: "Data used only with the person's clear agreement." },
          { title: "Affordability, not just risk", text: "Assessments focused on what a person can repay without hardship." },
          { title: "Explainable decisions", text: "People told why a decision was made and how to improve." },
        ],
        standards: [
          "Compliance with data protection law, with registration at the ODPC.",
          "Regular checks for bias in scoring.",
          "No sale of personal data.",
        ],
      },
      {
        slug: "micro-loans",
        name: "Micro Loans",
        tagline: "Small loans with limits that grow with good repayment",
        headline: "Credit that helps, not hurts.",
        intro: [
          "Small personal and business loans, ranging from USD 10 to 5,000, with limits that grow as people repay well.",
          "Loans in this model are available only under a digital credit provider licence or through a licensed lending partner, with the full cost shown before anyone commits.",
          "Prime Sustainable is developing funding support through licensed partners for Fin Clean Tech's LPG distribution, improved cookstoves (ICS) and solar lighting, including women pursuing enterprise opportunities through SheRise. Funding remains subject to affordability checks and approval.",
        ],
        features: [
          { title: "Clear total cost", text: "One clear figure for what the loan costs." },
          { title: "Limits that grow", text: "On time repayment unlocks larger limits and better terms." },
          { title: "Support in hardship", text: "Reminders and fair restructuring options when income drops." },
        ],
        standards: [
          "Licensed lending only.",
          "No hidden fees or surprise penalties.",
          "Respectful collections, with no public shaming and no contact with a borrower's friends or family about a debt.",
        ],
      },
      {
        slug: "micro-insurance",
        name: "Micro Insurance",
        tagline: "Health, crop and equipment cover through licensed insurers",
        headline: "Protection that fits a small budget.",
        intro: [
          "Simple health, crop and equipment cover, including crop and weather linked cover, priced for small budgets and offered through licensed insurers.",
          "Plain language policies and straightforward claims.",
        ],
        features: [
          { title: "Health cover", text: "Protection for individuals and families." },
          { title: "Crop and weather cover", text: "Protection for farmers against drought and bad seasons." },
          { title: "Equipment cover", text: "Protection for tools, stock and equipment." },
        ],
        standards: [
          "Licensed insurers only.",
          "What is covered and what is not is explained before purchase.",
          "No pressure selling.",
        ],
      },
    ],
    impact: {
      title: "Impact and measurement",
      lead: "Prime Sustainable measures whether people end up financially stronger, not just whether they borrowed.",
      measuresTitle: "What we measure and publish",
      measures: [
        "People and businesses reached",
        "Credit accessed and repaid",
        "People with active insurance cover",
        "Borrowers reporting improved financial health",
      ],
      pledgeTitle: "Our reporting pledge",
      pledge: "We publish only verified figures and say exactly what each one counts. Interest is reported as interest, never as customers, loans or policies.",
    },
    investors: {
      ask: "USD 250,000",
      askText: "Pre seed equity for Prime Sustainable as a standalone company.",
      useOfFunds: [
        { share: "40%", title: "AI credit engine", text: "Behavioural scoring from mobile money data" },
        { share: "25%", title: "Wallet and platform", text: "Wallet build and partner integrations" },
        { share: "20%", title: "Licensing", text: "Regulatory filings and legal counsel" },
        { share: "15%", title: "Pilot operations", text: "First 500 loans and collections" },
      ],
      unlocks: [
        "Behavioural credit engine live",
        "Licence filed or licensed partner signed",
        "First 500 loans, a USD 50K loan book",
        "Cover pilot with a licensed insurer",
      ],
      revenue: [
        { title: "Micro loan interest", text: "Interest on scored loans, under licence or with a licensed lender, with defaults managed through behaviour data." },
        { title: "Insurance commission", text: "Commission on health, crop and equipment cover sold for insurers." },
        { title: "Transaction fees", text: "Fees on wallet activity across partner services." },
        { title: "Scoring for partners", text: "Credit decisions supplied to partner platforms." },
      ],
      gtm: {
        title: "Go to market",
        items: [
          { title: "Market penetration", text: "Prime Sustainable's distribution model relies on established distributor networks to deliver its financial products where households and small businesses already buy, save and repay." },
        ],
      },
      milestones: [
        { period: "Q4 2026", items: ["Wallet MVP built", "Credit engine v1 tested", "Licence filed or lending partner signed"] },
        { period: "Q1 2027", items: ["First loans via a licensed route, once funding is secured", "USD 50K loan book", "Insurance pilot"] },
        { period: "Q2 2027", items: ["Partner platform integrations", "Own licence decision", "500 beta users"] },
        { period: "Q3 2027", items: ["Development finance for the loan book", "Three country plan", "Seed round readiness"] },
      ],
      founder: [
        "Embedded pay as you go finance into distribution for over one million customers in twelve countries.",
        "Supply chain behind approximately USD 22M in revenue in clean energy manufacturing.",
        "Designs blended, concessional and results based finance structures.",
        "Structured approximately USD 137M in programmes with the multilateral development institutions.",
        "Has led treasury and finance committees in clean energy manufacturing and artisan commerce.",
      ],
      hiring: [
        { role: "CTO", when: "Hiring", text: "Credit engine and wallet architecture." },
        { role: "Compliance lead", when: "Hiring", text: "Licensing, consumer protection and data protection." },
        { role: "CFO", when: "Hiring", text: "Loan book funding and development finance relations." },
      ],
      needsText: "Lending is licensed and capital heavy. These make it possible.",
      needs: [
        { title: "People", items: ["A technical cofounder for scoring", "A compliance and risk lead", "Collections and customer care"] },
        { title: "Partners", items: ["A licensed lender or bank partner", "Licensed insurers for cover", "Mobile money API access", "Partner platforms for distribution", "Funding support in development for Fin Clean Tech's LPG distribution, improved cookstoves (ICS) and solar lighting through licensed partners", "SheRise funding access and women's enterprise opportunities in development"] },
        { title: "Licences and capital", items: ["CBK digital credit provider licence", "Data protection registration with the ODPC", "Debt capital for the loan book"] },
      ],
    },
    involve: {
      title: "Get involved with Prime Sustainable",
      lead: "Tell us who you are and how you would like to take part. We read every message and will reply by email or phone.",
      types: ["Individual", "Small producer or business", "Partner platform", "Licensed lender or insurer", "Investor"],
      interestLabel: "What you are interested in",
      note: "Please do not share bank, card or identity numbers in this form.",
      consent: "I agree that Prime Sustainable may store these details to respond to my enquiry.",
      success: "Thank you. Your details have been received and saved. We will be in touch soon.",
      failure: "Sorry, your details could not be saved. Please try again, or email contact@technophilesafrica.com.",
    },
  },
];
