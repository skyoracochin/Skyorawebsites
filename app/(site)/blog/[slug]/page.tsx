import { notFound } from "next/navigation";

/**
 * Blog posts come from the CMS in Phase 3. Until the `Post` collection exists
 * there is nothing to render, so every slug is a genuine 404 rather than an
 * empty shell that wastes a crawl.
 */
export default function BlogPostRoute() {
  notFound();
}
