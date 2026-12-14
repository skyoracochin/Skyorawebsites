import { home, stats } from "@/content/site";

/**
 * Technical overlay around the hero portrait, as in the mockup: crosshair
 * markers on the grid, the signature top-right, the placement figure at
 * mid-height on the right.
 *
 * The figure comes from `stats` — the same value the placements and about
 * pages show — so nothing here is invented for decoration.
 *
 * Decorative and hidden from assistive technology; the stat is announced
 * properly in the numbers section further down the page.
 */

/** Crosshair positions, in % of the hero box. Chosen to sit on grid lines. */
const CROSSHAIRS: [left: number, top: number][] = [
  [24, 11],
  [43, 21],
  [74, 9],
  [95, 36],
  [86, 52],
  [52, 74],
];

export function HeroHud() {
  const placed = stats.find((s) => s.key === "placed") ?? stats[0];
  const { signature } = home.scene1;

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 z-[5]">
      {CROSSHAIRS.map(([left, top]) => (
        <span
          key={`${left}-${top}`}
          className="absolute hidden h-5 w-5 -translate-x-1/2 -translate-y-1/2 lg:block"
          style={{ left: `${left}%`, top: `${top}%` }}
        >
          <span className="absolute top-1/2 left-0 h-px w-full bg-white/20" />
          <span className="absolute top-0 left-1/2 h-full w-px bg-white/20" />
        </span>
      ))}

      <div className="absolute top-[17%] right-[max(2.25rem,calc((100vw-80rem)/2+2rem))] hidden text-right lg:block">
        <p className="flex items-center justify-end gap-3 font-mono text-[0.6875rem] tracking-[0.22em] text-white/80">
          <span className="h-px w-5 bg-white/30" />
          {signature.title}
        </p>
        <p className="mt-1.5 font-mono text-[0.5625rem] tracking-[0.3em] text-white/40">
          {signature.sub}
        </p>
      </div>

      {placed && (
        <div className="absolute top-[55%] right-[max(2.25rem,calc((100vw-80rem)/2+2rem))] hidden -translate-y-1/2 text-center lg:block">
          <p className="font-display text-[1.375rem] leading-none font-semibold text-amber-400">
            {placed.value}
            {placed.suffix}
          </p>
          <p className="mt-2 font-mono text-[0.625rem] tracking-[0.3em] text-white/60 uppercase">
            {placed.label}
          </p>
        </div>
      )}
    </div>
  );
}
