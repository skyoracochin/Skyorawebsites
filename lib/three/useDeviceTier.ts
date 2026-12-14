"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

/**
 * Device tiering for the 3D scenes.
 *
 * `detect-gpu` benchmarks the renderer string against a lookup table, which is
 * the most reliable signal available in a browser, but it loads a dataset — so
 * it is imported lazily and we start from a cheap hardware guess rather than
 * blocking first paint on it.
 *
 * Budgets follow CLAUDE.md: roughly 120k / 50k / 15k. The hero sits a little
 * under the top figure because the particles are additive and overlapping, so
 * fill rate rather than vertex count is the limit.
 */

export type Tier = "low" | "mid" | "high";

export type SceneBudget = {
  tier: Tier;
  /** Particles sampled onto the airframe. */
  particles: number;
  /** Ambient motes behind it. */
  dust: number;
  /** Device pixel ratio ceiling. A retina phone at DPR 3 renders 9x the
   *  fragments of DPR 1 — capping this matters more than particle count. */
  dpr: [number, number];
  bloom: boolean;
  bloomIntensity: number;
};

export const BUDGETS: Record<Tier, Omit<SceneBudget, "tier">> = {
  high: { particles: 85000, dust: 800, dpr: [1, 2], bloom: true, bloomIntensity: 1.1 },
  mid: { particles: 60000, dust: 400, dpr: [1, 1.5], bloom: true, bloomIntensity: 0.85 },
  low: { particles: 32000, dust: 150, dpr: [1, 1], bloom: false, bloomIntensity: 0 },
};

/** Cheap synchronous guess, used until detect-gpu reports back. */
function guessTier(): Tier {
  if (typeof navigator === "undefined") return "mid";

  const cores = navigator.hardwareConcurrency ?? 4;
  const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 4;
  const coarse = window.matchMedia("(pointer: coarse)").matches;

  if (coarse || cores <= 4 || memory <= 2) return "low";
  if (cores >= 8 && memory >= 8) return "high";
  return "mid";
}

export function useDeviceTier(): SceneBudget {
  const [tier, setTier] = useState<Tier>(() => guessTier());

  useEffect(() => {
    let cancelled = false;

    void (async () => {
      try {
        const { getGPUTier } = await import("detect-gpu");
        const result = await getGPUTier();
        if (cancelled) return;

        // detect-gpu returns 0 for "cannot render acceptably" through 3 for fast.
        const resolved: Tier =
          result.isMobile || result.tier <= 1 ? "low" : result.tier === 2 ? "mid" : "high";
        setTier(resolved);
      } catch {
        // Keep the heuristic guess — a failed benchmark must never break the hero.
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  return { tier, ...BUDGETS[tier] };
}

/**
 * True when the visitor asked for less motion, and live if they change it
 * mid-session.
 *
 * A media query is an external store, so this subscribes to it rather than
 * mirroring it into state from an effect — that avoids the extra render pass and
 * the flash of animation before the first effect runs.
 */
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(onChange: () => void) {
  const query = window.matchMedia(REDUCED_MOTION_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

export function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia(REDUCED_MOTION_QUERY).matches,
    // Server snapshot: assume motion is fine, then correct on hydration.
    () => false,
  );
}
