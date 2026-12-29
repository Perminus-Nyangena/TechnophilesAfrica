import { PGlite } from '@electric-sql/pglite';
import { readFileSync } from 'node:fs';
import ts from 'typescript';
import { z } from 'zod';
import { afterAll, beforeAll, beforeEach, expect, it, vi } from 'vitest';

let db: PGlite;
const slug = 'partners-2027';
const claim = async () => (await db.query('SELECT * FROM public.claim_scheduled_social_post($1)', [slug])).rows;
beforeAll(async () => {
  db = new PGlite();
  await db.exec('CREATE ROLE anon; CREATE ROLE authenticated; CREATE ROLE service_role;');
  await db.exec(readFileSync('drizzle/migrations/0023_scheduled_social_posts.sql', 'utf8'));
}, 30000);
beforeEach(() => db.exec("UPDATE public.scheduled_social_posts SET status='scheduled'"));
afterAll(() => db.close());

it('is approved for Tuesday 5 January 2027, 8 to 9 in the morning in Nairobi', async () => {
  const { rows } = await db.query(`SELECT to_char(publish_after AT TIME ZONE 'Africa/Nairobi','YYYY-MM-DD HH24:MI') a,
    to_char(publish_before AT TIME ZONE 'Africa/Nairobi','YYYY-MM-DD HH24:MI') b FROM public.scheduled_social_posts`);
  expect(rows).toEqual([{ a: '2027-01-05 08:00', b: '2027-01-05 09:00' }]);
});
it('can be taken once, and only inside its window', async () => {
  await db.exec("UPDATE public.scheduled_social_posts SET publish_after=now()+interval '1 hour', publish_before=now()+interval '2 hours'");
  expect(await claim()).toHaveLength(0);
  await db.exec("UPDATE public.scheduled_social_posts SET publish_after=now()-interval '2 hours', publish_before=now()-interval '1 hour'");
  expect(await claim()).toHaveLength(0);
  await db.exec("UPDATE public.scheduled_social_posts SET publish_before=now()+interval '1 hour'");
  expect(await claim()).toHaveLength(1);
  expect(await claim()).toHaveLength(0);
});

function setup({ sub = 'owner', claimed = true, post = new Response('{"id":"urn:li:share:1"}', { status: 201 }) as Response | Error, denied = false } = {}) {
  let handler!: (r: Request) => Promise<Response>;
  const updates: Record<string, unknown>[] = [];
  const query = {
    select: () => query, eq: () => query, maybeSingle: async () => ({ data: { author_id: 'owner', status: 'scheduled' } }),
    update: (v: Record<string, unknown>) => { updates.push(v); return query; },
    then: (resolve: (v: unknown) => unknown) => Promise.resolve({}).then(resolve),
  };
  const rpc = vi.fn().mockResolvedValue({ data: claimed ? [{ author_id: 'owner', content: 'Approved text' }] : [] });
  const fetch = vi.fn(async (url: string, _init?: RequestInit) => {
    if (url.endsWith('/userinfo')) return new Response(JSON.stringify({ sub }));
    if (post instanceof Error) throw post;
    return post;
  });
  const source = ts.transpile(readFileSync('supabase/functions/scheduled-social-post/index.ts', 'utf8').replace(/^import .*;\n/gm, ''), { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.None });
  new Function('Deno', 'createClient', 'z', 'authenticateCronRequest', 'fetch', 'console', source)(
    { env: { get: () => 'configured' }, serve: (fn: typeof handler) => { handler = fn; } },
    () => ({ from: () => query, rpc }), z, () => denied ? new Response('Unauthorized', { status: 401 }) : null, fetch, { log() {}, error() {} });
  const posts = () => fetch.mock.calls.filter(([url]) => url.endsWith('/ugcPosts'));
  return { updates, posts, call: (body: object = { slug }) => handler(new Request('https://example.invalid', { method: 'POST', body: JSON.stringify(body) })) };
}
it('publishes the saved text and records it', async () => {
  const h = setup();
  expect((await h.call()).status).toBe(200);
  expect(h.posts()).toHaveLength(1);
  expect(h.posts()[0][1]?.body).toContain('Approved text');
  expect(h.updates).toEqual([{ status: 'published', external_id: 'urn:li:share:1' }]);
});
it('posts nothing for a stranger, another profile, a check, or when not due', async () => {
  for (const [options, body] of [[{ denied: true }, { slug }], [{ sub: 'someone' }, { slug }], [{}, { slug, check: true }], [{ claimed: false }, { slug }]] as const) {
    const h = setup(options);
    await h.call(body);
    expect(h.posts()).toHaveLength(0);
  }
});
it('retries only a definite refusal, never an unknown outcome', async () => {
  for (const [post, status] of [[new Response('no', { status: 429 }), 'scheduled'], [new Response('?', { status: 503 }), 'uncertain'], [new Error('timeout'), 'uncertain']] as const) {
    const h = setup({ post });
    await h.call();
    expect(h.updates[0].status).toBe(status);
  }
});
