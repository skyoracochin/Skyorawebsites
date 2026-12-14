import { Schema } from "mongoose";

/**
 * Per-document SEO sub-schema, shared by every CMS collection.
 *
 * `generateMetadata()` reads this and falls back to the site defaults in
 * SiteSettings when a field is blank, so partially filled SEO panels are fine.
 * `_id: false` keeps it an inline object rather than a sub-document.
 */
export const seoSchema = new Schema(
  {
    title: { type: String, trim: true, maxlength: 120 },
    description: { type: String, trim: true, maxlength: 320 },
    keywords: { type: [String], default: [] },
    ogImage: { type: String, trim: true },
    canonical: { type: String, trim: true },
    noindex: { type: Boolean, default: false },
  },
  { _id: false },
);

export type SeoDoc = {
  title?: string;
  description?: string;
  keywords?: string[];
  ogImage?: string;
  canonical?: string;
  noindex?: boolean;
};
