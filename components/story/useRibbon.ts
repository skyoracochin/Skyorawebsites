"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * A 3D gallery driven by scroll: cards travel on a curved ribbon, then settle
 * into a grid.
 *
 * Tablet and up, motion allowed (the `stack:` variant): the `[data-stage]`
 * element pins under the header. Every `[data-card]`'s pose is a pure function
 * of scroll progress:
 *
 *  - ribbon: cards sit on the outside of a cylinder (x = R·sin θ,
 *    z = R·(cos θ − 1), turned by θ), and the ribbon travels as θ shifts;
 *  - arrangement: each card, a little after the one before, leaves the
 *    ribbon, swings toward or away from the viewer, and settles flat into a
 *    multi-row grid. A short last row is centred.
 *
 * Phones and reduced motion: nothing runs, and the markup's own layout shows.
 *
 * Optional parts inside the root: `[data-ribbon-head]` (the heading block; its
 * height sets where the grid starts) and `[data-hint]` (shown once the grid
 * has settled).
 */

export type RibbonOptions = {
  /** Width ÷ height of a card. */
  ratio: number;
  /** A card's width on the ribbon, as a share of the stage width. */
  widthFrac: number;
  /** Grid columns on tablet and on desktop. */
  cols: { md: number; lg: number };
  /** Space kept clear above the grid. Measured from `[data-ribbon-head]` when omitted. */
  top?: number;
  /** Fade and lift the heading block in as the stage arrives. */
  revealHead?: boolean;
};

const STACK_MEDIA = "(min-width: 48rem) and (prefers-reduced-motion: no-preference)";
/** Angle between neighbouring cards on the ribbon, in radians. */
const STEP = 0.34;
const BOTTOM = 36;

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const smooth = (a: number, b: number, v: number) => {
  const t = clamp01((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};

/** `options` must be a stable object (declare it at module level). */
export function useRibbon<T extends HTMLElement>(options: RibbonOptions) {
  const ref = useRef<T>(null);

  useLayoutEffect(() => {
    const root = ref.current;
    if (!root) return;
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia(root);

    mm.add(STACK_MEDIA, () => {
      const stage = root.querySelector<HTMLElement>("[data-stage]");
      const cards = gsap.utils.toArray<HTMLElement>("[data-card]", root);
      const hint = root.querySelector<HTMLElement>("[data-hint]");
      const head = root.querySelector<HTMLElement>("[data-ribbon-head]");
      if (!stage || cards.length === 0) return;
      const n = cards.length;
      const { ratio } = options;
      const header = () => document.querySelector("header")?.offsetHeight ?? 72;

      const state = { p: 0, enter: 0 };
      let w = 0;
      let h = 0;
      let R = 0;
      let cols = options.cols.lg;
      let cw = 0;
      let gap = 18;
      let stageH = 0;
      let top = options.top ?? 96;

      const measure = () => {
        const sw = stage.clientWidth;
        stageH = stage.clientHeight;
        if (options.top === undefined && head) top = head.offsetHeight + 30;
        const availH = stageH - top - BOTTOM;
        w = Math.min(470, Math.max(240, sw * options.widthFrac), availH * 0.9 * ratio);
        h = w / ratio;
        R = (w * 1.1) / STEP;
        cols = sw >= 1024 ? options.cols.lg : options.cols.md;
        const rows = Math.ceil(n / cols);
        gap = sw >= 1024 ? 18 : 12;
        const availW = Math.min(sw * 0.92, 1500);
        cw = Math.min(
          (availW - (cols - 1) * gap) / cols,
          ((availH - (rows - 1) * gap) / rows) * ratio,
        );
        gsap.set(cards, { width: w, xPercent: -50, yPercent: -50 });
      };

      const render = () => {
        const { p, enter } = state;
        const rows = Math.ceil(n / cols);
        const ch = cw / ratio;
        const offsetY = (top - BOTTOM) / 2;
        // The ribbon's centre travels from the second card to the second-last.
        const centre = lerp(1.5, n - 2.5, clamp01(p / 0.62));
        const e = ease(enter);

        cards.forEach((el, i) => {
          // Ribbon pose.
          const th = (i - centre) * STEP;
          const rx = Math.sin(th) * R;
          const rz = (Math.cos(th) - 1) * R;
          const ry =
            offsetY + Math.sin(th * 1.6 + p * 4) * h * 0.07 + (1 - e) * (stageH * 0.45 + i * 26);
          const visible = 1 - smooth(1.15, 1.5, Math.abs(th));

          // Grid pose.
          const col = i % cols;
          const row = Math.floor(i / cols);
          const inRow = row === rows - 1 ? n - row * cols : cols;
          const gx = (col - (inRow - 1) / 2) * (cw + gap);
          const gy = (row - (rows - 1) / 2) * (ch + gap) + offsetY;

          // Each card leaves the ribbon a little after the one before it.
          const t = ease(clamp01((p - 0.5 - i * 0.012) / 0.3));
          const swing = Math.sin(Math.PI * t);

          gsap.set(el, {
            x: lerp(rx, gx, t),
            y: lerp(ry, gy, t),
            z: lerp(rz, 0, t) + swing * (i % 2 ? 220 : -260),
            rotationY: lerp((th * 180) / Math.PI, 0, t),
            rotationX: swing * (i % 2 ? 12 : -12),
            rotationZ: lerp(Math.sin(th) * -3, 0, t),
            scale: lerp(1, cw / w, t),
            autoAlpha: lerp(visible, 1, t) * smooth(0, 0.35, enter),
          });
        });
        if (hint) gsap.set(hint, { autoAlpha: smooth(0.78, 0.9, p) });
        if (head && options.revealHead) {
          gsap.set(head, { autoAlpha: smooth(0.25, 0.8, enter), y: (1 - e) * 48 });
        }
      };

      measure();
      render();

      // The ribbon rises into place as the stage scrolls into view…
      const enterTrigger = ScrollTrigger.create({
        trigger: stage,
        start: "top bottom",
        end: () => `top top+=${header()}`,
        scrub: 0.6,
        onUpdate: (self) => {
          state.enter = self.progress;
          render();
        },
      });
      // …then the pinned stage hands scroll progress to every card.
      const pinTrigger = ScrollTrigger.create({
        trigger: stage,
        start: () => `top top+=${header()}`,
        end: () => `+=${window.innerHeight * 2.8}`,
        pin: true,
        scrub: 0.8,
        invalidateOnRefresh: true,
        onRefresh: () => {
          measure();
          render();
        },
        onUpdate: (self) => {
          state.p = self.progress;
          render();
        },
      });

      return () => {
        enterTrigger.kill();
        pinTrigger.kill();
        gsap.set(cards, { clearProps: "all" });
        if (hint) gsap.set(hint, { clearProps: "all" });
        if (head && options.revealHead) gsap.set(head, { clearProps: "all" });
      };
    });

    return () => mm.revert();
  }, [options]);

  return ref;
}
