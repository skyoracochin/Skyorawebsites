import { PhotoCredit } from "@/components/site/PhotoCredit";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { aviationImages, type AviationImageKey } from "@/content/site/aviationImages";
import { aboutImages, type AboutImageKey } from "@/content/site/aboutImages";
import { HashLink } from "@/components/scroll/HashLink";
import { cn } from "@/lib/utils";

/**
 * Pieces shared by the /about sections: photographs, the torn-paper edge, the
 * topographic contour drawing, the pill button and the kicker line.
 *
 * The torn edge and the contours are generated SVG from a fixed seed — no
 * image requests, identical on server and client.
 */

export type PhotoKey = AviationImageKey | AboutImageKey;

export function photo(key: PhotoKey) {
  return key in aboutImages
    ? aboutImages[key as AboutImageKey]
    : aviationImages[key as AviationImageKey];
}

export function Photo({
  image,
  priority,
  sizes = "100vw",
  className,
}: {
  image: PhotoKey;
  priority?: boolean;
  sizes?: string;
  className?: string;
}) {
  const img = photo(image);
  return (
    <>
      <Image
        src={img.src}
        alt={img.alt}
        fill
        priority={priority}
        sizes={sizes}
        className={cn("object-cover", className)}
      />
      <PhotoCredit author={img.author} license={img.license} />
    </>
  );
}

/** Seeded pseudo-random numbers, so generated shapes never change between renders. */
function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
}

function tornPath(seed: number, w = 1440, h = 64) {
  const rnd = seeded(seed);
  let d = `M0 ${h} L0 ${h * 0.55}`;
  for (let x = 0; x <= w; x += 9) {
    const y =
      h * 0.45 +
      Math.sin(x / 140 + seed) * h * 0.16 +
      Math.sin(x / 37 + seed * 2) * h * 0.06 +
      (rnd() - 0.5) * h * 0.22;
    d += ` L${x} ${y.toFixed(1)}`;
  }
  return `${d} L${w} ${h} Z`;
}

/**
 * A torn-paper edge laid over the bottom (or, flipped, the top) of a section,
 * filled with the colour of the section that follows. Two layers: the paper,
 * and a slightly lower, lighter fibre line along the tear.
 */
export function TornEdge({
  fill,
  position = "bottom",
  seed = 7,
}: {
  /** Any CSS colour — usually a token, e.g. "var(--color-paper)". */
  fill: string;
  position?: "bottom" | "top";
  seed?: number;
}) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1440 64"
      preserveAspectRatio="none"
      className={cn(
        "pointer-events-none absolute inset-x-0 z-10 h-[clamp(22px,4.2vw,64px)] w-full",
        position === "bottom" ? "-bottom-px" : "-top-px rotate-180",
      )}
    >
      <path d={tornPath(seed + 3)} fill={fill} opacity="0.55" transform="translate(0 -6)" />
      <path d={tornPath(seed)} fill={fill} />
    </svg>
  );
}

function contourPaths(seed: number, rings = 11) {
  const rnd = seeded(seed);
  const phase = Array.from({ length: 4 }, () => rnd() * Math.PI * 2);
  return Array.from({ length: rings }, (_, k) => {
    const r0 = 40 + k * 34;
    let d = "";
    for (let i = 0; i <= 96; i++) {
      const t = (i / 96) * Math.PI * 2;
      const r =
        r0 *
        (1 +
          0.16 * Math.sin(3 * t + phase[0]! + k * 0.22) +
          0.08 * Math.sin(5 * t + phase[1]! - k * 0.3) +
          0.05 * Math.sin(9 * t + phase[2]! + k * 0.5));
      const x = 500 + r * Math.cos(t) * 1.35;
      const y = 500 + r * Math.sin(t);
      d += `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`;
    }
    return `${d}Z`;
  });
}

/** Faint topographic contour lines — the page's background drawing. */
export function Contours({ className, seed = 3 }: { className?: string; seed?: number }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1000 1000"
      className={cn("pointer-events-none absolute fill-none stroke-current", className)}
    >
      {contourPaths(seed).map((d, i) => (
        <path key={i} d={d} strokeWidth="1" vectorEffect="non-scaling-stroke" />
      ))}
    </svg>
  );
}

/** Kicker: a mono label with a short rule. */
export function Kicker({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={cn(
        "flex items-center gap-3 font-mono text-xs font-medium tracking-[0.22em] uppercase",
        className,
      )}
    >
      <span aria-hidden className="h-px w-8 bg-current opacity-50" />
      {children}
    </p>
  );
}

const pillTone = {
  light: "bg-white text-ink hover:bg-paper",
  dark: "bg-ink text-white hover:bg-black",
  outline: "border border-current hover:bg-white/10",
  amber: "bg-amber-400 text-void hover:bg-amber-300",
};

/** Rounded pill button. In-page "#…" links go through HashLink. */
export function Pill({
  href,
  tone = "light",
  children,
  className,
}: {
  href: string;
  tone?: keyof typeof pillTone;
  children: ReactNode;
  className?: string;
}) {
  const classes = cn(
    "group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-7 font-mono text-xs font-medium tracking-[0.16em] uppercase transition-colors duration-300",
    pillTone[tone],
    className,
  );
  const arrow = (
    <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-0.5">
      →
    </span>
  );
  return href.startsWith("#") ? (
    <HashLink href={href} className={classes}>
      {children}
      {arrow}
    </HashLink>
  ) : (
    <Link href={href} className={classes}>
      {children}
      {arrow}
    </Link>
  );
}
