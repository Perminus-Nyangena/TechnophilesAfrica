import { institutionalPages, portfolio, evidence, homeTitle, homeLead, advisoryLine, whyWeWin, currentFocus, milestoneRound, investorClosing, getPortfolio } from '@/data/institutional';
import { getVentureRaiseShort } from '@/lib/fundraising';
import { ventures } from '@/data/ventures';
import { raPlatform } from '@/data/realArtisanPlatform';
import * as artisan from '@/data/realArtisan';
import { realArtisanCatalogue } from '@/data/realArtisanCatalogue';
import { advisory, foundation, youthrise } from '@/data/groupSites';
import * as processing from '@/data/agroevolution-processing';
export type PublicPage = { title: string; description: string; content: unknown; organisation?: string };
export function publicPage(path: string): PublicPage | null {
 const parts=path.split('/').filter(Boolean);const [root,sub,leaf]=parts;
 const institution=institutionalPages[root==='group'?'group-structure':root];
 if(!root)return {title:homeTitle,description:homeLead,content:[homeLead,advisoryLine,currentFocus.rows,evidence,whyWeWin,portfolio,institutionalPages['group-structure'].blocks],organisation:'Technophiles Conglomerate Africa'};
 if(institution)return {title:institution.title,description:institution.description,content:[institution.lead,institution.blocks,root==='portfolio'?portfolio:root==='impact'?evidence:root==='investors'?[milestoneRound,portfolio,investorClosing]:[]],organisation:'Technophiles Conglomerate Africa'};
 if(root==='shop')return {title:'Buyer preview',description:'Planned collections and approved seller listings, not live checkout.',content:['Explore planned collections and approved seller listings. This website catalogue is a buyer preview, not a live checkout. Selling entity and settlement arrangements must be confirmed before purchasing.',realArtisanCatalogue],organisation:'Technophiles Conglomerate Africa'};
 if(root==='sell')return {title:'Submit a product for review',description:'Seller products require team approval before appearing publicly.',content:['Sign in to submit a product. Only approved listings appear to visitors.']};
 if(root==='privacy')return {title:'Privacy notice',description:'Your choices about enquiries, analytics and advertising.',content:['Enquiry details are stored to respond to your request. Payment records confirm and reconcile payments. Advertising tags and enquiry conversion events stay off until advertising is accepted. Every visitor chooses analytics and advertising separately. Contact contact@technophilesafrica.com or +254 722 714 516.']};
 if(root==='agroevolution'&&sub==='processing'){
  const key=leaf??'';const meta=processing.agpMeta[key];if(!meta)return null;
  const contentByPage:Record<string,unknown>={'':processing.agpHome,'export-products':processing.agpProducts,'value-addition-factory':processing.agpFactory,'healthy-living-foods':processing.agpHealthy,'insect-protein':processing.agpInsect,'values':processing.agpValues,'buyers':processing.agpBuyers,'farmers':processing.agpFarmers,'impact':processing.agpImpact,'quality':processing.agpQuality,'invest':[processing.agpInvest, 'USD 850,000 separately scoped project finance planning reference'],'contact':processing.agpContact};
  return {title:meta[0],description:meta[1],content:[contentByPage[key],'In development. Processing funding remains separately scoped.'],organisation:'AgroEvolution Processing'};
 }
 if(root==='real-artisan'){
  const page=sub==='crafts'&&leaf?artisan.departments.find(d=>d.slug===leaf):sub==='investors'?raPlatform.investors:({crafts:artisan.craftsPage,buyers:artisan.buyersPage,artisans:artisan.artisansPage,impact:artisan.impactPage,enquire:artisan.enquirePage} as Record<string,unknown>)[sub]??artisan.homePage;
  return {title:(page as {headline?:string;title?:string}).headline??(page as {title?:string}).title??'Real Artisan',description:artisan.homePage.seoDescription,content:leaf==='jewellery'||!sub?[page,realArtisanCatalogue]:page,organisation:'Real Artisan'};
 }
 if(root==='advisory'||root==='fundi-africa-foundation'||root==='youthrise'){
  const site=root==='advisory'?advisory:root==='youthrise'?youthrise:foundation;
  const practice=root==='advisory'&&sub==='practices'&&leaf?advisory.practices.find(p=>p.slug===leaf):undefined;
  const programme=root==='fundi-africa-foundation'&&sub==='programmes'&&leaf?foundation.programmes.find(p=>p.slug===leaf):undefined;
  const content=practice??programme??(sub==='practices'?advisory.practices:sub==='focus-areas'?youthrise.focusAreas:site);
  return {title:practice?.headline??programme?.name??site.hero.title,description:site.seo.description,content,organisation:site.name};
 }
 const venture=ventures.find(v=>v.slug===root);if(!venture)return null;
 let title=venture.home.title;let content:unknown=venture.home;let description=venture.seo.description;
 if(sub==='solutions'){
  if(leaf){const offering=venture.offerings.find(o=>o.slug===leaf);if(!offering)return null;title=offering.headline;description=offering.tagline;content=offering;}
  else{title=venture.home.offeringsTitle;content=[venture.home.offeringsText,venture.offerings];}
 }else if(sub==='impact'){title=venture.impact.title;content=venture.impact;}
 else if(sub==='get-involved'){title=venture.involve.title;content=[venture.involve.lead,venture.involve.types,venture.involve.consent];}
 else if(sub==='market'){title='AgroEvolution Market';content=[venture.home.focus,'A planned market, not an available stock list.'];}
 else if(sub==='investors'){
  const entry=getPortfolio(root);title=entry?.tier==='Pipeline'?'Pipeline: evidence before equity':'For investors';
  content=entry?.tier==='Pipeline'?[entry.model,entry.gate,'No active equity raise is shown for this pipeline venture.',root==='ecocircular'?`The ${venture.investors.ask} venture planning reference and separately scoped USD ${venture.investors.programme?.totalUsd.toLocaleString('en-US')} electronic waste programme are not combined. Programme funding and producer responsibility services come first; any equity raise is gated by leadership and a paying client.`:null,root==='ecocircular'?venture.investors.programme?.useOfFunds.map(row=>`${row.title}: USD ${row.amountUsd.toLocaleString('en-US')}`):[]]:[venture.investors.ask,venture.investors];
 }
 return {title,description,content,organisation:venture.name};
}
/** Only supplied public copy is eligible for static output. Never query app records here. */
export function publicText(value: unknown): string[] {
 if(typeof value==='string')return /^(https?:|\/|#)/.test(value)?[]:[value];
 if(Array.isArray(value))return value.flatMap(publicText);
 if(!value||typeof value!=='object')return [];
 return Object.entries(value).filter(([key])=>!['slug','theme','logo','seo','to','href','url','image','image_path','phone','whatsapp','id','number','preSeed','ask','askText','equityUsd','catalyticUsd','totalUsd'].includes(key)).flatMap(([,item])=>publicText(item));
}
