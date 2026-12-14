import { Schema, model, models, type InferSchemaType, type Model } from "mongoose";
import { seoSchema } from "./seo";

/**
 * Page — the CMS page builder's storage.
 *
 * A page is a `key` ("home", "about", "aviation", …) plus an ordered list of
 * sections. Each section has a `type` and a free-form `data` object, validated
 * on write by the matching Zod schema in lib/validators/sections.ts — Mongoose
 * stays deliberately loose here so adding a section type needs no migration.
 *
 * The homepage's six scenes are six sections with types "scene-keyhole",
 * "scene-mind", "scene-two-worlds", "scene-seeds", "scene-book", "scene-crest",
 * so staff can edit the scroll-story copy without touching code.
 */
const sectionSchema = new Schema(
  {
    type: { type: String, required: true, trim: true },
    data: { type: Schema.Types.Mixed, default: {} },
    order: { type: Number, default: 0 },
    visible: { type: Boolean, default: true },
  },
  { _id: true },
);

const pageSchema = new Schema(
  {
    key: { type: String, required: true, unique: true, trim: true, lowercase: true },
    title: { type: String, required: true, trim: true },
    /** Route this page drives, for the admin's live-preview link. */
    route: { type: String, trim: true },
    sections: { type: [sectionSchema], default: [] },
    status: { type: String, enum: ["draft", "published"], default: "draft", index: true },
    seo: { type: seoSchema, default: () => ({}) },
    deletedAt: { type: Date, default: null },
  },
  { timestamps: true },
);

export type PageDoc = InferSchemaType<typeof pageSchema>;

export const Page: Model<PageDoc> =
  (models.Page as Model<PageDoc>) ?? model<PageDoc>("Page", pageSchema);
