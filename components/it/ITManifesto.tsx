"use client";

import gsap from "gsap";
import { itStory } from "@/content/site/itStory";
import { useScene } from "@/components/story/useScene";
import { SchoolLogo } from "@/components/site/SchoolLogo";
import { Texture, Words } from "./parts";

/**
 * Scene 1 — the statement.
 *
 * The department's own description, set very large in two weights on the dark
 * textured ground. On desktop the scene pins and scroll position drives a
 * reading light through it: each word brightens as the light reaches it, the
 * thin connecting words then settle back, and the bold ones — beginners,
 * engineers, data scientists, shipping, code reviews — stay lit. Scroll back
 * and the light runs backwards; nothing plays on its own.
 *
 * The scene ends by easing the statement back so the diagram below arrives on
 * the same ground. Without the `story:` media every word is simply lit.
 */
export function ITManifesto() {
  const { manifesto } = itStory;

  const ref = useScene<HTMLElement>((root) => {
    const words = gsap.utils.toArray<HTMLElement>("[data-word]", root);
    const statement = root.querySelector("[data-statement]");
    const cue = root.querySelector("[data-cue]");
    const dots = root.querySelector("[data-texture]");

    gsap.set(words, { opacity: 0.16 });

    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: {
        trigger: root,
        start: "top top",
        end: "+=220%",
        pin: true,
        scrub: 0.6,
      },
    });

    words.forEach((word, i) => {
      tl.to(word, { opacity: 1, duration: 1 }, i);
      // Thin words fall back once the light has moved on; bold ones hold.
      if (word.closest(".font-extralight")) tl.to(word, { opacity: 0.4, duration: 2 }, i + 2.5);
    });

    const end = words.length + 4.5;
    tl.to(cue, { autoAlpha: 0, duration: 2 }, 0)
      .to(dots, { yPercent: -6, duration: end + 4 }, 0)
      .to(statement, { scale: 0.94, autoAlpha: 0.25, yPercent: -4, duration: 4 }, end);
  });

  return (
    <section
      ref={ref}
      aria-labelledby="it-title"
      className="bg-ink relative isolate overflow-hidden text-white"
    >
      <div data-texture className="absolute inset-x-0 -inset-y-[10%] -z-10">
        <Texture />
      </div>
      {/* A low teal glow off the bottom-left: the only colour in the scene. */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(55%_45%_at_15%_100%,rgba(45,212,191,0.10),transparent_70%)]"
      />

      <div className="story:h-svh story:pb-12 story:pt-[calc(72px+5vh)] mx-auto flex max-w-[90rem] flex-col px-5 pt-32 pb-16 sm:px-10 lg:min-h-svh lg:px-16">
        <div className="flex items-center gap-4">
          <SchoolLogo school="coding" variant="mark" decorative className="h-12 sm:h-14" priority />
          <p className="font-mono text-xs font-medium tracking-[0.22em] text-white/60 uppercase">
            {manifesto.eyebrow}
          </p>
        </div>

        <div className="flex flex-1 items-center py-10">
          <h1
            id="it-title"
            data-statement
            className="font-display story:text-[min(6.1vw,10.2vh)] origin-left text-[clamp(2.35rem,8.6vw,6.5rem)] leading-[0.98] tracking-[-0.035em] uppercase"
          >
            {manifesto.lines.map((line, i) => (
              <span key={i} className="block">
                <Words runs={line} />
              </span>
            ))}
          </h1>
        </div>

        <div
          data-cue
          className="hidden items-center gap-4 font-mono text-xs tracking-[0.22em] text-white/55 uppercase lg:flex"
        >
          <span aria-hidden className="relative block h-10 w-px overflow-hidden bg-white/15">
            <span className="bg-story-bright absolute inset-x-0 top-0 h-1/2 motion-safe:animate-[cue_2.2s_ease-in-out_infinite]" />
          </span>
          {manifesto.cue}
        </div>
      </div>
    </section>
  );
}
