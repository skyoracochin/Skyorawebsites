import { z } from "zod";

/**
 * Lead capture — shared by the "Book Free Call" modal, the contact form and the
 * POST /api/leads route handler, so the client and the server can never drift.
 */

/** Indian mobile numbers, with or without +91 / 0 prefix and loose spacing. */
const phoneRegex = /^(?:\+?91[\s-]?|0)?[6-9]\d{4}[\s-]?\d{5}$/;

export const leadInterestValues = ["aviation", "it", "not-sure"] as const;
export const leadSourceValues = ["book-call", "whatsapp", "contact", "landing"] as const;

export const leadSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(80, "That name is too long"),
  phone: z.string().trim().regex(phoneRegex, "Enter a valid 10-digit Indian mobile number"),
  email: z.string().trim().toLowerCase().email("Enter a valid email address").max(160),
  interest: z.enum(leadInterestValues, { message: "Pick a track" }),
  /** Free text, e.g. "weekday evenings". Optional on purpose — fewer fields convert better. */
  preferredTime: z.string().trim().max(120).optional(),
  message: z.string().trim().max(1000).optional(),
  source: z.enum(leadSourceValues).default("book-call"),
  utm: z
    .object({
      source: z.string().trim().max(120).optional(),
      medium: z.string().trim().max(120).optional(),
      campaign: z.string().trim().max(120).optional(),
    })
    .optional(),
  /**
   * Honeypot. Real users never see this field, so anything in it is a bot and the
   * request is accepted-but-dropped rather than rejected, to avoid teaching the
   * bot what tripped it.
   */
  companyWebsite: z.string().max(0).optional(),
});

export type LeadInput = z.input<typeof leadSchema>;
export type Lead = z.output<typeof leadSchema>;
