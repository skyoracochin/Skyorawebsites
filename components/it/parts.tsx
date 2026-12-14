import type { Run } from "@/content/site/itStory";
import { cn } from "@/lib/utils";

/**
 * Pieces shared by the /it scenes.
 */

/** Film grain, as an inline SVG so it costs no request. */
const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.55 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

/**
 * The dark textured ground every scene sits on: a fine dot lattice, grain, and
 * a vignette that keeps the edges darker than the middle. `pattern="lines"`
 * swaps the dots for the denser diagonal hatching used by the closing scene.
 */
export function Texture({
  pattern = "dots",
  className,
}: {
  pattern?: "dots" | "lines";
  className?: string;
}) {
  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0 -z-10", className)}>
      <div
        className="absolute inset-0"
        style={
          pattern === "dots"
            ? {
                backgroundImage: "radial-gradient(rgba(255,255,255,0.11) 1px, transparent 1.2px)",
                backgroundSize: "24px 24px",
              }
            : {
                backgroundImage:
                  "repeating-linear-gradient(135deg, rgba(255,255,255,0.07) 0 1px, transparent 1px 11px)",
              }
        }
      />
      <div
        className="absolute inset-0 opacity-[0.07] mix-blend-screen"
        style={{ backgroundImage: GRAIN }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_45%,transparent_35%,rgba(8,9,11,0.92)_100%)]" />
    </div>
  );
}

/**
 * Runs of text set word by word. Thin runs use Clash Display's lightest
 * weight, bold runs its semibold — the contrast the statements are built on.
 * Every word is its own span marked `data-word`, so a scene can light them up
 * one at a time.
 */
export function Words({ runs, wordClassName }: { runs: Run[]; wordClassName?: string }) {
  return runs.map(([text, weight], r) => (
    <span key={r} className={weight === "thin" ? "font-extralight" : "font-semibold"}>
      {text.split(" ").map((word, w) => (
        <span key={w}>
          <span data-word className={cn("inline-block", wordClassName)}>
            {word}
          </span>{" "}
        </span>
      ))}
    </span>
  ));
}

/** "01 — Kicker" line, in the page's mono register. */
export function Kicker({ index, children }: { index?: string; children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-3 font-mono text-xs font-medium tracking-[0.22em] text-white/55 uppercase">
      {index && <span className="text-story-bright">{index}</span>}
      {index && <span aria-hidden className="h-px w-8 bg-white/25" />}
      {children}
    </p>
  );
}
