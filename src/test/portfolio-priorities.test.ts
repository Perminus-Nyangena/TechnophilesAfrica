import { describe, expect, it } from 'vitest';
import { activeRaiseSlugs, portfolio, getPortfolio } from '@/data/institutional';

describe('Owner approved portfolio priorities',()=>{
 it('shows active raises for Real Artisan and AgroEvolution only',()=>{expect(activeRaiseSlugs).toEqual(['real-artisan','agroevolution']);});
 it('keeps all seven ventures in the portfolio',()=>{expect(portfolio.map(v=>v.slug).sort()).toEqual(['agroevolution','ecocircular','fin-clean-tech','healthconnect','prime-sustainable','real-artisan','sherise']);});
 it.each(['ecocircular','healthconnect','prime-sustainable','sherise'])('holds %s behind a pipeline gate',slug=>{expect(getPortfolio(slug)?.tier).toBe('Pipeline');});
 it('uses project finance for Fin Clean Tech',()=>{expect(getPortfolio('fin-clean-tech')?.tier).toBe('Project finance');});
});

import { evidence, milestoneRound, currentFocus, institutionalPages, investorClosing, homeTitle, whyWeWin } from '@/data/institutional';
import { raPlatform } from '@/data/realArtisanPlatform';

describe('Investor and market readiness messaging',()=>{
 const publicCopy=JSON.stringify([portfolio.map(({logo,to,slug,...copy})=>copy),evidence,milestoneRound,currentFocus.rows,Object.values(institutionalPages),investorClosing,homeTitle,whyWeWin]);
 it('gives every venture a role, status gate, capital type, proof and one action',()=>{
  for(const v of portfolio)for(const field of [v.role,v.problem,v.model,v.gate,v.capital,v.proof,v.cta,v.leader])expect(field,v.slug).toBeTruthy();
  expect(getPortfolio('real-artisan')?.role).toBe('Lead venture');
  expect(getPortfolio('agroevolution')?.role).toBe('Conditional second path');
 });
 it('labels every proof figure with its source and audit status',()=>{
  for(const item of evidence)expect(item.source,item.title).toMatch(/December 2026/);
  expect(evidence[0].value).toBe('586');expect(evidence[0].text).toContain('not fulfilled sales');
 });
 it('presents the milestone round with eight fields and the approved Real Artisan amount, never as closed',()=>{
  expect(milestoneRound.fields).toHaveLength(8);
  expect(milestoneRound.fields[0].text).toContain(raPlatform.investors.ask);
  expect(milestoneRound.fields[0].text).toContain('not yet secured');
 });
 it('avoids claims the plan rules out and keeps the house style',()=>{
  expect(publicCopy).not.toMatch(/7x|9x|near zero|digital wallet is live|customers served|\$427/i);
  expect(publicCopy).not.toMatch(/[a-z][-–—][a-z]| [-–—] /i);
 });
});
