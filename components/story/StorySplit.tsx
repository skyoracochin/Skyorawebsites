"use client";

import type { ReactNode } from "react";
import gsap from "gsap";
import type { AviationImageKey } from "@/content/site/aviationImages";
import { cn } from "@/lib/utils";
import { ChapterIndex, Label, StoryImage } from "./primitives";
import { PIN_OFFSET, useScene } from "./useScene";

export type SplitItem = {
  key: string;
  title: string;
  body: string;
  /** Extra detail under the body — a course's duration, roles and link. */
  meta?: ReactNode;
  /** Photograph shown in the right panel while this item is active. */
  image?: AviationImageKey;
  /** For typographic panels: the word set large in the right panel. */
  word?: string;
  /** For "panel" visuals: anything — e.g. a course's curriculum. */
  panel?: ReactNode;
};

type Tone = "paper" | "ink";

const sectionTone: Record<Tone, string> = {
  paper: "bg-paper text-ink",
  ink: "bg-ink text-white",
};

const mutedTone: Record<Tone, string> = {
  paper: "text-ink/65",
  ink: "text-white/65",
};

/** Accent for small text: the fill colour on paper, the brighter variant on ink. */
const accentText: Record<Tone, string> = {
  paper: "text-story",
  ink: "text-story-bright",
};

const ruleTone: Record<Tone, string> = {
  paper: "border-ink/15",
  ink: "border-white/15",
};

/** Typographic panels alternate blue and black, so each reason reads as a new frame. */
const panelTones = ["bg-story text-white", "bg-ink text-white"] as const;

/**
 * The pinned split screen at the heart of the page.
 *
 * Left: a chapter title and a numbered list. Right: a panel per item —
 * photographs, or large typography. On desktop the section pins and each
 * viewport of scroll advances one item: the active entry lifts to full
 * opacity and opens its detail, the previous one closes, and the right panel
 * cross-fades to the matching frame while the new photograph settles in scale.
 *
 * Inactive details are collapsed with height and opacity, never `visibility`,
 * so the links inside stay keyboard-reachable; focusing one scrolls the story
 * to its step.
 *
 * Phones, tablets and reduced motion get the same content stacked, every
 * detail open and each photograph inline beneath its entry.
 */
export function StorySplit({
  id,
  index,
  title,
  intro,
  items,
  tone,
  visual,
  dense = false,
  flip = false,
}: {
  id: string;
  index: string;
  title: string;
  intro: string;
  items: SplitItem[];
  tone: Tone;
  /**
   * image — a photograph per item, cross-fading.
   * type  — one large word per item, panels sliding over each other.
   * panel — the item's own `panel` content, panels sliding over each other.
   */
  visual: "image" | "type" | "panel";
  /** Tighter type and spacing, for entries that carry extra detail (courses). */
  dense?: boolean;
  /** Desktop only: visual on the left, the text column on the right. */
  flip?: boolean;
}) {
  const ref = useScene<HTMLElement>((root) => {
    const pin = root.querySelector<HTMLElement>("[data-pin]");
    const rows = gsap.utils.toArray<HTMLElement>("[data-item]", root);
    const bodies = gsap.utils.toArray<HTMLElement>("[data-body]", root);
    const panels = gsap.utils.toArray<HTMLElement>("[data-panel]", root);
    const media = gsap.utils.toArray<HTMLElement>("[data-panel-media]", root);
    const count = root.querySelector<HTMLElement>("[data-count]");
    const caption = root.querySelector<HTMLElement>("[data-caption]");
    const titles = rows.map((r) => r.querySelector("h3")?.textContent ?? "");
    const bar = root.querySelector<HTMLElement>("[data-bar]");
    const n = rows.length;
    if (!pin || n === 0) return;

    gsap.set(bodies, { height: 0, opacity: 0 });
    gsap.set(bodies[0]!, { height: "auto", opacity: 1 });
    gsap.set(rows, { opacity: 0.32 });
    gsap.set(rows[0]!, { opacity: 1 });
    // Photographs cross-fade; typographic panels slide up over the last one,
    // because two words cross-fading read as a smudge, not a transition.
    const slide = visual !== "image";
    if (slide) gsap.set(panels.slice(1), { yPercent: 100 });
    else {
      gsap.set(panels, { autoAlpha: 0 });
      gsap.set(panels[0]!, { autoAlpha: 1 });
    }
    if (media.length > 1) gsap.set(media.slice(1), { scale: 1.1 });
    gsap.set(bar, { scaleX: 1 / n });

    // Short holds at each end: long ones are scroll that visibly does nothing,
    // which reads as the page being stuck.
    const HOLD = 0.2;
    const tl = gsap.timeline({ defaults: { ease: "none" } });

    for (let i = 1; i < n; i += 1) {
      const at = HOLD + (i - 1);
      tl.to(bodies[i - 1]!, { height: 0, opacity: 0, duration: 0.45, ease: "power2.inOut" }, at)
        .to(bodies[i]!, { height: "auto", opacity: 1, duration: 0.45, ease: "power2.inOut" }, at)
        .to(rows[i - 1]!, { opacity: 0.32, duration: 0.35 }, at)
        .to(rows[i]!, { opacity: 1, duration: 0.35 }, at);
      if (slide) {
        tl.to(panels[i]!, { yPercent: 0, duration: 0.6, ease: "power3.inOut" }, at);
      } else {
        tl.to(panels[i]!, { autoAlpha: 1, duration: 0.45 }, at).to(
          panels[i - 1]!,
          { autoAlpha: 0, duration: 0.45 },
          at + 0.15,
        );
      }
      if (media[i]) tl.to(media[i]!, { scale: 1, duration: 1, ease: "power1.out" }, at);
    }
    tl.to({}, { duration: HOLD });
    tl.to(bar, { scaleX: 1, duration: tl.duration(), ease: "none" }, 0);

    const st = gsap
      .timeline({
        scrollTrigger: {
          trigger: pin,
          start: `top top+=${PIN_OFFSET}`,
          // ~55% of a viewport per item: enough to read each step, short enough
          // that the pin never feels like a wall.
          end: `+=${n * 55}%`,
          pin: true,
          scrub: 0.4,
          onUpdate(self) {
            const active = Math.min(n - 1, Math.floor(self.progress * n));
            const num = String(active + 1).padStart(2, "0");
            if (count) count.textContent = `${num} / ${String(n).padStart(2, "0")}`;
            // One caption that switches, rather than one per photo: two
            // captions cross-fading over each other read as garbled text.
            if (caption) caption.textContent = `${num} — ${titles[active]}`;
          },
        },
      })
      .add(tl).scrollTrigger;

    // Keyboard: focusing a link inside a collapsed entry scrolls to its step.
    rows.forEach((row, i) => {
      row.addEventListener("focusin", () => {
        if (!st) return;
        const progress = (HOLD + i) / tl.duration();
        const y = st.start + (st.end - st.start) * Math.min(progress, 0.999);
        if (Math.abs(window.scrollY - y) > 4) window.scrollTo({ top: y, behavior: "instant" });
      });
    });
  });

  const titleId = `${id}-title`;

  return (
    <section
      ref={ref}
      id={id}
      aria-labelledby={titleId}
      className={cn("story:scroll-mt-[116px] scroll-mt-[108px]", sectionTone[tone])}
    >
      <div
        data-pin
        className={cn(
          "story:grid story:h-[calc(100svh-116px)]",
          flip ? "story:grid-cols-[54fr_46fr]" : "story:grid-cols-[46fr_54fr]",
          sectionTone[tone],
        )}
      >
        <div
          className={cn(
            "story:mx-0 story:max-w-none story:justify-center story:py-8 mx-auto flex w-full max-w-3xl flex-col px-5 py-20 sm:px-10 sm:py-28",
            flip ? "story:order-2 story:pr-16 story:pl-14" : "story:pr-14 story:pl-16",
          )}
        >
          <div className={accentText[tone]}>
            <ChapterIndex index={index}>{title}</ChapterIndex>
          </div>
          <h2
            id={titleId}
            className={cn(
              "font-display mt-5 text-[clamp(2.5rem,6vw,5rem)] leading-[0.9] font-semibold tracking-[-0.04em] uppercase",
              dense ? "story:text-[min(4.2vw,7vh)]" : "story:text-[min(4.8vw,9vh)]",
            )}
          >
            {title}
          </h2>
          <p
            className={cn(
              "mt-5 max-w-md text-base leading-relaxed sm:text-lg",
              dense
                ? "story:[@media(max-height:980px)]:hidden"
                : "story:[@media(max-height:800px)]:hidden",
              mutedTone[tone],
            )}
          >
            {intro}
          </p>

          <ol className={cn("story:mt-[4vh] mt-10 border-t", ruleTone[tone])}>
            {items.map((item, i) => (
              <li
                key={item.key}
                data-item
                className={cn(
                  "border-b py-6",
                  dense ? "story:py-[1.1vh]" : "story:py-[1.6vh]",
                  ruleTone[tone],
                )}
              >
                <div className="flex items-baseline gap-5">
                  <span
                    className={cn("w-8 shrink-0 font-mono text-sm font-medium", accentText[tone])}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3
                    className={cn(
                      "font-display text-[clamp(1.375rem,2.3vw,2rem)] leading-tight font-semibold tracking-[-0.02em]",
                      dense ? "story:text-[min(1.7vw,2.9vh)]" : "story:text-[min(2.1vw,3.6vh)]",
                    )}
                  >
                    {item.title}
                  </h3>
                </div>
                <div data-body className="overflow-hidden">
                  <div className="pt-3 pl-13">
                    <p className={cn("max-w-md text-[0.9375rem] leading-relaxed", mutedTone[tone])}>
                      {item.body}
                    </p>
                    {item.meta}
                  </div>
                </div>
                {visual === "image" && item.image && (
                  <div className="story:hidden relative mt-6 aspect-[4/3] overflow-hidden bg-[#0c1220]">
                    <StoryImage image={item.image} sizes="(min-width: 640px) 80vw, 100vw" />
                  </div>
                )}
              </li>
            ))}
          </ol>

          <div aria-hidden className="story:flex mt-7 hidden items-center gap-5">
            <Label data-count className={mutedTone[tone]}>
              01 / {String(items.length).padStart(2, "0")}
            </Label>
            <span
              className={cn("relative h-px w-32", tone === "paper" ? "bg-ink/15" : "bg-white/15")}
            >
              <span data-bar className="bg-story absolute inset-0 origin-left" />
            </span>
          </div>
        </div>

        {/* Visual panel (right, or left when flipped): desktop only. */}
        <div
          aria-hidden
          className={cn("story:block relative hidden overflow-hidden", flip && "story:order-1")}
        >
          {visual === "image" && (
            <Label data-caption className="absolute bottom-8 left-10 z-10 text-white/80">
              01 — {items[0]?.title}
            </Label>
          )}
          {items.map((item, i) =>
            visual === "image" && item.image ? (
              <div key={item.key} data-panel className="absolute inset-0 bg-[#0c1220]">
                <div data-panel-media className="absolute inset-0">
                  <StoryImage image={item.image} priority={false} />
                </div>
                <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(8,9,11,0.55),transparent_45%)]" />
              </div>
            ) : (
              <div
                key={item.key}
                data-panel
                className={cn(
                  "absolute inset-0 flex items-center justify-center p-12",
                  panelTones[i % panelTones.length],
                )}
              >
                <span className="absolute top-12 left-12 font-mono text-sm tracking-[0.2em] opacity-70">
                  {String(i + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
                </span>
                {visual === "panel" ? (
                  <div className="h-full w-full pt-14">{item.panel}</div>
                ) : (
                  <span className="font-display text-center text-[min(6.9vw,19vh)] leading-[0.82] font-semibold tracking-[-0.05em] uppercase">
                    {item.word}
                  </span>
                )}
              </div>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
