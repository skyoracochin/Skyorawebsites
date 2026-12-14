import type { ReactNode } from "react";
import Link from "next/link";
import { Container } from "./Container";
import { Reveal } from "@/components/story/Reveal";
import { cn } from "@/lib/utils";

/**
 * Shared building blocks for the information pages (certifications,
 * mentorship, contact family): a centred opening with a pill badge, section
 * headings, icon tiles and a closing call-to-action panel. One look across
 * these pages, so they read as one institution.
 */

export function Icon({ d, className = "h-5 w-5" }: { d: ReactNode; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      className={cn(className, "fill-none stroke-current")}
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {d}
    </svg>
  );
}

export const icons = {
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  award: (
    <>
      <circle cx="12" cy="9" r="5.5" />
      <path d="m8.5 13.5-1.5 7 5-2.5 5 2.5-1.5-7" />
    </>
  ),
  plane: <path d="M2 16l20-6-20-6 4 6-4 6zM6 10h8" />,
  code: <path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />,
  building: (
    <>
      <path d="M4 21V8l8-5 8 5v13" />
      <path d="M9 21v-6h6v6M4 21h16" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21a8 8 0 0 1 16 0" />
    </>
  ),
  chat: <path d="M20 12a8 8 0 0 1-11.8 7L4 20l1-4.2A8 8 0 1 1 20 12z" />,
  file: (
    <>
      <path d="M14 3H6v18h12V7z" />
      <path d="M14 3v4h4M9 12h6M9 16h6" />
    </>
  ),
  briefcase: (
    <>
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18" />
    </>
  ),
  target: (
    <>
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="12" cy="12" r="0.5" />
    </>
  ),
  flag: <path d="M5 21V4M5 4h11l-2 4 2 4H5" />,
};

/** Rounded square holding an icon, in a brand tone. */
export function IconTile({
  d,
  tone = "amber",
  size = "md",
}: {
  d: ReactNode;
  tone?: "amber" | "teal" | "neutral";
  size?: "md" | "lg";
}) {
  const toneClass = {
    amber: "bg-amber-400/12 text-amber-300",
    teal: "bg-teal-400/12 text-teal-300",
    neutral: "bg-white/8 text-white/85",
  }[tone];
  return (
    <span
      className={cn(
        "grid shrink-0 place-items-center rounded-xl",
        size === "lg" ? "h-14 w-14" : "h-11 w-11",
        toneClass,
      )}
    >
      <Icon d={d} className={size === "lg" ? "h-6 w-6" : "h-5 w-5"} />
    </span>
  );
}

/** Opening of an information page: pill badge, headline, lead, actions. */
export function PageOpening({
  badge,
  title,
  lead,
  children,
  id = "page-title",
}: {
  badge: string;
  title: ReactNode;
  lead: string;
  children?: ReactNode;
  id?: string;
}) {
  return (
    <section aria-labelledby={id} className="relative isolate overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[50rem] bg-[radial-gradient(40%_40%_at_20%_20%,rgba(255,181,71,0.10),transparent_70%),radial-gradient(40%_40%_at_82%_35%,rgba(45,212,191,0.08),transparent_70%)]"
      />
      <Container className="pt-36 pb-16 text-center sm:pt-40">
        <p className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.03] px-4 py-1.5 text-xs font-medium tracking-wide text-white/70 motion-safe:animate-[rise_0.9s_cubic-bezier(0.22,1,0.36,1)_both]">
          <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
          {badge}
        </p>
        <h1
          id={id}
          className="font-display mx-auto mt-6 max-w-4xl text-[clamp(2.6rem,6.2vw,5rem)] leading-[1] font-semibold tracking-[-0.035em] text-balance motion-safe:animate-[rise_1s_0.08s_cubic-bezier(0.22,1,0.36,1)_both]"
        >
          {title}
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/70 motion-safe:animate-[rise_1s_0.16s_cubic-bezier(0.22,1,0.36,1)_both]">
          {lead}
        </p>
        {children && (
          <div className="mt-9 flex flex-wrap justify-center gap-3 motion-safe:animate-[rise_1s_0.24s_cubic-bezier(0.22,1,0.36,1)_both]">
            {children}
          </div>
        )}
      </Container>
    </section>
  );
}

/** Section heading: small kicker, headline, optional lead. Centred or left. */
export function SectionHead({
  kicker,
  title,
  lead,
  id,
  align = "center",
}: {
  kicker: string;
  title: ReactNode;
  lead?: string;
  id: string;
  align?: "center" | "left";
}) {
  return (
    <Reveal className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className="text-sm font-medium text-amber-300">{kicker}</p>
      <h2
        id={id}
        className="font-display mt-3 text-[clamp(2rem,4vw,3.25rem)] leading-[1.05] font-semibold tracking-[-0.03em]"
      >
        {title}
      </h2>
      {lead && <p className="mt-4 text-lg leading-relaxed text-white/65">{lead}</p>}
    </Reveal>
  );
}

export function PrimaryButton({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex min-h-12 items-center gap-2 rounded-full bg-amber-400 px-7 font-medium text-[#0a0a0a] transition-colors hover:bg-amber-300"
    >
      {children} <span aria-hidden>→</span>
    </Link>
  );
}

export function SecondaryButton({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex min-h-12 items-center rounded-full border border-white/20 px-7 transition-colors hover:border-white/45 hover:bg-white/[0.04]"
    >
      {children}
    </Link>
  );
}

/** Closing call-to-action panel. */
export function ClosingPanel({
  title,
  body,
  children,
}: {
  title: string;
  body: string;
  children: ReactNode;
}) {
  return (
    <section aria-labelledby="closing-title" className="border-t border-white/10">
      <Container className="py-24 sm:py-28">
        <Reveal>
          <div className="relative isolate overflow-hidden rounded-3xl border border-white/10 px-6 py-16 text-center sm:px-12 sm:py-20">
            <div
              aria-hidden
              className="absolute inset-0 -z-10 bg-[radial-gradient(50%_80%_at_20%_0%,rgba(255,181,71,0.16),transparent_70%),radial-gradient(50%_80%_at_80%_100%,rgba(45,212,191,0.14),transparent_70%)]"
            />
            <h2
              id="closing-title"
              className="font-display text-[clamp(2.1rem,4.6vw,3.75rem)] leading-[1.02] font-semibold tracking-[-0.035em]"
            >
              {title}
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-white/70">{body}</p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">{children}</div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
