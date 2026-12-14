/**
 * Model barrel. Phase 0 registers the three collections the seed script and the
 * public pages need; the remaining collections from the spec (User, Lead,
 * Admission, Student, Post, Media, Redirect, AnalyticsEvent, AuditLog and the
 * smaller CMS ones) are added in Phase 3.
 */
export { Course, type CourseDoc } from "./Course";
export { Page, type PageDoc } from "./Page";
export { SiteSettings, type SiteSettingsDoc } from "./SiteSettings";
export { seoSchema, type SeoDoc } from "./seo";
