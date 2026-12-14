import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { courses, getCourseBySlug } from "@/content/site";
import { JsonLd, breadcrumbJsonLd, courseJsonLd, faqJsonLd, pageJsonLd } from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/metadata";
import { AviationCourse } from "@/components/aviation-course/AviationCourse";
import { ITCourse } from "@/components/it-course/ITCourse";

/**
 * Course detail. Aviation and IT courses each have their own layout
 * (components/aviation-course, components/it-course); both read only the
 * course record. Sibling courses are linked from inside each layout.
 *
 * Next 16 wants `params` read inside Suspense so navigation can be instant.
 * Here that would mean streaming a shell with no heading, for a page whose
 * slugs are all known at build time and fully prerendered — so the route
 * blocks instead and ships complete HTML.
 */
export const instant = false;

/** Every course is known at build time, so every detail page prerenders. */
export function generateStaticParams() {
  return courses.map((course) => ({ slug: course.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/courses/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const course = getCourseBySlug(slug);
  if (!course) return {};

  return buildMetadata({ seo: course.seo, path: `/courses/${course.slug}` });
}

export default async function CourseRoute({ params }: PageProps<"/courses/[slug]">) {
  const { slug } = await params;
  const course = getCourseBySlug(slug);
  if (!course) notFound();

  const isAviation = course.category === "aviation";
  const departmentHref = isAviation ? "/aviation" : "/it";
  const departmentLabel = isAviation ? "Aviation" : "IT & Software";

  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: departmentLabel, href: departmentHref },
    { label: course.title, href: `/courses/${course.slug}` },
  ];

  return (
    <>
      <JsonLd
        data={pageJsonLd([
          courseJsonLd(course),
          breadcrumbJsonLd(breadcrumbs),
          course.faqs.length ? faqJsonLd(course.faqs) : null,
        ])}
      />

      {isAviation ? <AviationCourse course={course} /> : <ITCourse course={course} />}
    </>
  );
}
