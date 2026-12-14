"use client";

import type { ReactNode } from "react";
import gsap from "gsap";
import { useScene } from "@/components/story/useScene";
import { cn } from "@/lib/utils";

/**
 * Scroll motion for /about. Everything here runs only under the `story:` media
 * (desktop, motion allowed) through useScene, which reverts every tween and
 * trigger on unmount or when the media stops matching. Elsewhere the markup is
 * simply static.
 */

/**
 * A photograph that drifts within its frame as it scrolls past — the frame
 * clips, the image inside (slightly oversized) moves against the scroll.
 */
export function Parallax({
  children,
  className,
  amount = 9,
}: {
  children: ReactNode;
  className?: string;
  /** Total travel, in percent of the image height. */
  amount?: number;
}) {
  const ref = useScene<HTMLDivElement>((root) => {
    const inner = root.querySelector("[data-parallax]");
    gsap.fromTo(
      inner,
      { yPercent: -amount / 2 },
      {
        yPercent: amount / 2,
        ease: "none",
        scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: true },
      },
    );
  });

  return (
    <div ref={ref} className={cn("overflow-hidden", className)}>
      <div data-parallax className="story:-inset-y-[8%] absolute inset-0">
        {children}
      </div>
    </div>
  );
}

/**
 * The hero: as it scrolls away the photograph sinks and settles, and the copy
 * lifts and fades, so the next section seems to slide over it.
 */
export function HeroMotion({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useScene<HTMLElement>((root) => {
    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: true },
    });
    tl.to(root.querySelector("[data-hero-image]"), { yPercent: 18, scale: 1.06 }, 0).to(
      root.querySelector("[data-hero-copy]"),
      { yPercent: -30, autoAlpha: 0 },
      0,
    );
  });

  return (
    <section ref={ref} aria-labelledby="about-title" className={className}>
      {children}
    </section>
  );
}

/**
 * Draws `[data-draw]` paths in step with scroll through the section, the way
 * a pen traces a route on a map: nothing at the top, the full line by the end.
 */
export function DrawOnScroll({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useScene<HTMLDivElement>((root) => {
    const paths = gsap.utils.toArray<SVGPathElement>("[data-draw]", root);
    for (const path of paths) {
      const length = path.getTotalLength();
      gsap.fromTo(
        path,
        { strokeDasharray: length, strokeDashoffset: length },
        {
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: { trigger: root, start: "top 75%", end: "bottom 60%", scrub: true },
        },
      );
    }
  });

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
