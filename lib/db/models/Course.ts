import { Schema, model, models, type InferSchemaType, type Model } from "mongoose";
import { seoSchema } from "./seo";

/**
 * Courses — the collection the public course pages, the sitemap and the
 * admissions pipeline all read from. Mirrors `Course` in content/site/types.ts.
 */
const batchSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    startDate: { type: Date },
    seats: { type: Number, min: 0 },
    seatsFilled: { type: Number, min: 0, default: 0 },
    status: {
      type: String,
      enum: ["upcoming", "enrolling", "running", "completed", "cancelled"],
      default: "upcoming",
    },
  },
  { _id: true },
);

const courseSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, trim: true, lowercase: true },
    category: { type: String, required: true, enum: ["aviation", "it"], index: true },
    shortDescription: { type: String, trim: true, maxlength: 240 },
    /** Rich text (TipTap HTML). Sanitised on render, never trusted. */
    description: { type: String, default: "" },
    highlights: { type: [String], default: [] },
    syllabus: {
      type: [
        new Schema(
          {
            module: { type: String, required: true, trim: true },
            topics: { type: [String], default: [] },
          },
          { _id: false },
        ),
      ],
      default: [],
    },
    duration: { type: String, trim: true },
    mode: { type: String, enum: ["offline", "online", "hybrid"], default: "offline" },
    eligibility: { type: String, trim: true },
    fees: {
      amount: { type: Number, min: 0, default: null },
      currency: { type: String, default: "INR" },
      /** Skyora withholds fees until counselling, so this defaults to false. */
      showPublicly: { type: Boolean, default: false },
    },
    certification: { type: String, trim: true },
    careerOutcomes: { type: [String], default: [] },
    employers: { type: [String], default: [] },
    faqs: {
      type: [
        new Schema(
          { q: { type: String, required: true }, a: { type: String, required: true } },
          { _id: false },
        ),
      ],
      default: [],
    },
    coverImage: { type: String, trim: true },
    gallery: { type: [String], default: [] },
    batches: { type: [batchSchema], default: [] },
    featured: { type: Boolean, default: false, index: true },
    order: { type: Number, default: 0 },
    status: { type: String, enum: ["draft", "published"], default: "draft", index: true },
    seo: { type: seoSchema, default: () => ({}) },
    deletedAt: { type: Date, default: null },
  },
  { timestamps: true },
);

// The public course list query: published, not deleted, in display order.
courseSchema.index({ status: 1, deletedAt: 1, category: 1, order: 1 });

export type CourseDoc = InferSchemaType<typeof courseSchema>;

export const Course: Model<CourseDoc> =
  (models.Course as Model<CourseDoc>) ?? model<CourseDoc>("Course", courseSchema);
