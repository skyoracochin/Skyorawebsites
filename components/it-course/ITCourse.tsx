import type { CSSProperties } from "react";
import Link from "next/link";
import type { Course } from "@/content/site/types";
import { itCourses, site } from "@/content/site";
import { itStack, itTracks } from "@/content/site/itStory";
import { withoutTodo } from "@/content/site/aviationCoursePages";
import { Label, StoryButton } from "@/components/story/primitives";
import { Reveal } from "@/components/story/Reveal";
import { SchoolLogo } from "@/components/site/SchoolLogo";
import { Texture } from "@/components/it/parts";

/**
 * An IT course page.
 *
 * The /it language — dark dotted ground, thin-and-bold Clash, teal, outlined
 * panels, mono labels — in a quiet reading layout. Where the aviation course
 * pages lead with photography, these lead with type and the course's own
 * material: a spec sheet beside the title, the curriculum as a grid of
 * numbered cells, and the stack set large.
 *
 * Every fact comes from the course record; "TODO:" notes are dropped, never
 * shown. Nothing pins; sections fade up once as they arrive.
 */

const TEAL = {
  "--color-story": "#0f766e",
  "--color-story-bright": "#2dd4bf",
} as CSSProperties;

const pad = (n: number) => String(n).padStart(2, "0");

export function ITCourse({ course }: { course: Course }) {
  const index = itCourses.findIndex((c) => c.slug === course.slug);
  const track = itTracks.find((t) => t.slugs.includes(course.slug))?.title ?? "IT & Software";
  const tools = itStack[course.slug] ?? [];
  const others = itCourses.filter((c) => c.slug !== course.slug);
  const hasDuration = !course.duration.startsWith("TODO");
  const eligibility = withoutTodo(course.eligibility);
  const wa = `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(
    `Hi, I want to know more about ${course.title}`,
  )}`;

  const spec = [
    ...(hasDuration ? [{ label: "Duration", value: course.duration }] : []),
    { label: "Mode", value: course.mode === "offline" ? "Classroom & lab" : course.mode },
    { label: "Modules", value: String(course.syllabus.length) },
    { label: "Certificate", value: "STED Council" },
  ];

  return (
    <div style={TEAL} className="bg-ink text-white">
      {/* ── Hero: title + spec sheet ─────────────────────────────────────── */}
      <section aria-labelledby="course-title" className="relative isolate overflow-hidden">
        <Texture />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-[radial-gradient(50%_60%_at_85%_30%,rgba(45,212,191,0.12),transparent_70%)]"
        />
        <div className="mx-auto grid max-w-[90rem] grid-cols-1 gap-12 px-5 pt-28 pb-20 sm:px-10 sm:pt-32 lg:min-h-[86svh] lg:grid-cols-[1.25fr_0.75fr] lg:items-end lg:gap-16 lg:px-16 lg:pt-[calc(72px+8vh)] lg:pb-[8vh]">
          <div>
            <div className="flex items-center gap-4 motion-safe:animate-[rise_0.9s_cubic-bezier(0.22,1,0.36,1)_both]">
              <SchoolLogo school="coding" variant="mark" decorative className="h-11" />
              <Label className="text-white/60">
                <Link href="/it" className="hover:text-white">
                  Skyora School of Coding
                </Link>{" "}
                · {track} · {pad(index + 1)} / {pad(itCourses.length)}
              </Label>
            </div>
            <h1
              id="course-title"
              className="font-display mt-6 text-[clamp(2.9rem,7.6vw,7.5rem)] leading-[0.88] font-semibold tracking-[-0.045em] text-balance uppercase motion-safe:animate-[rise_1s_0.08s_cubic-bezier(0.22,1,0.36,1)_both]"
            >
              {course.title}
            </h1>
            <p className="font-display mt-7 max-w-2xl text-[clamp(1.25rem,2vw,1.75rem)] leading-snug font-extralight text-white/85 motion-safe:animate-[rise_1s_0.16s_cubic-bezier(0.22,1,0.36,1)_both]">
              {course.shortDescription}
            </p>
            <div className="mt-9 flex flex-wrap gap-3 motion-safe:animate-[rise_1s_0.24s_cubic-bezier(0.22,1,0.36,1)_both]">
              <StoryButton href="/contact">Enquire now</StoryButton>
              <a
                href={wa}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center rounded-[3px] border border-white/50 px-6 font-mono text-[0.8125rem] font-medium tracking-[0.12em] text-white uppercase transition-colors duration-300 hover:border-white hover:bg-white/10"
              >
                Ask on WhatsApp
              </a>
            </div>
          </div>

          {/* Spec sheet */}
          <aside
            aria-label="Course at a glance"
            className="bg-ink/70 border border-white/20 motion-safe:animate-[rise_1s_0.3s_cubic-bezier(0.22,1,0.36,1)_both]"
          >
            <div className="flex items-center justify-between border-b border-white/15 px-6 py-4">
              <Label className="text-white/55">Spec sheet</Label>
              <span aria-hidden className="flex gap-1.5">
                <span className="h-2 w-2 rounded-full bg-white/20" />
                <span className="h-2 w-2 rounded-full bg-white/20" />
                <span className="h-2 w-2 rounded-full bg-[var(--color-story-bright)]" />
              </span>
            </div>
            <dl>
              {spec.map((row) => (
                <div
                  key={row.label}
                  className="flex items-baseline justify-between gap-6 border-b border-white/10 px-6 py-4"
                >
                  <dt className="font-mono text-xs tracking-[0.18em] text-white/50 uppercase">
                    {row.label}
                  </dt>
                  <dd className="font-display text-right text-lg font-semibold">{row.value}</dd>
                </div>
              ))}
            </dl>
            {tools.length > 0 && (
              <div className="px-6 py-5">
                <p className="font-mono text-xs tracking-[0.18em] text-white/50 uppercase">Stack</p>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {tools.map((t) => (
                    <li
                      key={t}
                      className="rounded-[3px] border border-white/15 px-2.5 py-1 font-mono text-xs text-white/80"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </section>

      {/* ── Overview ─────────────────────────────────────────────────────── */}
      <section aria-labelledby="overview" className="border-t border-white/12">
        <div className="mx-auto grid max-w-[90rem] grid-cols-1 gap-14 px-5 py-24 sm:px-10 sm:py-32 lg:grid-cols-[1.25fr_1fr] lg:gap-20 lg:px-16">
          <Reveal>
            <Label className="text-story-bright">01 — The course</Label>
            <h2 id="overview" className="sr-only">
              About the course
            </h2>
            <p className="font-display mt-7 text-[clamp(1.6rem,2.6vw,2.4rem)] leading-[1.2] font-light tracking-[-0.015em] text-white/90">
              {course.description}
            </p>
          </Reveal>
          <Reveal delay={120} className="lg:pt-12">
            <Label className="text-white/50">What you get</Label>
            <ul className="mt-5 border-t border-white/15">
              {course.highlights.map((h) => (
                <li
                  key={h}
                  className="flex gap-4 border-b border-white/15 py-4 text-lg leading-snug text-white/85"
                >
                  <svg
                    viewBox="0 0 16 16"
                    aria-hidden
                    className="mt-1.5 h-4 w-4 shrink-0 fill-none stroke-[var(--color-story-bright)]"
                    strokeWidth="1.8"
                  >
                    <path d="m3 8.5 3.2 3L13 4.5" />
                  </svg>
                  {h}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* ── Curriculum: a grid of numbered cells ─────────────────────────── */}
      <section aria-labelledby="curriculum" className="relative isolate border-t border-white/12">
        <Texture />
        <div className="mx-auto max-w-[90rem] px-5 py-24 sm:px-10 sm:py-32 lg:px-16">
          <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <Label className="text-story-bright">02 — Build path</Label>
              <h2
                id="curriculum"
                className="font-display mt-6 text-[clamp(2.4rem,5vw,4.75rem)] leading-[0.92] tracking-[-0.04em] uppercase"
              >
                <span className="font-extralight">{course.syllabus.length} modules,</span>
                <br />
                <span className="font-semibold">one after another.</span>
              </h2>
            </div>
            <p className="max-w-sm text-white/60">
              Every module is mapped to what hiring managers test for in interviews.
            </p>
          </Reveal>

          <ol className="mt-14 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {course.syllabus.map((m, i) => (
              <Reveal
                as="li"
                key={m.module}
                delay={(i % 3) * 80}
                className="group bg-ink/60 relative flex min-h-56 flex-col border border-white/15 p-6 transition-colors duration-300 hover:border-[var(--color-story-bright)] sm:p-7"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="font-mono text-xs tracking-[0.2em] text-[var(--color-story-bright)]">
                    MODULE {pad(i + 1)}
                  </span>
                  <span
                    aria-hidden
                    className="font-display text-5xl leading-none font-extralight tracking-[-0.04em] text-white/12 transition-colors duration-300 group-hover:text-white/25"
                  >
                    {pad(i + 1)}
                  </span>
                </div>
                <h3 className="font-display mt-6 text-xl leading-[0.98] font-semibold tracking-[-0.005em] uppercase sm:text-2xl">
                  {m.module}
                </h3>
                {m.topics.length > 0 && (
                  <p className="mt-auto pt-5 font-sans text-sm leading-relaxed text-white/60">
                    {m.topics.join(" · ")}
                  </p>
                )}
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ── The stack, set large ─────────────────────────────────────────── */}
      {tools.length > 0 && (
        <section aria-labelledby="stack" className="border-y border-white/12">
          <div className="mx-auto max-w-[90rem] px-5 py-16 sm:px-10 sm:py-20 lg:px-16">
            <Label className="text-white/50">
              <span id="stack">03 — What you work with</span>
            </Label>
            <Reveal>
              <ul className="mt-8 flex flex-wrap items-baseline gap-x-8 gap-y-2">
                {tools.map((t, i) => (
                  <li
                    key={t}
                    className={`font-display text-[clamp(2rem,4.6vw,4.25rem)] leading-[1.05] tracking-[-0.035em] ${
                      i % 3 === 1 ? "font-extralight text-white/55" : "font-semibold"
                    }`}
                  >
                    {t}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>
      )}

      {/* ── Careers ──────────────────────────────────────────────────────── */}
      <section aria-labelledby="careers">
        <div className="mx-auto grid max-w-[90rem] grid-cols-1 gap-14 px-5 py-24 sm:px-10 sm:py-32 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20 lg:px-16">
          <Reveal>
            <Label className="text-story-bright">04 — Where it leads</Label>
            <h2
              id="careers"
              className="font-display mt-6 text-[clamp(2.2rem,4vw,3.75rem)] leading-[0.92] tracking-[-0.04em] uppercase"
            >
              <span className="font-extralight">Roles this course</span>
              <br />
              <span className="font-semibold">trains you for.</span>
            </h2>
            <ol className="mt-10 border-t border-white/15">
              {course.careerOutcomes.map((role, i) => (
                <li
                  key={role}
                  className="flex items-baseline gap-6 border-b border-white/15 py-4 sm:gap-10"
                >
                  <span className="w-6 shrink-0 font-mono text-sm text-[var(--color-story-bright)]">
                    {pad(i + 1)}
                  </span>
                  <span className="font-display text-[clamp(1.35rem,2.3vw,2rem)] leading-tight font-semibold tracking-[-0.02em]">
                    {role}
                  </span>
                </li>
              ))}
            </ol>
          </Reveal>
          {course.employers.length > 0 && (
            <Reveal delay={120} className="lg:pt-32">
              <Label className="text-white/50">Where you can work</Label>
              <ul className="mt-5 space-y-3">
                {course.employers.map((e) => (
                  <li key={e} className="border-l border-white/20 pl-4 text-lg text-white/75">
                    {e}
                  </li>
                ))}
              </ul>
            </Reveal>
          )}
        </div>
      </section>

      {/* ── Practical details + questions ────────────────────────────────── */}
      <section aria-labelledby="details" className="border-t border-white/12">
        <div className="mx-auto grid max-w-[90rem] grid-cols-1 gap-16 px-5 py-24 sm:px-10 sm:py-32 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:px-16">
          <Reveal>
            <Label className="text-story-bright">05 — Before you join</Label>
            <h2
              id="details"
              className="font-display mt-6 text-[clamp(2.2rem,4vw,3.75rem)] leading-[0.92] font-semibold tracking-[-0.04em] uppercase"
            >
              The practical part.
            </h2>
            <dl className="mt-10 space-y-8">
              {eligibility && (
                <div>
                  <dt>
                    <Label className="text-white/50">Eligibility</Label>
                  </dt>
                  <dd className="mt-2 text-lg leading-relaxed text-white/80">{eligibility}</dd>
                </div>
              )}
              <div>
                <dt>
                  <Label className="text-white/50">Certificate</Label>
                </dt>
                <dd className="mt-2 text-lg leading-relaxed text-white/80">
                  {course.certification}
                </dd>
              </div>
              <div>
                <dt>
                  <Label className="text-white/50">Fees</Label>
                </dt>
                <dd className="mt-2 text-lg leading-relaxed text-white/80">
                  {course.fees.showPublicly && course.fees.amount !== null
                    ? `₹${course.fees.amount.toLocaleString("en-IN")}`
                    : "Shared in your free counselling session, with batch timings and seat availability."}
                </dd>
              </div>
            </dl>
          </Reveal>

          {course.faqs.length > 0 && (
            <Reveal delay={100}>
              <Label className="text-white/50">Questions</Label>
              <div className="mt-5 border-t border-white/15">
                {course.faqs.map((faq) => (
                  <details key={faq.q} className="group border-b border-white/15">
                    <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-medium [&::-webkit-details-marker]:hidden">
                      {faq.q}
                      <span
                        aria-hidden
                        className="relative h-4 w-4 shrink-0 before:absolute before:inset-x-0 before:top-1/2 before:h-px before:bg-current after:absolute after:inset-y-0 after:left-1/2 after:w-px after:bg-current after:transition-transform after:duration-300 group-open:after:scale-y-0"
                      />
                    </summary>
                    <p className="pb-6 leading-relaxed text-white/70">{faq.a}</p>
                  </details>
                ))}
              </div>
            </Reveal>
          )}
        </div>
      </section>

      {/* ── The other IT programmes ──────────────────────────────────────── */}
      <section aria-labelledby="more" className="border-t border-white/12">
        <div className="mx-auto max-w-[90rem] px-5 py-20 sm:px-10 sm:py-24 lg:px-16">
          <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
            <h2
              id="more"
              className="font-display text-[clamp(1.75rem,3vw,2.75rem)] leading-none font-semibold tracking-[-0.03em] uppercase"
            >
              More IT programmes
            </h2>
            <Link
              href="/it"
              className="text-story-bright inline-flex min-h-8 shrink-0 items-center font-mono text-xs tracking-[0.16em] uppercase hover:underline"
            >
              IT overview →
            </Link>
          </div>
          <ul className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((c) => {
              const n = itCourses.findIndex((x) => x.slug === c.slug) + 1;
              return (
                <li key={c.slug}>
                  <Link
                    href={`/courses/${c.slug}`}
                    className="group relative flex h-full min-h-48 flex-col overflow-hidden border border-white/15 p-6 transition-colors duration-300 hover:border-[var(--color-story-bright)]"
                  >
                    <span className="font-mono text-xs text-[var(--color-story-bright)]">
                      {pad(n)}
                    </span>
                    <span className="font-display mt-4 text-xl leading-tight font-semibold">
                      {c.title}
                    </span>
                    <span className="mt-3 text-sm leading-relaxed text-white/55">
                      {c.shortDescription}
                    </span>
                    <span
                      aria-hidden
                      className="mt-auto pt-5 font-mono text-xs tracking-[0.16em] text-white/70 uppercase transition-transform duration-300 group-hover:translate-x-1"
                    >
                      Explore →
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* ── Close ────────────────────────────────────────────────────────── */}
      <section
        aria-labelledby="close"
        className="relative isolate overflow-hidden border-t border-white/12"
      >
        <Texture pattern="lines" />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-[radial-gradient(50%_70%_at_20%_60%,rgba(45,212,191,0.14),transparent_70%)]"
        />
        <div className="mx-auto flex max-w-[90rem] flex-col gap-10 px-5 py-24 sm:px-10 sm:py-32 lg:flex-row lg:items-end lg:justify-between lg:px-16">
          <div>
            <SchoolLogo school="coding" className="mb-8 h-24 sm:h-28" />
            <Label className="text-white/60">Skyora School of Coding · Kochi</Label>
            <h2
              id="close"
              className="font-display mt-5 text-[clamp(2.75rem,7vw,6.5rem)] leading-[0.88] tracking-[-0.045em] uppercase"
            >
              <span className="font-extralight">Start your</span>
              <br />
              <span className="font-semibold">IT career.</span>
            </h2>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/75">
              Talk to a counsellor about {course.title} — batch timings, lab access and placement
              support. Free, with no obligation.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <StoryButton href="/contact">Enquire now</StoryButton>
            <a
              href={`tel:${site.phone.e164}`}
              className="inline-flex min-h-12 items-center justify-center rounded-[3px] border border-white/50 px-6 font-mono text-[0.8125rem] font-medium tracking-[0.12em] text-white uppercase transition-colors duration-300 hover:border-white hover:bg-white/10"
            >
              Call {site.phone.display}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
