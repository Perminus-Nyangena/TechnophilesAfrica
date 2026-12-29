import { PGlite } from "@electric-sql/pglite";
import { readFileSync } from "node:fs";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

const alice = "11111111-1111-4111-8111-111111111111";
const bob = "22222222-2222-4222-8222-222222222222";
const aliceEmail = "alice@example.com";
const bobEmail = "bob@example.com";

let db: PGlite;

async function as(uid: string | null, email: string | null, sql: string) {
  await db.exec(`RESET ROLE; SET test.uid = '${uid ?? ""}'; SET test.email = '${email ?? ""}'; SET ROLE ${uid ? "authenticated" : "anon"};`);
  try {
    return (await db.query<Record<string, unknown>>(sql)).rows;
  } finally {
    await db.exec("RESET ROLE");
  }
}

const insert = (uid: string, accountEmail: string | null, storedEmail: string) =>
  as(uid, accountEmail, `INSERT INTO public.investor_interests(user_id, name, email, sectors, alerts_consent) VALUES ('${uid}', 'Ann Test', '${storedEmail}', ARRAY['health'], true)`);

beforeAll(async () => {
  db = new PGlite();
  await db.exec(`
    CREATE ROLE authenticated; CREATE ROLE anon; CREATE ROLE service_role; CREATE SCHEMA auth;
    GRANT USAGE ON SCHEMA auth TO anon, authenticated;
    CREATE FUNCTION auth.uid() RETURNS uuid LANGUAGE sql AS $$ SELECT nullif(current_setting('test.uid', true), '')::uuid $$;
    CREATE FUNCTION auth.jwt() RETURNS jsonb LANGUAGE sql AS $$ SELECT jsonb_build_object('email', current_setting('test.email', true)) $$;
    CREATE FUNCTION public.is_owner() RETURNS boolean LANGUAGE sql AS $$ SELECT false $$;
  `);
  for (const file of ["0014_investor_sector_interests", "0021_bind_investor_interest_email_to_account"]) {
    await db.exec(readFileSync(`drizzle/migrations/${file}.sql`, "utf8"));
  }
}, 30000);

afterAll(() => db.close());

describe("investor alert preferences", () => {
  it("save when the stored address is the signed-in account's own", async () => {
    await insert(alice, aliceEmail, aliceEmail);
    expect(await as(alice, aliceEmail, "SELECT email FROM public.investor_interests")).toEqual([{ email: aliceEmail }]);
  });

  it("refuse to store another person's address", async () => {
    await expect(insert(bob, bobEmail, aliceEmail)).rejects.toThrow("row-level security");
    expect(await as(bob, bobEmail, "SELECT email FROM public.investor_interests")).toEqual([]);
  });

  it("refuse to move saved preferences to another address", async () => {
    await expect(as(alice, aliceEmail, `UPDATE public.investor_interests SET email = '${bobEmail}'`)).rejects.toThrow("row-level security");
    expect(await as(alice, aliceEmail, "SELECT email FROM public.investor_interests")).toEqual([{ email: aliceEmail }]);
  });

  it("refuse an account with no email address on file", async () => {
    await expect(insert(bob, null, bobEmail)).rejects.toThrow("row-level security");
  });
});
