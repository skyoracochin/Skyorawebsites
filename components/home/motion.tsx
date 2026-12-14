"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import gsap from "gsap";
import { useScene } from "@/components/story/useScene";
import { cn } from "@/lib/utils";

/**
 * Motion pieces for the homepage sections after the hero.
 *
 * Scroll-linked work runs through useScene: desktop with motion allowed only,
 * reverted on unmount. Everything renders in its final state first, so the
 * page reads fully without JavaScript, on phones and under reduced motion.
 */

/**
 * A headline whose lines rise out of a mask as it enters the viewport —
 * the Kudos-style text reveal. `lines` are rendered as given.
 */
export function RevealLines({
  lines,
  as: Tag = "h2",
  id,
  className,
  lineClassName,
}: {
  lines: ReactNode[];
  as?: "h2" | "h3" | "p";
  id?: string;
  className?: string;
  lineClassName?: string;
}) {
  const ref = useScene<HTMLHeadingElement>((root) => {
    gsap.from(root.querySelectorAll("[data-line]"), {
      yPercent: 110,
      duration: 1,
      stagger: 0.09,
      ease: "power4.out",
      scrollTrigger: { trigger: root, start: "top 85%", once: true },
    });
  });

  return (
    <Tag ref={ref} id={id} className={className}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.08em]">
          <span data-line className={cn("block", lineClassName)}>
            {line}
          </span>
        </span>
      ))}
    </Tag>
  );
}

/**
 * A large paragraph whose words darken (or brighten) one by one as it scrolls
 * through the viewport — scrubbed, so scrolling back reverses it.
 */
export function ScrollLitText({
  text,
  className,
  dimOpacity = 0.18,
}: {
  text: string;
  className?: string;
  dimOpacity?: number;
}) {
  const ref = useScene<HTMLParagraphElement>((root) => {
    gsap.fromTo(
      root.querySelectorAll("[data-w]"),
      { opacity: dimOpacity },
      {
        opacity: 1,
        ease: "none",
        stagger: 0.5,
        scrollTrigger: { trigger: root, start: "top 78%", end: "bottom 42%", scrub: 0.4 },
      },
    );
  });

  return (
    <p ref={ref} className={className}>
      {text.split(" ").map((word, i) => (
        <span key={i}>
          <span data-w className="inline-block">
            {word}
          </span>{" "}
        </span>
      ))}
    </p>
  );
}

/**
 * A number that counts up from zero the first time it is mostly on screen.
 * Server-rendered with its final value, so it is correct without JavaScript
 * and under reduced motion.
 */
export function CountUp({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(value);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    setShown(0);
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        io.disconnect();
        const obj = { v: 0 };
        gsap.to(obj, {
          v: value,
          duration: 1.8,
          ease: "power3.out",
          onUpdate: () => setShown(Math.round(obj.v)),
        });
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [value]);

  return (
    <span ref={ref} className="tabular-nums">
      {shown}
      {suffix}
    </span>
  );
}

/**
 * Children marked `data-stagger` rise in one after another as the group
 * enters. A one-shot entrance, not scrubbed.
 */
export function StaggerGroup({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useScene<HTMLDivElement>((root) => {
    gsap.from(root.querySelectorAll("[data-stagger]"), {
      y: 60,
      opacity: 0,
      duration: 1,
      stagger: 0.1,
      ease: "power3.out",
      scrollTrigger: { trigger: root, start: "top 82%", once: true },
    });
  });
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/**
 * A photograph that unveils (clip from the bottom) as it enters, and drifts
 * within its frame while it scrolls past.
 */
export function ImageReveal({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useScene<HTMLDivElement>((root) => {
    const inner = root.querySelector("[data-img]");
    gsap.fromTo(
      root,
      { clipPath: "inset(18% 0% 0% 0%)" },
      {
        clipPath: "inset(0% 0% 0% 0%)",
        ease: "power3.out",
        duration: 1.2,
        scrollTrigger: { trigger: root, start: "top 88%", once: true },
      },
    );
    gsap.fromTo(
      inner,
      { yPercent: -6, scale: 1.12 },
      {
        yPercent: 6,
        scale: 1.04,
        ease: "none",
        scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: true },
      },
    );
  });
  return (
    <div ref={ref} className={cn("relative overflow-hidden", className)}>
      <div data-img className="absolute inset-0">
        {children}
      </div>
    </div>
  );
}

/** A horizontal rule that fills from the left as its section scrolls through view. */
export function ProgressRule({ className }: { className?: string }) {
  const ref = useScene<HTMLDivElement>((root) => {
    gsap.fromTo(
      root.firstElementChild,
      { scaleX: 0 },
      {
        scaleX: 1,
        ease: "none",
        scrollTrigger: { trigger: root, start: "top 85%", end: "top 35%", scrub: 0.6 },
      },
    );
  });
  return (
    <div ref={ref} aria-hidden className={cn("h-px bg-[#171717]/12", className)}>
      <div className="h-px origin-left bg-[#171717]" />
    </div>
  );
}
