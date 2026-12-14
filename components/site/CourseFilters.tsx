"use client";

import { useMemo, useState } from "react";
import type { Course } from "@/content/site/types";
import { CourseCard } from "./CourseCard";
import { cn } from "@/lib/utils";

/**
 * Filterable course list.
 *
 * All courses are rendered server-side and filtered in the browser —
 * the set is small enough that a round trip per filter change would be slower
 * and would cost the page its crawlable full list.
 */

type Filter = { label: string; value: string };

const CATEGORIES: Filter[] = [
  { label: "All departments", value: "all" },
  { label: "Aviation", value: "aviation" },
  { label: "IT & Software", value: "it" },
];

const MODES: Filter[] = [
  { label: "Any mode", value: "all" },
  { label: "Classroom", value: "offline" },
  { label: "Online", value: "online" },
  { label: "Hybrid", value: "hybrid" },
];

const DURATIONS: Filter[] = [
  { label: "Any length", value: "all" },
  { label: "Up to 3 months", value: "short" },
  { label: "4–5 months", value: "medium" },
  { label: "6 months +", value: "long" },
];

/** Months as a number, or null when the duration is still unconfirmed. */
function durationMonths(duration: string): number | null {
  const match = /(\d+)\s*month/i.exec(duration);
  return match?.[1] ? Number(match[1]) : null;
}

function matchesDuration(course: Course, bucket: string) {
  if (bucket === "all") return true;
  const months = durationMonths(course.duration);
  // Courses with no confirmed duration stay visible under "any length" only —
  // better than silently filing them in the wrong bucket.
  if (months === null) return false;
  if (bucket === "short") return months <= 3;
  if (bucket === "medium") return months >= 4 && months <= 5;
  return months >= 6;
}

function FilterGroup({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: Filter[];
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <fieldset>
      <legend className="label-mono mb-3">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => {
          const active = option.value === value;
          return (
            <button
              key={option.value}
              type="button"
              aria-pressed={active}
              onClick={() => onChange(option.value)}
              className={cn(
                "rounded-full border px-4 py-1.5 text-sm transition-colors",
                active
                  ? "text-void border-amber-400 bg-amber-400"
                  : "border-line text-muted hover:text-text hover:border-amber-400/50",
              )}
            >
              {option.label}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

export function CourseFilters({ courses }: { courses: Course[] }) {
  const [category, setCategory] = useState("all");
  const [mode, setMode] = useState("all");
  const [duration, setDuration] = useState("all");

  const filtered = useMemo(
    () =>
      courses.filter(
        (course) =>
          (category === "all" || course.category === category) &&
          (mode === "all" || course.mode === mode) &&
          matchesDuration(course, duration),
      ),
    [courses, category, mode, duration],
  );

  const reset = () => {
    setCategory("all");
    setMode("all");
    setDuration("all");
  };

  const filtersActive = category !== "all" || mode !== "all" || duration !== "all";

  return (
    <div>
      <div className="border-line bg-raised/30 grid grid-cols-1 gap-7 rounded-2xl border p-6 sm:grid-cols-2 lg:grid-cols-3">
        <FilterGroup
          label="Department"
          options={CATEGORIES}
          value={category}
          onChange={setCategory}
        />
        <FilterGroup label="Mode" options={MODES} value={mode} onChange={setMode} />
        <FilterGroup label="Duration" options={DURATIONS} value={duration} onChange={setDuration} />
      </div>

      <p aria-live="polite" className="text-muted mt-6 text-sm">
        Showing {filtered.length} of {courses.length} courses
        {filtersActive && (
          <>
            {" · "}
            <button type="button" onClick={reset} className="text-teal-300 hover:underline">
              Clear filters
            </button>
          </>
        )}
      </p>

      {filtered.length > 0 ? (
        <ul className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((course) => (
            <li key={course.slug}>
              <CourseCard course={course} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="border-line text-muted mt-6 rounded-2xl border border-dashed p-10 text-center">
          No courses match that combination. Try clearing a filter.
        </p>
      )}
    </div>
  );
}
