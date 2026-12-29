import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { publicPage, publicText } from '../src/lib/public-pages';
const MAX_PRERENDER_PAGES=1000;
const args=process.argv.slice(2);const output=args[0]??'dist';
const root=resolve(output);const source=await readFile(resolve(root,'index.html'),'utf8');
const sitemap=await readFile('public/sitemap.xml','utf8');
const paths=[...new Set([...sitemap.matchAll(/<loc>https:\/\/technophilesafrica\.com([^<]*)<\/loc>/g)].map(m=>m[1]||'/'))];
if(paths.length>MAX_PRERENDER_PAGES)throw new Error('Public prerender route cap exceeded');
const escape=(text:string)=>text.replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]!));
let count=0;
for(const path of paths){
 const page=publicPage(path);if(!page)throw new Error(`Missing public page content: ${path}`);
 const url=`https://technophilesafrica.com${path}`;
 const title=page.title.replace(/\s*[—–|]\s*/g,': ');
 const paragraphs=publicText(page.content).map(text=>`<p>${escape(text)}</p>`).join('\n');
 const nav='<nav aria-label="Public website"><a href="/">Technophiles</a> · <a href="/portfolio">Portfolio</a> · <a href="/investors">Investors</a> · <a href="/advisory">Advisory</a></nav>';
 const body=`<main style="max-width:72rem;margin:0 auto;padding:2rem;color:hsl(var(--foreground));background:hsl(var(--background));font-family:system-ui;line-height:1.7">${nav}<h1>${escape(title)}</h1>${paragraphs}<p>Contact: <a href="mailto:contact@technophilesafrica.com">contact@technophilesafrica.com</a> · +254 722 714 516</p></main>`;
 let html=source.replace(/<title>[\s\S]*?<\/title>/,`<title>${escape(title)}</title>`).replace(/<meta name="description"[^>]*>/,`<meta name="description" content="${escape(page.description)}">`);
 for(const [property,value] of [['og:title',title],['og:description',page.description],['og:url',url]])html=html.replace(new RegExp(`<meta property="${property}"[^>]*>`),`<meta property="${property}" content="${escape(value)}">`);
 html=html.replace(/<div id="root">[\s\S]*?<\/div>/,`<div id="root">${body}</div>`);
 const schema={'@context':'https://schema.org','@type':'Organization',name:page.organisation??'Technophiles Conglomerate Africa',url};
 html=html.replace('</head>',`<link data-rh="true" rel="canonical" href="${url}"/><script type="application/ld+json">${JSON.stringify(schema).replace(/</g,'\\u003c')}</script></head>`);
 const filename=resolve(root,path.slice(1),'index.html');if(!filename.startsWith(root+'/'))throw new Error('Invalid public output path');await mkdir(dirname(filename),{recursive:true});await writeFile(filename,html);count++;
}
console.log(`Prerendered ${count} public routes. No private app data was queried.`);
