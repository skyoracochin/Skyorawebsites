/**
 * Shapes for the local content layer.
 *
 * Phase 0–2 read site copy from `content/site/*`. In Phase 3 the same shapes are
 * served from MongoDB through `lib/services/content.ts`, so components never
 * learn where the copy came from. Keep these types and the Mongoose schemas in
 * `lib/db/models` in step with each other.
 */

export type SeoMeta = {
  title: string;
  description: string;
  keywords?: string[];
  ogImage?: string;
  canonical?: string;
  noindex?: boolean;
};

export type CourseCategory = "aviation" | "it";
export type CourseMode = "offline" | "online" | "hybrid";

export type SyllabusModule = {
  module: string;
  topics: string[];
};

export type Faq = { q: string; a: string };

export type Course = {
  title: string;
  slug: string;
  category: CourseCategory;
  /** One line, used on cards and in the scene-5 book spreads. */
  shortDescription: string;
  description: string;
  highlights: string[];
  syllabus: SyllabusModule[];
  /** Human string as advertised, e.g. "6 Months". */
  duration: string;
  mode: CourseMode;
  eligibility: string;
  fees: { amount: number | null; currency: "INR"; showPublicly: boolean };
  certification: string;
  careerOutcomes: string[];
  employers: string[];
  faqs: Faq[];
  featured: boolean;
  order: number;
  seo: SeoMeta;
};

export type Mentor = {
  name: string;
  role: string;
  bio: string;
  track: CourseCategory | "placements";
  order: number;
};

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  track: CourseCategory;
  order: number;
};

export type PlacementRecord = {
  name: string;
  course: string;
  /** The legacy site did not publish employers per student — do not invent them. */
  company: string | null;
};

export type Certification = {
  name: string;
  issuedBy: string;
  appliesTo: string;
  highlights: string[];
  order: number;
};

export type StatCounter = {
  key: string;
  label: string;
  value: number;
  suffix: string;
};
