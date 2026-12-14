"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { HashLink } from "@/components/scroll/HashLink";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

/**
 * The thin editorial control bar: sticks under the site header once the hero
 * has passed, names the department, links each chapter, and carries a
 * reading-progress hairline.
 *
 * The active chapter is React state, but it only changes when a chapter
 * boundary is crossed — a handful of renders per page, not one per frame. The
 * progress hairline is written straight to the DOM for the same reason.
 *
 * `container` is the element holding every chapter; progress runs from its top
 * to its bottom.
 */
export type StoryNavData = {
  label: string;
  links: { id: string; label: string }[];
  cta: { label: string; href: string };
};

export function StoryNav({ containerId, nav }: { containerId: string; nav: StoryNavData }) {
  const [active, setActive] = useState<string | null>(null);
  const barRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const container = document.getElementById(containerId);
    if (!container) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: container,
        start: "top top",
        end: "bottom bottom",
        onUpdate(self) {
          if (barRef.current) barRef.current.style.transform = `scaleX(${self.progress})`;
        },
      });

      for (const link of nav.links) {
        const section = document.getElementById(link.id);
        if (!section) continue;
        ScrollTrigger.create({
          trigger: section,
          start: "top 55%",
          end: "bottom 55%",
          onToggle(self) {
            if (self.isActive) setActive(link.id);
          },
        });
      }
    });

    // Fonts and images can shift section heights after first layout.
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    return () => {
      window.removeEventListener("load", refresh);
      ctx.revert();
    };
  }, [containerId, nav.links]);

  return (
    <nav
      aria-label="Aviation chapters"
      className="bg-ink/90 sticky top-16 z-40 border-y border-white/10 text-white backdrop-blur-md lg:top-[72px]"
    >
      <div className="mx-auto flex h-11 max-w-[90rem] items-center justify-between gap-3 px-5 sm:gap-6 sm:px-10 lg:px-16">
        <p className="min-w-0 truncate font-mono text-xs font-medium tracking-[0.14em] text-white/80 uppercase sm:shrink-0 sm:tracking-[0.22em]">
          {nav.label}
        </p>

        <ul className="hidden items-center gap-5 lg:flex xl:gap-8">
          {nav.links.map((link, i) => (
            <li key={link.id}>
              {/* HashLink: scrolls through Lenis and keeps Back working. */}
              <HashLink
                href={`#${link.id}`}
                aria-current={active === link.id ? "true" : undefined}
                className={cn(
                  "inline-flex min-h-8 items-center gap-2 font-mono text-xs tracking-[0.16em] uppercase transition-colors",
                  active === link.id ? "text-white" : "text-white/50 hover:text-white/85",
                )}
              >
                <span className={active === link.id ? "text-story-bright" : undefined}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                {link.label}
              </HashLink>
            </li>
          ))}
        </ul>

        <Link
          href={nav.cta.href}
          className="bg-story inline-flex min-h-8 shrink-0 items-center rounded-[3px] px-3 font-mono text-xs font-medium tracking-[0.1em] text-white uppercase transition-colors hover:brightness-110 sm:px-4 sm:tracking-[0.16em]"
        >
          {nav.cta.label}
        </Link>
      </div>
      <span aria-hidden className="absolute inset-x-0 bottom-0 h-px">
        <span
          ref={barRef}
          className="bg-story absolute inset-0 origin-left"
          style={{ transform: "scaleX(0)" }}
        />
      </span>
    </nav>
  );
}
