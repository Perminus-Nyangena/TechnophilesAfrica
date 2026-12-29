import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { publicPage, publicText } from '@/lib/public-pages';
import { realArtisanCatalogue } from '@/data/realArtisanCatalogue';

describe('Public prerender safety and completeness',()=>{
 it('resolves every listed public URL without private records',()=>{
  const xml=readFileSync('public/sitemap.xml','utf8');
  const paths=[...xml.matchAll(/<loc>https:\/\/technophilesafrica\.com([^<]*)<\/loc>/g)].map(m=>m[1]||'/');
  for(const path of paths){const page=publicPage(path);expect(page, path).not.toBeNull();expect(publicText(page!.content).length,path).toBeGreaterThan(0);}
 });
 it('omits active equity asks from pipeline snapshots',()=>{
  for(const slug of ['healthconnect','prime-sustainable','sherise']){
   const text=publicText(publicPage(`/${slug}/investors`)!.content).join(' ');
   expect(text).toContain('No active equity raise');expect(text).not.toContain('Pre seed equity');
  }
 });
 it('keeps private owner and receipt paths out of static output',()=>{
  expect(publicPage('/owner-access')).toBeNull();expect(publicPage('/payment/confirmation')).toBeNull();
 });
 it('includes all 24 supplied products on the Real Artisan and marketplace pages',()=>{
  const names=realArtisanCatalogue.flatMap(category=>category.products.map(product=>product.name));
  expect(names).toHaveLength(24);
  for(const path of ['/real-artisan','/real-artisan/crafts/jewellery','/shop']){
   const text=publicText(publicPage(path)!.content).join(' ');
   for(const name of names)expect(text,`${path}: ${name}`).toContain(name);
  }
 });
});
