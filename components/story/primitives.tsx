import { PhotoCredit } from "@/components/site/PhotoCredit";
import Image from "next/image";
import Link from "next/link";
import { HashLink } from "@/components/scroll/HashLink";
import type { ComponentProps, ReactNode } from "react";
import { aviationImages, type AviationImageKey } from "@/content/site/aviationImages";
import { cn } from "@/lib/utils";

/**
 * Shared pieces of the /aviation story: the editorial button, the mono label,
 * the section index line and the photograph.
 *
 * The buttons here are deliberately squarer than the site's pills — this page
 * is the editorial register — but keep the same 48px height, so tap targets
 * are as comfortable as everywhere else.
 */

type Tone = "blue" | "white" | "light" | "dark";

const toneClass: Record<Tone, string> = {
  blue: "bg-story text-white hover:brightness-110 border-story",
  white: "bg-white text-story border-white hover:bg-paper",
  light: "border-white/50 text-white hover:border-white hover:bg-white/10",
  dark: "border-ink/40 text-ink hover:border-ink hover:bg-ink/5",
};

function Arrow() {
  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden
      className="h-3.5 w-3.5 fill-none stroke-current transition-transform duration-300 group-hover:translate-x-0.5"
      strokeWidth="1.6"
    >
      <path d="M3 8h9.5M8.5 4 12.5 8 8.5 12" />
    </svg>
  );
}

export function StoryButton({
  href,
  tone = "blue",
  children,
  className,
}: {
  href: string;
  tone?: Tone;
  children: ReactNode;
  className?: string;
}) {
  const classes = cn(
    "group inline-flex min-h-12 items-center justify-center gap-3 rounded-[3px] border px-6 font-mono text-[0.8125rem] font-medium tracking-[0.12em] uppercase transition-colors duration-300",
    toneClass[tone],
    className,
  );

  // In-page "#chapter" anchors use HashLink (smooth, Lenis-safe, Back-safe);
  // everything else is Next's Link. Never a plain <a>: it lets
  // the browser push a history entry without the router's state, and pressing
  // Back to that entry then leaves the previous page on screen.
  return href.startsWith("#") ? (
    <HashLink href={href} className={classes}>
      {children}
      <Arrow />
    </HashLink>
  ) : (
    <Link href={href} className={classes}>
      {children}
      <Arrow />
    </Link>
  );
}

/** Small uppercase mono label. 12px minimum, so it stays readable. */
export function Label({ className, ...props }: ComponentProps<"p">) {
  return (
    <p
      className={cn("font-mono text-xs font-medium tracking-[0.22em] uppercase", className)}
      {...props}
    />
  );
}

/** "02 — Your journey" style index line that opens each chapter. */
export function ChapterIndex({ index, children }: { index: string; children: ReactNode }) {
  return (
    <Label className="flex items-center gap-3">
      <span>{index}</span>
      <span aria-hidden className="h-px w-8 bg-current opacity-40" />
      <span>{children}</span>
    </Label>
  );
}

/** A photograph from the licensed aviation set, filling its positioned parent. */
export function StoryImage({
  image,
  priority = false,
  sizes = "(min-width: 1024px) 55vw, 100vw",
  className,
}: {
  image: AviationImageKey;
  priority?: boolean;
  sizes?: string;
  className?: string;
}) {
  const img = aviationImages[image];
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
