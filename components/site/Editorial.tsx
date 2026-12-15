import Link from "next/link";
import type { ReactNode } from "react";
import { Reveal } from "@/components/story/Reveal";
import { site } from "@/content/site";
import { cn, telHref, whatsappHref } from "@/lib/utils";

/**
 * The light editorial look shared by the admissions, apply and Kochi pages,
 * matching /certifications and the homepage after its hero: warm white, mono
 * kickers, very large uppercase display type and hairline rules.
 *
 * The page sits one layer above the site-wide dark vignette, which would
 * otherwise smudge the edges of a light page.
 */

export const pad = (n: number) => String(n).padStart(2, "0");

export const edPx = "px-4 sm:px-8 lg:px-12";
export const edKicker = "font-mono text-[0.6875rem] tracking-[0.2em] text-[#777777] uppercase";
export const edH2 =
  "font-display text-[clamp(2rem,4.4vw,4rem)] leading-[0.9] font-semibold tracking-[-0.04em] uppercase";
export const edRule = "border-[#171717]/15";

export function EditorialPage({ children }: { children: ReactNode }) {
  return (
    <div className="relative z-[21] bg-[#F5F5F2] text-[#171717]">
      {/* A dark bar behind the site header, which is transparent at the top of a page. */}
      <div aria-hidden className="absolute inset-x-0 top-0 h-16 bg-[#171717] lg:h-[4.5rem]" />
      {children}
    </div>
  );
}

/** Full-width uppercase title over a ruled statement row. */
export function EditorialHero({
  id,
  kicker,
  meta,
  title,
  statement,
  lead,
  aside,
}: {
  id: string;
  kicker: string;
  meta?: string;
  title: ReactNode;
  statement: string;
  lead?: string;
  /** Replaces the lead column, e.g. with action buttons. */
  aside?: ReactNode;
}) {
  return (
    <section aria-labelledby={id} className={`${edPx} pt-28 pb-16 sm:pt-36 sm:pb-24`}>
      <div className={`flex items-start justify-between gap-6 ${edKicker}`}>
        <p>{kicker}</p>
        {meta && <p className="text-right">{meta}</p>}
      </div>
      <h1
        id={id}
        className="font-display mt-10 text-[clamp(2.6rem,10.5vw,12.5rem)] leading-[0.84] font-semibold tracking-[-0.055em] uppercase sm:mt-14"
      >
        {title}
      </h1>
      <div
        className={`mt-10 grid grid-cols-1 gap-6 border-t ${edRule} pt-7 md:grid-cols-[1.1fr_0.9fr] md:gap-16 lg:mt-14`}
      >
        <p className="font-display text-[clamp(1.5rem,2.8vw,2.6rem)] leading-[1.05] font-medium tracking-[-0.025em]">
          {statement}
        </p>
        {aside ??
          (lead && (
            <p className="max-w-md text-base leading-relaxed text-[#777777] sm:text-lg md:justify-self-end">
              {lead}
            </p>
          ))}
      </div>
    </section>
  );
}

/** Kicker + uppercase heading + optional body, for the sticky left column of a section. */
export function EditorialHeading({
  id,
  kicker,
  title,
  body,
  sticky = true,
}: {
  id: string;
  kicker: string;
  title: string;
  body?: string;
  sticky?: boolean;
}) {
  return (
    <div className={cn(sticky && "lg:sticky lg:top-28 lg:self-start")}>
      <p className={edKicker}>{kicker}</p>
      <h2 id={id} className={`${edH2} mt-4`}>
        {title}
      </h2>
      {body && <p className="mt-6 max-w-md leading-relaxed text-[#777777]">{body}</p>}
    </div>
  );
}

/** Numbered rows with a hairline between each. */
export function EditorialList({
  items,
}: {
  items: { title: string; body: string; aside?: ReactNode }[];
}) {
  return (
    <ol className={`border-t ${edRule}`}>
      {items.map((item, i) => (
        <Reveal as="li" key={item.title} delay={i * 60}>
          <div
            className={`grid gap-3 border-b ${edRule} py-8 sm:grid-cols-[4rem_1fr] sm:gap-6 sm:py-10`}
          >
            <span className="font-mono text-sm text-[#777777]">{pad(i + 1)}</span>
            <div>
              <h3 className="font-display text-[clamp(1.35rem,2.2vw,1.9rem)] leading-tight font-semibold tracking-[-0.02em]">
                {item.title}
              </h3>
              <p className="mt-3 max-w-xl leading-relaxed text-[#777777]">{item.body}</p>
              {item.aside}
            </div>
          </div>
        </Reveal>
      ))}
    </ol>
  );
}

const pill =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-[0.9375rem] font-medium transition-colors duration-300 focus-visible:ring-4 focus-visible:ring-amber-400/40 focus-visible:outline-none";

export function PillLink({
  href,
  tone = "dark",
  children,
}: {
  href: string;
  tone?: "dark" | "light" | "amber" | "outline-light" | "outline-dark";
  children: ReactNode;
}) {
  const tones = {
    dark: "bg-[#171717] text-white hover:bg-black",
    light: "bg-[#F5F5F2] text-[#171717] hover:bg-white",
    amber: "bg-amber-400 text-[#171717] hover:bg-amber-300",
    "outline-light": "border border-white/30 text-white hover:border-white hover:bg-white/5",
    "outline-dark": "border border-[#171717]/25 text-[#171717] hover:border-[#171717]",
  } as const;
  return (
    <Link href={href} className={`${pill} ${tones[tone]}`}>
      {children}
      <span aria-hidden>→</span>
    </Link>
  );
}

/** Dark closing panel: a big uppercase line, two actions and the direct channels. */
export function EditorialClose({
  id,
  kicker,
  title,
  body,
  primary,
  secondary,
}: {
  id: string;
  kicker: string;
  title: string;
  body: string;
  primary: { href: string; label: string };
  secondary?: { href: string; label: string };
}) {
  return (
    <section aria-labelledby={id} className={`${edPx} pb-16 sm:pb-24`}>
      <div className="relative isolate overflow-hidden rounded-[2rem] bg-[#0E0E0E] px-6 py-16 text-white sm:px-12 sm:py-20 lg:px-16 lg:py-24">
        <div
          aria-hidden
          className="absolute -top-40 -right-24 -z-10 h-[28rem] w-[28rem] rounded-full bg-amber-400/15 blur-3xl"
        />
        <p className="font-mono text-[0.6875rem] tracking-[0.2em] text-white/55 uppercase">
          {kicker}
        </p>
        <h2
          id={id}
          className="font-display mt-5 max-w-5xl text-[clamp(2.4rem,6.4vw,6.5rem)] leading-[0.86] font-semibold tracking-[-0.05em] uppercase"
        >
          {title}
        </h2>
        <div className="mt-10 grid grid-cols-1 gap-10 border-t border-white/15 pt-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="max-w-xl text-lg leading-relaxed text-white/70">{body}</p>
            <p className="mt-6 text-sm text-white/55">
              Or reach us directly —{" "}
              <a
                href={telHref(site.phone.e164)}
                className="inline-flex min-h-7 items-center text-amber-300 hover:underline"
              >
                {site.phone.display}
              </a>{" "}
              ·{" "}
              <a
                href={whatsappHref(site.whatsapp.number, site.whatsapp.defaultMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-7 items-center text-teal-300 hover:underline"
              >
                WhatsApp
              </a>
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <PillLink href={primary.href} tone="amber">
              {primary.label}
            </PillLink>
            {secondary && (
              <PillLink href={secondary.href} tone="outline-light">
                {secondary.label}
              </PillLink>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
