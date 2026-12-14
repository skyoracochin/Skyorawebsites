/**
 * Copy for the six scenes of the cinematic homepage.
 *
 * Every string here is rendered as real HTML over the canvas — never as canvas
 * text — so the scroll story stays indexable and screen-reader navigable. The
 * shape mirrors the `Page`/`Section` CMS model, so Phase 3 can serve the same
 * object out of MongoDB without touching the scene components.
 *
 * Copy is rewritten from the legacy site: sharper and more cinematic, with every
 * claim it made about courses, mentors, certification bodies and employers kept
 * intact. Numbers come from `stats` in ./site.ts and are not restated in prose.
 */

export const home = {
  /**
   * Homepage search listing. Written for the searches students actually make
   * ("aviation institute in Kochi", "AI course Kerala", "cabin crew training
   * Kochi", "Skyora"); every claim is one the site makes elsewhere.
   */
  seo: {
    title: "Aviation & IT Institute in Kochi, Kerala — Cabin Crew, AI & Data Science Courses",
    description:
      "Skyora Group of Institutions, Kochi: the School of Aviation (cabin crew, ground staff, airport management, airline security) and the School of Coding (data science, AI & ML, data analytics, full stack, Flutter). Mentor-led, STED Council certified IT courses, placement support. Near Kadavanthara Metro.",
    keywords: [
      "skyora",
      "skyora group of institutions",
      "aviation institute in kochi",
      "aviation academy kerala",
      "cabin crew course kochi",
      "air hostess training kerala",
      "ground staff course kochi",
      "it training institute kochi",
      "ai course kochi",
      "ai and machine learning course kerala",
      "data science course kochi",
      "full stack development course kochi",
    ],
  },

  /** Scene 1 — The Keyhole. Server-rendered; this is the LCP element. */
  scene1: {
    id: "keyhole",
    badge: "ADMISSION STARTS FOR NEW BATCH",
    /** Split so "FLIGHT" can be highlighted, as on the legacy site. */
    headline: { before: "Careers take ", highlight: "flight", after: " at Skyora" },
    sub: "Aviation & IT training under one roof — mentor-led batches, real projects and mock interviews that end in offer letters. Choose the cabin, the airport ops desk or the tech lab — and build a career that truly takes off.",
    primaryCta: { label: "Book Free Call", action: "lead-modal" as const },
    secondaryCta: { label: "Explore Courses", href: "/courses" },
    /** Shown beside the preloader percentage, then becomes the scroll cue. */
    unlockLabel: "Scroll to unlock",
    unlockLine: "Unlock the career you were made for.",
    loadingLabel: "PREPARING THE DARK",
    /** Top-right signature beside the portrait. */
    signature: { title: "SKYORA · ELEVATE", sub: "LEARN · TRAIN · GROW" },
    /** Bottom-left sign-off under the CTAs. */
    tagline: "YOUR CAREER. OUR MISSION.",
  },

  /** Scene 2 — The Brain in the dark. */
  scene2: {
    id: "mind",
    kicker: "WHERE IT STARTS",
    headline: "Every career begins with a mind ready to take flight.",
    body: "Before the uniform, before the first commit, there is a decision. Skyora is built for the moment you make it — small batches, mentors who still do the job, and training shaped around what airlines and tech companies actually test for.",
  },

  /** Scene 3 — The brain splits; two tracks drift apart. */
  scene3: {
    id: "two-worlds",
    kicker: "TWO INDUSTRY PILLARS, ONE ROOF",
    headline: "Two worlds. One roof. Choose the cabin, the ops desk, or the tech lab.",
    body: "Discipline, checklists and safety from aviation. Sprints, code reviews and ship-it energy from IT. Same DNA: mentor-led, project-first, placement-obsessed.",
    aviation: {
      eyebrow: "AVIATION",
      title: "From the check-in desk to cruising altitude.",
      body: "Cabin crew, ground staff, airport operations and airline security — drilled in mock panels and real scenarios with working airline professionals, and aligned with international aviation standards.",
      points: [
        "Cabin crew: safety protocols, in-flight service, grooming and mock interview panels",
        "Ground staff & airport ops: check-in systems, boarding desks, baggage and security",
        "Airport management & cargo: DGR, ramp safety and terminal operations",
        "Airline security: screening, access control and emergency response — a one-year course",
      ],
      certification: "Professional Aviation Academy Certificate",
      href: "/aviation",
      cta: "Explore Aviation",
    },
    it: {
      eyebrow: "IT & SOFTWARE",
      title: "Code, data, dashboards — shipped, not memorised.",
      body: "You learn by shipping: real datasets, real apps, real code reviews from mentors who work in the industry — and you leave with a portfolio that speaks for you in interviews.",
      points: [
        "Data science: pipelines, statistical modelling, ML algorithms and MLOps",
        "AI and machine learning: neural networks, computer vision, NLP and LLM applications",
        "Data analytics: advanced SQL, Power BI, Tableau and data storytelling",
        "Full stack and Flutter tracks built on production projects",
      ],
      certification: "STED Council Certificate",
      href: "/it",
      cta: "Explore IT",
    },
  },

  /** Scene 4 — Seeds disperse and land as numbers. */
  scene4: {
    id: "seeds",
    kicker: "PROOF, NOT PROMISES",
    headline: "Knowledge planted here grows into careers everywhere.",
    body: "Every number below is a person who walked in uncertain and walked out with an offer letter.",
    /** Counter values live in ./site.ts so the CMS owns one copy of them. */
    partnersLabel: "Hiring across airlines, ground handling agencies and software firms",
    /**
     * TODO: no partner logos were published on the legacy site. The marquee
     * renders these as wordmarks until real logo files are supplied. These are
     * the employer names the legacy site listed as its hiring network.
     */
    partners: [
      "IndiGo",
      "Air India",
      "Vistara",
      "SpiceJet",
      "Akasa Air",
      "TCS",
      "Infosys",
      "Wipro",
      "Accenture",
      "Cognizant",
      "Amazon",
      "Deloitte",
    ],
  },

  /** Scene 5 — The book. One spread per chapter. */
  scene5: {
    id: "book",
    kicker: "THE SKYORA PLAYBOOK",
    headline: "Four chapters between here and your offer letter.",
    chapters: [
      {
        key: "courses",
        title: "Courses",
        lead: "Nine programmes across two departments.",
        body: "Every programme is mentor-led, roughly seventy per cent practical, and mapped to what employers test for — from a six-month cabin crew track to a full MLOps pipeline.",
        href: "/courses",
        cta: "See all courses",
      },
      {
        key: "mentorship",
        title: "Mentorship",
        lead: "One faculty mentor for one student.",
        body: "Weekly one-on-one milestone reviews, daily doubt clearance, code reviews and grooming feedback — from airline crew, data scientists and senior developers who still do the work.",
        href: "/about",
        cta: "Meet the mentors",
      },
      {
        key: "certifications",
        title: "Certifications",
        lead: "Papers that open doors.",
        body: "The Aviation Academy Certificate for airline and airport roles, the STED Council certificate for IT skills, and the Skyora institute certificate backed by your capstone and mentor evaluations.",
        href: "/certifications",
        cta: "See the certificates",
      },
      {
        key: "placements",
        title: "Placements",
        lead: "The placement cell works while you study.",
        body: "Resume labs, recorded mock panels, interview scheduling and a live vacancies board — by the time you finish, the interviews are already booked.",
        href: "/placements",
        cta: "Placement records",
      },
    ],
  },

  /** Scene 6 — Particles re-form the crest; final CTA. */
  scene6: {
    id: "crest",
    kicker: "READY FOR TAKEOFF?",
    /** Cycled one at a time with a SplitText char animation. */
    rotatingWords: ["Pilots of the cabin.", "Builders of the code.", "Leaders of tomorrow."],
    headline: "Join Kerala's premier institute.",
    body: "Whether your destination is thirty thousand feet up or the next generation of software, your journey starts here. Speak with an academic counsellor today — free, no pressure.",
    primaryCta: { label: "Book Free Call", action: "lead-modal" as const },
    secondaryCta: { label: "Apply Now", href: "/admissions/apply" },
  },
} as const;

/** Scene order drives the master ScrollTrigger timeline. */
export const sceneOrder = ["keyhole", "mind", "two-worlds", "seeds", "book", "crest"] as const;
export type SceneId = (typeof sceneOrder)[number];
