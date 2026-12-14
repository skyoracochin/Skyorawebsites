import type { Metadata } from "next";
import { aboutPage } from "@/content/site";
import {
  AboutAviation,
  AboutClose,
  AboutCoding,
  AboutHero,
  AboutLearning,
  AboutOurStory,
  AboutPurpose,
  AboutSchools,
} from "@/components/about/AboutSections";
import { JsonLd, breadcrumbJsonLd } from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildMetadata({ seo: aboutPage.seo, path: "/about" });

/**
 * /about — Skyora's story as an editorial scroll: a cinematic hero, the story
 * traced along a drawn route, purpose and mentors, the two schools, how
 * learning works, and a closing invitation. Copy lives in
 * content/site/aboutStory.ts; sections in components/about.
 */
export default function AboutRoute() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { label: "Home", href: "/" },
          { label: "About", href: "/about" },
        ])}
      />
      <AboutHero />
      <AboutOurStory />
      <AboutPurpose />
      <AboutSchools />
      <AboutCoding />
      <AboutAviation />
      <AboutLearning />
      <AboutClose />
    </>
  );
}
