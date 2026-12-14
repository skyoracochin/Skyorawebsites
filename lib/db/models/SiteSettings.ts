import { Schema, model, models, type InferSchemaType, type Model } from "mongoose";
import { seoSchema } from "./seo";

/**
 * SiteSettings — singleton, addressed by `key: "default"`.
 *
 * Holds the NAP that local SEO depends on. Nothing else in the codebase may
 * hard-code an address or phone number; the footer, contact page and JSON-LD all
 * read from here (via content/site/site.ts until Phase 3 flips the source).
 */
const siteSettingsSchema = new Schema(
  {
    key: { type: String, required: true, unique: true, default: "default" },

    name: { type: String, required: true, trim: true },
    legalName: { type: String, trim: true },
    tagline: { type: String, trim: true },
    description: { type: String, trim: true },

    address: {
      line1: { type: String, trim: true },
      line2: { type: String, trim: true },
      locality: { type: String, trim: true },
      region: { type: String, trim: true },
      postalCode: { type: String, trim: true },
      country: { type: String, trim: true, default: "IN" },
    },
    geo: {
      latitude: { type: Number, default: null },
      longitude: { type: Number, default: null },
    },

    phoneDisplay: { type: String, trim: true },
    phoneE164: { type: String, trim: true },
    whatsappNumber: { type: String, trim: true },
    whatsappDefaultMessage: { type: String, trim: true },
    email: { type: String, trim: true, lowercase: true },

    openingHours: {
      type: [
        new Schema(
          { days: { type: [String], default: [] }, opens: String, closes: String },
          { _id: false },
        ),
      ],
      default: [],
    },

    socials: {
      instagram: { type: String, trim: true },
      linkedin: { type: String, trim: true },
      facebook: { type: String, trim: true },
      youtube: { type: String, trim: true },
      github: { type: String, trim: true },
    },
    googleBusinessProfile: { type: String, trim: true },
    areaServed: { type: [String], default: [] },

    /** Badge above the hero headline. */
    announcement: { type: String, trim: true },

    /**
     * Homepage counters. Stored rather than computed so staff can publish a
     * figure before the student records behind it are all entered.
     */
    stats: {
      type: [
        new Schema(
          {
            key: { type: String, required: true },
            label: { type: String, required: true },
            value: { type: Number, required: true },
            suffix: { type: String, default: "+" },
          },
          { _id: false },
        ),
      ],
      default: [],
    },

    ga4Id: { type: String, trim: true },
    googleSiteVerification: { type: String, trim: true },
    defaultSeo: { type: seoSchema, default: () => ({}) },
  },
  { timestamps: true },
);

export type SiteSettingsDoc = InferSchemaType<typeof siteSettingsSchema>;

export const SiteSettings: Model<SiteSettingsDoc> =
  (models.SiteSettings as Model<SiteSettingsDoc>) ??
  model<SiteSettingsDoc>("SiteSettings", siteSettingsSchema);
