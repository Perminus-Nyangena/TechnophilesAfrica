// Builds readable HTML for the main routes from the same approved data the site renders,
// so search engines, investor databases and AI research tools can read each page without
// running JavaScript. React replaces this content when the app starts.
import { groupPage as g, founderBio, groupContact, advisory, foundation, youthrise } from '@/data/groupSites';
import { ventures, ventureShared } from '@/data/ventures';
import { homePage as raHome } from '@/data/realArtisan';
import { raPlatform } from '@/data/realArtisanPlatform';
import { agpMeta, agpHome } from '@/data/agroevolution-processing';
import {
  nowRaising, nowRaisingTotalUsd, projectFinanceRaises, pipelineVentures, formatFundingShort, formatFundingUsd,
  processingRaise, raiseConditions, pipelineGate, getRaiseStage, raiseStageLabels, getVentureRaiseLabel,
} from '@/lib/fundraising';

export const SITE = 'https://technophilesafrica.com';

export type Block = { h?: string; p?: string[]; list?: string[]; links?: { to: string; label: string }[] };
export type Page = { path: string; title: string; description: string; h1: string; blocks: Block[]; jsonLd?: object[] };

const esc = (t: string | undefined) => String(t ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const organisation = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${SITE}/#organization`,
  name: 'Technophiles Conglomerate Africa',
  url: SITE,
  logo: `${SITE}/favicon.png`,
  email: groupContact.email,
  telephone: groupContact.phone,
  founder: { '@type': 'Person', name: groupContact.founder, jobTitle: 'Founder' },
  address: { '@type': 'PostalAddress', addressLocality: 'Nairobi', addressCountry: 'KE' },
  description: 'Kenyan holding company and venture studio building operator led companies for farmers, artisans and households across Africa.',
};

const ventureLd = (name: string, path: string, description: string) => ({
  '@context': 'https://schema.org', '@type': 'Organization', name, url: `${SITE}${path}`, description,
  parentOrganization: { '@id': `${SITE}/#organization` },
});

const contactBlock: Block = { h: 'Contact', p: [`${groupContact.founder}, Founder. Email ${groupContact.email}. Phone and WhatsApp ${groupContact.phone}. ${groupContact.city}.`] };

const raiseBlocks: Block[] = [
  { h: `Now raising: ${formatFundingShort(nowRaisingTotalUsd)} across two companies`, list: nowRaising.map(r => `${r.name}: ${formatFundingShort(r.amountUsd)} pre seed. ${raiseConditions[r.slug]}`), links: nowRaising.map(r => ({ to: `/${r.slug}/investors`, label: `${r.name} for investors` })) },
  { h: 'Project and asset finance', list: [`AgroEvolution Processing: ${formatFundingUsd(processingRaise.amountUsd)}, phased so the first module is fundable alone, through grants, concessional debt and asset finance.`, ...projectFinanceRaises.map(r => `${r.name}: ${formatFundingShort(r.amountUsd)}. ${raiseConditions[r.slug]}`)] },
  { h: 'Pipeline, not raising', p: [`${pipelineVentures.map(v => v.name).join(', ')}. ${pipelineGate}`] },
];

const structureBlock: Block = { h: g.structure.title, p: [g.structure.text], list: g.structure.layers.map(l => `${l.layer}: ${l.entity}. ${l.role} Capital: ${l.capital}.`) };

export function pages(): Page[] {
  const out: Page[] = [];
  const home: Page = {
    path: '/',
    title: "Technophiles Conglomerate Africa | Operator built companies for Africa's producers",
    description: 'Kenyan holding company and venture studio. Real Artisan and AgroEvolution are raising now; Processing and Fin Clean Tech use project finance; four ventures stay in a gated pipeline. Technophiles Advisory has operated since July 2024.',
    h1: "Operator built companies for Africa's producers",
    blocks: [
      { p: ['Technophiles Conglomerate Africa builds and backs companies that connect farmers, artisans and households across Africa to markets, finance and clean infrastructure. We start with supply chains, quality and export compliance, and use technology where it makes those work better.'] },
      { h: 'Evidence today', list: ['586 artisan customers with confirmed materials orders awaiting financing (demand, not sales).', 'More than 200 repeat farmer customers in the Founder\u2019s offline input trade since July 2024.', 'Technophiles Advisory has earned fee income since July 2024.'] },
      ...raiseBlocks,
      structureBlock,
      { h: 'Founder', p: [`${groupContact.founder}, Founder, Technophiles Conglomerate Africa.`], list: founderBio },
      contactBlock,
      { links: [{ to: '/group', label: 'The group' }, { to: '/advisory', label: 'Technophiles Advisory' }, ...ventures.map(v => ({ to: `/${v.slug}`, label: v.name })), { to: '/real-artisan', label: 'Real Artisan' }, { to: '/agroevolution/processing', label: 'AgroEvolution Processing' }] },
    ],
    jsonLd: [organisation],
  };
  out.push(home);

  out.push({
    path: '/group', title: g.seo.title, description: g.seo.description, h1: g.structure.title,
    blocks: [
      structureBlock,
      { list: g.structure.ownership.map(c => `${c.title}: ${c.text}`) },
      { h: g.governance.title, p: [g.governance.text], list: [...g.governance.items, ...g.governance.gates].map(c => `${c.title}: ${c.text}`) },
      { h: g.evidence.title, p: [g.evidence.text], list: g.evidence.items.map(c => `${c.title}: ${c.text}`) },
      { h: g.ventures.title, p: [g.ventures.text], list: g.ventures.items.map(v => `${v.name}: ${v.does}. ${v.preSeed}.`) },
      ...raiseBlocks,
      { h: g.team.title, p: [g.team.founderTitle], list: founderBio },
      contactBlock,
    ],
    jsonLd: [organisation],
  });

  out.push({
    path: '/advisory', title: advisory.seo.title, description: advisory.seo.description, h1: advisory.hero.title,
    blocks: [{ p: [advisory.hero.lead, advisory.hero.status] }, { h: advisory.practicesIntro.title, list: advisory.practices.map(p => `${p.name}: ${p.summary}`), links: advisory.practices.map(p => ({ to: `/advisory/practices/${p.slug}`, label: p.name })) }, contactBlock],
    jsonLd: [organisation, { ...ventureLd(advisory.name, '/advisory', advisory.seo.description), '@type': 'ProfessionalService' }],
  });
  for (const p of advisory.practices) out.push({
    path: `/advisory/practices/${p.slug}`, title: `${p.name} | ${advisory.name}`, description: p.summary, h1: p.headline,
    blocks: [{ p: p.intro }, { h: 'What we do', list: p.services }, { h: 'Grounded in', list: p.grounding }, contactBlock],
  });

  for (const v of ventures) {
    const stage = getRaiseStage(v.slug);
    out.push({
      path: `/${v.slug}`, title: v.seo.title, description: v.seo.description, h1: v.home.title,
      blocks: [{ p: [v.home.lead, v.home.status] }, { h: 'Capital stage', p: [`${raiseStageLabels[stage]}. ${stage === 'pipeline' ? pipelineGate : raiseConditions[v.slug] ?? ''}`] }, { links: [{ to: `/${v.slug}/investors`, label: 'For investors' }, { to: '/group#structure', label: 'How the group is structured' }] }, contactBlock],
      jsonLd: [organisation, ventureLd(v.name, `/${v.slug}`, v.seo.description)],
    });
    const labels = { ...ventureShared.investorLabels, ...v.investors.labels };
    out.push({
      path: `/${v.slug}/investors`, title: `${labels.title} | ${v.name}`, description: `${v.name}: ${getVentureRaiseLabel(v.slug)}. ${labels.lead}`, h1: `${v.name}: ${labels.title}`,
      blocks: [{ p: stage === 'pipeline' ? [] : [labels.lead, v.investors.askText] }, { h: raiseStageLabels[stage], p: [stage === 'pipeline' ? `${v.name} is not raising today. ${pipelineGate}` : raiseConditions[v.slug] ?? ''] }, contactBlock],
    });
  }

  out.push({
    path: '/real-artisan', title: raHome.seoTitle, description: raHome.seoDescription, h1: raHome.title,
    blocks: [{ p: [raHome.lead, raHome.status] }, { h: 'Capital stage', p: [`${raiseStageLabels['now-raising']}. ${raiseConditions['real-artisan']}`] }, { links: [{ to: '/real-artisan/investors', label: 'For investors' }, { to: '/real-artisan/crafts', label: 'Crafts' }] }, contactBlock],
    jsonLd: [organisation, ventureLd('Real Artisan', '/real-artisan', raHome.seoDescription)],
  });
  out.push({
    path: '/real-artisan/investors', title: raPlatform.investors.seoTitle, description: raPlatform.investors.seoDescription, h1: raPlatform.investors.title,
    blocks: [{ p: [raPlatform.investors.lead] }, { h: raiseStageLabels['now-raising'], p: [raiseConditions['real-artisan']] }, contactBlock],
  });

  out.push({
    path: '/agroevolution/processing', title: agpMeta[''][0], description: agpMeta[''][1], h1: String((agpHome as { title?: string }).title ?? 'AgroEvolution Processing'),
    blocks: [{ p: [agpMeta[''][1]] }, { h: 'Capital stage', p: [`Project and asset finance: ${formatFundingUsd(processingRaise.amountUsd)}, phased so the first module is fundable alone.`] }, contactBlock],
  });

  out.push({ path: '/fundi-africa-foundation', title: foundation.seo.title, description: foundation.seo.description, h1: foundation.name, blocks: [{ p: [foundation.seo.description] }, contactBlock] });
  out.push({ path: '/youthrise', title: youthrise.seo.title, description: youthrise.seo.description, h1: youthrise.name, blocks: [{ p: [youthrise.seo.description] }, contactBlock] });
  return out;
}

export function renderBody(p: Page): string {
  const parts = [`<main style="max-width:860px;margin:0 auto;padding:96px 20px;font-family:system-ui,sans-serif;line-height:1.6">`, `<h1>${esc(p.h1)}</h1>`];
  for (const b of p.blocks) {
    if (b.h) parts.push(`<h2>${esc(b.h)}</h2>`);
    for (const t of b.p ?? []) if (t) parts.push(`<p>${esc(t)}</p>`);
    if (b.list?.length) parts.push(`<ul>${b.list.map(t => `<li>${esc(t)}</li>`).join('')}</ul>`);
    if (b.links?.length) parts.push(`<p>${b.links.map(l => `<a href="${esc(l.to)}">${esc(l.label)}</a>`).join(' | ')}</p>`);
  }
  parts.push('</main>');
  return parts.join('');
}

export function renderHead(template: string, p: Page): string {
  const url = `${SITE}${p.path === '/' ? '/' : p.path}`;
  const t = esc(p.title), d = esc(p.description);
  let html = template
    .replace(/<title>[^<]*<\/title>/, `<title>${t}</title>`)
    .replace(/<meta name="description"[^>]*>/, `<meta name="description" content="${d}">`)
    .replace(/<meta property="og:title"[^>]*>/, `<meta property="og:title" content="${t}">`)
    .replace(/<meta name="twitter:title"[^>]*>/, `<meta name="twitter:title" content="${t}">`)
    .replace(/<meta property="og:description"[^>]*>/, `<meta property="og:description" content="${d}">`)
    .replace(/<meta name="twitter:description"[^>]*>/, `<meta name="twitter:description" content="${d}">`)
    .replace(/<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${url}" />`)
    .replace(/<meta property="og:url"[^>]*>/, `<meta property="og:url" content="${url}" />`);
  const ld = (p.jsonLd ?? [organisation]).map(o => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`).join('');
  html = html.replace('</head>', `${ld}</head>`);
  return html.replace('<div id="root"></div>', `<div id="root">${renderBody(p)}</div>`);
}
