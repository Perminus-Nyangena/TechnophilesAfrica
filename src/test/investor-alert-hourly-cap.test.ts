import { PGlite } from '@electric-sql/pglite';
import { readFileSync } from 'node:fs';
import { beforeAll, beforeEach, afterAll, it, expect } from 'vitest';

let db: PGlite;
const owner = '11111111-1111-4111-8111-111111111111';
const other = '22222222-2222-4222-8222-222222222222';
const id = '33333333-3333-4333-8333-333333333333';
const secondId = '44444444-4444-4444-8444-444444444444';
const token = '55555555-5555-4555-8555-555555555555';
const migration = readFileSync('drizzle/migrations/0022_investor_alert_hourly_cap.sql', 'utf8');
const claim = async (who = owner, opportunity = id, preview = token) => (await db.query<{ result: { status: string; retry_after_seconds?: number } }>(
  'SELECT public.claim_investor_alert_campaign($1,$2,$3) AS result', [who, opportunity, preview]
)).rows[0].result;

beforeAll(async () => {
  db = new PGlite();
  await db.exec(`CREATE ROLE anon; CREATE ROLE authenticated; CREATE ROLE service_role;
    CREATE TABLE public.user_roles(user_id uuid, role text);
    INSERT INTO public.user_roles VALUES ('${owner}','owner'),('${other}','owner');
    CREATE TABLE public.investor_opportunities(id uuid PRIMARY KEY, preview_token uuid, preview_expires_at timestamptz, approved_at timestamptz);`);
  await db.exec(migration);
}, 30000);
beforeEach(async () => {
  await db.exec(`UPDATE public.investor_alert_send_gate SET last_started_at = NULL;
    DELETE FROM public.investor_opportunities;
    INSERT INTO public.investor_opportunities(id,preview_token,preview_expires_at) VALUES
      ('${id}','${token}',now()+interval '15 minutes'),('${secondId}','${token}',now()+interval '15 minutes');`);
});
afterAll(() => db.close());

it('allows one campaign and refuses the next across different owner accounts without consuming its preview', async () => {
  expect((await claim()).status).toBe('claimed');
  const next = await claim(other, secondId);
  expect(next.status).toBe('limited');
  expect(next.retry_after_seconds).toBeGreaterThan(3590);
  expect((await db.query(`SELECT preview_token FROM public.investor_opportunities WHERE id='${secondId}'`)).rows).toEqual([{ preview_token: token }]);
});
it('allows only one of simultaneous campaign claims', async () => {
  const results = await Promise.all([claim(), claim(other, secondId)]);
  expect(results.map(r => r.status).sort()).toEqual(['claimed','limited']);
});
it('uses a rolling hour, not a clock-hour reset', async () => {
  await db.exec("UPDATE public.investor_alert_send_gate SET last_started_at = clock_timestamp()-interval '59 minutes'");
  expect((await claim()).status).toBe('limited');
  await db.exec("UPDATE public.investor_alert_send_gate SET last_started_at = clock_timestamp()-interval '1 hour'");
  expect((await claim()).status).toBe('claimed');
});
it('does not consume the allowance for an invalid or expired preview', async () => {
  expect((await claim(owner, id, owner)).status).toBe('invalid_preview');
  await db.exec(`UPDATE public.investor_opportunities SET preview_expires_at=now()-interval '1 second' WHERE id='${id}'`);
  expect((await claim()).status).toBe('invalid_preview');
  expect((await claim(owner, secondId)).status).toBe('claimed');
});
it('refuses a non-owner and fails closed if the safeguard row is missing', async () => {
  expect((await claim(token)).status).toBe('forbidden');
  await db.exec('BEGIN; DELETE FROM public.investor_alert_send_gate');
  await expect(claim()).rejects.toThrow('safeguard unavailable');
  await db.exec('ROLLBACK');
});
it('denies visitors and signed-in users direct access to the safeguard', async () => {
  for (const role of ['anon','authenticated']) {
    await db.exec(`SET ROLE ${role}`);
    await expect(claim()).rejects.toThrow('permission denied');
    await expect(db.query('SELECT * FROM public.investor_alert_send_gate')).rejects.toThrow('permission denied');
    await db.exec('RESET ROLE');
  }
});
it('claims before delivery and never releases a slot after failed or uncertain sends', () => {
  const source = readFileSync('supabase/functions/investor-alerts/index.ts','utf8');
  expect(source.indexOf("db.rpc('claim_investor_alert_campaign'")).toBeLessThan(source.indexOf("fetch('https://connector-gateway"));
  expect(source).not.toContain("from('investor_alert_send_gate')");
  expect(source).toContain("claim?.status !== 'claimed'");
  expect(source).toContain("status: 429");
});