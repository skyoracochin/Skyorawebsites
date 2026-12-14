import type { StatCounter } from "./types";

/**
 * Single source of truth for NAP (name / address / phone) and contact channels.
 *
 * Local SEO depends on these strings being byte-identical in the footer, the
 * contact page and the JSON-LD, so nothing here may be retyped elsewhere — import
 * it. Every value below came from the legacy site; items marked TODO were absent
 * there and are listed in content/TODO.md.
 */
export const site = {
  name: "Skyora Group of Institutions",
  /** The legacy site used "Institutes" in <title> tags and "Institutions" in body copy. */
  legalName: "Skyora Group of Institutions",
  shortName: "Skyora",
  tagline: "Careers take flight here.",
  description:
    "Aviation and IT training under one roof in Kochi — mentor-led batches, real projects and mock interviews that end in offer letters.",

  address: {
    line1: "3rd Floor, Corner Stone Building",
    line2: "Near Kadavanthara Metro Station, Pillar No. 783",
    locality: "Kochi",
    region: "Kerala",
    country: "IN",
    // TODO: confirm the 6-digit PIN — the legacy site never published one.
    postalCode: "",
  },

  /** TODO: confirm exact coordinates for LocalBusiness JSON-LD and the map embed. */
  geo: { latitude: null as number | null, longitude: null as number | null },

  phone: {
    display: "+91 81297 81624",
    e164: "+918129781624",
  },
  whatsapp: {
    display: "+91 81297 81624",
    number: "918129781624",
    defaultMessage: "Hi, I want a course enquiry",
  },
  email: "skyoracochin@gmail.com",

  /** TODO: confirm opening hours — not published on the legacy site. */
  openingHours: [] as { days: string[]; opens: string; closes: string }[],

  socials: {
    instagram: "https://www.instagram.com/skyora.group",
    linkedin: "https://www.linkedin.com/company/skyora-groups-of-institute/",
    facebook: "https://www.facebook.com/profile.php?id=61596072209469",
  },

  /** TODO: Google Business Profile URL, for the Kochi location page. */
  googleBusinessProfile: "",

  areaServed: ["Kochi", "Ernakulam", "Kerala"],

  announcement: "ADMISSION STARTS FOR NEW BATCH",
} as const;

/**
 * Homepage counters.
 *
 * TODO: the legacy site contradicted itself — its live counters read 296 placed /
 * 24 hiring partners while hand-written copy elsewhere claimed "500+ placements"
 * and "40+ hiring partners". The counter values are used here because they look
 * like the maintained figures. Confirm the real numbers before launch; rewritten
 * prose deliberately avoids repeating either claim.
 */
export const stats: StatCounter[] = [
  { key: "placed", label: "Placed", value: 296, suffix: "+" },
  { key: "mentors", label: "Mentors", value: 12, suffix: "+" },
  { key: "students", label: "Students trained", value: 711, suffix: "+" },
  { key: "partners", label: "Hiring partners", value: 24, suffix: "+" },
];

export type NavItem = {
  label: string;
  href: string;
  children?: { label: string; href: string; description?: string }[];
  /**
   * Set false to keep a route out of the top nav while still linking it from
   * the footer. The page stays crawlable and internally linked — an orphaned
   * page is a page Google stops valuing.
   */
  inHeader?: boolean;
};

/**
 * Canonical site navigation, in order. The legacy order, with Courses and
 * Admissions folded into the two tracks.
 */
const siteNav: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Aviation",
    href: "/aviation",
    children: [
      { label: "Aviation overview", href: "/aviation", description: "The department and its labs" },
      { label: "Cabin Crew Training", href: "/courses/cabin-crew-training" },
      { label: "Ground Staff & Airport Ops", href: "/courses/ground-staff-airport-operations" },
      { label: "Airport Management & Cargo", href: "/courses/airport-management-cargo" },
      { label: "Airline Security", href: "/courses/airline-security" },
    ],
  },
  {
    label: "IT",
    href: "/it",
    children: [
      { label: "IT overview", href: "/it", description: "The tech lab and its projects" },
      { label: "Data Science", href: "/courses/data-science" },
      { label: "AI & ML", href: "/courses/ai-ml" },
      { label: "Data Analytics", href: "/courses/data-analytics" },
      { label: "Full Stack Development", href: "/courses/full-stack-development" },
      { label: "Mobile App Development", href: "/courses/mobile-app-development" },
    ],
  },
  { label: "Placements", href: "/placements", inHeader: false },
  { label: "Achievements", href: "/achievements", inHeader: false },
  { label: "Certifications", href: "/certifications" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

/** Top navigation — header and mobile overlay. */
export const nav: NavItem[] = siteNav.filter((item) => item.inHeader !== false);

/** Footer "Quick links" — the full set, so nothing is orphaned. */
export const footerNav: NavItem[] = siteNav;

/** Secondary nav, surfaced in the footer and the mobile overlay. */
export const moreNav: NavItem[] = [
  { label: "All courses", href: "/courses" },
  { label: "Admissions", href: "/admissions" },
  { label: "Apply now", href: "/admissions/apply" },
  { label: "Blog", href: "/blog" },
  { label: "Aviation & IT careers in Kochi", href: "/locations/kochi" },
];

/**
 * Footer link groups. Every route reachable from the old flat list is still
 * here (nothing is orphaned), regrouped by what a visitor is looking for so
 * the columns balance at four or five links each.
 */
export const footerGroups: { title: string; links: NavItem[] }[] = [
  {
    title: "Programmes",
    links: [
      { label: "Aviation", href: "/aviation" },
      { label: "IT & Software", href: "/it" },
      { label: "All courses", href: "/courses" },
      { label: "Certifications", href: "/certifications" },
      { label: "About", href: "/about" },
    ],
  },
  {
    title: "Admissions",
    links: [
      { label: "How to join", href: "/admissions" },
      { label: "Contact us", href: "/contact" },
      { label: "Careers in Kochi", href: "/locations/kochi" },
    ],
  },
];

export const legalNav: NavItem[] = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
];

/** Formatted one-line address for footers and JSON-LD. */
export const addressOneLine = [
  site.address.line1,
  site.address.line2,
  `${site.address.locality}, ${site.address.region}`,
  site.address.postalCode,
]
  .filter(Boolean)
  .join(", ");
