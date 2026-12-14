/**
 * Copy for the /it scroll story.
 *
 * Every factual claim restates something the site already publishes — the
 * department copy in `itPage`, the course records in `itCourses`, the legacy
 * course pages migrated into content/migration. Course titles, descriptions,
 * durations and curricula are read from `itCourses` at render time and never
 * duplicated here. Durations the legacy site never published are omitted, not
 * guessed.
 */

/**
 * What each course works with.
 *
 * Sources, per course:
 * - data-science, ai-ml, full-stack-development: the course's own FAQ answer
 *   in content/site/courses.ts (ai-ml's joins the legacy AI and ML courses').
 * - data-analytics: the "Tools & libraries practiced" list on the legacy course
 *   page (content/migration/it-*.json).
 * - mobile-app-development: the course description and curriculum.
 */
export const itStack: Record<string, string[]> = {
  "data-science": [
    "Python",
    "NumPy",
    "Pandas",
    "Scikit-Learn",
    "PyTorch",
    "XGBoost",
    "Jupyter",
    "Git",
  ],
  "ai-ml": [
    "Python",
    "Scikit-Learn",
    "XGBoost",
    "LightGBM",
    "PyTorch",
    "TensorFlow",
    "Hugging Face",
    "OpenCV",
    "MLflow",
    "FastAPI",
    "Docker",
  ],
  "data-analytics": ["SQL", "Power BI", "Tableau", "Excel", "Python", "Pandas", "DAX"],
  "full-stack-development": ["MongoDB", "Express", "React", "Node.js", "Next.js", "TypeScript"],
  "mobile-app-development": ["Dart", "Flutter", "Firebase"],
};

/** Data and AI on one side, web and mobile on the other. */
export const itTracks = [
  {
    id: "track-data",
    title: "Data & AI",
    slugs: ["data-science", "ai-ml", "data-analytics"],
  },
  {
    id: "track-build",
    title: "Web & Mobile",
    slugs: ["full-stack-development", "mobile-app-development"],
  },
];

/** Shorter course names for the diagram's nodes, where the full titles don't fit. */
export const itShortTitles: Record<string, string> = {
  "data-science": "Data Science",
  "ai-ml": "AI & ML",
  "data-analytics": "Data Analytics",
  "full-stack-development": "Full Stack Web",
  "mobile-app-development": "Mobile App · Flutter",
};

/** A run of words set in one weight; `bold` runs carry the emphasis. */
export type Run = [text: string, weight: "thin" | "bold"];

export const itStory = {
  /** Scene 1. The statement is the department's own description, line for line. */
  manifesto: {
    eyebrow: "Skyora School of Coding · Kochi",
    lines: [
      [
        ["We turn", "thin"],
        ["beginners", "bold"],
      ],
      [
        ["into hireable", "thin"],
        ["engineers,", "bold"],
      ],
      [
        ["analysts and", "thin"],
        ["data scientists.", "bold"],
      ],
      [
        ["You learn by", "thin"],
        ["shipping —", "bold"],
      ],
      [["real datasets, real apps,", "thin"]],
      [["real code reviews.", "bold"]],
    ] as Run[][],
    cue: "Scroll to see how the department is built",
  },

  /** Scene 2. The department drawn as a system, built stage by stage. */
  architecture: {
    index: "01",
    kicker: "How the department is built",
    title: [
      ["Beginners in.", "thin"],
      ["Engineers out.", "bold"],
    ] as Run[],
    start: {
      label: "Beginner",
      sub: "Day one",
      title: "Beginners in.",
      body: "The Skyora IT & Software department turns beginners into hireable engineers, analysts and data scientists.",
    },
    tracks: {
      title: "Two tracks.",
      body: "Five programmes in two families: data and AI on one side; web and mobile on the other.",
    },
    portfolio: {
      label: "Portfolio",
      sub: "Shipped work",
      title: "Learn by shipping.",
      body: "Real datasets, real apps, real code reviews from mentors who work in the industry — and a portfolio that speaks in interviews.",
    },
    /** Bodies for these three come from `itPage.opportunities` at render time. */
    certificate: { label: "STED Council", sub: "Certificate", title: "Recognised certification" },
    placement: { label: "Placement cell", sub: "Until placed", title: "Placement support" },
    hired: { label: "Hireable", sub: "Engineers out", title: "Engineers out." },
  },

  /** Scene 3. Every programme, one panel each. */
  programmes: {
    index: "02",
    kicker: "Programmes",
    /** `itPage.lead`, set in two weights. */
    title: [
      ["Code, data, dashboards —", "thin"],
      ["shipped, not memorised.", "bold"],
    ] as Run[],
  },

  /** Scene 4. */
  close: {
    eyebrow: "Skyora IT & Software · Kochi",
    title: [
      ["Start your", "thin"],
      ["IT career.", "bold"],
    ] as Run[],
    primary: { label: "Enquire now", href: "/contact" },
    secondary: { label: "Explore courses", href: "/courses" },
  },
};
