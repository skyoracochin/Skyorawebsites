import { PhotoCredit } from "@/components/site/PhotoCredit";
import Image from "next/image";
import Link from "next/link";
import type { Course } from "@/content/site/types";
import { aviationCourses, site } from "@/content/site";
import { aviationImages } from "@/content/site/aviationImages";
import { aviationCourseImages, withoutTodo } from "@/content/site/aviationCoursePages";
import { Label, StoryButton, StoryImage } from "@/components/story/primitives";
import { SchoolLogo } from "@/components/site/SchoolLogo";
import { Reveal } from "@/components/story/Reveal";

/**
 * An aviation course page.
 *
 * Same family as /aviation — photography, huge uppercase Clash, the paper and
 * ink grounds, aviation blue, mono labels — but quieter: nothing pins, nothing
 * scrubs. The hero is split (title beside a tall photograph) rather than a
 * full-bleed scene, a facts bar answers the first questions, and the rest
 * reads top to bottom with sections fading up once as they arrive.
 *
 * Every fact comes from the course record. Notes the client still has to
 * confirm ("TODO: …") are dropped, never shown.
 */

const pad = (n: number) => String(n).padStart(2, "0");

export function AviationCourse({ course }: { course: Course }) {
  const index = aviationCourses.findIndex((c) => c.slug === course.slug);
  const images = aviationCourseImages[course.slug] ?? { hero: "terminal", detail: "runway-dusk" };
  const others = aviationCourses.filter((c) => c.slug !== course.slug);
  const hasDuration = !course.duration.startsWith("TODO");
  const eligibility = withoutTodo(course.eligibility);
  const wa = `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(
    `Hi, I want to know more about ${course.title}`,
  )}`;

  const facts = [
    ...(hasDuration ? [{ label: "Duration", value: course.duration }] : []),
    { label: "Mode", value: course.mode === "offline" ? "Classroom & practicals" : course.mode },
    { label: "Modules", value: String(course.syllabus.length) },
    { label: "Certificate", value: course.certification },
  ];

  return (
    <div className="bg-ink text-white">
      {/* ── Hero: title beside a tall photograph ─────────────────────────── */}
      <section aria-labelledby="course-title" className="relative isolate overflow-hidden">
        {images.backdrop && (
          // Right-hand two thirds on desktop: a portrait photograph stretched
          // across the full width would be enlarged too far and turn soft.
          <div aria-hidden className="absolute inset-y-0 right-0 -z-10 w-full lg:w-[68%]">
            <StoryImage
              image={images.backdrop}
              priority
              sizes="100vw"
              className={`${images.backdropFocus ?? "object-[50%_38%]"} opacity-70`}
            />
            {/* Darkest behind the title, lighter toward the photograph. */}
            <div className="from-ink via-ink/75 to-ink/30 lg:via-ink/55 absolute inset-0 bg-gradient-to-r" />
            <div className="from-ink absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t to-transparent" />
          </div>
        )}
        <div className="mx-auto grid max-w-[90rem] grid-cols-1 gap-10 px-5 pt-28 pb-14 sm:px-10 sm:pt-32 lg:h-[calc(100svh-8.25rem)] lg:min-h-[34rem] lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-16 lg:pt-[calc(72px+5vh)] lg:pb-[5vh]">
          <div className="flex flex-col justify-end">
            <div className="flex items-center gap-4 motion-safe:animate-[rise_0.9s_cubic-bezier(0.22,1,0.36,1)_both]">
              <SchoolLogo school="aviation" variant="mark" decorative className="-my-3 h-20" />
              <Label className="text-white/60">
                <Link href="/aviation" className="hover:text-white">
                  Skyora School of Aviation
                </Link>{" "}
                · Course {pad(index + 1)} / {pad(aviationCourses.length)}
              </Label>
            </div>
            <h1
              id="course-title"
              className="font-display mt-6 text-[clamp(2.9rem,7.4vw,7.25rem)] leading-[0.88] font-semibold tracking-[-0.045em] text-balance uppercase motion-safe:animate-[rise_1s_0.08s_cubic-bezier(0.22,1,0.36,1)_both] lg:text-[min(6.4vw,11vh)]"
            >
              {course.title}
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-white/75 motion-safe:animate-[rise_1s_0.16s_cubic-bezier(0.22,1,0.36,1)_both] sm:text-xl lg:mt-[3.5vh]">
              {course.shortDescription}
            </p>
            <div className="mt-9 flex flex-wrap gap-3 motion-safe:animate-[rise_1s_0.24s_cubic-bezier(0.22,1,0.36,1)_both] lg:mt-[4vh]">
              <StoryButton href="/contact">Enquire now</StoryButton>
              <a
                href={wa}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-[3px] border border-white/50 px-6 font-mono text-[0.8125rem] font-medium tracking-[0.12em] text-white uppercase transition-colors duration-300 hover:border-white hover:bg-white/10"
              >
                Ask on WhatsApp
              </a>
            </div>
          </div>

          {/* With a backdrop the photograph behind the hero takes this side. */}
          {!images.backdrop && (
            <div className="relative aspect-[4/5] overflow-hidden motion-safe:animate-[unveil_1.4s_0.1s_cubic-bezier(0.76,0,0.24,1)_both] lg:aspect-auto">
              <StoryImage
                image={images.hero}
                priority
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="motion-safe:animate-[settle_2.2s_0.1s_cubic-bezier(0.22,1,0.36,1)_both]"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"
              />
            </div>
          )}
        </div>

        {/* Facts bar */}
        <dl className="border-y border-white/12">
          <div className="mx-auto grid max-w-[90rem] grid-cols-2 px-5 sm:px-10 lg:grid-cols-4 lg:px-16">
            {facts.map((f, i) => (
              <div
                key={f.label}
                className={`border-white/12 py-6 pr-4 ${i % 2 ? "pl-4 sm:pl-6" : ""} ${i > 0 ? "lg:border-l lg:pl-6" : ""} ${i % 2 ? "border-l" : ""} ${i > 1 ? "border-t lg:border-t-0" : ""}`}
              >
                <dt>
                  <Label className="text-white/50">{f.label}</Label>
                </dt>
                <dd className="font-display mt-2 text-lg leading-snug font-semibold [overflow-wrap:anywhere] sm:text-xl">
                  {f.value}
                </dd>
              </div>
            ))}
          </div>
        </dl>
      </section>

      {/* ── Overview: description + highlights, on paper ─────────────────── */}
      <section aria-labelledby="overview" className="bg-paper text-ink">
        <div className="mx-auto grid max-w-[90rem] grid-cols-1 gap-14 px-5 py-24 sm:px-10 sm:py-32 lg:grid-cols-[1.25fr_1fr] lg:gap-20 lg:px-16">
          <Reveal>
            <Label className="text-story">01 — The course</Label>
            <h2 id="overview" className="sr-only">
              About the course
            </h2>
            <p className="font-display mt-7 text-[clamp(1.6rem,2.6vw,2.4rem)] leading-[1.18] font-medium tracking-[-0.02em]">
              {course.description}
            </p>
          </Reveal>
          <Reveal delay={120} className="lg:pt-12">
            <Label className="text-ink/55">What you get</Label>
            <ul className="border-ink/15 mt-5 border-t">
              {course.highlights.map((h, i) => (
                <li key={h} className="border-ink/15 flex gap-5 border-b py-4 text-lg leading-snug">
                  <span className="text-story w-6 shrink-0 font-mono text-sm leading-7">
                    {pad(i + 1)}
                  </span>
                  {h}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* ── Flight plan: the syllabus, sticky heading + photograph ───────── */}
      <section aria-labelledby="syllabus">
        <div className="mx-auto grid max-w-[90rem] grid-cols-1 gap-12 px-5 py-24 sm:px-10 sm:py-32 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:px-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Label className="text-story-bright">02 — Flight plan</Label>
            <h2
              id="syllabus"
              className="font-display mt-6 text-[clamp(2.4rem,4.6vw,4.5rem)] leading-[0.9] font-semibold tracking-[-0.04em] uppercase"
            >
              {course.syllabus.length} modules,
              <br />
              <span className="font-extralight">in order.</span>
            </h2>
            <div className="relative mt-10 hidden aspect-[4/3] overflow-hidden lg:block">
              <StoryImage image={images.detail} sizes="35vw" />
            </div>
          </div>

          <ol className="border-t border-white/15">
            {course.syllabus.map((m, i) => (
              <Reveal as="li" key={m.module} className="group border-b border-white/15">
                <div className="grid grid-cols-[auto_1fr] gap-x-6 py-8 sm:gap-x-10 sm:py-10">
                  <span className="font-display w-[1.25em] text-[clamp(2.75rem,5vw,4.5rem)] leading-[0.8] font-extralight tracking-[-0.04em] text-white/25 transition-colors duration-500 group-hover:text-[var(--color-story-bright)]">
                    {pad(i + 1)}
                  </span>
                  <div>
                    <h3 className="font-display text-[clamp(1.35rem,2.2vw,2rem)] leading-tight font-semibold tracking-[-0.02em]">
                      {m.module}
                    </h3>
                    {m.topics.length > 0 && (
                      <ul className="mt-4 flex flex-wrap gap-2">
                        {m.topics.map((t) => (
                          <li
                            key={t}
                            className="rounded-[3px] border border-white/15 px-3 py-1.5 text-sm text-white/70"
                          >
                            {t}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ── Where it leads ───────────────────────────────────────────────── */}
      <section aria-labelledby="careers" className="bg-paper text-ink">
        <div className="mx-auto max-w-[90rem] px-5 py-24 sm:px-10 sm:py-32 lg:px-16">
          <Reveal>
            <Label className="text-story">03 — Where it leads</Label>
            <h2 id="careers" className="sr-only">
              Career outcomes
            </h2>
            <ul className="mt-8">
              {course.careerOutcomes.map((role, i) => (
                <li
                  key={role}
                  className="border-ink/15 flex items-baseline gap-6 border-b py-4 first:border-t sm:gap-10"
                >
                  <span className="text-story w-6 shrink-0 font-mono text-sm">{pad(i + 1)}</span>
                  <span className="font-display text-[clamp(1.9rem,4.4vw,4rem)] leading-[1] font-semibold tracking-[-0.035em] uppercase">
                    {role}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
          {course.employers.length > 0 && (
            <Reveal delay={100} className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-[0.8fr_1.2fr]">
              <Label className="text-ink/55">Where you can work</Label>
              <p className="text-ink/75 text-lg leading-relaxed">{course.employers.join(" · ")}</p>
            </Reveal>
          )}
        </div>
      </section>

      {/* ── Practical details + questions ────────────────────────────────── */}
      <section aria-labelledby="details">
        <div className="mx-auto grid max-w-[90rem] grid-cols-1 gap-16 px-5 py-24 sm:px-10 sm:py-32 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:px-16">
          <Reveal>
            <Label className="text-story-bright">04 — Before you join</Label>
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
                  <Label className="text-white/50">Fees</Label>
                </dt>
                <dd className="mt-2 text-lg leading-relaxed text-white/80">
                  {course.fees.showPublicly && course.fees.amount !== null
                    ? `₹${course.fees.amount.toLocaleString("en-IN")}`
                    : "Shared in your free counselling session, with batch timings and seat availability."}
                </dd>
              </div>
              <div>
                <dt>
                  <Label className="text-white/50">Where</Label>
                </dt>
                <dd className="mt-2 text-lg leading-relaxed text-white/80">
                  Skyora&rsquo;s Kochi centre — classroom sessions, practicals and mentor
                  consultations.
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

      {/* ── The other aviation courses ───────────────────────────────────── */}
      <section aria-labelledby="more" className="border-t border-white/12">
        <div className="mx-auto max-w-[90rem] px-5 py-20 sm:px-10 sm:py-24 lg:px-16">
          <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
            <h2
              id="more"
              className="font-display text-[clamp(1.75rem,3vw,2.75rem)] leading-none font-semibold tracking-[-0.03em] uppercase"
            >
              More aviation courses
            </h2>
            <Link
              href="/aviation"
              className="text-story-bright inline-flex min-h-8 shrink-0 items-center font-mono text-xs tracking-[0.16em] uppercase hover:underline"
            >
              Aviation overview →
            </Link>
          </div>
          <ul className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {others.map((c) => {
              // Prefer the course's own supplied photograph (its hero backdrop).
              const pics = aviationCourseImages[c.slug];
              const img = pics?.backdrop ?? pics?.hero ?? "terminal";
              const focus = pics?.backdrop ? (pics.backdropFocus ?? "object-center") : "";
              const n = aviationCourses.findIndex((x) => x.slug === c.slug) + 1;
              return (
                <li key={c.slug}>
                  <Link href={`/courses/${c.slug}`} className="group block">
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <Image
                        src={aviationImages[img].src}
                        alt=""
                        fill
                        sizes="(min-width: 768px) 30vw, 100vw"
                        className={`object-cover ${focus} transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]`}
                      />
                      <div
                        aria-hidden
                        className="absolute inset-0 bg-black/25 transition-colors duration-500 group-hover:bg-black/10"
                      />
                      <PhotoCredit
                        author={aviationImages[img].author}
                        license={aviationImages[img].license}
                      />
                    </div>
                    <div className="mt-4 flex items-baseline gap-4">
                      <span className="text-story-bright font-mono text-xs">{pad(n)}</span>
                      <span className="font-display text-xl leading-tight font-semibold group-hover:underline">
                        {c.title}
                      </span>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* ── Close ────────────────────────────────────────────────────────── */}
      <section aria-labelledby="close" className="bg-story">
        <div className="mx-auto flex max-w-[90rem] flex-col gap-10 px-5 py-20 sm:px-10 sm:py-28 lg:flex-row lg:items-end lg:justify-between lg:px-16">
          <div>
            <SchoolLogo school="aviation" className="mb-8 h-20 sm:h-24" />
            <Label className="text-white/75">Skyora School of Aviation · Kochi</Label>
            <h2
              id="close"
              className="font-display mt-5 text-[clamp(2.5rem,6vw,5.75rem)] leading-[0.9] font-semibold tracking-[-0.045em] uppercase"
            >
              Start your
              <br />
              <span className="font-extralight">aviation career.</span>
            </h2>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/85">
              Talk to a counsellor about {course.title} — batch timings, practicals and placement
              support. Free, with no obligation.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <StoryButton href="/contact" tone="white">
              Enquire now
            </StoryButton>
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
