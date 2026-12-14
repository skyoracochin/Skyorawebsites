import type { AviationImageKey } from "./aviationImages";

/**
 * Photography for the aviation course pages, from the set already used on
 * /aviation (credits on /credits; photos Skyora supplied are not credited). `hero` leads the page; `detail` sits
 * beside the syllabus. Course facts are never stored here — they come from the
 * course records.
 */
export const aviationCourseImages: Record<
  string,
  {
    hero: AviationImageKey;
    detail: AviationImageKey;
    /** Optional photograph behind the whole hero, darkened under the title. */
    backdrop?: AviationImageKey;
    /** Which part of the backdrop stays in view, as a Tailwind object-position class. */
    backdropFocus?: string;
  }
> = {
  "cabin-crew-training": { hero: "crew-namaste", detail: "cockpit", backdrop: "crew-group" },
  "ground-staff-airport-operations": {
    hero: "check-in",
    detail: "terminal",
    backdrop: "ground-crew",
  },
  "airport-management-cargo": {
    hero: "cargo-freighter",
    detail: "apron-night",
    backdrop: "cargo-loading",
    backdropFocus: "object-[50%_68%]",
  },
  "airline-security": {
    hero: "security-checkpoint",
    detail: "baggage-screening",
    backdrop: "security-screening",
    backdropFocus: "object-[50%_45%]",
  },
};

/**
 * Drops any "TODO: …" note from a course field, so a gap the client still has
 * to confirm is left out rather than shown. Returns "" when nothing remains.
 */
export function withoutTodo(text: string): string {
  return text.replace(/\s*TODO:[^.]*(\.|$)/g, "").trim();
}
