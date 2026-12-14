import type { Metadata } from "next";
import { CtaBand } from "@/components/site/CtaBand";
import { PageHeader, Section } from "@/components/site/PageHeader";
import { home, placementRecords, placementsPage, stats, testimonials } from "@/content/site";
import { JsonLd, breadcrumbJsonLd } from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildMetadata({ seo: placementsPage.seo, path: "/placements" });

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "Placements", href: "/placements" },
];

export default function PlacementsRoute() {
  // The legacy site truncated one record's course; it is marked rather than guessed.
  const records = placementRecords.filter((r) => !r.course.startsWith("TODO"));

  return (
    <>
      <JsonLd data={breadcrumbJsonLd(breadcrumbs)} />

      <PageHeader
        eyebrow={placementsPage.eyebrow}
        title={placementsPage.title}
        lead={placementsPage.lead}
      >
        <dl className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.key}>
              <dt className="label-mono">{stat.label}</dt>
              <dd className="mt-1 font-mono text-3xl font-medium tracking-tight text-amber-300">
                {stat.value}
                {stat.suffix}
              </dd>
            </div>
          ))}
        </dl>
      </PageHeader>

      <Section index="01" bleed heading={placementsPage.recentHeading}>
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {records.map((record) => (
            <li key={record.name} className="border-line rounded-2xl border p-5">
              <p className="font-medium">{record.name}</p>
              <p className="text-muted mt-1 text-sm">{record.course}</p>
              {record.company && <p className="mt-2 text-sm text-amber-300">{record.company}</p>}
            </li>
          ))}
        </ul>
      </Section>

      <Section index="02" heading="Placement stories">
        <ul className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <li key={testimonial.name} className="border-line bg-raised/40 rounded-2xl border p-7">
              <blockquote className="leading-relaxed">&ldquo;{testimonial.quote}&rdquo;</blockquote>
              <p className="mt-5 font-medium">{testimonial.name}</p>
              <p className="text-muted text-sm">{testimonial.role}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        index="03"
        bleed
        heading={placementsPage.partnersHeading}
        lead={home.scene4.partnersLabel}
      >
        <ul className="text-muted flex flex-wrap gap-x-8 gap-y-3">
          {home.scene4.partners.map((partner) => (
            <li key={partner} className="text-lg">
              {partner}
            </li>
          ))}
        </ul>
      </Section>

      <Section index="04" heading={placementsPage.vacancies.heading}>
        <div className="border-line rounded-2xl border border-dashed p-12 text-center">
          <p className="font-display text-xl font-semibold">
            {placementsPage.vacancies.emptyTitle}
          </p>
          <p className="text-muted mx-auto mt-3 max-w-md text-sm leading-relaxed">
            {placementsPage.vacancies.emptyBody}
          </p>
        </div>
      </Section>

      <CtaBand
        heading="Want to be on this wall?"
        body="Pick a track, finish the capstone and let the placement cell book the interviews."
        primaryHref="/courses"
        primaryLabel="Browse courses"
      />
    </>
  );
}
