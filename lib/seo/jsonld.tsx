import { addressOneLine, site } from "@/content/site";
import type { Course } from "@/content/site/types";
import { absoluteUrl } from "@/lib/utils";

/**
 * Server-rendered JSON-LD.
 *
 * Everything here reads from `site` in content/site/site.ts — the same object
 * the footer and contact page render — because Google treats a NAP that differs
 * between the visible page and the structured data as a different business.
 *
 * Fields the legacy site never published (geo coordinates, opening hours, the
 * postal code) are omitted rather than guessed: an absent property is neutral,
 * an invented one is a liability. They are tracked in content/TODO.md.
 */

type Json = Record<string, unknown>;

/** Drops any "TODO: …" note, so an unconfirmed gap never reaches search engines. */
function withoutTodo(text: string) {
  return text.replace(/\s*TODO:[^.]*(\.|$)/g, "").trim();
}

/** "6 Months" → "P6M", "12 Weeks" → "P12W": schema.org wants ISO 8601 durations. */
function isoDuration(text: string) {
  const m = text.match(/(\d+)\s*(month|week|day|year)/i);
  if (!m) return null;
  const unit = { month: "M", week: "W", day: "D", year: "Y" }[m[2]!.toLowerCase() as "month"];
  return `P${m[1]}${unit}`;
}

export function JsonLd({ data }: { data: Json | Json[] }) {
  return (
    <script
      type="application/ld+json"
      // Content is built from our own typed modules, never from user input.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

function postalAddress(): Json {
  return {
    "@type": "PostalAddress",
    streetAddress: [site.address.line1, site.address.line2].filter(Boolean).join(", "),
    addressLocality: site.address.locality,
    addressRegion: site.address.region,
    addressCountry: site.address.country,
    ...(site.address.postalCode ? { postalCode: site.address.postalCode } : {}),
  };
}

/** The organisation itself — emitted once, on the homepage. */
export function organizationJsonLd(): Json {
  const sameAs = Object.values(site.socials).filter(Boolean);

  return {
    "@context": "https://schema.org",
    "@type": ["EducationalOrganization", "LocalBusiness"],
    "@id": absoluteUrl("/#organization"),
    name: site.name,
    alternateName: ["Skyora", "Skyora Institute", "Skyora Kochi"],
    legalName: site.legalName,
    description: site.description,
    url: absoluteUrl("/"),
    logo: absoluteUrl("/brand/skyora-logo.png"),
    image: absoluteUrl("/opengraph-image"),
    // The two schools, so "Skyora School of Aviation / of Coding" resolve here.
    department: [
      {
        "@type": "EducationalOrganization",
        name: "Skyora School of Aviation",
        url: absoluteUrl("/aviation"),
      },
      {
        "@type": "EducationalOrganization",
        name: "Skyora School of Coding",
        url: absoluteUrl("/it"),
      },
    ],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: site.phone.e164,
      email: site.email,
      contactType: "admissions",
      areaServed: "IN",
      availableLanguage: ["English"],
    },
    telephone: site.phone.e164,
    email: site.email,
    address: postalAddress(),
    areaServed: site.areaServed.map((name) => ({ "@type": "Place", name })),
    ...(sameAs.length ? { sameAs } : {}),
    ...(site.geo.latitude !== null && site.geo.longitude !== null
      ? {
          geo: {
            "@type": "GeoCoordinates",
            latitude: site.geo.latitude,
            longitude: site.geo.longitude,
          },
        }
      : {}),
    ...(site.openingHours.length
      ? {
          openingHoursSpecification: site.openingHours.map((h) => ({
            "@type": "OpeningHoursSpecification",
            dayOfWeek: h.days,
            opens: h.opens,
            closes: h.closes,
          })),
        }
      : {}),
  };
}

export function websiteJsonLd(): Json {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": absoluteUrl("/#website"),
    url: absoluteUrl("/"),
    name: site.name,
    publisher: { "@id": absoluteUrl("/#organization") },
    inLanguage: "en-IN",
  };
}

export function breadcrumbJsonLd(items: { label: string; href: string }[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.label,
      item: absoluteUrl(item.href),
    })),
  };
}

export function faqJsonLd(faqs: { q: string; a: string }[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };
}

export function courseJsonLd(course: Course): Json {
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    name: course.title,
    description: course.shortDescription || course.description,
    url: absoluteUrl(`/courses/${course.slug}`),
    provider: {
      "@type": "EducationalOrganization",
      "@id": absoluteUrl("/#organization"),
      name: site.name,
      url: absoluteUrl("/"),
    },
    inLanguage: "en-IN",
    ...(withoutTodo(course.eligibility)
      ? { coursePrerequisites: withoutTodo(course.eligibility) }
      : {}),
    ...(course.certification
      ? {
          educationalCredentialAwarded: {
            "@type": "EducationalOccupationalCredential",
            name: course.certification,
          },
        }
      : {}),
    ...(course.careerOutcomes.length ? { teaches: course.syllabus.map((m) => m.module) } : {}),
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: course.mode === "online" ? "Online" : "Onsite",
      ...(isoDuration(course.duration) && !course.duration.startsWith("TODO")
        ? { courseSchedule: { "@type": "Schedule", duration: isoDuration(course.duration) } }
        : {}),
      location: {
        "@type": "Place",
        name: site.name,
        address: postalAddress(),
      },
    },
    // Fees are withheld until counselling, so no `offers` block is emitted —
    // an offer without a price is worse than none at all.
    ...(course.fees.showPublicly && course.fees.amount !== null
      ? {
          offers: {
            "@type": "Offer",
            price: course.fees.amount,
            priceCurrency: course.fees.currency,
            category: "Tuition",
          },
        }
      : {}),
  };
}

/** The course catalogue, as an ItemList of Course entries — for the homepage and /courses. */
export function courseListJsonLd(courses: Course[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `Courses at ${site.name}`,
    itemListElement: courses.map((course, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: courseJsonLd(course),
    })),
  };
}

/** Convenience for pages that emit several graphs at once. */
export function pageJsonLd(items: (Json | null | undefined)[]): Json[] {
  return items.filter((item): item is Json => Boolean(item));
}

export { addressOneLine };
