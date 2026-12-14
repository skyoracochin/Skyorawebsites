import type { MetadataRoute } from "next";
import { courses } from "@/content/site";
import { absoluteUrl } from "@/lib/utils";

/**
 * Sitemap.
 *
 * Built from the content layer today; Phase 3 swaps the same loops to read
 * published documents from MongoDB with their real `updatedAt` as lastModified.
 *
 * `/blog/[slug]` is deliberately absent — there are no posts yet, and listing
 * URLs that 404 wastes crawl budget and erodes trust in the sitemap.
 */

const STATIC_ROUTES: {
  path: string;
  priority: number;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
}[] = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/aviation", priority: 0.9, changeFrequency: "monthly" },
  { path: "/it", priority: 0.9, changeFrequency: "monthly" },
  { path: "/courses", priority: 0.9, changeFrequency: "weekly" },
  { path: "/admissions", priority: 0.8, changeFrequency: "monthly" },
  { path: "/admissions/apply", priority: 0.8, changeFrequency: "monthly" },
  { path: "/locations/kochi", priority: 0.8, changeFrequency: "monthly" },
  { path: "/placements", priority: 0.7, changeFrequency: "weekly" },
  { path: "/certifications", priority: 0.7, changeFrequency: "monthly" },
  { path: "/about", priority: 0.6, changeFrequency: "monthly" },
  { path: "/contact", priority: 0.6, changeFrequency: "monthly" },
  { path: "/achievements", priority: 0.5, changeFrequency: "monthly" },
  { path: "/blog", priority: 0.4, changeFrequency: "weekly" },
  { path: "/privacy", priority: 0.2, changeFrequency: "yearly" },
  { path: "/terms", priority: 0.2, changeFrequency: "yearly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    ...STATIC_ROUTES.map((route) => ({
      url: absoluteUrl(route.path),
      lastModified,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })),
    ...courses.map((course) => ({
      url: absoluteUrl(`/courses/${course.slug}`),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: course.featured ? 0.8 : 0.7,
    })),
  ];
}
