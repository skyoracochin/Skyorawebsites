"use client";

import gsap from "gsap";
import { aviationStory } from "@/content/site/aviationStory";
import { ChapterIndex, Label, StoryButton, StoryImage } from "./primitives";
import { SchoolLogo } from "@/components/site/SchoolLogo";
import { useScene } from "./useScene";

/**
 * Opening sequence: the hero, then chapter 01.
 *
 * On desktop the section pins and one scrubbed timeline carries it from the
 * full-bleed hero to the first split screen: the hero copy lifts away, the
 * photograph contracts from full bleed into the right-hand panel, and the
 * chapter copy arrives on the left. It is one image throughout, so the move
 * reads as the camera settling, not a cut to a new section.
 *
 * Everywhere else (phones, tablets, reduced motion) the same markup stacks:
 * a full-height hero, then the chapter copy beneath it.
 */
export function StoryHero() {
  const { hero, dream } = aviationStory;

  const ref = useScene<HTMLElement>((root) => {
    const frame = root.querySelector("[data-frame]");
    const photo = root.querySelector("[data-photo]");
    const shade = root.querySelector("[data-shade]");
    const heroCopy = root.querySelector("[data-hero-copy]");
    const cue = root.querySelector("[data-cue]");
    const dreamLines = root.querySelectorAll("[data-dream] [data-line]");

    // Start scale is set here, not with a Tailwind class: v4's scale-* writes the
    // CSS `scale` property, which would multiply with GSAP's transform.
    gsap.set(photo, { scale: 1.12 });
    gsap.set(dreamLines, { yPercent: 110, autoAlpha: 0 });

    gsap
      .timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: "+=115%",
          pin: true,
          scrub: 0.5,
        },
      })
      .to(cue, { autoAlpha: 0, duration: 0.15 }, 0)
      .to(heroCopy, { yPercent: -18, autoAlpha: 0, duration: 0.35, ease: "power1.in" }, 0)
      // Full bleed → right-hand panel, inset below the header.
      .to(
        frame,
        { clipPath: "inset(17% 5% 9% 51% round 4px)", duration: 0.65, ease: "power2.inOut" },
        0.1,
      )
      .to(photo, { scale: 1, duration: 0.65, ease: "power2.out" }, 0.1)
      .to(shade, { opacity: 0.15, duration: 0.5 }, 0.1)
      .to(
        dreamLines,
        { yPercent: 0, autoAlpha: 1, duration: 0.35, stagger: 0.06, ease: "power2.out" },
        0.5,
      )
      // A short hold at the end, so the chapter can be read before release.
      .to({}, { duration: 0.12 });
  });

  return (
    <section
      ref={ref}
      aria-labelledby="aviation-title"
      className="bg-ink story:h-svh story:overflow-hidden relative text-white"
    >
      {/* Hero frame. Full height on its own; on desktop, the whole section. */}
      <div className="story:absolute story:inset-0 story:h-auto story:min-h-0 relative h-svh min-h-[36rem]">
        <div
          data-frame
          className="absolute inset-0 overflow-hidden bg-[#0c1220] [clip-path:inset(0%_0%_0%_0%_round_0px)]"
        >
          <div data-photo className="absolute inset-0">
            <StoryImage image={hero.image} priority sizes="100vw" />
          </div>
          {/* Shade: weighted to the bottom-left, where the copy sits. */}
          <div
            data-shade
            aria-hidden
            className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(8,9,11,0.6)_0%,transparent_22%),linear-gradient(to_top,rgba(8,9,11,0.92)_0%,rgba(8,9,11,0.45)_42%,rgba(8,9,11,0.1)_70%),linear-gradient(to_right,rgba(8,9,11,0.55),transparent_60%)]"
          />
        </div>

        <div
          data-hero-copy
          className="relative z-10 mx-auto flex h-full w-full max-w-[90rem] flex-col justify-end px-5 pb-14 sm:px-10 sm:pb-20 lg:px-16 lg:pr-28"
        >
          <div className="flex items-center gap-4">
            <SchoolLogo
              school="aviation"
              variant="mark"
              decorative
              className="-my-3 h-20 sm:h-24"
              priority
            />
            <Label className="text-white/75">{hero.eyebrow}</Label>
          </div>
          <h1
            id="aviation-title"
            className="font-display mt-5 text-[clamp(3.25rem,10.5vw,10.5rem)] leading-[0.86] font-semibold tracking-[-0.045em] uppercase"
          >
            {hero.headline.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h1>
          <div className="mt-8 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <p className="max-w-md text-base leading-relaxed text-white/80 sm:text-lg">
              {hero.body}
            </p>
            <div className="flex flex-wrap gap-3">
              <StoryButton href={hero.primary.href}>{hero.primary.label}</StoryButton>
              <StoryButton href={hero.secondary.href} tone="light">
                {hero.secondary.label}
              </StoryButton>
            </div>
          </div>
        </div>

        <div
          data-cue
          aria-hidden
          className="story:flex absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-3"
        >
          <Label className="text-white/60">Scroll</Label>
          <span className="h-10 w-px bg-white/40" />
        </div>
      </div>

      {/* Chapter 01. Stacked below the hero; on desktop, the left half of the pin. */}
      <div
        data-dream
        className="story:absolute story:inset-y-0 story:left-0 story:flex story:w-[48%] story:flex-col story:justify-center story:py-0 story:pt-[72px] story:pl-16 relative mx-auto max-w-[90rem] px-5 py-20 sm:px-10 sm:py-28"
      >
        <div className="overflow-hidden">
          <div data-line className="text-story-bright">
            <ChapterIndex index={dream.index}>{dream.kicker}</ChapterIndex>
          </div>
        </div>
        <h2 className="font-display mt-6 text-[clamp(2.5rem,5.2vw,5.25rem)] leading-[0.9] font-semibold tracking-[-0.04em] uppercase">
          {dream.headline.map((line) => (
            <span key={line} className="block overflow-hidden">
              <span data-line className="block">
                {line}
              </span>
            </span>
          ))}
        </h2>
        <div className="overflow-hidden">
          <p data-line className="mt-7 max-w-lg text-base leading-relaxed text-white/70 sm:text-lg">
            {dream.body}
          </p>
        </div>
        <div className="overflow-hidden">
          <div data-line className="mt-8 flex items-center gap-3 border-t border-white/15 pt-5">
            <span aria-hidden className="bg-story h-1.5 w-1.5" />
            <Label className="text-white/60">{dream.certification}</Label>
          </div>
        </div>
      </div>
    </section>
  );
}
