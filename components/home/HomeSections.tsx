import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  aboutPage,
  admissionsPage,
  aviationCourses,
  courses,
  home,
  itCourses,
  mentors,
  site,
  stats,
} from "@/content/site";
import type { Course } from "@/content/site/types";
import { aviationCourseImages } from "@/content/site/aviationCoursePages";
import { SchoolLogo } from "@/components/site/SchoolLogo";
import { Photo, type PhotoKey } from "@/components/about/parts";
import {
  CountUp,
  ImageReveal,
  ProgressRule,
  RevealLines,
  ScrollLitText,
  StaggerGroup,
} from "./motion";
import { ProgrammeRibbon } from "./ProgrammeRibbon";

/**
 * The homepage after Hero 1: a light, editorial run of sections on warm white
 * with charcoal type, thin rules and very little colour.
 *
 *   A · Introduction     scene2, the hiring strip, scene3's statement
 *   B · Programmes       all nine courses on a curved ribbon that becomes a grid
 *   C · The playbook     scene5's four chapters as a horizontal timeline
 *   D · Two schools      large rounded image panels, one per school
 *   E · Why Skyora       the four reasons, numbered, and the stat counters
 *   F · Mentors          names and roles as published
 *   · FAQ                course FAQs and admissions facts
 *
 * Every word is existing Skyora content; nothing is invented.
 */

const pad = (n: number) => String(n).padStart(2, "0");
const hasDuration = (c: Course) => !c.duration.startsWith("TODO");
const durationOf = (c: Course) => (hasDuration(c) ? c.duration : `${c.syllabus.length} modules`);

const wrap = "mx-auto w-full max-w-[100rem] px-4 sm:px-8 lg:px-12";
const kicker = "font-mono text-[0.6875rem] tracking-[0.2em] text-[#777777] uppercase";
const h2 =
  "font-display text-[clamp(2.4rem,5.6vw,5.25rem)] leading-[0.9] font-semibold tracking-[-0.04em] uppercase";
const h2Side =
  "font-display text-[clamp(2.1rem,3.9vw,3.75rem)] leading-[0.92] font-semibold tracking-[-0.04em] uppercase";
const rule = "border-[#171717]/12";
const textLink =
  "group inline-flex min-h-11 items-center gap-2 font-medium underline decoration-[#171717]/25 underline-offset-[6px] transition-colors hover:decoration-[#171717]";

function Arrow() {
  return (
    <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
      →
    </span>
  );
}

/**
 * Two headline lines from one sentence of the site's copy: the first `n`
 * words strong, the rest muted — so the wording is always the content file's.
 */
function toneLines(text: string, n: number, mutedClass = "text-[#171717]/35"): ReactNode[] {
  const words = text.split(" ");
  return [
    words.slice(0, n).join(" "),
    <span key="rest" className={mutedClass}>
      {words.slice(n).join(" ")}
    </span>,
  ];
}

const itImages: Record<string, PhotoKey> = {
  "data-science": "code-monitor",
  "ai-ml": "macro-code",
  "data-analytics": "workstation",
  "full-stack-development": "laptop-coding",
  "mobile-app-development": "mentoring",
};

/**
 * Card photographs supplied by Skyora, used in place of the course's library
 * image. They are not in the image registries because those feed /credits.
 */
const suppliedCardImages: Record<string, { src: string; alt: string }> = {
  "cabin-crew-training": {
    src: "/home/cabin-crew.jpg",
    alt: "A cabin crew member in a navy uniform and cap, smiling with arms folded",
  },
  "ai-ml": {
    src: "/home/ai-ml.jpg",
    alt: "A glowing wireframe brain over a blue circuit-board pattern",
  },
  "data-science": {
    src: "/home/data-science.jpg",
    alt: "Data Science lettering surrounded by charts, graphs and data icons",
  },
  "mobile-app-development": {
    src: "/home/mobile-app.jpg",
    alt: "Over-the-shoulder view of a developer typing code on a laptop",
  },
  "full-stack-development": {
    src: "/home/full-stack-logos.jpg",
    alt: "Logos of web development tools: Java, HTML5, CSS, JavaScript, MySQL, Spring Boot, React, Tailwind CSS, GitHub and VS Code",
  },
};

function courseImage(c: Course): PhotoKey {
  return c.category === "aviation"
    ? (aviationCourseImages[c.slug]?.hero ?? "terminal")
    : (itImages[c.slug] ?? "code-monitor");
}

/* ── A · Introduction ─────────────────────────────────────────────────── */

export function HomeIntro() {
  const { scene2, scene3, scene4 } = home;
  const partners = [...scene4.partners, ...scene4.partners];
  return (
    <section id={scene2.id} aria-labelledby="intro-title" className="scroll-mt-16">
      <div className={`${wrap} pt-28 sm:pt-40`}>
        <p className={kicker}>{scene2.kicker}</p>
        <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[1.35fr_0.65fr] lg:items-end lg:gap-24">
          <RevealLines id="intro-title" className={h2} lines={toneLines(scene2.headline, 3)} />
          <p className="max-w-md text-lg leading-relaxed text-[#777777] lg:pb-3">{scene2.body}</p>
        </div>
      </div>

      {/* Hiring strip */}
      <div className={`mt-20 border-y ${rule} py-7 sm:mt-28`}>
        <div className={`${wrap} flex flex-col gap-5 lg:flex-row lg:items-center lg:gap-12`}>
          <p className={`${kicker} shrink-0 !text-[#171717] lg:w-64`}>{scene4.partnersLabel}</p>
          <div className="relative min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_6%,#000_94%,transparent)]">
            <ul className="flex w-max items-center hover:[animation-play-state:paused] motion-safe:animate-[marquee_40s_linear_infinite]">
              {partners.map((p, i) => (
                <li
                  key={i}
                  aria-hidden={i >= scene4.partners.length}
                  className="font-display flex items-center text-[1.75rem] font-semibold tracking-[-0.02em] whitespace-nowrap text-[#0E0E0E] sm:text-[2rem]"
                >
                  {p}
                  <span
                    aria-hidden
                    className="mx-8 h-1.5 w-1.5 rounded-full bg-amber-400 sm:mx-10"
                  />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* The statement, lit word by word */}
      <div className={`${wrap} py-28 sm:py-40`}>
        <ScrollLitText
          text={scene3.body}
          className="font-display max-w-6xl text-[clamp(1.75rem,3.8vw,3.5rem)] leading-[1.1] font-medium tracking-[-0.03em]"
        />
      </div>
    </section>
  );
}

/* ── B · Programmes ───────────────────────────────────────────────────── */

export function HomeProgrammes() {
  const { scene3 } = home;
  const all = [...aviationCourses, ...itCourses];
  return (
    <section id={scene3.id} aria-labelledby="programmes-title" className="bg-[#E7E7E4]">
      <ProgrammeRibbon
        header={
          <div
            className={`${wrap} stack:mb-0 mb-10 grid grid-cols-1 gap-x-6 gap-y-3 lg:grid-cols-[1.2fr_0.8fr] lg:items-end`}
          >
            <div>
              <p className={kicker}>{scene3.kicker}</p>
              <h2
                id="programmes-title"
                className="font-display mt-5 text-[clamp(2.2rem,4.6vw,4.25rem)] leading-[0.9] font-semibold tracking-[-0.04em] uppercase"
              >
                Two worlds. <span className="text-[#171717]/35">One roof.</span>
              </h2>
            </div>
            <p className="text-[#777777] lg:text-right">
              {pad(all.length)} programmes · {scene3.headline.split(". ").slice(2).join(". ")}
            </p>
          </div>
        }
      >
        {all.map((c, i) => {
          const supplied = suppliedCardImages[c.slug];
          return (
            <li
              key={c.slug}
              data-card
              className="stack:absolute stack:top-1/2 stack:left-1/2 stack:invisible w-[78vw] shrink-0 snap-start will-change-transform sm:w-[21rem]"
            >
              <Link
                href={`/courses/${c.slug}`}
                className="group [container-type:inline-size] relative block aspect-[4/5] w-full rounded-[1.5rem] focus-visible:ring-4 focus-visible:ring-[#171717]/30 focus-visible:outline-none"
              >
                <span className="absolute inset-0 overflow-hidden rounded-[7cqw] bg-[#171717]/10">
                  <span className="absolute inset-0 transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:group-hover:scale-[1.07]">
                    {supplied ? (
                      <Image
                        src={supplied.src}
                        alt={supplied.alt}
                        fill
                        sizes="(min-width: 768px) 24rem, 78vw"
                        className="object-cover object-top"
                      />
                    ) : (
                      <Photo image={courseImage(c)} sizes="(min-width: 768px) 24rem, 78vw" />
                    )}
                  </span>
                  {/* A soft shade so the white label reads on any photograph. */}
                  <span
                    aria-hidden
                    className="absolute inset-x-0 bottom-0 h-[62%] bg-gradient-to-t from-[#0E0E0E]/90 via-[#0E0E0E]/45 to-transparent"
                  />
                  <span className="absolute top-[5cqw] left-[5cqw] rounded-full bg-white/90 px-[3.6cqw] py-[1.7cqw] text-[2.9cqw] font-medium tracking-[0.02em] text-[#171717] backdrop-blur-sm">
                    {c.category === "aviation" ? "Aviation" : "IT & Software"}
                  </span>
                  <span className="absolute top-[5cqw] right-[5cqw] grid h-[10.5cqw] w-[10.5cqw] place-items-center rounded-full border border-white/60 bg-[#0E0E0E]/35 text-[4.2cqw] text-white backdrop-blur-sm transition-[transform,background-color,color] duration-300 group-hover:-rotate-45 group-hover:bg-white group-hover:text-[#171717]">
                    <span aria-hidden>→</span>
                  </span>
                  <span className="absolute inset-x-[6.5cqw] bottom-[6.5cqw] block text-white">
                    <span className="block text-[7.6cqw] leading-[1.1] font-medium tracking-[-0.022em] text-balance">
                      {c.title}
                    </span>
                    <span className="mt-[4.2cqw] flex items-baseline justify-between gap-[3cqw] border-t border-white/25 pt-[3.2cqw] text-[3.1cqw] tracking-[0.01em] text-white/75">
                      <span className="font-mono tracking-[0.08em]">{pad(i + 1)}</span>
                      <span>{durationOf(c)}</span>
                    </span>
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ProgrammeRibbon>
      <div className={`${wrap} flex flex-wrap items-center gap-x-10 gap-y-2 border-t ${rule} py-8`}>
        <p className={kicker}>Explore by school</p>
        <Link href={scene3.aviation.href} className={textLink}>
          {scene3.aviation.cta} <Arrow />
        </Link>
        <Link href={scene3.it.href} className={textLink}>
          {scene3.it.cta} <Arrow />
        </Link>
      </div>
    </section>
  );
}

/* ── C · The playbook: a horizontal timeline ──────────────────────────── */

export function HomePlaybook() {
  const { scene5 } = home;
  return (
    <section id={scene5.id} aria-labelledby="playbook-title">
      <div className={`${wrap} py-28 sm:py-40`}>
        <p className={kicker}>{scene5.kicker}</p>
        <RevealLines
          id="playbook-title"
          className={`${h2} mt-8 max-w-5xl`}
          lines={toneLines(scene5.headline, 2)}
        />

        <ProgressRule className="mt-16 hidden sm:mt-24 lg:block" />
        <StaggerGroup>
          <ol className="grid grid-cols-1 gap-x-10 lg:grid-cols-4">
            {scene5.chapters.map((c, i) => (
              <li
                key={c.key}
                data-stagger
                className={`relative border-t ${rule} py-9 lg:border-t-0 lg:pt-10 lg:pb-0`}
              >
                <span
                  aria-hidden
                  className="absolute -top-[5px] left-0 hidden h-2.5 w-2.5 rounded-full bg-[#171717] lg:block"
                />
                <p className="font-mono text-xs text-[#777777]">
                  {pad(i + 1)} / {pad(scene5.chapters.length)}
                </p>
                <h3 className="font-display mt-4 text-[clamp(1.75rem,2.4vw,2.25rem)] leading-none font-semibold tracking-[-0.03em]">
                  {c.title}
                </h3>
                <p className="mt-4 font-medium">{c.lead}</p>
                <p className="mt-3 leading-relaxed text-[#777777]">{c.body}</p>
                <Link href={c.href} className={`${textLink} mt-5 text-sm`}>
                  {c.cta} <Arrow />
                </Link>
              </li>
            ))}
          </ol>
        </StaggerGroup>
      </div>
    </section>
  );
}

/* ── D · Two schools: large rounded image panels ──────────────────────── */

export function HomeSchools() {
  const { scene3, scene5 } = home;
  const schools = [
    {
      school: "aviation" as const,
      name: "School of Aviation",
      data: scene3.aviation,
      count: aviationCourses.length,
      image: "plane-belly" satisfies PhotoKey as PhotoKey,
      focus: "object-top",
    },
    {
      school: "coding" as const,
      name: "School of Coding",
      data: scene3.it,
      count: itCourses.length,
      image: "code-pixels" satisfies PhotoKey as PhotoKey,
      focus: "object-top",
    },
  ];
  const mentorship = scene5.chapters.find((c) => c.key === "mentorship");
  return (
    <section aria-label="The two schools" className="bg-[#E7E7E4]">
      <div className={`${wrap} py-20 sm:py-28`}>
        <div className="flex items-end justify-between gap-6">
          <p className={kicker}>Two schools, one roof</p>
          <p className={`${kicker} hidden sm:block`}>
            {pad(schools.reduce((n, s) => n + s.count, 0))} programmes
          </p>
        </div>

        {/* Two matching image panels. On desktop the one under the pointer widens. */}
        <div className="mt-8 flex flex-col gap-4 lg:h-[min(80svh,46rem)] lg:min-h-[38rem] lg:flex-row">
          {schools.map((s) => (
            <article
              key={s.school}
              id={`school-${s.school}`}
              className="group relative isolate min-h-[40rem] scroll-mt-28 overflow-hidden rounded-[2rem] bg-[#171717] text-white sm:min-h-[36rem] lg:min-h-0 lg:flex-[1_1_0%] lg:transition-[flex-grow] lg:duration-700 lg:ease-[cubic-bezier(0.22,1,0.36,1)] lg:hover:flex-grow-[1.45]"
            >
              <ImageReveal className="absolute inset-0 -z-10">
                <span className="absolute inset-0 block transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:group-hover:scale-[1.05]">
                  <Photo
                    image={s.image}
                    sizes="(min-width: 1024px) 60vw, 100vw"
                    className={s.focus}
                  />
                </span>
              </ImageReveal>
              {/* Shade so the white type reads on any photograph. */}
              <span
                aria-hidden
                className="absolute inset-x-0 bottom-0 -z-10 h-[78%] bg-gradient-to-t from-[#0E0E0E]/95 via-[#0E0E0E]/55 to-transparent"
              />
              <span
                aria-hidden
                className="absolute inset-x-0 top-0 -z-10 h-32 bg-gradient-to-b from-[#0E0E0E]/35 to-transparent"
              />

              <div className="flex items-start justify-between gap-4 p-5 sm:p-7">
                <span className="grid h-16 w-16 place-items-center rounded-2xl bg-[#F5F5F2]">
                  <SchoolLogo
                    school={s.school}
                    variant="mark"
                    ground="light"
                    decorative
                    className={s.school === "aviation" ? "h-14" : "h-10"}
                  />
                </span>
                <span className="rounded-full border border-white/35 px-3.5 py-1.5 text-xs font-medium text-white/90 backdrop-blur-sm">
                  {pad(s.count)} programmes
                </span>
              </div>

              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-9">
                <p className="font-mono text-[0.6875rem] tracking-[0.2em] text-white/70 uppercase">
                  Skyora {s.name}
                </p>
                <h3 className="mt-4 max-w-xl text-[clamp(1.75rem,2.6vw,2.6rem)] leading-[1.08] font-medium tracking-[-0.025em] text-balance">
                  {s.data.title}
                </h3>
                <p className="mt-4 max-w-lg text-[0.9375rem] leading-relaxed text-white/75 sm:text-base">
                  {s.data.body}
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/20 pt-6">
                  <Link
                    href={s.data.href}
                    className="group/cta inline-flex min-h-11 items-center gap-2 rounded-full bg-[#F5F5F2] px-5 text-sm font-medium text-[#171717] transition-colors hover:bg-white focus-visible:ring-4 focus-visible:ring-white/40 focus-visible:outline-none"
                  >
                    {s.data.cta}
                    <span
                      aria-hidden
                      className="transition-transform duration-300 group-hover/cta:translate-x-1"
                    >
                      →
                    </span>
                  </Link>
                  <p className="text-sm text-white/60">{s.data.certification}</p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* How the teaching works. */}
        {mentorship && (
          <div className="mt-20 border-t border-[#171717]/15 pt-10 sm:mt-28">
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_1fr] lg:gap-24">
              <p className="font-display text-[clamp(1.6rem,2.8vw,2.5rem)] leading-[1.05] font-semibold tracking-[-0.03em]">
                {mentorship.lead}
              </p>
              <p className="max-w-xl leading-relaxed text-[#777777]">{mentorship.body}</p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

/* ── E · Why Skyora ───────────────────────────────────────────────────── */

export function HomeWhy() {
  const { scene4 } = home;
  const { why } = aboutPage;
  return (
    <section id={scene4.id} aria-labelledby="why-title">
      <div className={`${wrap} py-28 sm:py-40`}>
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className={kicker}>Why Skyora</p>
            <RevealLines
              id="why-title"
              className={`${h2Side} mt-8`}
              lines={toneLines(why.heading, 2)}
            />
            <p className="mt-6 max-w-sm text-lg leading-relaxed text-[#777777]">{why.lead}</p>
          </div>
          <StaggerGroup>
            <ol className={`border-t ${rule}`}>
              {why.items.map((item, i) => (
                <li
                  key={item.title}
                  data-stagger
                  className={`grid gap-3 border-b ${rule} py-9 sm:grid-cols-[5rem_1fr] sm:gap-6 sm:py-11`}
                >
                  <span className="font-mono text-sm text-[#777777]">{pad(i + 1)}</span>
                  <div>
                    <h3 className="font-display text-[clamp(1.75rem,3.2vw,3rem)] leading-none font-semibold tracking-[-0.035em]">
                      {item.title}
                    </h3>
                    <p className="mt-4 max-w-lg text-lg leading-relaxed text-[#777777]">
                      {item.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </StaggerGroup>
        </div>

        {/* Proof: the counters, ruled, no cards. */}
        <div className="mt-24 sm:mt-32">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
            <p className={kicker}>{scene4.kicker}</p>
            <p className="max-w-xl text-lg leading-relaxed text-[#777777]">{scene4.body}</p>
          </div>
          <dl className={`mt-10 grid grid-cols-2 border-t border-l ${rule} lg:grid-cols-4`}>
            {stats.map((s) => (
              <div key={s.key} className={`border-r border-b ${rule} p-6 sm:p-8`}>
                <dd className="font-display text-[clamp(2.75rem,6.4vw,6rem)] leading-none font-semibold tracking-[-0.05em]">
                  <CountUp value={s.value} suffix={s.suffix} />
                </dd>
                <dt className="mt-4 text-sm text-[#777777]">{s.label}</dt>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

/* ── F · Mentors ──────────────────────────────────────────────────────── */

export function HomeMentors() {
  if (mentors.length === 0) return null;
  return (
    <section aria-labelledby="mentors-title" className="bg-[#E7E7E4]">
      <div className={`${wrap} py-28 sm:py-36`}>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:gap-24">
          <div>
            <p className={kicker}>The mentors</p>
            <h2 id="mentors-title" className={`${h2Side} mt-8`}>
              Taught by people <span className="text-[#171717]/35">who do the job.</span>
            </h2>
          </div>
        </div>
        <StaggerGroup>
          <ul className={`mt-14 grid grid-cols-1 border-t ${rule} sm:grid-cols-2 lg:grid-cols-4`}>
            {mentors.map((m, i) => (
              <li
                key={m.name}
                data-stagger
                className={`flex flex-col border-b ${rule} py-8 sm:px-6 sm:first:pl-0 lg:border-b-0 lg:not-first:border-l`}
              >
                <p className="font-mono text-xs text-[#777777]">{pad(i + 1)}</p>
                <h3 className="font-display mt-10 text-[1.75rem] leading-[1.05] font-semibold tracking-[-0.03em] lg:mt-20">
                  {m.name}
                </h3>
                <p className={`${kicker} mt-3`}>{m.role}</p>
                <p className="mt-4 leading-relaxed text-[#777777]">{m.bio}</p>
              </li>
            ))}
          </ul>
        </StaggerGroup>
      </div>
    </section>
  );
}

/* ── FAQ ──────────────────────────────────────────────────────────────── */

/** Questions answered with the site's own statements, grouped like the reference. */
export function homeFaqGroups() {
  const fromCourse = (slug: string) => courses.find((c) => c.slug === slug)?.faqs ?? [];
  return [
    {
      name: "Admissions",
      items: [
        {
          q: "Is there an entrance exam or an application fee?",
          a: "No. There is no entrance exam and no application fee — just a free counselling session that maps the right track for you.",
        },
        {
          q: "Who is eligible?",
          a: admissionsPage.eligibility.body,
        },
        {
          q: "When does the next batch start?",
          a: admissionsPage.dates.body,
        },
      ],
    },
    { name: "Aviation", items: fromCourse("cabin-crew-training") },
    {
      name: "IT & Software",
      items: [...fromCourse("ai-ml"), ...fromCourse("data-science")].slice(0, 3),
    },
  ];
}

export function HomeFaq() {
  const groups = homeFaqGroups();
  // Running question number across the groups.
  const offset = groups.map((_, i) =>
    groups.slice(0, i).reduce((sum, g) => sum + g.items.length, 0),
  );
  return (
    <section aria-labelledby="faq-title">
      <div
        className={`${wrap} grid grid-cols-1 gap-14 py-28 sm:py-40 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24`}
      >
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className={kicker}>FAQ</p>
          <RevealLines
            id="faq-title"
            className={`${h2Side} mt-8`}
            lines={[
              "Good questions,",
              <span key="l2" className="text-[#171717]/35">
                straight answers.
              </span>,
            ]}
          />
          <p className="mt-6 max-w-sm leading-relaxed text-[#777777]">
            Anything else? A counsellor answers on call or WhatsApp — {site.phone.display}.
          </p>
        </div>
        <div className="space-y-12">
          {groups.map((g, gi) => (
            <div key={g.name} className="grid grid-cols-1 gap-4 sm:grid-cols-[9rem_1fr] sm:gap-8">
              <p className={`${kicker} pt-6`}>{g.name}</p>
              <div className={`border-t ${rule}`}>
                {g.items.map((f, fi) => (
                  <details key={f.q} className={`group border-b ${rule}`}>
                    <summary className="flex min-h-16 cursor-pointer list-none items-center gap-5 py-5 [&::-webkit-details-marker]:hidden">
                      <span className="w-6 shrink-0 font-mono text-xs text-[#777777]">
                        {pad(offset[gi]! + fi + 1)}
                      </span>
                      <span className="flex-1 text-lg font-medium">{f.q}</span>
                      <span
                        aria-hidden
                        className="relative grid h-8 w-8 shrink-0 place-items-center rounded-full border border-[#171717]/20 transition-colors group-open:bg-[#171717] group-open:text-white"
                      >
                        <span className="absolute h-px w-3 bg-current" />
                        <span className="absolute h-3 w-px bg-current transition-transform duration-300 group-open:scale-y-0" />
                      </span>
                    </summary>
                    <p className="pb-6 pl-11 leading-relaxed text-[#777777]">{f.a}</p>
                  </details>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
