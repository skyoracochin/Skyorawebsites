"use client";

import gsap from "gsap";
import { cn } from "@/lib/utils";
import { PIN_OFFSET, useScene } from "./useScene";

const toneClass = {
  paper: "bg-paper text-ink",
  accent: "bg-story text-white",
  blue: "bg-story text-white",
  ink: "bg-ink text-white",
} as const;

/**
 * Chapter break: three full-width typographic frames.
 *
 * On desktop the section pins and each frame slides up over the last, its
 * lines rising out of their own baselines while the previous frame's words
 * drift up and dim behind it — one continuous move from white, to Skyora
 * blue, to black, rather than three separate banners.
 *
 * Without the pin the frames simply stack, each a large block of type.
 */
export type Statement = { text: string[]; tone: keyof typeof toneClass };

export function StoryStatements({
  statements,
  label,
}: {
  statements: Statement[];
  /** Small kicker over each frame, e.g. "Skyora Aviation". */
  label: string;
}) {
  const ref = useScene<HTMLElement>((root) => {
    const pin = root.querySelector("[data-pin]");
    const frames = gsap.utils.toArray<HTMLElement>("[data-frame]", root);
    const n = frames.length;
    if (!pin || n === 0) return;

    const linesOf = (frame: HTMLElement) => frame.querySelectorAll("[data-line]");

    gsap.set(frames.slice(1), { yPercent: 100 });
    frames.slice(1).forEach((f) => gsap.set(linesOf(f), { yPercent: 105 }));

    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: {
        trigger: pin,
        start: `top top+=${PIN_OFFSET}`,
        end: `+=${n * 55}%`,
        pin: true,
        scrub: 0.4,
      },
    });

    tl.to({}, { duration: 0.15 });
    for (let i = 1; i < n; i += 1) {
      const at = 0.15 + (i - 1) * 1.1;
      tl.to(frames[i]!, { yPercent: 0, duration: 0.7, ease: "power3.inOut" }, at)
        .to(
          linesOf(frames[i - 1]!),
          { yPercent: -35, opacity: 0.25, duration: 0.7, stagger: 0.05 },
          at,
        )
        .to(
          linesOf(frames[i]!),
          { yPercent: 0, duration: 0.55, stagger: 0.08, ease: "power3.out" },
          at + 0.3,
        );
    }
    tl.to({}, { duration: 0.15 });
  });

  return (
    <section ref={ref} aria-label={label} className="bg-paper">
      <div data-pin className="story:h-[calc(100svh-116px)] story:overflow-hidden relative">
        {statements.map((statement, i) => (
          <div
            key={statement.text.join(" ")}
            data-frame
            className={cn(
              "story:absolute story:inset-0 story:min-h-0 story:px-16 story:py-14 flex min-h-[62svh] items-end px-5 py-16 sm:px-10",
              toneClass[statement.tone],
            )}
          >
            <div className="w-full">
              <p className="mb-6 font-mono text-xs tracking-[0.22em] uppercase opacity-60">
                {label} · {String(i + 1).padStart(2, "0")}
              </p>
              <p className="font-display story:text-[min(11.5vw,24vh)] text-[clamp(2.1rem,11vw,13rem)] leading-[0.84] font-semibold tracking-[-0.05em] uppercase">
                {statement.text.map((line) => (
                  <span key={line} className="block overflow-hidden pb-[0.06em]">
                    <span data-line className="block">
                      {line}
                    </span>
                  </span>
                ))}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
