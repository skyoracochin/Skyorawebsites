import { aboutPage, aviationPage, itPage } from "./pages";

/**
 * Copy for the /about story.
 *
 * Everything here restates what the site already says about Skyora — the
 * `aboutPage`, `aviationPage` and `itPage` copy — rearranged for the layout.
 * No founding year, numbers, awards or partnerships: the site has not
 * confirmed any, so none appear. Programme lists come from the course records
 * at render time.
 */
export const aboutStory = {
  hero: {
    eyebrow: "Skyora Group of Institutions · Kochi",
    /** `aboutPage.title`, one sentence per line. */
    title: ["Built like an airport.", "Runs like a tech lab."],
    lead: aboutPage.lead,
    cta: { label: "Our story", href: "#story" },
  },

  story: {
    kicker: "Our story",
    statement: "Careers shouldn’t wait.",
    body: aboutPage.story.body,
    /** Three stops along the drawn line — the story's own three ideas. */
    stops: [
      {
        title: "Discipline from aviation",
        body: "Checklists, safety and standards — the way an airport runs, built into how every batch trains.",
      },
      {
        title: "Energy from the tech lab",
        body: "Sprints, code reviews and ship-it energy — the way a product team works.",
      },
      {
        title: "Ready for the job",
        body: aboutPage.mission.body,
      },
    ],
  },

  purpose: {
    kicker: "Why we exist",
    title: "What we’re here to do",
    mission: aboutPage.mission,
    vision: aboutPage.vision,
    mentorsLabel: "Taught by people who do the job",
  },

  schools: {
    kicker: "The Skyora ecosystem",
    title: ["Two schools.", "One roof."],
    body: "Aviation and IT under one roof, with the same DNA: mentor-led, project-first, placement-obsessed — and counselling support if you want to switch tracks.",
    aviation: {
      name: "School of Aviation",
      line: aviationPage.lead,
      href: "/aviation",
    },
    coding: {
      name: "School of Coding",
      line: itPage.lead,
      href: "/it",
    },
  },

  coding: {
    kicker: "Skyora School of Coding",
    title: ["Learn it by", "shipping it."],
    body: itPage.about.body,
  },

  aviation: {
    kicker: "Skyora School of Aviation",
    title: ["From the check-in desk", "to cruising altitude."],
    body: aviationPage.about.body,
  },

  learning: {
    kicker: "Learning at Skyora",
    title: ["How learning", "works here"],
    items: aboutPage.why.items,
  },

  close: {
    title: ["Your career", "doesn’t wait."],
    body: "Visit the Kadavanthara centre, meet a mentor and sit in on a session before you decide.",
    primary: { label: "Explore courses", href: "/courses" },
    secondary: { label: "Arrange a visit", href: "/contact" },
  },
};
