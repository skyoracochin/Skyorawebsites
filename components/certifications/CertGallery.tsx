"use client";

import { useRef, useState, type MouseEvent } from "react";
import Link from "next/link";
import type { Certification } from "@/content/site/types";
import { Crest } from "@/components/site/Logo";
import { SchoolLogo } from "@/components/site/SchoolLogo";
import { useRibbon, type RibbonOptions } from "@/components/story/useRibbon";
import { cn } from "@/lib/utils";

/**
 * The certificates as a 3D gallery driven by scroll.
 *
 * Tablet and up, motion allowed: panels travel on a curved ribbon, then
 * settle into a grid (see `useRibbon`). Phones and reduced motion: the same
 * panels as a plain responsive grid.
 *
 * A panel opens a dialog with the certificate's details. There are no scans of
 * issued certificates in the project, so the face is drawn from the record —
 * name, issuer, department, and the course it is awarded for. No student
 * names or dates are shown, because none are published.
 */

export type CertPanel = {
  id: string;
  cert: Certification;
  /** Whose emblem the face carries. */
  mark: "aviation" | "coding" | "institute";
  category: string;
  /** Set on a course panel: the programme this certificate is awarded for. */
  course?: { title: string; slug: string; duration: string | null };
};

/** A landscape certificate sheet, four across on desktop. */
const RIBBON: RibbonOptions = { ratio: 1.414, widthFrac: 0.26, cols: { md: 3, lg: 4 }, top: 96 };

function Mark({ mark, className }: { mark: CertPanel["mark"]; className?: string }) {
  if (mark === "institute") return <Crest className={className} />;
  return (
    <SchoolLogo school={mark} variant="mark" ground="light" decorative className={className} />
  );
}

/** The certificate face. Sized in container units, so it reads at any width. */
function CertFace({ panel }: { panel: CertPanel }) {
  const { cert, course } = panel;
  return (
    <span className="[container-type:inline-size] relative block aspect-[1.414] w-full">
      <span className="absolute inset-0 flex flex-col justify-between rounded-[2.2cqw] border border-[#171717]/15 bg-[#FCFBF8] p-[5.5cqw] text-left text-[#171717]">
        <span
          aria-hidden
          className="pointer-events-none absolute inset-[2.2cqw] rounded-[1.2cqw] border border-[#171717]/10"
        />
        <span className="relative flex items-start justify-between gap-[3cqw]">
          <Mark mark={panel.mark} className="h-[13cqw] w-[13cqw] object-contain" />
          <span className="font-mono text-[2.5cqw] tracking-[0.18em] text-[#777777] uppercase">
            {panel.category}
          </span>
        </span>
        <span className="relative block">
          <span className="block font-mono text-[2.3cqw] tracking-[0.24em] text-[#777777] uppercase">
            {course ? cert.name : "Certificate"}
          </span>
          <span className="font-display mt-[1.6cqw] block text-[7.6cqw] leading-[0.98] font-semibold tracking-[-0.03em]">
            {course ? course.title : cert.name}
          </span>
        </span>
        <span className="relative flex items-end justify-between gap-[4cqw] border-t border-[#171717]/12 pt-[2.6cqw] text-[2.7cqw] leading-snug">
          <span className="min-w-0">
            <span className="block text-[#777777]">Issued by</span>
            <span className="block font-medium">{cert.issuedBy}</span>
          </span>
          <span className="min-w-0 text-right">
            <span className="block text-[#777777]">
              {course?.duration ? "Duration" : "Awarded in"}
            </span>
            <span className="block font-medium">{course?.duration ?? cert.appliesTo}</span>
          </span>
        </span>
      </span>
    </span>
  );
}

function tilt(e: MouseEvent<HTMLButtonElement>) {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const px = (e.clientX - r.left) / r.width - 0.5;
  const py = (e.clientY - r.top) / r.height - 0.5;
  el.style.setProperty("--ry", `${px * 9}deg`);
  el.style.setProperty("--rx", `${-py * 9}deg`);
}
function untilt(e: MouseEvent<HTMLButtonElement>) {
  e.currentTarget.style.setProperty("--ry", "0deg");
  e.currentTarget.style.setProperty("--rx", "0deg");
}

export function CertGallery({ panels }: { panels: CertPanel[] }) {
  const ref = useRibbon<HTMLDivElement>(RIBBON);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<CertPanel | null>(null);

  const show = (panel: CertPanel) => {
    setOpen(panel);
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();

  return (
    <div ref={ref}>
      <div
        data-stage
        className="stack:relative stack:h-[calc(100svh-4rem)] lg:stack:h-[calc(100svh-4.5rem)] stack:overflow-hidden stack:px-0 stack:py-0 bg-[#E7E7E4] px-4 py-16 sm:px-6"
      >
        <div className="stack:absolute stack:inset-x-0 stack:top-0 stack:z-10 stack:mb-0 stack:px-8 stack:pt-7 mb-10 flex flex-wrap items-end justify-between gap-x-8 gap-y-2 lg:px-12">
          <h2
            id="gallery-title"
            className="font-display text-[clamp(1.75rem,3vw,2.75rem)] leading-none font-semibold tracking-[-0.04em] text-[#171717] uppercase"
          >
            The collection
          </h2>
          <p className="font-mono text-[0.6875rem] tracking-[0.2em] text-[#777777] uppercase">
            <span data-hint className="stack:invisible">
              Select a certificate to view details
            </span>
          </p>
        </div>

        <ol className="stack:block stack:h-full stack:max-w-none stack:[perspective:1700px] stack:[transform-style:preserve-3d] mx-auto grid max-w-6xl grid-cols-1 gap-5 sm:grid-cols-2">
          {panels.map((panel) => (
            <li
              key={panel.id}
              data-card
              className="stack:absolute stack:top-1/2 stack:left-1/2 stack:invisible will-change-transform"
            >
              <button
                type="button"
                onClick={() => show(panel)}
                onMouseMove={tilt}
                onMouseLeave={untilt}
                aria-label={`${panel.cert.name}${panel.course ? ` — ${panel.course.title}` : ""}: view details`}
                className="group relative block w-full [transform:perspective(900px)_rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))] cursor-pointer rounded-[0.6rem] shadow-[0_18px_40px_-22px_rgba(23,23,23,0.45)] transition-[transform,box-shadow] duration-300 ease-out hover:shadow-[0_34px_60px_-24px_rgba(23,23,23,0.6)] focus-visible:ring-4 focus-visible:ring-[#171717]/30 focus-visible:outline-none motion-safe:hover:[transform:perspective(900px)_rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))_scale(1.05)]"
              >
                <CertFace panel={panel} />
                <span className="pointer-events-none absolute inset-x-0 top-[11%] flex justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <span className="rounded-full bg-[#171717] px-3.5 py-1.5 font-mono text-[0.625rem] tracking-[0.18em] text-white uppercase">
                    View details
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ol>
      </div>

      {/* Preview dialog. Native <dialog>: focus is trapped and Esc closes it. */}
      <dialog
        ref={dialogRef}
        data-lenis-prevent
        aria-labelledby="cert-dialog-title"
        onClose={() => setOpen(null)}
        onClick={(e) => e.target === e.currentTarget && close()}
        className="m-auto max-h-[92svh] w-[min(94vw,62rem)] overflow-y-auto rounded-2xl bg-[#F5F5F2] p-0 text-[#171717] shadow-2xl backdrop:bg-[#171717]/60 backdrop:backdrop-blur-sm"
      >
        {open && (
          <div className="grid grid-cols-1 gap-8 p-6 sm:p-9 md:grid-cols-[1.15fr_0.85fr] md:items-center md:gap-10">
            <div className="rounded-xl shadow-[0_30px_60px_-30px_rgba(23,23,23,0.55)]">
              <CertFace panel={open} />
            </div>
            <div>
              <p className="font-mono text-[0.6875rem] tracking-[0.2em] text-[#777777] uppercase">
                {open.category}
              </p>
              <h3
                id="cert-dialog-title"
                className="font-display mt-3 text-[clamp(1.75rem,3vw,2.5rem)] leading-[1] font-semibold tracking-[-0.03em]"
              >
                {open.cert.name}
              </h3>
              <dl className="mt-6 space-y-3 border-t border-[#171717]/12 pt-5 text-sm">
                <div className="flex justify-between gap-6">
                  <dt className="text-[#777777]">Issued by</dt>
                  <dd className="text-right font-medium">{open.cert.issuedBy}</dd>
                </div>
                <div className="flex justify-between gap-6">
                  <dt className="text-[#777777]">Awarded in</dt>
                  <dd className="text-right font-medium">{open.cert.appliesTo}</dd>
                </div>
                {open.course && (
                  <div className="flex justify-between gap-6">
                    <dt className="text-[#777777]">Programme</dt>
                    <dd className="text-right font-medium">
                      {open.course.title}
                      {open.course.duration ? ` · ${open.course.duration}` : ""}
                    </dd>
                  </div>
                )}
              </dl>
              <ul className="mt-5 space-y-2 border-t border-[#171717]/12 pt-5 text-sm leading-snug text-[#171717]/80">
                {open.cert.highlights.map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#171717]" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                {open.course && (
                  <Link
                    href={`/courses/${open.course.slug}`}
                    className="inline-flex min-h-11 items-center rounded-full bg-[#171717] px-5 text-sm font-medium text-white hover:bg-black"
                  >
                    View the course{" "}
                    <span aria-hidden className="ml-2">
                      →
                    </span>
                  </Link>
                )}
                <button
                  type="button"
                  onClick={close}
                  className={cn(
                    "inline-flex min-h-11 items-center rounded-full border border-[#171717]/25 px-5 text-sm font-medium hover:border-[#171717]",
                  )}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
