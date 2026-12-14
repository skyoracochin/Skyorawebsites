import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

/**
 * The Skyora crest — the official badge, cut out of its white background by
 * scripts/brand/prepare-logo.ts (npm run brand:logo) so it sits on any ground.
 *
 * Size it with h-/w- classes; the image is square. Decorative wherever it
 * appears next to the name, so alt is empty unless a label is passed.
 */
export function Crest({
  className,
  label,
  priority = false,
}: {
  className?: string;
  label?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src="/brand/skyora-logo.png"
      alt={label ?? ""}
      width={640}
      height={640}
      priority={priority}
      sizes="128px"
      className={cn("h-10 w-10 shrink-0 object-contain", className)}
    />
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn("group flex items-center gap-3", className)}
      aria-label="Skyora Group of Institutions — home"
    >
      <Crest
        priority
        className="h-12 w-12 transition-transform duration-500 group-hover:scale-105 lg:h-[3.25rem] lg:w-[3.25rem]"
      />
      <span aria-hidden className="h-9 w-px bg-white/15" />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.3125rem] font-semibold tracking-[0.06em] text-white uppercase">
          Skyora
        </span>
        <span className="mt-1.5 font-sans text-[0.625rem] font-medium tracking-[0.14em] whitespace-nowrap text-amber-300/85 uppercase min-[380px]:tracking-[0.22em]">
          Group of Institutions
        </span>
      </span>
    </Link>
  );
}
