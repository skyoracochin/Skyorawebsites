import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * The two school logos — Skyora School of Coding and Skyora School of
 * Aviation — built from assets/brand/*-source.jpg by `npm run brand:schools`.
 *
 * `variant`: "lockup" is the full logo (emblem + SKYORA + school name);
 * "mark" is the emblem alone. `ground` picks the version drawn for a light or
 * a dark background. Size it with a height class; width follows.
 */

const meta = {
  coding: { name: "Skyora School of Coding", lockup: [900, 805] },
  aviation: { name: "Skyora School of Aviation", lockup: [699, 524] },
} as const;

const file = { coding: "school-of-coding", aviation: "school-of-aviation" } as const;

export function SchoolLogo({
  school,
  variant = "lockup",
  ground = "dark",
  className,
  priority,
  decorative,
}: {
  school: "coding" | "aviation";
  variant?: "lockup" | "mark";
  ground?: "light" | "dark";
  className?: string;
  priority?: boolean;
  /** Set when the school's name is already written next to the logo. */
  decorative?: boolean;
}) {
  const m = meta[school];
  const [w, h] = variant === "mark" ? [512, 512] : m.lockup;
  const src = `/brand/${file[school]}${variant === "mark" ? "-mark" : ""}${ground === "dark" ? "-light" : ""}.png`;
  return (
    <Image
      src={src}
      alt={decorative ? "" : m.name}
      width={w}
      height={h}
      priority={priority}
      className={cn("h-16 w-auto", className)}
    />
  );
}
