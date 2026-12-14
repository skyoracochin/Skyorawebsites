# Skyora Group of Institutions — project guide

Rebuild of **skyoragroup.com** for Skyora Group of Institutions (Kochi, Kerala):
Aviation training (cabin crew, ground staff, airport ops, ticketing) and IT
training (data science, AI & ML, data analytics, full stack, Flutter).

It is two things at once, and both matter:

1. **An immersive, scroll-driven 3D experience** — a cinematic six-scene homepage,
   not a brochure site.
2. **A real product** — MongoDB backend, DB-driven SEO, and an admin dashboard
   with analytics, CMS, admissions, students, courses and users.

---

## Stack

| Layer         | Choice                                                                    |
| ------------- | ------------------------------------------------------------------------- |
| Framework     | Next.js 16 (App Router, Node runtime), React 19, TypeScript strict        |
| Styling       | Tailwind CSS v4 (`@theme` in `app/globals.css`) + CSS variables           |
| 3D            | three + @react-three/fiber + drei + @react-three/postprocessing           |
| Shaders       | Custom GLSL in `components/three/shaders/`                                |
| Animation     | GSAP + ScrollTrigger (+ SplitText, DrawSVG — all plugins free since 3.13) |
| Smooth scroll | Lenis, driven by the GSAP ticker                                          |
| State         | Zustand (`stores/`) — scroll progress and UI only                         |
| Database      | MongoDB Atlas + Mongoose 9                                                |
| Auth          | Auth.js v5 (`next-auth@5` beta), credentials + bcrypt, JWT, role-based    |
| Validation    | Zod 4, shared client/server (`lib/validators/`)                           |
| Forms         | React Hook Form + Zod resolver                                            |
| Admin UI      | shadcn/ui, TanStack Table, Recharts, TipTap                               |
| Media         | Cloudinary behind `lib/storage.ts`                                        |
| Email         | Resend behind `lib/mail.ts`                                               |
| Quality       | ESLint, Prettier, Vitest (`lib/**`), Playwright (key flows)               |

Backend logic lives in Route Handlers (`app/api/**`) and Server Actions. No
separate Express server. **All DB access goes in `lib/db/*`; business logic in
`lib/services/*`.**

---

## Design system — "Warm amber + teal on darkness"

Dark-first; there is no light theme. **Amber = Aviation and the human spark.
Teal = IT and intellect.** Particles blend between them.

The page background token is `--color-ground` (utility `bg-ground`), never
`--color-base`: Tailwind v4 would then make `text-base` set colour as well as
font size, which hides text. Avoid colour token names that match a font-size
key (`xs`, `sm`, `base`, `lg`, `xl`, …).

Tokens are declared once, in the `@theme` block of `app/globals.css`, and
mirrored as spec-named aliases (`--amber-400`, `--bg-void`, …) on `:root` for
GLSL uniforms and inline styles.

```
--bg-void   #040608    --amber-300 #FFD08A    --teal-300 #7FF3E1
--bg-base   #070B0F    --amber-400 #FFB547    --teal-400 #2DD4BF
--bg-raised #0D141A    --amber-600 #E07A1F    --teal-700 #0F766E
--line      #1B2730    --ember     #B4451A
--text      #F3ECE2    --text-muted #8B9AA6
--success   #34D399    --danger    #F87171
```

Tailwind's own `amber-*` and `teal-*` ramps are **cleared** (`--color-amber-*:
initial`) so the only amber and teal available are Skyora's three steps each.
Utilities: `bg-void`, `bg-ground`, `bg-raised`, `border-line`, `text-amber-400`,
`text-teal-300`, `text-muted`.

- **Type:** Clash Display (display, `font-display`), Satoshi (body, `font-sans`),
  JetBrains Mono (labels/stats, `font-mono`). Self-hosted variable woff2 from
  Fontshare — **never subset or convert them**, the ITF licence forbids it, and
  don't commit them to a public repo.
- Huge, tight, uppercase headlines are part of the brand. `CAREERS TAKE FLIGHT
AT SKYORA` stays.
- Grain + vignette overlays are global (`components/fx/Grain.tsx`). Glow should
  come from bloom in the canvas, not CSS box-shadows, wherever possible.
- Buttons are pills: primary = amber fill + dark text; secondary = teal outline
  (`components/ui/button.tsx`). Magnetic hover on primary CTAs, desktop only.
- Custom cursor (amber dot + trailing teal ring) on desktop; disabled on touch.
- `.label-mono` is the small uppercase mono kicker used throughout.

---

## The cinematic homepage — six scenes

One fixed full-screen `<Canvas>` behind the page, pinned. HTML text layers
scroll over it. A **single GSAP master timeline** driven by ScrollTrigger
(scrub, synced to Lenis) moves camera, uniforms and scene state.

| #   | Scene          | What happens                                                                                                                                                                   |
| --- | -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1   | **Keyhole**    | Amber line-art keyhole draws itself (DrawSVG) while assets preload; real `useProgress` percentage in mono. First scroll scales the mask ~1 → 40 and the camera passes through. |
| 2   | **Brain**      | Particle brain (15k/50k/120k by device tier) in dark volumetric fog. Amber left hemisphere → teal right, curl-noise drift, synapse pulses, pointer repulsion, bloom.           |
| 3   | **Two worlds** | Camera orbits; the brain separates into hemispheres that drift apart — amber left with the AVIATION panel, teal right with the IT panel.                                       |
| 4   | **Seeds**      | Brain dissolves; particles morph (`mix(position, aTargetB, uProgress)`) into glowing seeds that drift up and land as HTML stat counters, plus a hiring-partner marquee.        |
| 5   | **Book**       | Seeds stream into a 3D book; scroll opens the cover and turns pages. Spreads: Courses → Mentorship → Certifications → Placements. Mobile falls back to a swipeable card stack. |
| 6   | **Crest**      | Particles re-form the Skyora crest (sampled from the logo's alpha); rotating headline words; Book Free Call + Apply Now; then the footer.                                      |

**Rules that are not negotiable:**

- All headline text is **real HTML**, never canvas text — SEO and screen readers.
- The hero `<h1>` is **server-rendered**, so LCP is HTML text. The canvas is
  lazy-loaded with `next/dynamic` + `ssr: false`.
- One `useScrollStore` (Zustand) holds scroll progress and scene index; the R3F
  scene reads from it, so React does **no per-frame state updates**.
- Clean up every ScrollTrigger and GSAP context on unmount (`useGSAP` /
  `gsap.context`).
- Inner pages use a **lighter ambient particle field** — a few thousand drifting
  points, no brain.

---

## Performance, accessibility, device tiers

Detect with `detect-gpu` plus a `hardwareConcurrency` / `deviceMemory` heuristic:

| Tier         | Particles | Postprocessing | DPR     |
| ------------ | --------- | -------------- | ------- |
| High         | ~120k     | Bloom          | up to 2 |
| Mid          | ~50k      | light Bloom    | 1.5     |
| Low / mobile | ~15k      | none           | 1       |

- `prefers-reduced-motion`: **no scroll-scrubbed 3D at all** — static lit posters
  per scene with simple fades. Lenis is never constructed. All content stays
  reachable.
- No WebGL → poster images.
- Pause rendering when the tab is hidden or the canvas is off-screen
  (`frameloop="demand"` where possible).
- **Targets: Lighthouse mobile ≥85 performance, ≥95 a11y, 100 SEO, 100 best
  practices. CLS < 0.05.**
- WCAG 2.2 AA: amber focus rings, keyboard-operable modals and menus, aria
  labels on icon buttons, skip-to-content link (already in `app/layout.tsx`).
- Images via `next/image`, AVIF/WebP, blur placeholders.

---

## SEO

- Every page and CMS document carries an `seo` sub-document
  (`title, description, keywords, ogImage, canonical, noindex`), read by
  `generateMetadata()` with fallbacks to `SiteSettings.defaultSeo`.
- Dynamic OG images per course/post via `next/og`, in brand style.
- JSON-LD, server-rendered, built in `lib/seo/`:
  `EducationalOrganization` + `LocalBusiness` (site/home), `Course` (course
  pages, with `provider`/`hasCourseInstance`), `FAQPage`, `BreadcrumbList`,
  `Article`, `Event`, `WebSite`+`SearchAction`.
- `app/sitemap.ts` from the DB with `lastModified`; `app/robots.ts` allows all
  except `/admin` and `/api`. **The new site must not block crawlers** — the old
  one did.
- **NAP is one source of truth.** `content/site/site.ts` now, `SiteSettings`
  from Phase 3. Footer, contact page and JSON-LD all read it — never retype an
  address or phone number anywhere.
- `/locations/kochi` with locally specific copy (Cochin International Airport,
  Infopark/Kakkanad), map embed, directions, GBP link. Admin can add more
  location pages, with duplicate-content warnings.
- 301 every legacy URL — the map is in `content/migration/_redirects.json`.
- One `<h1>` per page, semantic heading order, `hreflang="en-IN"`, geo meta.

---

## Content layer

Phase 0–2 read copy from `content/site/*` and import **only** from
`@/content/site` (the barrel). Phase 3 replaces those exports with async
accessors over MongoDB — components must not know the difference.

```
content/site/site.ts     NAP, socials, nav, stat counters  (→ SiteSettings)
content/site/home.ts     the six scenes' copy              (→ Page key "home")
content/site/courses.ts  the nine courses                  (→ Course)
content/site/people.ts   mentors, testimonials, placements, certifications
content/migration/       raw scrape output — machine-written, do not hand-edit
content/TODO.md          every gap that needs the client's answer
```

**Never invent facts about Skyora.** Use a literal `TODO:` string and add a row
to `content/TODO.md`. This applies especially to numbers, hiring partners,
awards and mentor names.

---

## Data model (Mongoose, `lib/db/models/`)

All documents get `createdAt`/`updatedAt`; soft delete (`deletedAt`) where
sensible; index slugs and anything queried.

Phase 0 registers **Course**, **Page**, **SiteSettings**. Phase 3 adds:
**User** (role: superadmin | admin | counsellor | editor), **Lead**,
**Admission** (`SKY-2026-0001`), **Student** (fee plan, mock interviews,
certificates, placement), **Post**, **Testimonial / Mentor / Achievement /
Placement / HiringPartner / Certification / FAQ / Event / LocationPage**,
**Media** (alt text required), **Redirect**, **AnalyticsEvent** (TTL ~400 days,
cookie-less session hash), **AuditLog**.

`Page` is the CMS page builder: a `key` plus ordered `sections[{type, data,
order, visible}]`. The homepage's six scenes are six sections typed
`scene-keyhole`, `scene-mind`, `scene-two-worlds`, `scene-seeds`, `scene-book`,
`scene-crest`, so staff edit the scroll-story copy without code. Section `data`
is `Mixed` in Mongoose and validated on write by the matching Zod schema.

---

## Conventions

- **`cacheComponents` is enabled.** Anything non-deterministic in render
  (`new Date()`, `Math.random()`, DB reads) must sit inside a `"use cache"`
  boundary with a `cacheLife(...)`, or behind a dynamic access + Suspense. See
  `CopyrightYear` in `components/site/Footer.tsx` for the pattern. This is what
  makes the Phase 3 `revalidateTag` story precise — don't disable it to dodge an
  error.
- **Role checks go on every server action and route handler**, not only in the
  admin UI.
- **DTO mappers** — never return a raw Mongoose document to the client, and
  never expose `passwordHash`.
- **Every admin mutation writes an AuditLog entry.**
- Zod-validate every input. Sanitise rich text on render (DOMPurify).
  Rate-limit public POSTs; honeypot field on every public form.
- Uploads go to storage only, checked by MIME type and size — never into the repo.
- Prefer small, reviewable commits. Run `npm run lint` and `npm run typecheck`
  before a phase ends.
- When a visual effect is hard (book page bending, logo particle morph): build a
  simple working version first, then improve. **Never leave a scene broken.**
- Ask before adding a paid service or a heavy dependency not already listed here.

---

## Project structure

```
app/
  (site)/            public pages; layout adds Lenis + nav + footer + floating contacts
  (site)/page.tsx    cinematic homepage
  admin/             dashboard, own layout (no 3D, no grain, fast and dense)
  api/               route handlers (leads, admissions, analytics, uploads, auth)
  sitemap.ts  robots.ts  opengraph-image.tsx
components/
  three/             Brain, Particles, Seeds, Book, Keyhole, LogoParticles, Effects, Scene
  three/shaders/     *.vert / *.frag
  scroll/            Lenis provider, per-scene ScrollTrigger timelines
  ui/                shadcn + primitives (button, …)
  site/              Navbar, Footer, Logo, Container, FloatingContacts, LeadModal
  fx/                Grain, Vignette
  admin/             tables, kanban, charts, editors
lib/
  db/{connect,models}  services/  validators/  auth/  seo/  analytics/  storage.ts  mail.ts  utils.ts  fonts.ts
stores/              zustand (scroll, ui)
scripts/             migrate/scrape-old-site.ts, seed.ts
content/             site/ (typed copy), migration/ (raw scrape), TODO.md
```

---

## Commands

```bash
npm run dev         # dev server (works with no MONGODB_URI)
npm run build       # production build — also emits the generated route types
npm run typecheck   # tsc --noEmit  (needs one build first for LayoutProps etc.)
npm run lint
npm run format
npm run test        # vitest, lib/**
npm run scrape      # re-run the legacy-site extraction (-- --no-images, -- --max N)
npm run seed        # upsert content/site/* into MongoDB; skips without MONGODB_URI
npm run hero:portrait  # rebuild public/hero/portrait.webp from assets/hero/ (or pass a clean face image)
```

---

## Phase checklist

- [x] **Phase 0 — Setup and content migration.** Scaffold, tooling, design
      tokens, fonts, layout shell, DB connection, `.env.example`, `CLAUDE.md`;
      legacy site scraped (13 pages, 11 images) and rewritten into
      `content/site/*`; `content/TODO.md` written.
- [ ] **Phase 1 — Cinematic homepage.** All six scenes, master scroll timeline,
      preloader, custom cursor, lead modal, device tiers, reduced-motion and
      no-WebGL fallbacks. 60fps on a mid-range laptop; usable on mid-range
      Android. Report Lighthouse. **Stop for look-and-feel feedback.**
- [ ] **Phase 2 — All public pages + SEO.** Every route, course pages, blog,
      `/locations/kochi`, contact + admissions forms, full JSON-LD, 301s, OG
      images, analytics events. Lighthouse SEO 100; JSON-LD validated.
- [ ] **Phase 3 — Backend + admin dashboard.** All models, auth + roles, every
      admin module, CMS wired to every public page including the homepage
      scenes, on-demand revalidation, seeds, audit log, security hardening.
- [ ] **Phase 4 — Polish and handover.** Playwright flows, themed 404/error
      pages, loading states, final perf pass, README + "how to edit content"
      guide for non-technical staff.

**Work in phases. Stop at the end of each one**, summarise what was built, list
what's needed from the client, and wait for approval before starting the next.
