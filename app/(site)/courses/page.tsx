import type { Metadata } from "next";
import { Container } from "@/components/site/Container";
import { CourseFilters } from "@/components/site/CourseFilters";
import { CtaBand } from "@/components/site/CtaBand";
import { PageHeader } from "@/components/site/PageHeader";
import { courses, coursesPage } from "@/content/site";
import { JsonLd, breadcrumbJsonLd } from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildMetadata({ seo: coursesPage.seo, path: "/courses" });

export default function CoursesRoute() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { label: "Home", href: "/" },
          { label: "Courses", href: "/courses" },
        ])}
      />

      <PageHeader eyebrow={coursesPage.eyebrow} title={coursesPage.title} lead={coursesPage.lead} />

      <section className="border-line/60 border-b py-16 lg:py-20">
        <Container>
          <CourseFilters courses={courses} />
        </Container>
      </section>

      <CtaBand
        heading="Not sure which one?"
        body="A counselling session is free and takes twenty minutes. We'll map your background against the two tracks and tell you honestly which fits."
        primaryHref="/contact"
        primaryLabel="Book free call"
      />
    </>
  );
}
