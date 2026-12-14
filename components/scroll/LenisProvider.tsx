"use client";

import { Suspense, useEffect, useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Lenis smooth scrolling, driven by the GSAP ticker.
 *
 * Two engines each running their own rAF loop is the usual cause of jittery
 * scroll-scrubbed animation, so Lenis is advanced from GSAP's ticker instead of
 * its own, and ScrollTrigger is told to refresh whenever Lenis scrolls. The
 * homepage's master timeline depends on this wiring.
 *
 * With `prefers-reduced-motion`, Lenis is never constructed: native scrolling is
 * kept, and the 3D scenes fall back to static posters.
 */
let active: Lenis | null = null;

/**
 * Smoothly scroll the page to `top` — through Lenis when it is running, so the
 * two never fight, otherwise natively (instantly under reduced motion).
 */
export function scrollToY(top: number) {
  if (active) return active.scrollTo(top, { duration: 1.2 });
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
}

export function LenisProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({
      duration: 1.1,
      // Long, soft tail — the scroll story reads better when it settles slowly.
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      // Native momentum on touch beats an emulated one.
      syncTouch: false,
    });

    lenis.on("scroll", ScrollTrigger.update);
    active = lenis;

    // Lenis re-measures the page only when its content element resizes, and
    // that element is <html> — which is pinned to the viewport height here
    // (h-full), so it never resizes. Without this, the scroll limit stays at
    // the first page's length: navigate to a longer page and scrolling stops
    // partway down. Watch <body>, which grows with the page — route changes,
    // images loading, pin spacers — and re-measure whenever it does.
    const bodyObserver = new ResizeObserver(() => lenis.resize());
    bodyObserver.observe(document.body);

    const onTick = (time: number) => {
      // GSAP's ticker is in seconds, Lenis expects milliseconds.
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(onTick);
      bodyObserver.disconnect();
      active = null;
      lenis.destroy();
    };
  }, []);

  return (
    <>
      {/* usePathname() is request data under cacheComponents, so the reset
          sits in its own Suspense boundary and the shell still prerenders. */}
      <Suspense fallback={null}>
        <RouteScrollReset />
      </Suspense>
      {children}
    </>
  );
}

/**
 * Every new page opens at its top.
 *
 * On a client-side navigation Next.js scrolls the new page's first element into
 * view, and on pages whose opening section is pinned by ScrollTrigger that
 * lands partway down the page (on /aviation, inside chapter 01). So after each
 * route change, put the page back at 0, tell Lenis, and let ScrollTrigger
 * re-measure from there.
 *
 * Two exceptions: links to a #fragment, and Back/Forward, where the browser
 * restores the reader's place. The router re-renders before `popstate` reaches
 * listeners added here, so a traversal is only known a frame later — the
 * frame-later pass checks for it and leaves the restored position alone.
 */
function RouteScrollReset() {
  const pathname = usePathname();
  const first = useRef(true);
  const fromHistory = useRef(false);

  useEffect(() => {
    const onPop = () => (fromHistory.current = true);
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (window.location.hash) return;

    const toTop = () => {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      active?.scrollTo(0, { immediate: true, force: true });
    };
    if (!fromHistory.current) toTop();
    // Pins and images settle over the next frames; hold the top through them.
    let frame = requestAnimationFrame(() => {
      if (fromHistory.current) {
        fromHistory.current = false;
        return;
      }
      toTop();
      ScrollTrigger.refresh();
      frame = requestAnimationFrame(toTop);
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname]);

  return null;
}
