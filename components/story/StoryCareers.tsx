"use client";

import gsap from "gsap";
import type { ReactNode } from "react";
import type { AviationImageKey } from "@/content/site/aviationImages";
import { ChapterIndex, Label, StoryImage } from "./primitives";
import { useScene } from "./useScene";

/**
 * Career opportunities: one full-bleed photograph, a large headline and the
 * roles our aviation courses train for.
 *
 * Not pinned — after three pinned chapters the page should breathe and scroll
 * normally. On desktop the photograph settles in scale as the section passes
 * and the headline lines rise in once as it enters.
 *
 * `roles` comes from the courses' own career outcomes, so this list can never
 * claim a role no course trains for.
 */
export type CareersData = {
  index: string;
  kicker: string;
  headline: string[];
  body: string;
  employersLabel: string;
  employers: string[];
  /** Photograph behind the section; omit to use `backdrop` instead. */
  image?: AviationImageKey;
};

export function StoryCareers({
  careers,
  roles,
  backdrop,
}: {
  careers: CareersData;
  roles: string[];
  /** A drawn background, for pages without photography. */
  backdrop?: ReactNode;
}) {
  const ref = useScene<HTMLElement>((root) => {
    const media = root.querySelector("[data-media]");
    const lines = root.querySelectorAll("[data-line]");

    gsap.fromTo(
      media,
      { scale: 1.15 },
      {
        scale: 1,
        ease: "none",
        scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: true },
      },
    );
    gsap.from(lines, {
      yPercent: 105,
      duration: 1,
      stagger: 0.09,
      ease: "power3.out",
      scrollTrigger: { trigger: root, start: "top 65%", toggleActions: "play none none reverse" },
    });
  });

  return (
    <section
      ref={ref}
      id="careers"
      aria-labelledby="careers-title"
      className="bg-ink story:scroll-mt-[116px] relative isolate scroll-mt-[108px] overflow-hidden text-white"
    >
      <div data-media className="absolute inset-0 -z-10 bg-[#0c1220]">
        {careers.image ? <StoryImage image={careers.image} sizes="100vw" /> : backdrop}
      </div>
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgba(8,9,11,0.94)_0%,rgba(8,9,11,0.6)_50%,rgba(8,9,11,0.35)_100%)]"
      />

      <div className="mx-auto flex max-w-[90rem] flex-col justify-end px-5 py-24 sm:px-10 lg:min-h-svh lg:px-16 lg:py-28">
        <div className="text-story-bright">
          <ChapterIndex index={careers.index}>{careers.kicker}</ChapterIndex>
        </div>
        <h2
          id="careers-title"
          className="font-display mt-6 text-[clamp(2.75rem,8vw,8.5rem)] leading-[0.86] font-semibold tracking-[-0.045em] uppercase"
        >
          {careers.headline.map((line) => (
            <span key={line} className="block overflow-hidden pb-[0.05em]">
              <span data-line className="block">
                {line}
              </span>
            </span>
          ))}
        </h2>
        <p className="mt-8 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
          {careers.body}
        </p>

        <div className="mt-14 grid grid-cols-1 gap-10 border-t border-white/15 pt-10 lg:grid-cols-[1fr_auto] lg:gap-20">
          <div>
            <Label className="text-white/55">Roles our courses train for</Label>
            <ul className="mt-5 grid grid-cols-1 gap-x-10 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
              {roles.map((role) => (
                <li key={role} className="flex items-baseline gap-3 text-[0.9375rem] text-white/90">
                  <span aria-hidden className="bg-story h-1 w-1 shrink-0 translate-y-[-0.2em]" />
                  {role}
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:max-w-xs">
            <Label className="text-white/55">{careers.employersLabel}</Label>
            <p className="mt-5 text-[0.9375rem] leading-relaxed text-white/80">
              {careers.employers.join(" · ")}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
