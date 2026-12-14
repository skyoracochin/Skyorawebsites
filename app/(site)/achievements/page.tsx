import type { Metadata } from "next";
import { CtaBand } from "@/components/site/CtaBand";
import { PageHeader, Section } from "@/components/site/PageHeader";
import { achievements, achievementsPage } from "@/content/site";
import { JsonLd, breadcrumbJsonLd } from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildMetadata({
  seo: achievementsPage.seo,
  path: "/achievements",
});

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "Achievements", href: "/achievements" },
];

export default function AchievementsRoute() {
  // Only achievements we can stand behind are published. Anything still
  // awaiting confirmation is held back rather than dressed up.
  const confirmed = achievements.filter((a) => !a.detail.startsWith("TODO"));

  return (
    <>
      <JsonLd data={breadcrumbJsonLd(breadcrumbs)} />

      <PageHeader
        eyebrow={achievementsPage.eyebrow}
        title={achievementsPage.title}
        lead={achievementsPage.lead}
      />

      <Section>
        {confirmed.length > 0 ? (
          <ul className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {confirmed.map((item) => (
              <li key={item.title} className="border-line bg-raised/40 rounded-2xl border p-7">
                {item.date && <span className="label-mono">{item.date}</span>}
                <h2 className="font-display mt-3 text-xl font-semibold">{item.title}</h2>
                <p className="text-muted mt-3 text-sm leading-relaxed">{item.detail}</p>
              </li>
            ))}
          </ul>
        ) : (
          <div className="border-line rounded-2xl border border-dashed p-12 text-center">
            <p className="font-display text-xl font-semibold">{achievementsPage.emptyTitle}</p>
            <p className="text-muted mx-auto mt-3 max-w-md text-sm leading-relaxed">
              {achievementsPage.emptyBody}
            </p>
          </div>
        )}
      </Section>

      <CtaBand
        heading="See the proof we can show today"
        body="Placement records, certifications and the mentors behind every batch."
        primaryHref="/placements"
        primaryLabel="Placement records"
      />
    </>
  );
}
