import type { NextConfig } from "next";

/**
 * Security headers applied to every response.
 *
 * TODO (Phase 3): add a nonce-based Content-Security-Policy via middleware once
 * the admin dashboard, Cloudinary and the analytics endpoint are in place — a
 * CSP written before those domains are known would only be loosened later.
 */
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-DNS-Prefetch-Control", value: "on" },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  },
];

const nextConfig: NextConfig = {
  // Pin the workspace root: there is a stray package-lock.json in the user's
  // home directory that Turbopack would otherwise treat as the project root.
  turbopack: {
    root: import.meta.dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },

  /**
   * Explicit caching for every dynamic read. Keeps the CMS's revalidateTag story
   * precise in Phase 3 — see CLAUDE.md for the convention.
   */
  cacheComponents: true,
  partialPrefetching: true,

  images: {
    formats: ["image/avif", "image/webp"],
    // TODO (Phase 3): add the Cloudinary host once the account exists.
    remotePatterns: [],
  },

  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      // PDFs in /documents are embedded on our own pages (/privacy), which DENY
      // would block. Same-origin framing only; every other route stays DENY.
      // Later entries win for the same header key.
      {
        source: "/documents/:path*",
        headers: [
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Content-Security-Policy", value: "frame-ancestors 'self'" },
        ],
      },
    ];
  },

  /**
   * 301s for legacy URLs whose path changed in the rebuild, taken from
   * content/migration/_redirects.json. Paths that kept their address (/about,
   * /aviation, /it, /contact and the rest) need no rule.
   *
   * `statusCode: 301` rather than `permanent: true`, which Next maps to 308.
   * Search engines treat both as permanent; 301 is what the spec calls for and
   * what older tooling expects to see.
   *
   * Phase 3 moves this to a DB-backed table so staff can add redirects without
   * a deploy.
   */
  async redirects() {
    return [
      // AI and ML were two courses on the legacy site and briefly in the rebuild;
      // they are now one course. Every old address goes straight to it.
      { source: "/it/artificial-intelligence", destination: "/courses/ai-ml", statusCode: 301 },
      { source: "/it/machine-learning", destination: "/courses/ai-ml", statusCode: 301 },
      {
        source: "/courses/artificial-intelligence",
        destination: "/courses/ai-ml",
        statusCode: 301,
      },
      { source: "/courses/machine-learning", destination: "/courses/ai-ml", statusCode: 301 },
      // Cyber security is no longer offered.
      { source: "/it/cyber-security", destination: "/it", statusCode: 301 },
      { source: "/courses/cyber-security", destination: "/it", statusCode: 301 },
      {
        source: "/courses/airline-ticketing-gds",
        destination: "/courses/airline-security",
        statusCode: 301,
      },
      { source: "/it/data-science", destination: "/courses/data-science", statusCode: 301 },
      { source: "/it/data-analytics", destination: "/courses/data-analytics", statusCode: 301 },
      // Common legacy spellings the old nav and external links used.
      { source: "/about-us", destination: "/about", statusCode: 301 },
      { source: "/contact-us", destination: "/contact", statusCode: 301 },
      { source: "/it-courses", destination: "/it", statusCode: 301 },
      { source: "/aviation-courses", destination: "/aviation", statusCode: 301 },
      { source: "/placement", destination: "/placements", statusCode: 301 },
      // The mentorship page was retired; its mentors are listed on /about.
      { source: "/mentors", destination: "/about", statusCode: 301 },
      { source: "/mentorship", destination: "/about", statusCode: 301 },
      { source: "/certification", destination: "/certifications", statusCode: 301 },
      { source: "/admission", destination: "/admissions", statusCode: 301 },
      { source: "/apply", destination: "/admissions/apply", statusCode: 301 },
      { source: "/gallery", destination: "/achievements", statusCode: 301 },
      { source: "/privacy-policy", destination: "/privacy", statusCode: 301 },
    ];
  },
};

export default nextConfig;
