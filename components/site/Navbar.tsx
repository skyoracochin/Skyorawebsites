"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav, moreNav } from "@/content/site";
import { cn } from "@/lib/utils";
import { Button, ButtonLink } from "@/components/ui/button";
import { Container } from "./Container";
import { Logo } from "./Logo";

/**
 * Site header.
 *
 * Keeps the legacy nav order, with the course lists nested under Aviation and IT
 * and the secondary routes in a "More" group. Desktop uses hover/focus dropdowns
 * that are also keyboard-operable; mobile opens a full-screen overlay.
 *
 * TODO (Phase 1): "Book Free Call" opens the lead modal. Until that exists it
 * links to /contact so the CTA is never dead.
 */
export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Close the overlay when the route changes. Adjusted during render rather
  // than in an effect so there is no frame where the new page shows under an
  // open menu (and so react-hooks/set-state-in-effect stays satisfied).
  const [lastPathname, setLastPathname] = useState(pathname);
  if (lastPathname !== pathname) {
    setLastPathname(pathname);
    setOpen(false);
    setOpenMenu(null);
  }

  // Lock the page behind the overlay, and let Escape out of it.
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // Solid backdrop once the hero is behind us.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  // A small grace period stops the dropdown vanishing as the pointer crosses
  // the gap between the trigger and the panel.
  const scheduleClose = () => {
    closeTimer.current = setTimeout(() => setOpenMenu(null), 120);
  };
  const cancelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  };

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-colors duration-500",
          scrolled || open
            ? "border-line/80 bg-ground/85 border-b backdrop-blur-xl"
            : "border-b border-transparent",
        )}
      >
        <Container className="flex h-16 items-center justify-between gap-4 lg:h-18">
          <Logo />

          <nav aria-label="Main" className="hidden items-center gap-0.5 lg:flex">
            {nav.map((item) =>
              item.children ? (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => {
                    cancelClose();
                    setOpenMenu(item.label);
                  }}
                  onMouseLeave={scheduleClose}
                  onFocus={() => setOpenMenu(item.label)}
                  onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpenMenu(null);
                  }}
                >
                  <Link
                    href={item.href}
                    aria-expanded={openMenu === item.label}
                    className={cn(
                      "flex items-center gap-1 rounded-full px-3 py-2 text-sm transition-colors",
                      isActive(item.href)
                        ? "text-amber-300 underline decoration-amber-400 decoration-2 underline-offset-[10px]"
                        : "text-muted hover:text-text",
                    )}
                  >
                    {item.label}
                    <svg
                      viewBox="0 0 10 6"
                      aria-hidden
                      className="h-1.5 w-2.5 fill-current opacity-60"
                    >
                      <path d="M0 0h10L5 6z" />
                    </svg>
                  </Link>

                  {openMenu === item.label && (
                    <div className="absolute top-full left-0 pt-2">
                      <ul className="border-line bg-raised/95 w-72 rounded-2xl border p-2 shadow-2xl backdrop-blur-xl">
                        {item.children.map((child) => (
                          <li key={child.href}>
                            <Link
                              href={child.href}
                              className="hover:bg-ground/80 block rounded-xl px-3 py-2 text-sm transition-colors"
                            >
                              <span className="block">{child.label}</span>
                              {child.description && (
                                <span className="text-muted mt-0.5 block text-xs">
                                  {child.description}
                                </span>
                              )}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "rounded-full px-3 py-2 text-sm transition-colors",
                    isActive(item.href)
                      ? "text-amber-300 underline decoration-amber-400 decoration-2 underline-offset-[10px]"
                      : "text-muted hover:text-text",
                  )}
                >
                  {item.label}
                </Link>
              ),
            )}
          </nav>

          <div className="flex items-center gap-2">
            <ButtonLink href="/contact" size="sm" className="hidden sm:inline-flex">
              Book Free Call
            </ButtonLink>
            <Button
              variant="ghost"
              size="sm"
              className="border-line !px-3 lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
            >
              <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
              <svg
                viewBox="0 0 20 14"
                aria-hidden
                className="h-3.5 w-5 stroke-current"
                strokeWidth="1.6"
              >
                {open ? (
                  <>
                    <path d="M3 2l14 10" />
                    <path d="M17 2L3 12" />
                  </>
                ) : (
                  <>
                    <path d="M0 2h20" />
                    <path d="M0 7h20" />
                    <path d="M0 12h12" />
                  </>
                )}
              </svg>
            </Button>
          </div>
        </Container>
      </header>

      {/* Full-screen mobile overlay. Links stagger in via an index-driven delay.
          It must sit outside <header>: once scrolled, the header has a
          backdrop-filter, which makes it the containing block for fixed
          descendants — the overlay would shrink to the 64px bar and vanish. */}
      <div
        id="mobile-menu"
        hidden={!open}
        data-lenis-prevent
        className="bg-ground/98 fixed inset-0 top-16 z-50 overflow-y-auto overscroll-contain backdrop-blur-xl lg:hidden"
      >
        <Container className="flex flex-col gap-8 pt-8 pb-24">
          <nav aria-label="Mobile" className="flex flex-col">
            {nav.map((item, i) => (
              <div
                key={item.label}
                className="border-line/60 border-b py-1 motion-safe:animate-[fade-up_0.5s_var(--ease-out-expo)_both]"
                style={{ animationDelay: `${i * 40}ms` }}
              >
                <Link
                  href={item.href}
                  className={cn(
                    "font-display block py-2.5 text-2xl tracking-tight",
                    isActive(item.href) ? "text-amber-300" : "text-text",
                  )}
                >
                  {item.label}
                </Link>
                {item.children && (
                  <ul className="flex flex-wrap gap-x-4 gap-y-1 pb-3">
                    {item.children.slice(1).map((child) => (
                      <li key={child.href}>
                        <Link href={child.href} className="text-muted text-sm hover:text-teal-300">
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </nav>

          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {moreNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="label-mono hover:text-teal-300">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <ButtonLink href="/contact" size="lg" className="w-full">
            Book Free Call
          </ButtonLink>
        </Container>
      </div>
    </>
  );
}
