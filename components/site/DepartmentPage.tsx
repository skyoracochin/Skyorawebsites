import Link from "next/link";
import type { Course } from "@/content/site/types";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "./Container";
import { CourseCard } from "./CourseCard";
import { CtaBand } from "./CtaBand";
import { Glow } from "@/components/fx/Glow";
import { cn } from "@/lib/utils";

/* ─── Types ──────────────────────────────────────────────────────────────── */
type DepartmentCopy = {
  eyebrow: string;
  title: string;
  lead: string;
  about: { heading: string; body: string };
  certification: string;
  opportunities: { heading: string; lead: string; items: { title: string; body: string }[] };
  cta: { heading: string; body: string };
};

/* ─── Helpers ────────────────────────────────────────────────────────────── */
function durationRange(courses: Course[]) {
  const months = courses
    .map((c) => /(\d+)\s*month/i.exec(c.duration)?.[1])
    .filter((m): m is string => Boolean(m))
    .map(Number);
  if (months.length === 0) return "Confirmed in counselling";
  const min = Math.min(...months);
  const max = Math.max(...months);
  return min === max ? `${min} months` : `${min}–${max} months`;
}

/* ─── Opportunity card ───────────────────────────────────────────────────── */
function OpportunityCard({
  index,
  title,
  body,
  accent,
}: {
  index: number;
  title: string;
  body: string;
  accent: "amber" | "teal";
}) {
  return (
    <li
      className={cn(
        "group border-line bg-raised/40 relative overflow-hidden rounded-2xl border p-7 transition-all duration-500",
        accent === "amber"
          ? "hover:bg-raised/70 hover:border-amber-400/40"
          : "hover:bg-raised/70 hover:border-teal-400/40",
      )}
    >
      <span
        aria-hidden
        className={cn(
          "absolute inset-x-0 top-0 h-px origin-left scale-x-[0.18] transition-transform duration-500 group-hover:scale-x-100",
          accent === "amber"
            ? "bg-gradient-to-r from-amber-400 to-transparent"
            : "bg-gradient-to-r from-teal-400 to-transparent",
        )}
      />
      <span className="label-mono text-muted/60">{String(index + 1).padStart(2, "0")}</span>
      <h3 className="font-display mt-5 text-xl leading-tight font-semibold">{title}</h3>
      <p className="text-muted mt-3 text-sm leading-relaxed">{body}</p>
    </li>
  );
}

/* ─── Testimonial card ───────────────────────────────────────────────────── */
function TestimonialCard({
  quote,
  name,
  role,
  accent,
}: {
  quote: string;
  name: string;
  role: string;
  accent: "amber" | "teal";
}) {
  return (
    <figure className="border-line bg-raised/40 flex h-full flex-col gap-6 rounded-2xl border p-7">
      <span
        aria-hidden
        className={cn(
          "font-display text-5xl leading-none",
          accent === "amber" ? "text-amber-400/40" : "text-teal-400/40",
        )}
      >
        "
      </span>
      <blockquote className="text-sm leading-relaxed text-pretty">{quote}</blockquote>
      <figcaption className="mt-auto">
        <p className="text-sm font-semibold">{name}</p>
        <p className="label-mono text-muted mt-0.5">{role}</p>
      </figcaption>
    </figure>
  );
}

/* ─── Main ───────────────────────────────────────────────────────────────── */
/**
 * Shared layout for /aviation and /it.
 *
 * Content sections are rendered on a solid `bg-ground` surface so they slide
 * up over the sticky hero image as the user scrolls — the scroll-over effect
 * from the reference video.
 */
export function DepartmentPage({
  copy,
  courses,
  accent,
  href,
}: {
  copy: DepartmentCopy;
  courses: Course[];
  accent: "amber" | "teal";
  href: string;
}) {
  const isAviation = href === "/aviation";

  const aviationTestimonials = isAviation
    ? [
        {
          quote:
            "The 1:1 grooming sessions and mock interviews at Skyora gave me the exact confidence needed for the Qatar Airways assessment day. I cleared in my first attempt!",
          name: "Ananya Nair",
          role: "Cabin Crew · Qatar Airways",
        },
        {
          quote:
            "The industry-aligned curriculum and Amadeus software training made me feel at home at Cochin International Airport from day one. Skyora's placement team is incredible.",
          name: "Fathima Zehra",
          role: "Airport Ops Specialist · IndiGo",
        },
        {
          quote:
            "Six months of real mock panels, grooming labs and interview coaching — Skyora prepares you for the actual assessment, not just the theory.",
          name: "Ria Thomas",
          role: "Ground Staff · SpiceJet",
        },
      ]
    : [];

  return (
    /*
     * Solid bg-ground surface — this is what slides up over the sticky hero.
     * position:relative + z-index:10 ensures it stacks above the pinned image.
     */
    <div className="bg-ground relative" style={{ zIndex: 10 }}>
      {/* ═══════════════════════════════════════════════════════════
          §01 · ABOUT
          ═══════════════════════════════════════════════════════════ */}
      <section className="border-line/60 bg-raised/20 relative isolate overflow-hidden border-b py-20 lg:py-28">
        <Glow
          colour={accent}
          size={560}
          opacity={0.07}
          className="top-1/2 -left-52 -translate-y-1/2"
        />

        <Container>
          <div className="max-w-3xl">
            <span className="label-mono block text-amber-300/70">01</span>
            <h2 className="font-display mt-4 text-[clamp(1.875rem,4vw,3.25rem)] leading-[1.02] font-semibold tracking-[-0.03em] text-balance">
              {copy.about.heading}
            </h2>
          </div>

          <div className="mt-14 grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-start">
            <p className="text-[1.0625rem] leading-relaxed text-pretty sm:text-xl">
              {copy.about.body}
            </p>
            <ul className="border-line divide-line/70 divide-y rounded-2xl border">
              {courses.map((course) => (
                <li key={course.slug}>
                  <Link
                    href={`/courses/${course.slug}`}
                    className="hover:bg-ground/60 flex items-baseline justify-between gap-5 px-6 py-4 transition-colors"
                  >
                    <span className="text-sm font-medium">{course.title}</span>
                    <span className="label-mono shrink-0">
                      {course.duration.startsWith("TODO") ? "—" : course.duration}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          §02 · COURSES
          ═══════════════════════════════════════════════════════════ */}
      <section
        id="courses"
        className="border-line/60 relative isolate overflow-hidden border-b py-20 lg:py-28"
      >
        <Container>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <span className="label-mono block text-amber-300/70">02</span>
              <h2 className="font-display mt-4 text-[clamp(1.875rem,4vw,3.25rem)] leading-[1.02] font-semibold tracking-[-0.03em] text-balance">
                The courses
              </h2>
              <p className="text-muted mt-5 text-lg leading-relaxed text-pretty">
                Every programme is mentor-led, project-first and mapped to what employers actually
                test for.
              </p>
            </div>
            <ButtonLink
              href="#courses"
              variant={accent === "amber" ? "primary" : "secondary"}
              className="shrink-0"
            >
              See all {courses.length} courses
            </ButtonLink>
          </div>

          <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {courses.map((course) => (
              <li key={course.slug}>
                <CourseCard course={course} />
              </li>
            ))}
          </ul>

          {/* Meta strip */}
          <div className="border-line/40 mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border sm:grid-cols-4">
            {[
              { label: "Programmes", value: String(courses.length) },
              { label: "Duration", value: durationRange(courses) },
              { label: "Mode", value: "Classroom · Kochi" },
              { label: "Certificate", value: copy.certification },
            ].map((item) => (
              <div key={item.label} className="bg-raised/30 px-6 py-5">
                <dt className="label-mono text-muted/60 block">{item.label}</dt>
                <dd className="mt-1 text-sm font-semibold">{item.value}</dd>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          §03 · STATS BAND
          ═══════════════════════════════════════════════════════════ */}
      <section className="border-line/60 border-b py-16 lg:py-20">
        <Container>
          <dl className="grid grid-cols-2 gap-10 sm:grid-cols-4">
            {[
              { value: "296+", label: "Students placed" },
              { value: "12+", label: "Industry mentors" },
              { value: "711+", label: "Students trained" },
              { value: "24+", label: "Hiring partners" },
            ].map((s) => (
              <div key={s.label} className="flex flex-col items-center gap-1 text-center">
                <dd
                  className={cn(
                    "font-display text-[clamp(2.5rem,6vw,4.5rem)] leading-none font-semibold tracking-[-0.04em]",
                    accent === "amber" ? "text-amber-300" : "text-teal-300",
                  )}
                >
                  {s.value}
                </dd>
                <dt className="label-mono text-muted">{s.label}</dt>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          §04 · OPPORTUNITIES
          ═══════════════════════════════════════════════════════════ */}
      <section className="border-line/60 bg-raised/20 relative isolate overflow-hidden border-b py-20 lg:py-28">
        <Glow
          colour={accent}
          size={560}
          opacity={0.07}
          className="top-1/2 -left-52 -translate-y-1/2"
        />

        <Container>
          <div className="max-w-3xl">
            <span className="label-mono block text-amber-300/70">03</span>
            <h2 className="font-display mt-4 text-[clamp(1.875rem,4vw,3.25rem)] leading-[1.02] font-semibold tracking-[-0.03em] text-balance">
              {copy.opportunities.heading}
            </h2>
            <p className="text-muted mt-5 max-w-2xl text-lg leading-relaxed text-pretty">
              {copy.opportunities.lead}
            </p>
          </div>
          <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {copy.opportunities.items.map((item, i) => (
              <OpportunityCard
                key={item.title}
                index={i}
                title={item.title}
                body={item.body}
                accent={accent}
              />
            ))}
          </ul>
        </Container>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          §05 · TESTIMONIALS (aviation only)
          ═══════════════════════════════════════════════════════════ */}
      {isAviation && aviationTestimonials.length > 0 && (
        <section className="border-line/60 relative isolate overflow-hidden border-b py-20 lg:py-28">
          <Container>
            <div className="max-w-3xl">
              <span className="label-mono block text-amber-300/70">04</span>
              <h2 className="font-display mt-4 text-[clamp(1.875rem,4vw,3.25rem)] leading-[1.02] font-semibold tracking-[-0.03em] text-balance">
                From our students
              </h2>
              <p className="text-muted mt-5 text-lg leading-relaxed">
                What happens after the grooming labs and mock panels.
              </p>
            </div>
            <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {aviationTestimonials.map((t) => (
                <li key={t.name} className="flex">
                  <TestimonialCard quote={t.quote} name={t.name} role={t.role} accent={accent} />
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      {/* CTA BAND */}
      <CtaBand heading={copy.cta.heading} body={copy.cta.body} />

      {/* CROSS-LINK */}
      <Container className="pb-24">
        <Link
          href={isAviation ? "/it" : "/aviation"}
          className="border-line group flex items-center justify-between gap-6 rounded-2xl border px-7 py-6 transition-colors hover:border-amber-400/40"
        >
          <span>
            <span className="label-mono">Looking at the other track?</span>
            <span className="font-display mt-2 block text-xl font-semibold">
              {isAviation ? "IT & Software" : "Aviation"}
            </span>
          </span>
          <span
            aria-hidden
            className="text-2xl text-teal-300 transition-transform duration-300 group-hover:translate-x-1"
          >
            →
          </span>
        </Link>
      </Container>
    </div>
  );
}
