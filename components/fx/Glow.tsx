import { cn } from "@/lib/utils";

/**
 * Ambient light.
 *
 * The inner pages have no canvas behind them, and flat #070B0F over a long page
 * reads as empty rather than cinematic. These are large, very soft radial
 * gradients — the same amber and teal the 3D scenes glow with — placed behind
 * content to give the dark some depth and to keep the two brand colours present
 * on pages that are otherwise all type.
 *
 * Purely decorative, pointer-transparent, and cheap: no images, no canvas.
 */
export function Glow({
  className,
  colour = "amber",
  size = 620,
  opacity = 0.16,
}: {
  className?: string;
  colour?: "amber" | "teal" | "ember";
  size?: number;
  opacity?: number;
}) {
  const token =
    colour === "amber"
      ? "var(--color-amber-400)"
      : colour === "teal"
        ? "var(--color-teal-400)"
        : "var(--color-ember)";

  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute -z-10 rounded-full blur-[120px]", className)}
      style={{
        width: size,
        height: size,
        opacity,
        background: `radial-gradient(circle, ${token} 0%, transparent 68%)`,
      }}
    />
  );
}

/**
 * Faint technical grid, clipped to a soft fade. Nods to approach charts and
 * terminal readouts without becoming a pattern you actually notice.
 */
export function GridLines({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute inset-0 -z-10", className)}
      style={{
        backgroundImage:
          "linear-gradient(to right, color-mix(in oklab, var(--color-line) 60%, transparent) 1px, transparent 1px)," +
          "linear-gradient(to bottom, color-mix(in oklab, var(--color-line) 60%, transparent) 1px, transparent 1px)",
        backgroundSize: "96px 96px",
        maskImage: "radial-gradient(120% 80% at 50% 0%, black 10%, transparent 75%)",
        WebkitMaskImage: "radial-gradient(120% 80% at 50% 0%, black 10%, transparent 75%)",
      }}
    />
  );
}
