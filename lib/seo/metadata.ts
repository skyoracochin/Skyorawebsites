import type { Metadata } from "next";
import { site } from "@/content/site";
import { absoluteUrl } from "@/lib/utils";
import type { SeoMeta } from "@/content/site/types";

/**
 * Builds page metadata from a document's `seo` block, falling back to the site
 * defaults for anything left blank.
 *
 * Every page routes through this so canonicals, OG tags and the title template
 * stay consistent — and so Phase 3 can swap the `seo` source from the content
 * modules to MongoDB without editing a single page component.
 */
export function buildMetadata({
  seo,
  path,
  type = "website",
}: {
  seo: Partial<SeoMeta> & { title: string; description: string };
  path: string;
  type?: "website" | "article";
}): Metadata {
  const canonical = seo.canonical ?? path;
  const url = absoluteUrl(canonical);
  // A page's own image if it has one, otherwise the site share card
  // (app/opengraph-image.tsx). Setting openGraph here replaces the parent's,
  // so the card has to be named explicitly or shared links show no image.
  const image = {
    url: absoluteUrl(seo.ogImage ?? "/opengraph-image"),
    width: 1200,
    height: 630,
    alt: seo.title,
  };

  return {
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
    alternates: { canonical, languages: { "en-IN": canonical, "x-default": canonical } },
    robots: seo.noindex ? { index: false, follow: false } : { index: true, follow: true },
    openGraph: {
      type,
      url,
      siteName: site.name,
      locale: "en_IN",
      title: seo.title,
      description: seo.description,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: seo.title,
      description: seo.description,
      images: [image.url],
    },
  };
}
