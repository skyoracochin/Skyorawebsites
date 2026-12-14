"use client";

import Image from "next/image";
import { ButtonLink } from "@/components/ui/button";
import { site } from "@/content/site";
import { whatsappHref } from "@/lib/utils";

/**
 * AviationHero — sticky full-viewport hero.
 *
 * The image is pinned with `position: sticky; top: 0` so it stays in place
 * while the scrolling content below slides up over it — exactly like the
 * Villiers reference. Text sits at the bottom-left at display scale; a small
 * descriptor panel sits at the bottom-right, mirroring the reference layout.
 *
 * The *outer* wrapper is `h-[200vh]` so the sticky panel stays visible for a
 * full viewport-height of scroll before the next section covers it completely.
 */
export function AviationHero() {
  return (
    <div className="relative" style={{ height: "200vh" }}>
      {/* ── STICKY PANEL ─────────────────────────────────────────── */}
      <div className="sticky top-0 h-screen w-full overflow-hidden" style={{ zIndex: 0 }}>
        {/* Background airplane photo */}
        <Image
          src="/aviation-hero.jpg"
          alt="Aircraft in flight over ocean — Skyora Aviation"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />

        {/* Multi-layer dark overlay — heavier at bottom for text legibility */}
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background: `
              linear-gradient(
                to bottom,
                rgba(4,6,8,0.25) 0%,
                rgba(4,6,8,0.10) 30%,
                rgba(4,6,8,0.45) 65%,
                rgba(4,6,8,0.88) 100%
              )
            `,
          }}
        />

        {/* Subtle amber vignette — left edge, like runway warmth */}
        <div
          aria-hidden
          className="absolute inset-0 opacity-30"
          style={{
            background:
              "radial-gradient(ellipse 60% 80% at -10% 100%, #E07A1F 0%, transparent 60%)",
          }}
        />

        {/* ── TOP BAR — eyebrow + enquiry pill ───────────────────── */}
        <div className="absolute inset-x-0 top-0 flex items-center justify-between px-8 pt-8 sm:px-14">
          <span className="label-mono text-white/60">SKYORA · AVIATION DEPARTMENT</span>
          <ButtonLink
            href="/admissions/apply"
            variant="outline"
            size="sm"
            className="hidden sm:inline-flex"
          >
            Apply now
          </ButtonLink>
        </div>

        {/* ── MAIN TEXT — bottom of frame ─────────────────────────── */}
        <div className="absolute inset-x-0 bottom-0 px-8 pb-12 sm:px-14 sm:pb-16 lg:px-20 lg:pb-20">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            {/* Left — giant headline (like "Your Private Jet Charter") */}
            <div>
              <h1
                className="font-display leading-[0.88] font-semibold tracking-[-0.04em] text-white"
                style={{ fontSize: "clamp(3.75rem, 10.5vw, 10rem)" }}
              >
                Your Aviation
                <br />
                <em className="not-italic" style={{ color: "var(--color-amber-300)" }}>
                  Career
                </em>{" "}
                Takes
                <br />
                Flight Here.
              </h1>
            </div>

            {/* Right — descriptor text (like the small copy in the reference) */}
            <div className="max-w-xs shrink-0 lg:text-right">
              <p className="text-sm leading-relaxed" style={{ color: "rgba(243,236,226,0.75)" }}>
                Mentor-led aviation training in Kochi. Cabin crew, ground staff, airport operations
                and airline ticketing — drilled in mock panels with working airline professionals,
                ending in real offer letters.
              </p>
              <div className="mt-6 flex flex-wrap gap-3 lg:justify-end">
                <ButtonLink href="/admissions/apply" size="md">
                  Apply now
                </ButtonLink>
                <ButtonLink
                  href={whatsappHref(
                    site.whatsapp.number,
                    "Hi Skyora, I want to enquire about aviation courses.",
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="secondary"
                  size="md"
                >
                  WhatsApp us
                </ButtonLink>
              </div>
            </div>
          </div>

          {/* Bottom rule — hiring partners ticker */}
          <div
            className="mt-10 flex items-center justify-between border-t pt-5"
            style={{ borderColor: "rgba(255,255,255,0.12)" }}
          >
            <div className="flex flex-wrap gap-5 sm:gap-8">
              {["IndiGo", "Air India", "Vistara", "SpiceJet", "Akasa Air"].map((a) => (
                <span
                  key={a}
                  className="label-mono"
                  style={{ color: "rgba(255,255,255,0.40)", letterSpacing: "0.14em" }}
                >
                  {a}
                </span>
              ))}
            </div>
            <span
              className="label-mono hidden animate-bounce sm:block"
              style={{ color: "rgba(255,181,71,0.70)" }}
            >
              Scroll ↓
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
