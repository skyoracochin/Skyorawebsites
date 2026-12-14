import Link from "next/link";
import { aviationCourses, itCourses, mentors } from "@/content/site";
import type { Course } from "@/content/site/types";
import { aboutStory } from "@/content/site/aboutStory";
import { Reveal } from "@/components/story/Reveal";
import { Contours, Kicker, Photo, Pill, TornEdge, type PhotoKey } from "./parts";
import { SchoolLogo } from "@/components/site/SchoolLogo";
import { DrawOnScroll, HeroMotion, Parallax } from "./motion";

/**
 * The /about story, top to bottom:
 *
 *   hero → our story (drawn route through three stops) → purpose (mission,
 *   vision, mentors) → two schools → School of Coding → School of Aviation →
 *   how learning works → close.
 *
 * Grounds alternate between photography, warm paper and near-black, joined by
 * torn-paper edges. Headlines are Clash Display at its lightest weight, set
 * uppercase; a heavier word marks emphasis only where the copy needs it.
 */

const PAPER = "var(--color-paper)";
const INK = "var(--color-ink)";
const pad = (n: number) => String(n).padStart(2, "0");
const hasDuration = (c: Course) => !c.duration.startsWith("TODO");
const courseMeta = (c: Course) => (hasDuration(c) ? c.duration : `${c.syllabus.length} modules`);

/** Huge light uppercase headline, one span per line. */
function Headline({
  lines,
  as: Tag = "h2",
  id,
  className,
}: {
  lines: string[];
  as?: "h1" | "h2";
  id?: string;
  className?: string;
}) {
  return (
    <Tag
      id={id}
      className={`font-display leading-[0.95] font-extralight tracking-[-0.025em] uppercase ${className ?? ""}`}
    >
      {lines.map((line) => (
        <span key={line} className="block">
          {line}
        </span>
      ))}
    </Tag>
  );
}

/* ── 01 · Hero ──────────────────────────────────────────────────────────── */

export function AboutHero() {
  const { hero } = aboutStory;
  return (
    <HeroMotion className="bg-ink relative isolate h-svh min-h-[38rem] overflow-hidden text-white">
      <div data-hero-image className="absolute inset-0 -z-10">
        <div className="absolute inset-0 motion-safe:animate-[settle_2.6s_cubic-bezier(0.22,1,0.36,1)_both]">
          <Photo image="wing-sunrise" priority />
        </div>
      </div>
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,rgba(8,9,11,0.55)_0%,rgba(8,9,11,0.15)_38%,rgba(8,9,11,0.25)_70%,rgba(8,9,11,0.6)_100%)]"
      />
      <Contours seed={4} className="-right-[18%] -bottom-[35%] -z-10 w-[75vw] text-white/15" />

      <div
        data-hero-copy
        className="mx-auto flex h-full max-w-6xl flex-col items-center justify-center px-5 pt-16 text-center"
      >
        <p className="font-mono text-xs tracking-[0.24em] text-white/80 uppercase motion-safe:animate-[rise_1s_0.1s_cubic-bezier(0.22,1,0.36,1)_both]">
          {hero.eyebrow}
        </p>
        <h1
          id="about-title"
          className="font-display mt-7 text-[clamp(2.6rem,7.2vw,7rem)] leading-[0.95] font-extralight tracking-[-0.025em] uppercase"
        >
          {hero.title.map((line, i) => (
            <span
              key={line}
              className="block motion-safe:animate-[rise_1.1s_cubic-bezier(0.22,1,0.36,1)_both]"
              style={{ animationDelay: `${0.2 + i * 0.12}s` }}
            >
              {line}
            </span>
          ))}
        </h1>
        <p className="mt-7 max-w-xl text-lg leading-relaxed text-white/85 motion-safe:animate-[rise_1s_0.5s_cubic-bezier(0.22,1,0.36,1)_both] sm:text-xl">
          {hero.lead}
        </p>
        <div className="mt-10 motion-safe:animate-[rise_1s_0.65s_cubic-bezier(0.22,1,0.36,1)_both]">
          <Pill href={hero.cta.href}>{hero.cta.label}</Pill>
        </div>
      </div>

      <TornEdge fill={PAPER} seed={11} />
    </HeroMotion>
  );
}

/* ── 02 · Our story, with the drawn route ───────────────────────────────── */

const STOP_IMAGES: PhotoKey[] = ["check-in", "laptop-coding", "mentoring"];
/** Where each stop sits on desktop, as % of the route box: left, top. */
const STOP_POS = [
  ["5%", "6%"],
  ["39%", "26%"],
  ["72%", "2%"],
];
/** The route: a pen line that loops between the three stops, edge to edge. */
const ROUTE =
  "M-20 420 C 40 400, 20 250, 70 200 C 110 160, 90 60, 170 45 C 300 25, 400 90, 440 200 C 470 290, 430 420, 490 470 C 540 510, 560 420, 520 400 C 480 380, 500 260, 560 170 C 600 110, 700 95, 800 120 C 900 145, 880 300, 910 400 C 935 480, 990 560, 1020 500 C 1045 450, 990 430, 985 380 C 975 280, 960 120, 1010 60 C 1060 0, 1180 0, 1250 30 C 1330 65, 1350 250, 1460 280";

export function AboutOurStory() {
  const { story } = aboutStory;
  return (
    <section
      id="story"
      aria-labelledby="story-title"
      className="bg-paper text-ink relative isolate scroll-mt-[72px] overflow-hidden"
    >
      <Contours seed={9} className="-bottom-[30%] -left-[25%] -z-10 w-[70vw] text-[#3d2d20]/10" />
      <div className="mx-auto max-w-[90rem] px-5 pt-24 pb-24 sm:px-10 sm:pt-32 lg:px-16 lg:pb-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
          <Reveal>
            <Kicker className="text-amber-600">{story.kicker}</Kicker>
            <Headline
              id="story-title"
              lines={[story.statement]}
              className="mt-6 text-[clamp(2.5rem,5.6vw,5.5rem)]"
            />
          </Reveal>
          <Reveal delay={120} className="lg:pt-14">
            <p className="text-ink/75 text-lg leading-relaxed sm:text-xl">{story.body}</p>
          </Reveal>
        </div>

        <DrawOnScroll className="relative mt-20 lg:mt-24 lg:h-[40rem]">
          <svg
            aria-hidden
            viewBox="0 0 1440 740"
            preserveAspectRatio="none"
            className="absolute inset-0 hidden h-full w-full overflow-visible lg:block"
          >
            <path
              data-draw
              d={ROUTE}
              fill="none"
              stroke="#b9a58c"
              strokeWidth="1.5"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          <ol className="grid grid-cols-1 gap-14 sm:grid-cols-2 lg:block">
            {story.stops.map((stop, i) => (
              <Reveal
                as="li"
                key={stop.title}
                delay={i * 120}
                className="relative lg:absolute lg:top-[var(--t)] lg:left-[var(--l)] lg:w-[22%]"
                style={{ ["--l" as string]: STOP_POS[i]![0], ["--t" as string]: STOP_POS[i]![1] }}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden lg:aspect-[5/4]">
                  <Photo image={STOP_IMAGES[i]!} sizes="(min-width: 1024px) 22vw, 90vw" />
                </div>
                <span className="bg-ink text-paper absolute -top-3 -right-3 grid h-8 w-8 place-items-center rounded-full font-mono text-xs">
                  {i + 1}
                </span>
                <h3 className="font-display mt-6 text-2xl leading-tight font-light tracking-[-0.01em] uppercase">
                  {stop.title}
                </h3>
                <p className="text-ink/70 mt-3 max-w-xs text-[0.95rem] leading-relaxed">
                  {stop.body}
                </p>
              </Reveal>
            ))}
          </ol>
        </DrawOnScroll>
      </div>
    </section>
  );
}

/* ── 03 · Purpose: mission, vision, mentors ─────────────────────────────── */

export function AboutPurpose() {
  const { purpose } = aboutStory;
  return (
    <section
      aria-labelledby="purpose-title"
      className="relative isolate overflow-hidden bg-[#1d1611] text-white"
    >
      <TornEdge fill={PAPER} position="top" seed={21} />
      <Parallax className="absolute inset-0 -z-10">
        <Photo image="terminal" sizes="100vw" />
      </Parallax>
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,rgba(29,22,17,0.82)_0%,rgba(29,22,17,0.55)_45%,rgba(29,22,17,0.94)_100%)]"
      />

      <div className="mx-auto flex max-w-[90rem] flex-col justify-between gap-14 px-5 pt-28 pb-24 sm:gap-20 sm:px-10 sm:pt-36 sm:pb-32 lg:min-h-svh lg:px-16">
        <Reveal>
          <Kicker className="text-amber-300">{purpose.kicker}</Kicker>
          <Headline
            id="purpose-title"
            lines={[purpose.title]}
            className="mt-6 max-w-3xl text-[clamp(2.4rem,5vw,4.75rem)]"
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-14 md:grid-cols-2 md:gap-20">
          {[purpose.mission, purpose.vision].map((block, i) => (
            <Reveal key={block.heading} delay={i * 140}>
              <p className="flex items-center gap-3 font-mono text-xs tracking-[0.22em] text-amber-300 uppercase">
                <span aria-hidden>✶</span>
                {block.heading}
              </p>
              <p className="font-display mt-5 text-[clamp(1.35rem,2.1vw,1.9rem)] leading-[1.3] font-light">
                {block.body}
              </p>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <p className="font-mono text-xs tracking-[0.22em] text-white/60 uppercase">
            {purpose.mentorsLabel}
          </p>
          <ul className="mt-5 grid grid-cols-2 border-t border-white/20 bg-black/25 backdrop-blur-[2px] lg:grid-cols-4">
            {mentors.map((m) => (
              <li
                key={m.name}
                className="border-b border-white/10 px-5 py-6 even:border-l lg:border-b-0 lg:border-l lg:first:border-l-0"
              >
                <p className="font-display text-lg leading-tight font-medium">{m.name}</p>
                <p className="mt-1.5 font-mono text-[0.6875rem] tracking-[0.16em] text-white/55 uppercase">
                  {m.role}
                </p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      <TornEdge fill={PAPER} seed={31} />
    </section>
  );
}

/* ── 04 · Two schools ───────────────────────────────────────────────────── */

export function AboutSchools() {
  const { schools } = aboutStory;
  const panels = [
    {
      ...schools.aviation,
      school: "aviation" as const,
      count: aviationCourses.length,
      // Navy and gold from the School of Aviation logo.
      accent: "#1e2f6e",
      glow: "rgba(228,170,48,0.16)",
    },
    {
      ...schools.coding,
      school: "coding" as const,
      count: itCourses.length,
      // Greens from the School of Coding logo.
      accent: "#2f7a17",
      glow: "rgba(120,190,50,0.16)",
    },
  ];

  return (
    <section aria-labelledby="schools-title" className="bg-paper text-ink relative isolate">
      <div className="mx-auto max-w-[90rem] px-5 py-24 sm:px-10 sm:py-32 lg:px-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-20">
          <Reveal>
            <Kicker className="text-amber-600">{schools.kicker}</Kicker>
            <Headline
              id="schools-title"
              lines={schools.title}
              className="mt-6 text-[clamp(2.5rem,5.6vw,5.5rem)]"
            />
          </Reveal>
          <Reveal delay={120}>
            <p className="text-ink/75 text-lg leading-relaxed">{schools.body}</p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2">
          {panels.map((p, i) => (
            <Reveal key={p.name} delay={i * 120}>
              <Link
                href={p.href}
                className="group border-ink/10 relative isolate flex h-full flex-col overflow-hidden border bg-white transition-[box-shadow,translate] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgba(8,9,11,0.35)]"
              >
                {/* School-colour rule that draws across on hover. */}
                <span
                  aria-hidden
                  className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 transition-transform duration-700 group-hover:scale-x-100"
                  style={{ backgroundColor: p.accent }}
                />
                {/* The logo, large, on a soft glow in the school's colour. */}
                <div
                  className="relative grid aspect-[4/3] grid-cols-1 place-items-center px-10 py-12 sm:px-16"
                  style={{
                    backgroundImage: `radial-gradient(60% 55% at 50% 50%, ${p.glow}, transparent 70%)`,
                  }}
                >
                  <SchoolLogo
                    school={p.school}
                    ground="light"
                    decorative
                    className="h-auto max-h-full w-full max-w-[26rem] object-contain transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                  />
                </div>

                <div className="border-ink/10 flex flex-1 flex-col border-t p-7 sm:p-9">
                  <h3 className="sr-only">Skyora {p.name}</h3>
                  <p
                    className="font-mono text-xs tracking-[0.2em] uppercase"
                    style={{ color: p.accent }}
                  >
                    {pad(i + 1)} · {p.count} programmes
                  </p>
                  <p className="font-display text-ink mt-4 text-[clamp(1.4rem,2.2vw,1.9rem)] leading-snug font-light">
                    {p.line}
                  </p>
                  <span className="text-ink mt-auto inline-flex items-center gap-2 pt-8 font-mono text-xs tracking-[0.18em] uppercase">
                    Explore the school
                    <span
                      aria-hidden
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── 05 · School of Coding ──────────────────────────────────────────────── */

export function AboutCoding() {
  const { coding } = aboutStory;
  return (
    <section aria-labelledby="coding-title" className="bg-ink relative isolate text-white">
      <TornEdge fill={PAPER} position="top" seed={41} />
      <div className="mx-auto grid max-w-[90rem] grid-cols-1 gap-14 px-5 pt-32 pb-28 sm:px-10 sm:pt-40 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20 lg:px-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Parallax className="relative aspect-[4/3] lg:aspect-[4/5]">
            <Photo
              image="coding-face"
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-[50%_38%]"
            />
          </Parallax>
        </div>

        <div>
          <Reveal>
            <SchoolLogo school="coding" className="mb-10 h-24 sm:h-28" />
            <Kicker className="text-teal-300">{coding.kicker}</Kicker>
            <Headline
              id="coding-title"
              lines={coding.title}
              className="mt-6 text-[clamp(2.5rem,5vw,4.75rem)]"
            />
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-white/70">{coding.body}</p>
          </Reveal>

          <ol className="mt-14 border-t border-white/15">
            {itCourses.map((c, i) => (
              <Reveal as="li" key={c.slug} delay={i * 60} className="border-b border-white/15">
                <Link
                  href={`/courses/${c.slug}`}
                  className="group flex items-center gap-5 py-6 transition-colors duration-300 hover:bg-white/[0.04] sm:gap-8 sm:px-3"
                >
                  <span className="w-6 shrink-0 font-mono text-xs text-teal-300">{pad(i + 1)}</span>
                  <span className="flex-1">
                    <span className="font-display block text-[clamp(1.3rem,2.1vw,1.9rem)] leading-tight font-light transition-transform duration-500 group-hover:translate-x-1.5">
                      {c.title}
                    </span>
                    <span className="mt-1 block text-sm text-white/55">{c.shortDescription}</span>
                  </span>
                  <span className="hidden shrink-0 font-mono text-xs tracking-[0.14em] text-white/55 uppercase sm:block">
                    {courseMeta(c)}
                  </span>
                  <span
                    aria-hidden
                    className="text-white/40 transition-colors group-hover:text-teal-300"
                  >
                    ✶
                  </span>
                </Link>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ── 06 · School of Aviation ────────────────────────────────────────────── */

export function AboutAviation() {
  const { aviation } = aboutStory;
  return (
    <section
      aria-labelledby="aviation-title"
      className="relative isolate overflow-hidden bg-[#1d1611] text-white"
    >
      <TornEdge fill={INK} position="top" seed={51} />
      <Parallax className="absolute inset-0 -z-10" amount={12}>
        <Photo image="wing-dusk" sizes="100vw" />
      </Parallax>
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,rgba(20,14,9,0.6)_0%,rgba(20,14,9,0.25)_40%,rgba(20,14,9,0.85)_100%)]"
      />

      <div className="mx-auto flex min-h-[110svh] max-w-[90rem] flex-col justify-between gap-24 px-5 pt-40 pb-32 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
          <Reveal>
            <SchoolLogo school="aviation" className="mb-10 h-20 sm:h-24" />
            <Kicker className="text-amber-300">{aviation.kicker}</Kicker>
            <Headline
              id="aviation-title"
              lines={aviation.title}
              className="mt-6 text-[clamp(2.4rem,5.4vw,5.25rem)]"
            />
          </Reveal>
          <Reveal delay={140} className="lg:pt-14">
            <p className="text-lg leading-relaxed text-white/85">{aviation.body}</p>
          </Reveal>
        </div>

        <ol className="grid grid-cols-1 border-t border-white/30 sm:grid-cols-2 lg:grid-cols-4">
          {aviationCourses.map((c, i) => (
            <Reveal as="li" key={c.slug} delay={i * 80}>
              <Link
                href={`/courses/${c.slug}`}
                className="group flex h-full flex-col gap-3 border-b border-white/15 py-7 pr-6 transition-colors duration-300 hover:bg-white/[0.06] sm:px-5 lg:border-b-0 lg:border-l lg:first:border-l-0 lg:first:pl-0"
              >
                <span className="font-mono text-xs text-amber-300">{pad(i + 1)}</span>
                <span className="font-display text-xl leading-tight font-medium">{c.title}</span>
                <span className="mt-auto font-mono text-xs tracking-[0.14em] text-white/60 uppercase">
                  {courseMeta(c)}{" "}
                  <span
                    aria-hidden
                    className="inline-block transition-transform duration-300 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </span>
              </Link>
            </Reveal>
          ))}
        </ol>
      </div>

      <TornEdge fill={PAPER} seed={61} />
    </section>
  );
}

/* ── 07 · How learning works ────────────────────────────────────────────── */

type LearningItem = (typeof aboutStory.learning.items)[number];

function Item({ item, align }: { item: LearningItem; align: "left" | "right" }) {
  return (
    <div className={`border-ink/15 border-b py-8 ${align === "right" ? "lg:text-right" : ""}`}>
      <h3 className="font-display text-2xl leading-tight font-light uppercase">{item.title}</h3>
      <p
        className={`text-ink/70 mt-3 max-w-sm leading-relaxed ${align === "right" ? "lg:ml-auto" : ""}`}
      >
        {item.body}
      </p>
    </div>
  );
}

export function AboutLearning() {
  const { learning } = aboutStory;
  const [a, b, c, d] = learning.items;

  return (
    <section
      aria-labelledby="learning-title"
      className="bg-paper text-ink relative isolate overflow-hidden"
    >
      <Contours seed={13} className="-top-[25%] -right-[30%] -z-10 w-[70vw] text-[#3d2d20]/10" />
      <div className="mx-auto max-w-[90rem] px-5 py-24 sm:px-10 sm:py-32 lg:px-16">
        <Reveal className="text-center">
          <Kicker className="justify-center text-amber-600">{learning.kicker}</Kicker>
          <Headline
            id="learning-title"
            lines={learning.title}
            className="mt-6 text-[clamp(2.5rem,5.6vw,5.5rem)]"
          />
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-x-12 lg:grid-cols-[1fr_1.05fr_1fr] lg:items-center">
          <Reveal className="border-ink/15 border-t lg:order-1">
            {a && <Item item={a} align="left" />}
            {c && <Item item={c} align="left" />}
          </Reveal>
          <div className="order-first my-10 lg:order-2 lg:my-0">
            <Parallax className="relative aspect-[3/2]">
              <Photo image="world-map" sizes="(min-width: 1024px) 34vw, 100vw" />
            </Parallax>
          </div>
          <Reveal delay={120} className="border-ink/15 border-t lg:order-3">
            {b && <Item item={b} align="right" />}
            {d && <Item item={d} align="right" />}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ── 08 · Close ─────────────────────────────────────────────────────────── */

export function AboutClose() {
  const { close } = aboutStory;
  return (
    <section
      aria-labelledby="close-title"
      className="relative isolate flex items-center overflow-hidden bg-[#1d1611] text-white lg:min-h-svh"
    >
      <TornEdge fill={PAPER} position="top" seed={71} />
      <Parallax className="absolute inset-0 -z-10" amount={10}>
        <Photo image="runway-dusk" sizes="100vw" />
      </Parallax>
      <div
        aria-hidden
        className="to-ground absolute inset-0 -z-10 bg-gradient-to-b from-black/45 via-black/30"
      />

      <div className="mx-auto w-full max-w-5xl px-5 py-28 text-center sm:px-10 sm:py-40">
        <Reveal>
          <Headline
            id="close-title"
            lines={close.title}
            className="text-[clamp(2.75rem,7.4vw,7rem)]"
          />
          <p className="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-white/85 sm:text-xl">
            {close.body}
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Pill href={close.primary.href}>{close.primary.label}</Pill>
            <Pill href={close.secondary.href} tone="outline">
              {close.secondary.label}
            </Pill>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
