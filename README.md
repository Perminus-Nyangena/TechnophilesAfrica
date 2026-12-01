# Technophiles Conglomerate Africa — website

Source of [technophilesafrica.com](https://technophilesafrica.com), the public site of
Technophiles Conglomerate Africa. Founder: **Perminus Nyangena**.

Most of the group is being built. Technophiles Advisory is the only part already working
with clients. The site describes recorded demand and confirmed orders, not completed sales.

## What the site covers

Seven ventures:

| Venture | Area |
| --- | --- |
| AgroEvolution | Agriculture — all types of farming |
| Real Artisan | Export craft |
| EcoCircular | Circular economy |
| SheRise | Women's enterprise |
| HealthConnect | Digital health |
| Fin Clean Tech | Clean infrastructure |
| Prime Sustainable | Inclusive finance |

Three group arms:

| Arm | Area |
| --- | --- |
| Technophiles Advisory | Operator led advisory — operating since July 2024 |
| Fundi Africa Foundation | Producer skills and training |
| YouthRise | Independent youth arm |

The site also carries an investor area, an AI Advisor, enquiry forms, a seller listing
flow (`/sell`) with owner approval before listings become public, and a shop.

## Tech stack

- React 18 + Vite 5 + TypeScript 5
- Tailwind CSS v3 and shadcn/ui components
- Lovable Cloud (Supabase) for the database, authentication, storage and edge functions

## Running it locally

```sh
bun install       # or: npm install
bun run dev       # or: npm run dev
```

The site is served at the address Vite prints. Environment values for the backend live in
`.env` (`VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY`); these are publishable keys,
safe in a browser build.

## Layout

```text
src/
  assets/        logos, photographs and other bundled media
  components/    home page sections, owner inboxes, shared UI
  data/          approved site copy and venture facts
  lib/           shared helpers (contacts, payment rules, site directory)
  pages/         routed pages: group, arm, venture, Real Artisan, shop, sell, privacy
  test/          vitest checks that lock approved copy and rules
supabase/
  functions/     edge functions: enquiries, payments, product checks, alerts
  migrations/    database schema and access policies
drizzle/migrations/  SQL migrations applied to the database
```

## Tests

```sh
bun run test          # or: npx vitest run
```

The tests lock approved figures and wording — venture demand numbers, contact addresses,
payment rules and the site directory — so an edit that changes them fails loudly.

## Contact

- Investors: perminus@technophilesafrica.com
- All other enquiries: contact@technophilesafrica.com
- Phone / WhatsApp: +254 722 714 516

## Notes

- `roadmap.md` and `.lovable/` are internal working notes and are not part of this repository.
- `.env` is not committed; supply your own values when running locally.
