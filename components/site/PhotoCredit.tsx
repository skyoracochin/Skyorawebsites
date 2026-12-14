import { cn } from "@/lib/utils";

/**
 * A small credit line for photographs whose licence requires attribution
 * (CC BY and CC BY-SA). CC0, public-domain and Skyora-supplied photographs
 * render nothing.
 *
 * Set vertically along the right edge so it never collides with a card's
 * corner labels. The parent must be positioned, which every `fill` image's
 * parent already is.
 */
export function needsCredit(license: string) {
  return license.startsWith("CC BY");
}

export function PhotoCredit({
  author,
  license,
  className,
}: {
  author: string;
  license: string;
  className?: string;
}) {
  if (!needsCredit(license)) return null;
  return (
    <span
      className={cn(
        "pointer-events-none absolute top-1/2 right-1.5 z-[1] -translate-y-1/2 rotate-180 font-mono text-[0.5625rem] leading-none tracking-[0.06em] whitespace-nowrap text-white/75 [text-shadow:0_1px_2px_rgba(0,0,0,0.7)] [writing-mode:vertical-rl]",
        className,
      )}
    >
      Photo: {author} · {license}
    </span>
  );
}
