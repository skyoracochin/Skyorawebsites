"use client";

import type { ComponentProps, MouseEvent } from "react";
import { scrollToY } from "./LenisProvider";

/**
 * An in-page link ("#section") that always works with Lenis.
 *
 * Left to the browser or to Next's router, a hash link scrolls natively —
 * Lenis is never told, so the next wheel turn can yank the page back to where
 * Lenis thought it was — and a link to the hash already in the URL does
 * nothing at all. This one scrolls through Lenis every time, honours the
 * target's `scroll-margin-top`, moves focus to the target for keyboard and
 * screen-reader users, and updates the address bar with `replaceState`,
 * keeping the router's history state so Back still works.
 *
 * Without JavaScript it is an ordinary anchor.
 */
export function HashLink({ href, onClick, ...props }: ComponentProps<"a"> & { href: string }) {
  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
      return;
    }
    const target = document.getElementById(decodeURIComponent(href.slice(1)));
    if (!target) return;
    e.preventDefault();

    const margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
    scrollToY(Math.max(0, target.getBoundingClientRect().top + window.scrollY - margin));

    if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
    target.focus({ preventScroll: true });
    window.history.replaceState(window.history.state, "", href);
  };

  return <a href={href} onClick={handle} {...props} />;
}
