import type { Metadata } from "next";
import { CtaBand } from "@/components/site/CtaBand";
import { PageHeader, Section } from "@/components/site/PageHeader";
import { blogPage } from "@/content/site";
import { JsonLd, breadcrumbJsonLd } from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildMetadata({ seo: blogPage.seo, path: "/blog" });

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "Blog", href: "/blog" },
];

export default function BlogRoute() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(breadcrumbs)} />

      <PageHeader eyebrow={blogPage.eyebrow} title={blogPage.title} lead={blogPage.lead} />

      <Section>
        <div className="border-line rounded-2xl border border-dashed p-12 text-center">
          <p className="font-display text-xl font-semibold">{blogPage.emptyTitle}</p>
          <p className="text-muted mx-auto mt-3 max-w-md text-sm leading-relaxed">
            {blogPage.emptyBody}
          </p>
        </div>
      </Section>

      <CtaBand
        heading="Meanwhile, the detail is on the course pages"
        body="Full syllabi, tool lists, job roles and the employers hiring for each track."
        primaryHref="/courses"
        primaryLabel="Browse courses"
      />
    </>
  );
}
