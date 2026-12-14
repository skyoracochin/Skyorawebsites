import type { Metadata } from "next";
import Link from "next/link";
import { aviationCourses, aviationPage } from "@/content/site";
import { aviationStory } from "@/content/site/aviationStory";
import { StoryHero } from "@/components/story/StoryHero";
import { StoryNav } from "@/components/story/StoryNav";
import { StorySplit, type SplitItem } from "@/components/story/StorySplit";
import { StoryStatements } from "@/components/story/StoryStatements";
import { StoryCareers } from "@/components/story/StoryCareers";
import { StoryClose } from "@/components/story/StoryClose";
import { buildMetadata } from "@/lib/seo/metadata";
import { JsonLd, breadcrumbJsonLd } from "@/lib/seo/jsonld";

export const metadata: Metadata = buildMetadata({ seo: aviationPage.seo, path: "/aviation" });

/**
 * /aviation — a scroll story rather than a stack of sections.
 *
 * Hero → 01 the dream → 02 journey → 03 courses → typographic break →
 * 04 why Skyora → 05 careers → call to action. Chapters 02–04 are pinned
 * split screens on desktop; everything stacks on smaller screens and under
 * reduced motion (see components/story/useScene.ts).
 *
 * All course facts — titles, descriptions, durations, career roles, links —
 * are read from `aviationCourses`, the same records the course pages render.
 */
export default function AviationRoute() {
  const { journey, courses, why, nav, statements, careers, cta } = aviationStory;

  const journeyItems: SplitItem[] = journey.steps.map((step) => ({
    key: step.title,
    title: step.title,
    body: step.body,
    image: step.image,
  }));

  const courseItems: SplitItem[] = aviationCourses.map((course) => {
    const hasDuration = !course.duration.startsWith("TODO");
    return {
      key: course.slug,
      title: course.title,
      body: course.shortDescription,
      image: courses.images[course.slug] ?? "terminal",
      meta: (
        <div className="mt-4 space-y-3">
          <dl className="flex flex-wrap gap-x-8 gap-y-2 font-mono text-xs tracking-[0.14em] uppercase">
            {hasDuration && (
              <div className="flex gap-2">
                <dt className="text-white/45">Duration</dt>
                <dd>{course.duration}</dd>
              </div>
            )}
            <div className="flex gap-2">
              <dt className="text-white/45">Leads to</dt>
              <dd>{course.careerOutcomes.slice(0, 2).join(" · ")}</dd>
            </div>
          </dl>
          <Link
            href={`/courses/${course.slug}`}
            className="text-story-bright inline-flex min-h-8 items-center gap-2 font-mono text-xs font-medium tracking-[0.16em] uppercase hover:underline"
          >
            Explore course <span aria-hidden>→</span>
          </Link>
        </div>
      ),
    };
  });

  const whyItems: SplitItem[] = why.reasons.map((reason) => ({
    key: reason.title,
    title: reason.title,
    body: reason.body,
    word: reason.word,
  }));

  const roles = [...new Set(aviationCourses.flatMap((c) => c.careerOutcomes))];

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { label: "Home", href: "/" },
          { label: "Aviation", href: "/aviation" },
        ])}
      />

      <StoryHero />

      <div id="aviation-story" className="relative">
        <StoryNav containerId="aviation-story" nav={nav} />

        <StorySplit
          id="journey"
          index={journey.index}
          title={journey.title}
          intro={journey.intro}
          items={journeyItems}
          tone="paper"
          visual="image"
        />

        <StorySplit
          id="courses"
          index={courses.index}
          title={courses.title}
          intro={courses.intro}
          items={courseItems}
          tone="ink"
          visual="image"
          dense
          flip
        />

        <StoryStatements statements={statements} label="Skyora Aviation" />

        <StorySplit
          id="why-skyora"
          index={why.index}
          title={why.title}
          intro={why.intro}
          items={whyItems}
          tone="paper"
          visual="type"
        />

        <StoryCareers careers={careers} roles={roles} />

        <StoryClose cta={cta} label="Skyora Aviation · Kochi" />
      </div>
    </>
  );
}
