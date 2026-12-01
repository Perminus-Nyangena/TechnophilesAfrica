import { PGlite } from '@electric-sql/pglite';
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

describe('owner-role query privacy', () => {
  it('hides another account owner status while preserving self checks and owner-only reads', async () => {
    const db = new PGlite();
    try {
      await db.exec(`
        CREATE ROLE authenticated; CREATE ROLE anon; CREATE ROLE service_role;
        CREATE SCHEMA auth;
        CREATE FUNCTION auth.uid() RETURNS uuid LANGUAGE sql AS $$ SELECT nullif(current_setting('test.uid', true), '')::uuid $$;
        CREATE FUNCTION auth.role() RETURNS text LANGUAGE sql AS $$ SELECT current_setting('test.role', true) $$;
        CREATE TYPE public.app_role AS ENUM ('owner');
        CREATE TABLE public.user_roles(user_id uuid, role public.app_role);
        INSERT INTO public.user_roles VALUES ('11111111-1111-4111-8111-111111111111', 'owner');
        CREATE FUNCTION public.is_owner() RETURNS boolean LANGUAGE sql SECURITY DEFINER AS $$ SELECT public.has_role(auth.uid(), 'owner') $$;
      `.replace(/CREATE FUNCTION public.is_owner\(\)[\s\S]*$/, ''));
      await db.exec(readFileSync('drizzle/migrations/0018_scope_owner_role_checks_to_caller.sql', 'utf8'));
      await db.exec(`CREATE FUNCTION public.is_owner() RETURNS boolean LANGUAGE sql SECURITY DEFINER SET search_path=public AS $$ SELECT public.has_role(auth.uid(), 'owner') $$;
        CREATE TABLE public.private_records(id int); INSERT INTO public.private_records VALUES (1);
        GRANT SELECT ON public.private_records TO authenticated; ALTER TABLE public.private_records ENABLE ROW LEVEL SECURITY;
        CREATE POLICY owner_read ON public.private_records FOR SELECT TO authenticated USING(public.is_owner());
        SET ROLE authenticated; SET test.role='authenticated'; SET test.uid='22222222-2222-4222-8222-222222222222';`);
      expect((await db.query<{ allowed: boolean }>(`SELECT public.has_role('11111111-1111-4111-8111-111111111111', 'owner') AS allowed`)).rows[0].allowed).toBe(false);
      expect((await db.query('SELECT * FROM public.private_records')).rows).toEqual([]);
      await db.exec(`SET test.uid='11111111-1111-4111-8111-111111111111';`);
      expect((await db.query<{ allowed: boolean }>('SELECT public.is_owner() AS allowed')).rows[0].allowed).toBe(true);
      expect((await db.query('SELECT * FROM public.private_records')).rows).toEqual([{ id: 1 }]);
    } finally { await db.close(); }
  }, 20000);
});