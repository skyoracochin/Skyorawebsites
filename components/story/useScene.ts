"use client";

import { useEffect, useLayoutEffect, useRef, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Same condition as the `story:` Tailwind variant in globals.css: desktop, and
 * the visitor has not asked for reduced motion. Pinning and scrubbed timelines
 * only ever run under it; the CSS gives every other case a stacked layout, so
 * nothing on the page depends on an animation having run.
 */
export const STORY_MEDIA = "(min-width: 1024px) and (prefers-reduced-motion: no-preference)";

/** Height of the global header (72px) plus the aviation control bar (44px) on desktop. */
export const PIN_OFFSET = 116;

const useIsomorphicLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/**
 * Builds a section's scroll animation inside a scoped `gsap.matchMedia`.
 *
 * Scoping means selectors in `build` only match inside the section, and
 * `revert()` on unmount — or when the media query stops matching, e.g. a
 * window resized below 1024px — kills every tween and ScrollTrigger the
 * section made and restores the inline styles it touched. That is the whole
 * cleanup story: no section keeps a manual list of triggers. Anything GSAP
 * does not own (data attributes set from `onUpdate`) is undone by the function
 * `build` may return.
 */
export function useScene<T extends HTMLElement>(
  build: (root: T) => void | (() => void),
): RefObject<T | null> {
  const ref = useRef<T | null>(null);
  const buildRef = useRef(build);

  useIsomorphicLayoutEffect(() => {
    buildRef.current = build;
  });

  useIsomorphicLayoutEffect(() => {
    const root = ref.current;
    if (!root) return;

    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia(root);
    mm.add(STORY_MEDIA, () => buildRef.current(root));

    return () => mm.revert();
  }, []);

  return ref;
}
