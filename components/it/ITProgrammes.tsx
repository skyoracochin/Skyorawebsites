"use client";

import { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { itCourses } from "@/content/site";
import type { Course } from "@/content/site/types";
import { itShortTitles, itStack, itStory, itTracks } from "@/content/site/itStory";
import { useScene } from "@/components/story/useScene";
import { scrollToY } from "@/components/scroll/LenisProvider";
import { cn } from "@/lib/utils";
import { Kicker, Words } from "./parts";
import { Marble } from "./Marble";

/**
 * Scene 3 — the programmes, one large card at a time.
 *
 * On desktop the scene pins and scrolling slides a row of cards sideways: the
 * current programme sits large in the middle, its neighbours cut off at both
 * edges. As the next card approaches, its title brightens left to right, as if
 * read into focus; a rule along the bottom fills with progress, and the
 * programme names under it mark where you are. Each card holds briefly in the
 * centre before the row moves on. Clicking a name scrolls to that card.
 *
 * Everything is driven from one scrubbed timeline; per-card emphasis is
 * computed from the row's position in `onUpdate` and written as CSS variables,
 * so it tracks the scroll exactly in both directions.
 *
 * Without the `story:` media the cards simply stack, fully lit.
 */

const hasDuration = (c: Course) => !c.duration.startsWith("TODO");
/** Scroll per card, as a share of the viewport height. */
const PER_CARD = 55;
/** Share of each card's slot spent holding still in the centre. */
const HOLD = 0.3;

export function ITProgrammes() {
  const { programmes } = itStory;
  const cards = itTracks.flatMap((t) =>
    t.slugs
      .map((slug) => itCourses.find((c) => c.slug === slug))
      .filter((c): c is Course => Boolean(c))
      .map((course) => ({ course, track: t.title })),
  );
  const n = cards.length;
  const triggerRef = useRef<ScrollTrigger | null>(null);

  const ref = useScene<HTMLElement>((root) => {
    const track = root.querySelector<HTMLElement>("[data-track]")!;
    const els = gsap.utils.toArray<HTMLElement>("[data-card]", root);
    const labels = gsap.utils.toArray<HTMLElement>("[data-label]", root);
    const fill = root.querySelector<HTMLElement>("[data-fill]");

    // Track x that centres card i in the viewport.
    const xFor = (i: number) => {
      const card = els[i]!;
      return window.innerWidth / 2 - (card.offsetLeft + card.offsetWidth / 2);
    };

    let shown = -1;
    const paint = (pos: number) => {
      els.forEach((el, i) => {
        const d = Math.min(1, Math.abs(i - pos));
        // Title wipe: 0% (all dim) at a card's distance, 100% when centred.
        el.style.setProperty("--reveal", `${Math.round((1 - d) * 115)}%`);
        el.style.setProperty("--lit", String(0.35 + 0.65 * (1 - d)));
        el.dataset.on = String(d < 0.5);
      });
      if (fill) fill.style.transform = `scaleX(${(pos + 1) / n})`;
      const near = Math.round(pos);
      if (near !== shown) {
        shown = near;
        labels.forEach((l, i) => (l.dataset.on = String(i === near)));
      }
    };

    const state = { pos: 0 };
    const tl = gsap.timeline({
      defaults: { ease: "none" },
      onUpdate: () => paint(state.pos),
      scrollTrigger: {
        trigger: root,
        start: "top top",
        end: `+=${n * PER_CARD}%`,
        pin: true,
        scrub: 0.6,
        invalidateOnRefresh: true,
      },
    });
    tl.set(track, { x: () => xFor(0) }, 0);
    for (let i = 1; i < n; i++) {
      const at = i - 1 + HOLD / 2;
      tl.to(track, { x: () => xFor(i), duration: 1 - HOLD, ease: "power2.inOut" }, at);
      tl.to(state, { pos: i, duration: 1 - HOLD, ease: "power2.inOut" }, at);
    }
    tl.to({}, { duration: HOLD / 2 }, n - 1);
    triggerRef.current = tl.scrollTrigger ?? null;
    paint(0);

    return () => {
      triggerRef.current = null;
      for (const el of els) {
        el.style.removeProperty("--reveal");
        el.style.removeProperty("--lit");
        delete el.dataset.on;
      }
      for (const l of labels) delete l.dataset.on;
    };
  });

  // Scroll to the middle of card i's hold. The timeline lasts n − 1 units and
  // card i holds centred from i − HOLD/2 to i + HOLD/2, so that is i / (n − 1).
  const jump = (i: number) => {
    const st = triggerRef.current;
    if (!st) return;
    scrollToY(st.start + ((st.end - st.start) * i) / (n - 1));
  };

  return (
    <section
      ref={ref}
      id="programmes"
      aria-labelledby="programmes-title"
      className="bg-ink relative isolate overflow-hidden text-white"
    >
      <Marble className="absolute inset-0 -z-10 h-full w-full opacity-70" />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(120%_80%_at_50%_45%,transparent_35%,rgba(8,9,11,0.9)_100%)]"
      />

      <div className="story:h-svh story:pt-[calc(72px+4.5vh)] story:pb-[4vh] flex flex-col py-24 sm:py-32">
        <div className="mx-auto w-full max-w-[90rem] px-5 sm:px-10 lg:px-16">
          <Kicker index={programmes.index}>{programmes.kicker}</Kicker>
          <h2
            id="programmes-title"
            className="font-display story:text-[min(4.6vw,8.2vh)] mt-5 text-[clamp(2.25rem,5.6vw,5.25rem)] leading-[0.95] tracking-[-0.035em] uppercase"
          >
            {programmes.title.map((run, i) => (
              <span key={i} className="block">
                <Words runs={[run]} />
              </span>
            ))}
          </h2>
        </div>

        {/* The row. On desktop it is wider than the screen and slides. */}
        <div className="story:mt-[5vh] story:flex-1 story:min-h-0 mt-12 flex items-stretch">
          <ol
            data-track
            className="story:flex story:w-max story:gap-14 story:px-0 story:h-full mx-auto grid w-full max-w-[90rem] grid-cols-1 gap-4 px-5 will-change-transform sm:px-10 lg:px-16"
          >
            {cards.map(({ course, track }, i) => (
              <li
                key={course.slug}
                data-card
                className="group story:w-[min(56vw,68rem)] story:shrink-0 story:min-h-0 story:p-[min(3rem,4.4vh)]! relative flex min-h-[24rem] flex-col overflow-hidden border border-white/15 bg-[rgba(10,11,13,0.7)] p-7 transition-colors duration-500 data-[on=true]:border-white/45 sm:p-10 xl:p-12"
              >
                <div className="flex items-start justify-between gap-8">
                  <span className="font-mono text-xs tracking-[0.2em] text-white/60 tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="max-w-[60%] text-right font-mono text-[0.6875rem] leading-[1.9] tracking-[0.16em] text-white/55 uppercase">
                    {(itStack[course.slug] ?? []).join(" · ")}
                  </p>
                </div>

                <p className="mt-2 font-mono text-[0.6875rem] tracking-[0.2em] text-[var(--color-story-bright)] uppercase">
                  {track}
                </p>
                <h3
                  className="story:text-[min(3.4vw,6.4vh)] story:text-transparent story:mt-[3vh] mt-8 [background-clip:text] text-[clamp(2rem,6vw,3.5rem)] leading-[1.02] font-normal tracking-[-0.03em] text-white [-webkit-background-clip:text]"
                  style={{
                    backgroundImage:
                      "linear-gradient(90deg, #fff var(--reveal, 100%), rgba(255,255,255,0.28) var(--reveal, 100%))",
                  }}
                >
                  {course.title}
                </h3>
                <p
                  className="story:mt-[2vh] story:text-[min(1.125rem,2.5vh)] mt-5 max-w-lg text-base leading-relaxed text-white/75 sm:text-lg"
                  style={{ opacity: "var(--lit, 1)" }}
                >
                  {course.shortDescription}
                </p>

                <div
                  className="story:pt-[2vh] relative z-10 mt-auto flex items-center gap-8 pt-8"
                  style={{ opacity: "var(--lit, 1)" }}
                >
                  <Link
                    href={`/courses/${course.slug}`}
                    className="group/link inline-flex min-h-11 items-center gap-3 font-mono text-xs font-medium tracking-[0.2em] text-white uppercase"
                  >
                    Explore
                    <span className="sr-only"> {course.title}</span>
                    <svg
                      viewBox="0 0 12 12"
                      aria-hidden
                      className="h-3 w-3 fill-none stroke-current transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                      strokeWidth="1.4"
                    >
                      <path d="M3 9 9 3M4 3h5v5" />
                    </svg>
                  </Link>
                  <span className="font-mono text-xs tracking-[0.16em] text-white/50 uppercase">
                    {hasDuration(course) ? course.duration : `${course.syllabus.length} modules`}
                  </span>
                </div>

                {/* The oversized number, thin and faint, bottom right. */}
                <span
                  aria-hidden
                  className="font-display story:text-[min(10vw,19vh)] pointer-events-none absolute right-[4%] bottom-[2%] text-[clamp(6rem,14vw,10rem)] leading-none font-extralight tracking-[-0.05em] text-white/[0.09] transition-colors duration-700 group-data-[on=true]:text-white/[0.16]"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
              </li>
            ))}
          </ol>
        </div>

        {/* Progress rule and programme names. Desktop only: elsewhere the cards just stack. */}
        <nav
          aria-label="IT programmes"
          className="story:block mx-auto mt-[4.5vh] hidden w-full max-w-[90rem] px-5 sm:px-10 lg:pr-28 lg:pl-16"
        >
          <div className="relative h-px bg-white/15">
            <span
              data-fill
              className="absolute inset-0 origin-left bg-white"
              style={{ transform: `scaleX(${1 / n})` }}
            />
          </div>
          <ol className="mt-5 flex justify-between gap-4">
            {cards.map(({ course }, i) => (
              <li key={course.slug}>
                <button
                  type="button"
                  data-label
                  onClick={() => jump(i)}
                  className={cn(
                    "min-h-8 font-mono text-[0.6875rem] tracking-[0.16em] whitespace-nowrap text-white/45 uppercase transition-colors duration-300 hover:text-white/80",
                    "data-[on=true]:text-white",
                  )}
                >
                  {String(i + 1).padStart(2, "0")} {itShortTitles[course.slug] ?? course.title}
                </button>
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </section>
  );
}
