import type { Metadata } from "next";
import { courses, home } from "@/content/site";
import {
  HomeFaq,
  HomeIntro,
  HomeMentors,
  HomePlaybook,
  HomeProgrammes,
  HomeWhy,
  HomeSchools,
  homeFaqGroups,
} from "@/components/home/HomeSections";
import {
  JsonLd,
  courseListJsonLd,
  faqJsonLd,
  organizationJsonLd,
  pageJsonLd,
  websiteJsonLd,
} from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/metadata";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/site/Container";
import { HeroCanvas } from "@/components/three/HeroCanvas";
import { HeroHud } from "@/components/site/HeroHud";
import { GridLines } from "@/components/fx/Glow";
import { HashLink } from "@/components/scroll/HashLink";

/**
 * Homepage — Phase 0 placeholder.
 *
 * This is the static, server-rendered skeleton of the scroll story. Phase 1
 * mounts the fixed R3F canvas behind it and drives the six scenes from one GSAP
 * master timeline; the headline below stays exactly where it is, because the LCP
 * element must be server-rendered HTML text and not a canvas frame.
 */
export const metadata: Metadata = buildMetadata({
  seo: { ...home.seo, keywords: [...home.seo.keywords] },
  path: "/",
});

export default function HomePage() {
  const { scene1, scene2 } = home;

  return (
    <>
      <JsonLd
        data={pageJsonLd([
          organizationJsonLd(),
          websiteJsonLd(),
          courseListJsonLd(courses),
          faqJsonLd(homeFaqGroups().flatMap((g) => g.items)),
        ])}
      />
      {/* ------------------------------------------------ Scene 1: the hero */}
      <section className="relative isolate flex min-h-svh items-center overflow-hidden pt-24 pb-28 lg:pb-24">
        {/* Navy ground with a cool glow behind the portrait — the hero's own
            palette, matching the mockup; the rest of the site keeps its base. */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(55%_65%_at_72%_42%,rgba(37,99,235,0.24),transparent_72%),linear-gradient(180deg,#000E2B_0%,#000B22_100%)]"
        />
        <GridLines className="-z-10 opacity-70" />

        {/* The particle portrait, then the HUD. Both decorative, behind the copy. */}
        <HeroCanvas />
        <HeroHud />

        {/* Legibility floor: the portrait's dispersed edge drifts toward the
            copy, so the text column gets a guaranteed navy base under it. */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-0 bg-[linear-gradient(to_right,#000C26_0%,rgba(0,12,38,0.6)_55%,transparent_100%)] lg:bg-[linear-gradient(to_right,#000C26_22%,rgba(0,12,38,0.55)_42%,transparent_58%)]"
        />
        {/* Hand the navy back to the site's base colour below the fold. */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-24 bg-[linear-gradient(to_bottom,transparent,var(--color-ground))]"
        />

        <Container className="relative z-10">
          <p className="flex items-center gap-3 font-mono text-[0.6875rem] tracking-[0.24em] text-white/70">
            {scene1.badge}
            <span aria-hidden className="h-px w-12 bg-gradient-to-r from-white/50 to-transparent" />
          </p>

          <h1 className="font-display mt-5 max-w-[11ch] text-[clamp(2.75rem,6.9vw,5.5rem)] leading-[0.98] font-semibold tracking-[-0.03em] uppercase">
            {scene1.headline.before}
            <span className="text-gradient-brand">{scene1.headline.highlight}</span>
            {scene1.headline.after}
          </h1>

          <p className="mt-7 max-w-[28rem] text-[0.9375rem] leading-relaxed text-pretty text-white/75 sm:text-base">
            {scene1.sub}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            {/* TODO (Phase 1): primary CTA opens the lead modal. */}
            <ButtonLink href="/contact" size="lg">
              {scene1.primaryCta.label}
              <Arrow />
            </ButtonLink>
            <ButtonLink href={scene1.secondaryCta.href} variant="outline" size="lg">
              {scene1.secondaryCta.label}
              <Arrow />
            </ButtonLink>
          </div>

          <p className="mt-14 flex items-center gap-3 font-mono text-[0.6875rem] tracking-[0.24em] text-white/50 lg:hidden">
            <span aria-hidden className="h-px w-8 bg-white/30" />
            {scene1.tagline}
          </p>
        </Container>

        {/* Bottom row: the sign-off left, the scroll cue right. The cue stays
            clear of the floating WhatsApp/Call buttons in the corner. */}
        <Container className="absolute inset-x-0 bottom-8 z-10 hidden items-center justify-between lg:flex">
          <p className="flex items-center gap-3 font-mono text-[0.6875rem] tracking-[0.24em] text-white/50">
            <span aria-hidden className="h-px w-8 bg-white/30" />
            {scene1.tagline}
          </p>
          <HashLink
            href={`#${scene2.id}`}
            aria-label="Scroll to the next section"
            className="mr-20 grid h-11 w-11 place-items-center rounded-full border border-white/40 text-white/80 transition-colors hover:border-white hover:text-white"
          >
            <svg
              viewBox="0 0 16 16"
              aria-hidden
              className="h-4 w-4 fill-none stroke-current"
              strokeWidth="1.5"
            >
              <path d="M8 2v11M3.5 8.5 8 13l4.5-4.5" />
            </svg>
          </HashLink>
        </Container>
      </section>

      {/* ── Everything after Hero 1 ── */}
      {/* One layer above the site-wide dark vignette, which would smudge a light page. */}
      <div className="relative z-[21] bg-[#F5F5F2] text-[#171717]">
        <HomeIntro />
        <HomeProgrammes />
        <HomePlaybook />
        <HomeSchools />
        <HomeWhy />
        <HomeMentors />
        <HomeFaq />
      </div>
    </>
  );
}

/** Small right arrow for the hero CTAs, as in the mockup. */
function Arrow() {
  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden
      className="h-3.5 w-3.5 fill-none stroke-current"
      strokeWidth="1.6"
    >
      <path d="M3 8h9.5M8.5 4 12.5 8 8.5 12" />
    </svg>
  );
}
