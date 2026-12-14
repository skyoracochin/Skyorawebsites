import type { AviationImageKey } from "./aviationImages";

/**
 * Copy for the /aviation scroll story.
 *
 * Every factual claim restates something already published elsewhere on the
 * site — the department description, the course pages, the admissions process,
 * the about page. The headlines are editorial; the facts are not new.
 * Course titles, durations and career roles are read from `aviationCourses`
 * at render time, so they are never duplicated here.
 */

export const aviationStory = {
  nav: {
    label: "Skyora Aviation",
    links: [
      { id: "journey", label: "Journey" },
      { id: "courses", label: "Courses" },
      { id: "why-skyora", label: "Why Skyora" },
      { id: "careers", label: "Careers" },
    ],
    cta: { label: "Enquire now", href: "/contact" },
  },

  hero: {
    eyebrow: "Skyora School of Aviation · Kochi",
    headline: ["Your future", "takes flight."],
    body: "Industry-focused aviation training in Kochi — cabin crew, ground staff, airport operations and airline security, taught by working airline professionals.",
    primary: { label: "Explore aviation courses", href: "#courses" },
    secondary: { label: "Enquire now", href: "/contact" },
    image: "hero-approach" as AviationImageKey,
  },

  /** Scene 01 — the hero image settles into a framed panel beside this copy. */
  dream: {
    index: "01",
    kicker: "The aviation dream",
    headline: ["The future of", "aviation starts here."],
    body: "The Skyora Aviation department trains the people who keep an airport moving — cabin crew, ground staff and airport operations teams. Every programme is built with working airline professionals, drilled in mock panels and real scenarios, and aligned with global aviation standards.",
    certification: "Professional Aviation Academy Certificate",
  },

  journey: {
    index: "02",
    title: "Your journey",
    intro:
      "From a first conversation to an offer letter — four stages, with a mentor beside you through each one.",
    steps: [
      {
        title: "Discover your path",
        body: "A free counselling session maps your background to the right track — the cabin, the airport ops desk, cargo or security — and the batch that suits you.",
        image: "terminal" as AviationImageKey,
      },
      {
        title: "Learn industry skills",
        body: "Around seventy per cent of every course is practical: check-in and boarding systems, safety drills, cargo documentation, Amadeus and Galileo on the terminal.",
        image: "apron-night" as AviationImageKey,
      },
      {
        title: "Train with professionals",
        body: "Programmes are built with working airline professionals, with weekly one-on-one reviews and grooming feedback from mentors who do the job.",
        image: "wing-sunrise" as AviationImageKey,
      },
      {
        title: "Prepare for your career",
        body: "Recorded mock interview panels, resume labs and a placement cell that schedules interviews until you're placed.",
        image: "runway-dusk" as AviationImageKey,
      },
    ],
  },

  courses: {
    index: "03",
    title: "Aviation courses",
    intro:
      "Four programmes, each mentor-led and mapped to what airlines and airports actually test for.",
    /** Course slug → photograph shown while that course is active. */
    images: {
      "cabin-crew-training": "crew-model",
      "ground-staff-airport-operations": "check-in",
      "airport-management-cargo": "cargo-freighter",
      "airline-security": "security-checkpoint",
    } as Record<string, AviationImageKey>,
  },

  /** Scene 04 — full-width typography between the course list and the reasons. */
  statements: [
    { text: ["Your career", "takes flight."], tone: "paper" as const },
    { text: ["Beyond the", "runway."], tone: "blue" as const },
    { text: ["The world is", "your workplace."], tone: "ink" as const },
  ],

  why: {
    index: "04",
    title: "Why Skyora",
    intro: "Small batches, working mentors and a placement cell that does not sleep.",
    reasons: [
      {
        title: "Learn by doing",
        body: "Every course is roughly seventy per cent practical — live projects, mock interviews, real tools.",
        word: "Practice",
      },
      {
        title: "Mentor-led batches",
        body: "Small batches, industry mentors, personal craft reviews every week.",
        word: "Mentors",
      },
      {
        title: "A placement engine",
        body: "A dedicated placement cell with a live vacancies board and interviews booked before you finish.",
        word: "Placement",
      },
      {
        title: "Recognised certification",
        body: "The Professional Aviation Academy Certificate, aligned with international airline and airport standards.",
        word: "Certified",
      },
    ],
  },

  careers: {
    index: "05",
    kicker: "Career opportunities",
    headline: ["Your world is about", "to get bigger."],
    body: "India is the world's fastest-growing aviation market — hundreds of new aircraft and thousands of cabin crew and airport hires every year.",
    employersLabel: "Where our graduates are hired",
    employers: [
      "IndiGo",
      "Air India",
      "Vistara",
      "SpiceJet",
      "Akasa Air",
      "Airport terminal operators",
      "Ground handling companies",
    ],
    image: "wing-dusk" as AviationImageKey,
  },

  cta: {
    headline: "Ready to take flight?",
    body: "Take the first step toward your aviation career. A counselling session is free, and there is no pressure.",
    primary: { label: "Explore courses", href: "/courses" },
    secondary: { label: "Talk to our team", href: "/contact" },
  },
};
