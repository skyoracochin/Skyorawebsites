import type { Certification, Mentor, PlacementRecord, Testimonial } from "./types";

/**
 * Mentors, testimonials and placement records as published on the legacy site.
 *
 * Names, employers and roles are reproduced exactly — none of them are invented,
 * and none have been embellished. Where the legacy site gave only a one-line
 * credential, that is all that appears here; fuller bios and photographs are
 * TODOs in content/TODO.md.
 */

export const mentors: Mentor[] = [
  {
    name: "Capt. Rekha Menon",
    role: "Cabin Crew Mentor",
    bio: "Cabin crew mentor with eight years of airline experience.",
    track: "aviation",
    order: 1,
  },
  {
    name: "Arjun Deshpande",
    role: "Senior Data Scientist",
    bio: "Senior data scientist with twelve years in machine learning and analytics.",
    track: "it",
    order: 2,
  },
  {
    name: "Sneha Kulkarni",
    role: "Full Stack Mentor",
    bio: "Senior developer with ten years building products.",
    track: "it",
    order: 3,
  },
  {
    name: "Faisal Khan",
    role: "Placement Head",
    // TODO: the legacy site credited "500+ students placed" here while its own
    // counter read 296. Confirm before this line goes live.
    bio: "Placement head, leading the cell that schedules interviews until every student is placed.",
    track: "placements",
    order: 4,
  },
];

export const testimonials: Testimonial[] = [
  {
    quote:
      "The 1:1 grooming sessions and mock interviews at Skyora gave me the exact confidence needed for the Qatar Airways assessment day. I cleared in my first attempt!",
    name: "Ananya Nair",
    role: "Cabin Crew · Qatar Airways",
    track: "aviation",
    order: 1,
  },
  {
    quote:
      "Building real production projects with React and Node under senior mentor guidance made all the difference. I had 3 interview rounds and received an offer within 2 weeks of graduation.",
    name: "Rahul Pillai",
    role: "Full Stack Engineer · UST",
    track: "it",
    order: 2,
  },
  {
    quote:
      "The industry-aligned curriculum and Amadeus software training made me feel at home at Cochin International Airport from day one. Skyora's placement team is incredible.",
    name: "Fathima Zehra",
    role: "Airport Ops Specialist · IndiGo",
    track: "aviation",
    order: 3,
  },
];

/**
 * "Recently placed" wall from /placements. The legacy site listed the student
 * and their course but not the hiring company, so `company` stays null rather
 * than being guessed.
 */
export const placementRecords: PlacementRecord[] = [
  { name: "Ananya Sharma", course: "Cabin Crew Training", company: null },
  { name: "Rohan Mehta", course: "Data Analytics", company: null },
  { name: "Priya Nair", course: "Flutter App Development", company: null },
  { name: "Karan Singh", course: "Ground Staff & Airport Ops", company: null },
  { name: "Meera Iyer", course: "Data Science", company: null },
  { name: "Aditya Rao", course: "Full Stack Development", company: null },
  { name: "Sana Sheikh", course: "Data Analyst", company: null },
  // The legacy page truncated this entry's course — TODO: confirm.
  { name: "Vikram Patil", course: "TODO: confirm course", company: null },
];

export const certifications: Certification[] = [
  {
    name: "Aviation Academy Certificate",
    issuedBy: "Skyora Aviation Academy",
    appliesTo: "Aviation department",
    highlights: [
      "Curriculum aligned with international aviation standards",
      "Recognised by airlines and airport employers worldwide",
      "Covers safety, service, DCS and ground operations",
      "Awarded on completing any Skyora Aviation course",
    ],
    order: 1,
  },
  {
    name: "STED Council Certificate",
    issuedBy: "Scientific & Technical Education Development Council",
    appliesTo: "IT & Software department",
    highlights: [
      "Official certificate on successful course completion",
      "Validates your data science, analytics or development skills",
      "Adds government-recognised weight to your resume",
      "Awarded on completing any Skyora IT & Software course",
    ],
    order: 2,
  },
  {
    name: "Skyora Institute Certificate",
    issuedBy: "Skyora Group of Institutions",
    appliesTo: "Aviation and IT & Software",
    highlights: [
      "Issued for every Skyora programme, in both departments",
      "Backed by your capstone project and mentor evaluations",
      "Includes your mock-interview and placement-readiness record",
      "Recognised across Skyora's hiring network",
    ],
    order: 3,
  },
];

/**
 * TODO: /achievements was empty on the legacy site apart from one claim in the
 * certifications copy — "32 students in one batch achieved Microsoft DP-900
 * certification". Confirm it and send any awards, events or hackathon results
 * you want on the page; nothing else has been assumed.
 */
export const achievements: { title: string; detail: string; date: string | null }[] = [
  {
    title: "32 students certified in one batch — Microsoft DP-900",
    detail:
      "TODO: confirm this claim and its date. It appeared in the legacy certifications copy but nowhere on the achievements page.",
    date: null,
  },
];
