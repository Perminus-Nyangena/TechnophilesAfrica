// Post build step: writes a readable, search friendly HTML file for each main route
// into dist, from the same approved data the app renders. Runs after `vite build`.
import { build } from 'esbuild';
import { mkdir, readFile, writeFile, rm } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const tmp = join(root, 'node_modules', '.prerender', 'entry.mjs');

await build({
  entryPoints: [join(root, 'scripts', 'prerender', 'entry.ts')],
  outfile: tmp,
  bundle: true,
  platform: 'node',
  format: 'esm',
  alias: { '@': join(root, 'src') },
  loader: { '.jpg': 'empty', '.jpeg': 'empty', '.png': 'empty', '.webp': 'empty', '.svg': 'empty', '.gif': 'empty', '.css': 'empty' },
  logLevel: 'error',
});

const { pages, renderHead, SITE } = await import(pathToFileURL(tmp).href);
const template = await readFile(join(dist, 'index.html'), 'utf8');
const list = pages();
for (const page of list) {
  if (!page.title || !page.description || !page.h1) console.warn(`Incomplete page data: ${page.path}`);
  const html = renderHead(template, page);
  const file = page.path === '/' ? join(dist, 'index.html') : join(dist, page.path.slice(1), 'index.html');
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, html);
}

// Keep every route in the sitemap and add any prerendered route it lacks.
const sitemapFile = join(dist, 'sitemap.xml');
let sitemap = await readFile(sitemapFile, 'utf8');
const missing = list.map(p => `${SITE}${p.path === '/' ? '/' : p.path}`).filter(u => !sitemap.includes(`<loc>${u}</loc>`));
if (missing.length) {
  sitemap = sitemap.replace('</urlset>', missing.map(u => `  <url><loc>${u}</loc><changefreq>weekly</changefreq><priority>0.7</priority></url>\n`).join('') + '</urlset>');
  await writeFile(sitemapFile, sitemap);
}
await rm(dirname(tmp), { recursive: true, force: true });
console.log(`Prerendered ${list.length} routes; added ${missing.length} sitemap entries.`);
