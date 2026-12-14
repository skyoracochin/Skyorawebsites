"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Fades its children up once, the first time they scroll into view.
 *
 * Content is visible by default; the hidden starting state is only applied by
 * the `motion-safe` classes once JavaScript has marked the element as armed, so
 * nothing is ever stuck invisible without JS or under reduced motion.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  as: Tag = "div",
  style,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  /** Milliseconds. */
  delay?: number;
  as?: "div" | "li" | "section";
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return; // already on screen
    el.dataset.armed = "true";
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        delete el.dataset.armed;
        io.disconnect();
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag
      ref={ref as never}
      style={delay ? { ...style, transitionDelay: `${delay}ms` } : style}
      className={cn(
        "motion-safe:transition-[opacity,translate] motion-safe:duration-[900ms] motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)]",
        "motion-safe:data-[armed=true]:translate-y-8 motion-safe:data-[armed=true]:opacity-0",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
