import type { ReactNode } from "react";
import { Container } from "./Container";
import { Glow, GridLines } from "@/components/fx/Glow";
import { cn } from "@/lib/utils";

/**
 * Masthead for every inner page.
 *
 * Carries the page's single `<h1>` at display scale, over an ambient glow and a
 * faint grid — the inner pages have no 3D behind them, so the atmosphere has to
 * come from light and type instead. An optional `aside` fills the right-hand
 * column, which otherwise leaves the composition lopsided at desktop width.
 */
export function PageHeader({
  eyebrow,
  title,
  lead,
  children,
  aside,
  accent = "amber",
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  children?: ReactNode;
  aside?: ReactNode;
  accent?: "amber" | "teal";
}) {
  return (
    <header className="border-line/60 relative isolate overflow-hidden border-b pt-28 pb-20 lg:pt-36 lg:pb-28">
      <GridLines />
      <Glow
        colour={accent}
        size={760}
        opacity={0.13}
        className="-top-72 left-1/2 -translate-x-1/3"
      />
      <Glow colour="ember" size={520} opacity={0.1} className="-right-40 -bottom-60" />

      <Container>
        <div className={cn("grid gap-14", aside && "lg:grid-cols-[1.45fr_1fr] lg:items-end")}>
          <div>
            {eyebrow && (
              <p className="flex items-center gap-3">
                <span
                  aria-hidden
                  className={cn("h-px w-8", accent === "amber" ? "bg-amber-400" : "bg-teal-400")}
                />
                <span
                  className={cn(
                    "label-mono",
                    accent === "amber" ? "text-amber-300" : "text-teal-300",
                  )}
                >
                  {eyebrow}
                </span>
              </p>
            )}

            <h1 className="font-display mt-7 text-[clamp(2.75rem,7.5vw,6rem)] leading-[0.92] font-semibold tracking-[-0.04em] text-balance">
              {title}
            </h1>

            {lead && (
              <p className="text-muted mt-7 max-w-xl text-lg leading-relaxed text-pretty sm:text-xl">
                {lead}
              </p>
            )}

            {children && <div className="mt-10">{children}</div>}
          </div>

          {aside && <div>{aside}</div>}
        </div>
      </Container>
    </header>
  );
}

/**
 * Content section.
 *
 * `index` prints a mono numeral beside the heading, which gives a long page a
 * spine to scan down — without it, eight identical left-aligned headings blur
 * together.
 */
export function Section({
  heading,
  lead,
  children,
  className,
  id,
  index,
  accent = "amber",
  bleed = false,
}: {
  heading?: string;
  lead?: string;
  children: ReactNode;
  className?: string;
  id?: string;
  index?: string;
  accent?: "amber" | "teal";
  /** Tints the section background, to break up a long run of flat black. */
  bleed?: boolean;
}) {
  return (
    <section
      id={id}
      className={cn(
        "border-line/60 relative isolate overflow-hidden border-b py-14 sm:py-20 lg:py-28",
        bleed && "bg-raised/25",
        className,
      )}
    >
      {bleed && (
        <Glow
          colour={accent}
          size={560}
          opacity={0.08}
          className="top-1/2 -left-52 -translate-y-1/2"
        />
      )}

      <Container>
        {(heading || lead) && (
          <div className="max-w-3xl">
            {index && <span className="label-mono block text-amber-300/70">{index}</span>}
            {heading && (
              <h2
                className={cn(
                  "font-display text-[clamp(1.875rem,4vw,3.25rem)] leading-[1.02] font-semibold tracking-[-0.03em] text-balance",
                  index && "mt-4",
                )}
              >
                {heading}
              </h2>
            )}
            {lead && (
              <p className="text-muted mt-5 max-w-2xl text-lg leading-relaxed text-pretty">
                {lead}
              </p>
            )}
          </div>
        )}
        <div className={cn(heading || lead ? "mt-14" : "")}>{children}</div>
      </Container>
    </section>
  );
}

/**
 * Numbered feature cards.
 *
 * Auto-fit rather than a fixed column count, so three or four items both fill
 * the row instead of leaving an orphan.
 */
export function FeatureGrid({
  items,
  accent = "amber",
}: {
  items: { title: string; body: string }[];
  accent?: "amber" | "teal";
}) {
  return (
    <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item, i) => (
        <li
          key={item.title}
          className={cn(
            "group border-line bg-raised/40 relative overflow-hidden rounded-2xl border p-7 transition-all duration-500",
            accent === "amber"
              ? "hover:bg-raised/70 hover:border-amber-400/40"
              : "hover:bg-raised/70 hover:border-teal-400/40",
          )}
        >
          {/* Accent hairline that grows on hover. */}
          <span
            aria-hidden
            className={cn(
              "absolute inset-x-0 top-0 h-px origin-left scale-x-[0.18] transition-transform duration-500 group-hover:scale-x-100",
              accent === "amber"
                ? "bg-gradient-to-r from-amber-400 to-transparent"
                : "bg-gradient-to-r from-teal-400 to-transparent",
            )}
          />
          <span className="label-mono text-muted/60">{String(i + 1).padStart(2, "0")}</span>
          <h3 className="font-display mt-5 text-xl leading-tight font-semibold">{item.title}</h3>
          <p className="text-muted mt-3 text-sm leading-relaxed">{item.body}</p>
        </li>
      ))}
    </ul>
  );
}

/** Small bordered stat/meta panel for the masthead's right-hand column. */
export function MetaPanel({
  items,
  footer,
}: {
  items: { label: string; value: string }[];
  footer?: ReactNode;
}) {
  return (
    <div className="border-line bg-raised/50 rounded-2xl border p-7 backdrop-blur-sm">
      <dl className="divide-line/70 divide-y">
        {items.map((item) => (
          <div
            key={item.label}
            className="flex items-baseline justify-between gap-6 py-3.5 first:pt-0 last:pb-0"
          >
            <dt className="label-mono">{item.label}</dt>
            <dd className="text-right text-sm font-medium">{item.value}</dd>
          </div>
        ))}
      </dl>
      {footer && <div className="border-line/70 mt-5 border-t pt-5">{footer}</div>}
    </div>
  );
}
