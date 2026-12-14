import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Merge conditional class names, with later Tailwind utilities winning. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Strip everything but digits — phone numbers are stored formatted for display. */
export function digitsOnly(value: string) {
  return value.replace(/\D/g, "");
}

/** `tel:` href from a display number. */
export function telHref(phone: string) {
  return `tel:+${digitsOnly(phone)}`;
}

/** wa.me link with optional prefilled text. */
export function whatsappHref(number: string, message?: string) {
  const base = `https://wa.me/${digitsOnly(number)}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/** The live site's origin, used when NEXT_PUBLIC_SITE_URL is not set in production. */
export const PRODUCTION_ORIGIN = "https://www.skyoragroup.com";

/**
 * Absolute URL against NEXT_PUBLIC_SITE_URL — used for canonicals, the sitemap,
 * JSON-LD and OG tags. A production build without the variable falls back to
 * the live domain, never to localhost: a canonical pointing at localhost tells
 * Google every page belongs to a site it cannot reach.
 */
export function absoluteUrl(path = "/") {
  const fallback =
    process.env.NODE_ENV === "production" ? PRODUCTION_ORIGIN : "http://localhost:3000";
  const base = (process.env.NEXT_PUBLIC_SITE_URL || fallback).replace(/\/$/, "");
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}
