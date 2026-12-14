# Skyora Group of Institutions — website

Aviation and IT training in Kochi, Kerala. An immersive, scroll-driven 3D site
with a MongoDB-backed CMS, DB-driven SEO, and an admin dashboard.

**Status: Phase 0 complete** (scaffold, design system, layout shell, legacy
content migrated). The cinematic homepage lands in Phase 1 — see
[CLAUDE.md](CLAUDE.md) for the full spec and phase plan.

---

## Getting started

```bash
npm install
npx playwright install chromium   # only needed to re-run the legacy scrape
cp .env.example .env.local        # fill in what you have; dev works without a DB
npm run dev                       # http://localhost:3000
```

Node 20.11+ is required (developed on 22.17).

### Environment variables

`.env.example` lists every key with the phase that needs it. Nothing is required
to run `npm run dev` today. Useful ones now:

| Variable                                           | Purpose                                                                                     |
| -------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`                             | Canonical origin; drives canonicals, OG tags, sitemap                                       |
| `NEXT_PUBLIC_PHONE`, `NEXT_PUBLIC_WHATSAPP_NUMBER` | Floating contact buttons                                                                    |
| `MONGODB_URI`                                      | Atlas connection string. Without it the app still runs; `npm run seed` skips with a message |
| `LEGACY_SITE_URL`                                  | Origin the scraper reads (`https://www.skyoragroup.com`)                                    |

Generate `AUTH_SECRET` with `npx auth secret` when you reach Phase 3.

---

## Commands

| Command                     | What it does                                                                                                      |
| --------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| `npm run dev`               | Dev server (Turbopack)                                                                                            |
| `npm run build`             | Production build. Also emits the generated route types, so **run it once before `typecheck` on a clean checkout** |
| `npm run typecheck`         | `tsc --noEmit`                                                                                                    |
| `npm run lint` / `lint:fix` | ESLint                                                                                                            |
| `npm run format`            | Prettier                                                                                                          |
| `npm run test`              | Vitest (`lib/**`)                                                                                                 |
| `npm run scrape`            | Re-run the legacy-site extraction. `-- --no-images` to skip downloads, `-- --max 10` to cap pages                 |
| `npm run seed`              | Upsert `content/site/*` into MongoDB. Idempotent; never deletes CMS-created documents                             |

---

## How content works today

All site copy lives in typed modules under `content/site/` and is imported from
the barrel `@/content/site`:

| File         | Holds                                                                     |
| ------------ | ------------------------------------------------------------------------- |
| `site.ts`    | Name, address, phone, WhatsApp, email, socials, navigation, stat counters |
| `home.ts`    | Copy for the six homepage scenes                                          |
| `courses.ts` | The eleven courses — syllabi, durations, outcomes, FAQs, per-course SEO   |
| `people.ts`  | Mentors, testimonials, placement records, certifications, achievements    |

In **Phase 3** these exports become async accessors that read from MongoDB, and
staff edit everything from `/admin` instead. Components import from the barrel
only, so that swap touches one file.

**The address and phone number appear in exactly one place** (`site.ts`) because
local SEO depends on them matching byte-for-byte across the footer, the contact
page and the structured data. Don't retype them.

### Legacy content

`content/migration/` holds the raw extraction from the outgoing site — 13 pages
of structured JSON, 11 images, a harvest of contact details and stats, the old →
new URL map for 301s, and `_summary.md`. It is machine-written output: treat it
as a record, not as something to hand-edit.

**[`content/TODO.md`](content/TODO.md) is the list of things only you can
answer** — 27 items, from the missing PIN code to which placement figure is
actually true. Nothing has been invented to paper over a gap.

---

## Project layout

See the structure section of [CLAUDE.md](CLAUDE.md). Short version: public pages
in `app/(site)/`, admin in `app/admin/`, 3D in `components/three/`, all database
access in `lib/db/`, business logic in `lib/services/`.

---

## Notes for developers

- **`cacheComponents` is on** (Next 16). Anything non-deterministic in render —
  `new Date()`, `Math.random()`, a DB read — needs a `"use cache"` boundary with
  a `cacheLife(...)`, or a dynamic access behind Suspense. `CopyrightYear` in
  `components/site/Footer.tsx` is the reference pattern.
- **Fonts.** Clash Display and Satoshi are self-hosted variable woff2 from
  Fontshare, under the ITF Free Font Licence (`public/fonts/LICENSE-*.txt`).
  Self-hosting is permitted; **subsetting and format conversion are not**. The
  licence also forbids redistributing the files through a public repository — if
  this repo is ever made public, delete the `.woff2` files and have each
  developer download them from [fontshare.com](https://www.fontshare.com).
- **Tailwind's `amber-*` and `teal-*` ramps are deliberately cleared**, so the
  only amber and teal available are the brand's three steps each. If a shade you
  expect is missing, that is why.
- Dev-only advisory: `npm audit` reports a moderate minimatch issue reachable
  only through `eslint-config-next`'s TypeScript plugin. Fixing it would mean
  downgrading to `eslint-config-next@15`; it does not ship to production.
