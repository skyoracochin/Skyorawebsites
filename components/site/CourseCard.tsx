import Link from "next/link";
import type { Course } from "@/content/site/types";
import { cn } from "@/lib/utils";

/**
 * Course card.
 *
 * Lifts and lights its edge on hover, with a gradient wash that fades in behind
 * the content — enough depth that a grid of them reads as objects rather than
 * a table of contents.
 *
 * A duration of "TODO: …" means the legacy site never published one, so the chip
 * is dropped rather than shown; an internal marker must never reach a visitor.
 */
export function CourseCard({ course, className }: { course: Course; className?: string }) {
  const hasDuration = !course.duration.startsWith("TODO");
  const isAviation = course.category === "aviation";

  return (
    <article
      className={cn(
        "group border-line bg-raised/40 relative isolate flex h-full flex-col overflow-hidden rounded-2xl border p-7 transition-all duration-500",
        "hover:-translate-y-1",
        isAviation
          ? "hover:border-amber-400/50 hover:shadow-[0_20px_60px_-30px_var(--color-amber-400)]"
          : "hover:border-teal-400/50 hover:shadow-[0_20px_60px_-30px_var(--color-teal-400)]",
        className,
      )}
    >
      {/* Gradient wash, revealed on hover. */}
      <span
        aria-hidden
        className={cn(
          "absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100",
          isAviation
            ? "bg-[radial-gradient(120%_80%_at_0%_0%,color-mix(in_oklab,var(--color-amber-400)_12%,transparent),transparent_70%)]"
            : "bg-[radial-gradient(120%_80%_at_0%_0%,color-mix(in_oklab,var(--color-teal-400)_12%,transparent),transparent_70%)]",
        )}
      />

      <div className="flex items-center gap-2.5">
        <span
          aria-hidden
          className={cn("h-1.5 w-1.5 rounded-full", isAviation ? "bg-amber-400" : "bg-teal-400")}
        />
        <span className={cn("label-mono", isAviation ? "text-amber-300" : "text-teal-300")}>
          {isAviation ? "Aviation" : "IT & Software"}
        </span>
        {hasDuration && (
          <>
            <span aria-hidden className="text-muted/30">
              ·
            </span>
            <span className="label-mono">{course.duration}</span>
          </>
        )}
      </div>

      <h3 className="font-display mt-5 text-[1.375rem] leading-tight font-semibold text-balance">
        <Link href={`/courses/${course.slug}`} className="after:absolute after:inset-0">
          {course.title}
        </Link>
      </h3>

      <p className="text-muted mt-3.5 text-sm leading-relaxed">{course.shortDescription}</p>

      <p
        className={cn(
          "mt-auto flex items-center gap-2 pt-7 text-sm transition-colors",
          isAviation ? "text-amber-300" : "text-teal-300",
        )}
      >
        View course
        <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
          →
        </span>
      </p>
    </article>
  );
}
