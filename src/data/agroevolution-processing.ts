// Owner-approved copy: "AgroEvolution Processing – Website Material" (Dec 2026). Keep wording verbatim.
export const AGP_BASE = '/agroevolution/processing';
export const agpForm = (role: string) => `/agroevolution/get-involved?role=${encodeURIComponent(role)}`;
export const AGP_ROLES = { buyer: 'Buyer or processor', farmer: 'Farmer or farmer group', investor: 'Investor', partner: 'County or partner organisation' };

export const agpNav = [
  { slug: '', label: 'Home' },
  { slug: 'export-products', label: 'Export Products' },
  { slug: 'healthy-living-foods', label: 'Healthy Living Foods' },
  { slug: 'insect-protein', label: 'Insect Protein' },
  { slug: 'value-addition-factory', label: 'Value Addition Factory' },
  { slug: 'values', label: 'Our Values' },
  { slug: 'buyers', label: 'For Buyers' },
  { slug: 'farmers', label: 'Our Farmers' },
  { slug: 'impact', label: 'Impact' },
  { slug: 'quality', label: 'Quality' },
  { slug: 'invest', label: 'Partner and Invest' },
  { slug: 'contact', label: 'Contact' },
] as const;

export const agpMeta: Record<string, [string, string]> = {
  '': ['Food Processing and Kenyan Coffee: AgroEvolution Processing', 'In development: dried fruit, vegetable ingredients and a value addition factory for Kenyan coffee, bulk macadamia nuts and cashews in Kenya.'],
  'export-products': ['Dried Mango and Vegetable Ingredients: AgroEvolution Processing', 'In development: no added sugar dried mango and banana, onion and tomato flakes and powders, with traceable sourcing for export from Kenya.'],
  buyers: ['Bulk Food Ingredients in Kenya: AgroEvolution Processing', 'In development: bulk and private label dried fruit and vegetable ingredients from Kenya. Buyers and cashew suppliers can enquire about the planned processing arm.'],
  farmers: ['Farmer Sourcing in Kenya: AgroEvolution Processing', 'In development: fair sourcing of mango, banana, onion and tomato across Nyanza, Rift Valley and Western Kenya. Register farmer or farmer group interest.'],
  'healthy-living-foods': ['Plant Based Foods in Kenya: AgroEvolution Processing', 'In development: whole grain porridge, plant proteins, nut butters and caffeine free drinks for families, schools and hospitals.'],
  'insect-protein': ['Insect Protein and Frass Fertiliser: AgroEvolution Processing', 'In development: black soldier fly protein for poultry, pig and fish feed, organic frass fertiliser and cricket protein in Kenya.'],
  'value-addition-factory': ['Macadamia Processing and Coffee Roastery in Kenya: AgroEvolution', 'In development: a value addition factory for Kenyan coffee, bulk macadamia nuts, cashews and groundnuts, from roasting to packed foods.'],
  invest: ['Invest in Food Processing in Kenya: AgroEvolution Processing', 'In development: partner with AgroEvolution Processing on dried fruit, plant based foods, insect protein and value addition for Kenyan harvests.'],
  values: ['Our Values: AgroEvolution Processing', 'In development: Kenyan food processing guided by Biblical health principles and fair sourcing.'],
  impact: ['Local Food Processing Impact: AgroEvolution Processing', 'In development: preparing to retain more harvest value in Kenya through food processing and farmer sourcing.'],
  quality: ['Food Safety and Quality in Kenya: AgroEvolution Processing', 'In development: preparing safe, consistent and traceable food processing in Kenya. Explore the planned quality approach.'],
  contact: ['Food Processing Enquiries: AgroEvolution Processing', 'In development: contact AgroEvolution Processing about dried fruit, Kenyan coffee, nuts, farmer sourcing and investment partnerships.'],
};

export const agpHome = {
  headline: 'Kenya grows it. We add the value.',
  sub: 'AgroEvolution Processing is being built to turn Kenyan harvests into natural dried fruit for the world, wholesome plant based foods for Kenyan families and institutions, and insect protein that turns waste into feed and fertiliser. Fair to farmers, honest in every claim, and guided by Biblical health principles.',
  problem: 'Kenya grows some of the finest fruit in Africa, yet up to 45 percent of its mangoes can be lost before they reach a buyer. We are changing that, one harvest at a time.',
  divisions: [
    { slug: 'export-products', title: 'Export Value Addition', text: 'Natural dried mango and banana with no added sugar, and onion and tomato powders, to be made in a solar powered, food grade plant for buyers in Europe, the Gulf and China.' },
    { slug: 'healthy-living-foods', title: 'Healthy Living Foods', text: 'Whole grain porridge and cereals, plant proteins, nut butters and caffeine free drinks for families, schools, hospitals and wellness centres.' },
    { slug: 'insect-protein', title: 'Insect Protein', text: 'Black soldier fly larvae feed and frass fertiliser grown on fruit and vegetable waste, and cricket protein for food makers.' },
  ],
  factory: {
    title: 'Value Addition Factory',
    text: 'Low to high grade processing of packed foods: roasting, shelling, grinding and packaging nuts, seeds and coffee, and pastes, oils, extracts and flavour bases for food makers.',
  },
  promise: 'We buy directly from smallholder farmers and groups at fair, forward agreed prices and pay by mobile money. We make whole, wholesome food. We never make or sell alcohol, tobacco or caffeinated drinks, and we rest on the Sabbath.',
  numbers: ['About 650,000 tonnes of mango grown in Kenya every year', 'Duty free access to the European Union, China and the United States', 'No added sugar. Nothing artificial.'],
  closing: 'Now taking sample requests and forward orders for the 2027 season.',
  steps: ['Contract', 'Collect', 'Dry', 'Pack', 'Ship'],
};

export const agpProducts = {
  intro: 'Simple products, made well. Every batch is traceable to the farms it came from.',
  items: [
    { title: 'Natural Dried Mango', text: 'Sun ripened Kenyan Apple and Ngowe mango, sliced and dried with no added sugar, sulphites or preservatives. Naturally sweet, soft and chewy.',
      specs: [['Cuts', 'Slices and cheeks'], ['Ingredients', '100 percent mango'], ['Moisture target', '15 to 18 percent'], ['Water activity target', 'Below 0.65'], ['Packing', '10 kg cartons with food grade liner; 100 g retail pouches'], ['Shelf life target', '12 months in cool, dry storage'], ['Main season', 'November to March, with stock held through the year']] },
    { title: 'Dried Banana', text: 'Ripe bananas from the green hills of Nyanza and Western Kenya, dried into chewy slices and crisp chips. Available all year. Banana flour is available for bakery and gluten free buyers.', specs: [] },
    { title: 'Vegetable Flakes and Powders', text: 'Onion flakes, onion powder and tomato powder made from Kenyan harvests for spice blenders, snack, noodle, soup and sauce makers. A reliable local alternative to imported powders, with shorter lead times and payment in shillings.',
      specs: [['Products', 'Onion flakes, onion powder, tomato powder'], ['Packing', '20 kg multi wall bags with food grade liner'], ['Mesh sizes', 'Agreed with each buyer'], ['Moisture target', 'Below 8 percent']] },
  ] as { title: string; text: string; specs: [string, string][] }[],
  next: 'Cold pressed avocado oil from avocados grown across Nyanza, Rift Valley and Western Kenya. Register your interest to receive first samples.',
  specNote: 'Specifications are targets and are confirmed with first laboratory results.',
};

export const agpHealthy = {
  headline: 'Food the way it was meant to be.',
  intro: 'Simple, whole, plant based food made in Kenya from Kenyan farms. No caffeine, no alcohol, little refined sugar and nothing you cannot pronounce. Good for your family, good for the farmers who grow it.',
  range: [
    ['Whole grain porridge and breakfast', 'millet, sorghum, finger millet and amaranth porridge flours; low sugar granola and muesli with our own dried mango and banana.'],
    ['Plant proteins', 'textured soya pieces, bean and lentil mixes, and dry vegetarian burger and sausage mixes for quick family meals.'],
    ['Nut and seed butters', 'peanut, sesame and mixed seed butters with no added hydrogenated fat.'],
    ['Caffeine free drinks', 'lemongrass, hibiscus, moringa and mint infusions, and a warming roasted grain drink.'],
    ['Healthy snacks', 'dried fruit and nut mixes, banana chips and roasted legumes.'],
  ],
  institutions: 'Open an institutional account and get one reliable supplier for whole grains, legumes, plant proteins, healthy drinks and snacks, plus vetted products from other Kenyan makers, delivered on a schedule that suits your kitchen. We quote through your normal procurement process.',
  cook: 'Join our plant based cooking demonstrations at health expos, community events and online. Recipes, meal plans and tips are free on our blog.',
};

export const agpInsect = {
  headline: 'Turning waste into protein and fertile soil.',
  intro: 'Black soldier fly larvae turn fruit and vegetable waste into high protein feed in about two weeks. What they leave behind becomes a rich organic fertiliser. Nothing is wasted.',
  livestock: [['Dried larvae and larvae meal', 'a local protein for poultry, pigs and fish that can replace part of the fishmeal and soya in feed.'], ['Frass fertiliser', 'an organic soil improver for vegetables, fruit trees and field crops, available through AgroEvolution agents.']],
  food: [['Cricket and grasshopper powder', 'a protein rich ingredient for flour, porridge and baking for food makers in Kenya and the region, produced by trained women and youth groups and processed to Kenyan edible insect standards.']],
  clean: 'Crickets, locusts and grasshoppers are among the insects that Leviticus 11:22 lists as clean to eat. Our larvae are produced for animal feed only.',
  allergy: 'People allergic to shellfish may also react to insect products.',
  grow: 'Women and youth groups can join our cricket outgrower network with a starter kit, training and a guaranteed buyer.',
};

export const agpFactory = {
  headline: 'A value addition factory for packed foods',
  lead: 'AgroEvolution Processing is building a value addition factory for low to high grade processing of packed foods. The same plant can clean and dry whole harvests, roast and grind nuts, seeds and coffee, and turn them into pastes, oils, extracts and flavour bases for food makers.',
  grades: [
    ['Low grade processing', 'cleaning, sorting, grading, drying and packing whole produce for wholesale, export and institutional buyers.'],
    ['Medium grade processing', 'roasting, shelling, grinding and milling into flours, grits, mixes and retail packs.'],
    ['High grade processing', 'pastes, oils, extracts and flavour bases for food and beverage manufacturers, and private label retail packs.'],
  ] as [string, string][],
  groupings: [
    { title: 'Roastery', best: 'Best for a processing facility or brand', text: 'A roastery is a facility dedicated to thermal roasting, shelling, grinding and packaging of nuts, seeds and coffee beans. Consumers associate the word with coffee, but industrial roasteries routinely process peanuts, cashews, macadamia and coffee on shared roasting, cooling and packaging lines.' },
    { title: 'Agri Commodities', best: 'Best for trade, business to business supply chains, and corporate naming', text: 'In international trade, agribusiness and industrial processing, macadamia, cashews, groundnuts and coffee are grouped together as agri commodities, or softs on commodity exchanges. They are high value, non perishable, dry agricultural raw materials processed for export and retail.' },
    { title: 'Botanicals', best: 'Best for food ingredient and flavour extraction manufacturing', text: 'When nuts and coffee are processed into pastes, oils, flours, extracts or flavour bases for food and beverage manufacturers, ingredient suppliers categorise them under botanicals.' },
    { title: 'Dry Goods', best: 'Best for warehousing, logistics, and facility zoning', text: 'In supply chain operations and food safety certification such as HACCP, all nuts and coffee beans fall into the single handling category of dry goods. They are shelf stable, low moisture crops processed without cold chain infrastructure.' },
  ],
  note: 'The factory is in development. Line capacities, grades and the products that will run on each line are confirmed with buyers and partners as the plant is equipped. Coffee roasting and nut processing each need their own licence in Kenya, under the Coffee Act 2026 and the nuts and oil crops regulations, and those lines start only once the licences are in place.',
};

export const agpValues = [
  ['Whole, wholesome food', 'plant based, minimally processed and low in refined sugar, in line with Genesis 1:29.'],
  ['What we will not make or sell', 'alcohol, tobacco, caffeinated drinks, or foods the Bible lists as unclean in Leviticus 11.'],
  ['Sabbath rest', 'we do not produce, trade or deliver from Friday sunset to Saturday sunset.'],
  ['Honest claims', 'we never sell food as medicine, and our labels say only what the evidence and the law allow.'],
  ['Care for creation', 'solar drying, zero waste, and fair treatment of every farmer, worker and supplier.'],
];

export const agpBuyers = {
  headline: 'A reliable Kenyan source for natural dried fruit and vegetable ingredients.',
  lead: 'We work with dried fruit packers, private label brands, importers, retailers and food manufacturers. Tell us what you need and we will match the cut, moisture, packing and schedule to your specification.',
  why: [['Traceable to the farm', 'every carton carries a batch code linked to farmer, location and harvest date.'], ['Natural', 'no added sugar, sulphites or preservatives in our core range.'], ['Trade ready', 'duty free access to the European Union, zero tariff access to China since 1 May 2026, and duty free access to the United States under AGOA, extended to 31 December 2028. Shipments to China also need the plant registered with Chinese customs, which we will complete before the first consignment.'], ['Run by operators', 'our leadership has run manufacturing plants and export supply chains across Africa for more than twenty years.']],
  steps: ['Request samples and specification sheets.', 'Agree specification, price, Incoterms and schedule.', 'Place a trial order from 500 kg, then move to container loads.', 'Receive pre shipment quality documents with every consignment.'],
};

export const agpFarmers = {
  headline: 'A fair market for every harvest.',
  lead: 'Too many Kenyan farmers watch good fruit rot because no buyer comes, or sell at whatever price the broker offers on the day. AgroEvolution has worked with farmers across Nyanza, Rift Valley and Western Kenya since 2024, supplying the inputs they need and linking their produce to markets. Our processing plant now gives that produce a home.',
  offer: [['A price agreed before harvest,', 'with a guaranteed minimum.'], ['Collection close to your farm', 'by our agents.'], ['Payment by mobile money within 7 days.', ''], ['Inputs now, repay in produce,', 'through AgroEvolution.'], ['Training', 'in harvesting, grading and handling for better prices.'], ['Village solar dryers', 'for women and youth groups who want to earn more by pre drying produce for us.']],
  who: 'Mango, banana, onion and tomato farmers and groups across Nyanza, Rift Valley and Western Kenya.',
  swahili: 'Mavuno yako yana thamani. Tunanunua kwa bei ya haki na tunalipa kupitia simu ndani ya siku saba.',
};

export const agpImpact = {
  headline: 'More value stays in Kenya.',
  lead: 'When Kenya exports raw produce, most of the value is added somewhere else. When we process at home, the jobs, skills and income stay here, and fruit that would have been lost feeds people instead.',
  goals: ['Buy from more than 1,000 farmers and groups every year.', 'Process about 2,000 tonnes of fresh produce a year that might otherwise be lost or undersold.', 'Recycle about 6,000 tonnes of organic waste a year into feed and fertiliser.', 'Supply about 300 tonnes of wholesome food a year to Kenyan families and institutions.', 'Create about 55 permanent and 200 seasonal and outgrower jobs, with women holding at least 60 percent of them.', 'Run on solar energy first, and send peels and stones to compost and animal feed partners.'],
  report: 'We report progress every quarter and will publish our results here.',
};

export const agpQuality = ['Food safety system built on HACCP principles from the first day of production.', 'Moisture, water activity and visual checks on every batch, recorded digitally.', 'Metal detection on every packing line.', 'Full traceability from farm to carton.', 'Working towards KEBS certification for local products, and international food safety certification and EU organic certification for export lines.'];

export const agpFunding = { amountUsd: 850_000, overlap: 'unconfirmed' } as const;

export const agpInvest = {
  headline: "Build Kenya's value addition story with us.",
  lead: `AgroEvolution Processing is the export manufacturing arm of AgroEvolution, a venture of Technophiles Conglomerate Africa. We are raising USD ${agpFunding.amountUsd.toLocaleString('en-US')}, as a phased project, prioritising grants, concessional debt and equipment finance. The first module must be fundable on its own; equity terms follow validated costs and offtake.`,
  why: ['The Founder’s existing offline farmer relationships provide a starting point for sourcing; processing supply contracts still need validation.', 'A tangible asset model with planned export revenue. Profitability remains a projection, not an achieved result.', 'Measurable impact on farm incomes, jobs for women and youth, and food loss.', 'Three revenue streams: export income in hard currency, a loyal home market for healthy foods, and a circular insect business.', 'Room to grow into avocado oil.'],
  also: 'We also welcome development partners, challenge funds, equipment suppliers and county governments who share our goals.',
};

export const agpContact = { email: 'perminus@technophilesafrica.com', phone: '+254 722 714 516', whatsapp: '254722714516', location: 'Nairobi, Kenya' };

export const agpFaq: [string, string][] = [
  ['Do you add sugar to your dried mango?', 'No. Our core range has no added sugar, sulphites or preservatives. If you need a sweetened or infused product for your brand, talk to us.'],
  ['Can I get samples?', 'Yes. Request samples through the buyers page and we will send them with specification sheets.'],
  ['What is your minimum order?', 'Trial orders start from 500 kg. Regular orders are shipped in container loads.'],
  ['Which markets can you ship to?', 'We are preparing to supply buyers in Kenya and across Africa, Europe, the Gulf and China. Kenya has duty free access to the European Union, zero tariff access to China since 1 May 2026, and duty free access to the United States under AGOA, extended to 31 December 2028. For China, dried fruit plants must also be registered with Chinese customs, and we will complete this before shipping there.'],
  ['Can you make private label products?', 'Yes. We can pack in your branding for retail, subject to agreed minimum volumes.'],
  ['How do farmers join?', 'Farmers and groups can register through the farmers page, by phone or WhatsApp, or through any AgroEvolution agent.'],
  ['Are your Healthy Living Foods vegetarian?', 'Yes. Every Healthy Living product is plant based, caffeine free and made without insect ingredients, in a room used only for that range.'],
  ['Why do you not deliver on Saturdays?', 'We keep the Sabbath as a day of rest from Friday sunset to Saturday sunset. Orders placed then are processed on Sunday.'],
];
