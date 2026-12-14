/**
 * Film grain and vignette.
 *
 * Both sit above the canvas and below the content, are purely decorative and
 * pointer-transparent. The grain is a tiny inline SVG feTurbulence tile rather
 * than an image request, animated by stepping the tile position — cheap enough
 * to leave running, and it stops under prefers-reduced-motion via the global
 * animation clamp in globals.css.
 */

const GRAIN_TILE =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="140" height="140">
       <filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" stitchTiles="stitch"/></filter>
       <rect width="140" height="140" filter="url(#n)" opacity="0.5"/>
     </svg>`,
  );

export function Grain({ opacity = 0.05 }: { opacity?: number }) {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-60 mix-blend-soft-light motion-safe:animate-[grain_0.6s_steps(1)_infinite]"
      style={{ backgroundImage: `url("${GRAIN_TILE}")`, opacity }}
    />
  );
}

export function Vignette() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-20"
      style={{
        background:
          "radial-gradient(120% 90% at 50% 40%, transparent 62%, color-mix(in oklab, var(--color-void) 55%, transparent) 100%)",
      }}
    />
  );
}
