import type { Course } from "./types";

/**
 * The eleven programmes, migrated from the legacy site.
 *
 * Facts kept verbatim in substance: durations, certification bodies, tool lists,
 * job roles and employer names are exactly what skyoragroup.com published.
 * Descriptions are rewritten to be tighter and more concrete.
 *
 * Where the legacy site published no module breakdown (all four Aviation courses
 * and the three secondary IT tracks), the syllabus below restructures the topics
 * it did list in prose — nothing has been added. Items that genuinely need your
 * input carry a TODO and are collected in content/TODO.md.
 *
 * Fees: the legacy site deliberately withheld them ("shared directly during your
 * free counselling session"), so every course ships with showPublicly: false.
 */

const AVIATION_EMPLOYERS = [
  "IndiGo",
  "Air India",
  "Vistara",
  "SpiceJet",
  "Akasa Air",
  "Airport terminal operators",
  "Ground handling companies",
];

const IT_EMPLOYERS = [
  "TCS",
  "Infosys",
  "Wipro",
  "Accenture",
  "Cognizant",
  "Amazon",
  "Deloitte",
  "Product startups",
];

const AVIATION_CERT = "Professional Aviation Academy Certificate";
const IT_CERT =
  "Certificate from the STED Council (Scientific & Technical Education Development Council)";

const NO_FEE = { amount: null, currency: "INR", showPublicly: false } as const;

export const courses: Course[] = [
  // ---------------------------------------------------------------- Aviation
  {
    title: "Cabin Crew Training",
    slug: "cabin-crew-training",
    category: "aviation",
    shortDescription: "Safety, service and the interview panel — the full flight attendant track.",
    description:
      "Comprehensive flight attendant training covering safety protocols, in-flight hospitality, aviation grooming and personality development, finished off with mock interview simulations run by working airline professionals. You rehearse the assessment day until it stops being frightening.",
    highlights: [
      "Safety and emergency procedure drills",
      "In-flight hospitality and passenger handling",
      "Aviation grooming and personality development",
      "Recorded mock interview panels with feedback",
      AVIATION_CERT,
    ],
    syllabus: [
      {
        module: "Aviation foundations",
        topics: ["The airline industry", "Crew roles and hierarchy", "Aviation terminology"],
      },
      {
        module: "Safety and emergency procedures",
        topics: ["Pre-flight safety checks", "Emergency equipment", "Evacuation drills"],
      },
      {
        module: "In-flight service and hospitality",
        topics: ["Cabin service sequence", "Passenger handling", "Special assistance"],
      },
      {
        module: "Grooming and personality development",
        topics: ["Aviation grooming standards", "Communication and poise", "Group discussions"],
      },
      {
        module: "Interview preparation",
        topics: ["Assessment day format", "Mock panels", "Resume and documentation"],
      },
    ],
    duration: "6 Months",
    mode: "offline",
    eligibility:
      "Plus Two / 12th pass, with the physical and medical standards airlines require. TODO: confirm the exact age, height and vision criteria Skyora applies.",
    fees: NO_FEE,
    certification: AVIATION_CERT,
    careerOutcomes: [
      "Cabin Crew / Flight Attendant",
      "In-flight Service Associate",
      "Airline Customer Service",
    ],
    employers: AVIATION_EMPLOYERS,
    faqs: [
      {
        q: "How long is the cabin crew course?",
        a: "Six months, delivered as classroom and practical sessions at the Kochi centre.",
      },
      {
        q: "Do you prepare me for airline interviews?",
        a: "Yes. Grooming drills and recorded mock interview panels are part of the programme, and the placement cell schedules real interviews.",
      },
      {
        q: "What certificate do I receive?",
        a: `The ${AVIATION_CERT}, plus the Skyora institute certificate backed by your mentor evaluations.`,
      },
    ],
    featured: true,
    order: 1,
    seo: {
      title: "Cabin Crew Training in Kochi — Air Hostess & Flight Attendant Course",
      description:
        "Six-month cabin crew training in Kochi: safety protocols, in-flight hospitality, aviation grooming and recorded mock interview panels, with placement support from Skyora Group of Institutions.",
      keywords: [
        "cabin crew course kochi",
        "air hostess training kerala",
        "flight attendant course kochi",
      ],
    },
  },
  {
    title: "Ground Staff & Airport Operations",
    slug: "ground-staff-airport-operations",
    category: "aviation",
    shortDescription: "Check-in desks, boarding gates, baggage and security — the airport floor.",
    description:
      "Master check-in systems, boarding desk procedures, passenger assistance, baggage handling and security protocols as they run across modern commercial airports. Built with the people who work those desks.",
    highlights: [
      "Departure control and check-in systems",
      "Boarding gate and ramp coordination",
      "Passenger assistance and irregular operations",
      "Baggage handling and airport security protocols",
      AVIATION_CERT,
    ],
    syllabus: [
      {
        module: "Airport operations overview",
        topics: ["Terminal layout and zones", "Airline and airport stakeholders"],
      },
      {
        module: "Check-in and departure control",
        topics: ["DCS basics", "Documentation checks", "Seat and baggage acceptance"],
      },
      {
        module: "Boarding and gate procedures",
        topics: ["Gate readiness", "Boarding sequence", "Delay and disruption handling"],
      },
      {
        module: "Baggage and security",
        topics: ["Baggage flow and reconciliation", "Security protocols", "Restricted articles"],
      },
      {
        module: "Passenger assistance",
        topics: ["Special assistance categories", "Service recovery", "Communication drills"],
      },
    ],
    duration: "4 Months",
    mode: "offline",
    eligibility:
      "Plus Two / 12th pass. TODO: confirm whether Skyora applies additional physical standards to ground roles.",
    fees: NO_FEE,
    certification: AVIATION_CERT,
    careerOutcomes: [
      "Airport Ground Staff",
      "Check-in / Boarding Agent",
      "Passenger Service Agent",
      "Airport Operations Assistant",
    ],
    employers: AVIATION_EMPLOYERS,
    faqs: [
      {
        q: "Is this course practical or theory-led?",
        a: "Practical. You work through check-in, boarding and baggage scenarios rather than only reading about them.",
      },
      {
        q: "Where do ground staff graduates get hired?",
        a: "Airlines, airport terminal operators and ground handling companies — the placement cell schedules interviews until you are placed.",
      },
    ],
    featured: true,
    order: 2,
    seo: {
      title: "Ground Staff & Airport Operations Course in Kochi",
      description:
        "Four-month ground staff and airport operations training in Kochi — check-in systems, boarding procedures, baggage handling and airport security, with placement support from Skyora.",
      keywords: [
        "ground staff course kochi",
        "airport operations training kerala",
        "airport ground staff training kochi",
      ],
    },
  },
  {
    title: "Airport Management & Cargo",
    slug: "airport-management-cargo",
    category: "aviation",
    shortDescription:
      "Air cargo, dangerous goods and terminal management for international carriers.",
    description:
      "End-to-end air cargo handling, dangerous goods regulations (DGR), ramp safety coordination and terminal management operations as international carriers run them. The track for people who want to run the operation, not only staff it.",
    highlights: [
      "Air cargo documentation and handling",
      "Dangerous goods regulations (DGR)",
      "Ramp safety coordination",
      "Terminal and resource management",
      AVIATION_CERT,
    ],
    syllabus: [
      {
        module: "Air cargo fundamentals",
        topics: ["Cargo types and units", "Air waybills and documentation", "Cargo acceptance"],
      },
      {
        module: "Dangerous goods regulations",
        topics: ["DGR classes", "Packing and labelling", "Acceptance checks"],
      },
      {
        module: "Ramp safety and coordination",
        topics: ["Ramp hazards", "Loading supervision", "Turnaround coordination"],
      },
      {
        module: "Terminal management operations",
        topics: ["Resource allocation", "Service level monitoring", "Incident reporting"],
      },
    ],
    duration: "6 Months",
    mode: "offline",
    eligibility: "Plus Two / 12th pass; graduates preferred for management-track roles.",
    fees: NO_FEE,
    certification: AVIATION_CERT,
    careerOutcomes: [
      "Air Cargo Executive",
      "Ramp Coordinator",
      "Airport Operations Supervisor",
      "Terminal Management Trainee",
    ],
    employers: AVIATION_EMPLOYERS,
    faqs: [
      {
        q: "Does this cover dangerous goods handling?",
        a: "Yes — dangerous goods regulations are a core module, alongside cargo documentation and ramp safety.",
      },
    ],
    featured: false,
    order: 3,
    seo: {
      title: "Airport Management & Air Cargo Course in Kochi",
      description:
        "Six-month airport management and air cargo course in Kochi covering cargo handling, dangerous goods regulations, ramp safety and terminal operations at Skyora Group of Institutions.",
      keywords: [
        "airport management course kochi",
        "air cargo course kerala",
        "dgr training kochi",
      ],
    },
  },
  {
    title: "Airline Security",
    slug: "airline-security",
    category: "aviation",
    shortDescription:
      "Screening, access control and emergency response — a one-year course in aviation security.",
    description:
      "A one-year course in how airlines and airports keep passengers, baggage, cargo and aircraft secure: security regulations, passenger and baggage screening, access control, cargo and aircraft security, and the response to threats and emergencies.",
    highlights: [
      "Aviation security regulations and procedures",
      "Passenger and baggage screening",
      "Access control and airside security",
      "Threat recognition and emergency response",
      AVIATION_CERT,
    ],
    syllabus: [
      {
        module: "Aviation security fundamentals",
        topics: ["Threats to civil aviation", "Security regulations", "Airport security zones"],
      },
      {
        module: "Passenger and baggage screening",
        topics: ["Screening procedures", "X-ray image interpretation", "Prohibited items"],
      },
      {
        module: "Access control and surveillance",
        topics: ["Airside access control", "Identity and permit checks", "Patrolling and CCTV"],
      },
      {
        module: "Cargo and aircraft security",
        topics: [
          "Cargo screening",
          "Aircraft search and protection",
          "Stores and catering security",
        ],
      },
      {
        module: "Emergency response",
        topics: ["Bomb threat handling", "Evacuation procedures", "Incident reporting"],
      },
    ],
    duration: "1 Year",
    mode: "offline",
    eligibility: "Plus Two / 12th pass. TODO: client to confirm eligibility.",
    fees: NO_FEE,
    certification: AVIATION_CERT,
    careerOutcomes: [
      "Airport Security Executive",
      "Aviation Security Screener",
      "Airline Security Assistant",
      "Cargo Security Officer",
    ],
    employers: AVIATION_EMPLOYERS,
    faqs: [
      {
        q: "How long is the airline security course?",
        a: "One year — the longest of Skyora's aviation programmes, covering screening, access control, cargo and aircraft security and emergency response.",
      },
    ],
    featured: false,
    order: 4,
    seo: {
      title: "Airline Security Course in Kochi — One-Year Aviation Security Training",
      description:
        "One-year airline and airport security course in Kochi: passenger and baggage screening, access control, cargo and aircraft security and emergency response, with placement support from Skyora Group of Institutions.",
      keywords: [
        "airline security course kochi",
        "aviation security course kerala",
        "airport security training kochi",
      ],
    },
  },

  // --------------------------------------------------------------------- IT
  {
    title: "Data Science",
    slug: "data-science",
    category: "it",
    shortDescription: "Pipelines, statistical modelling, ML algorithms and MLOps on real datasets.",
    description:
      "The Skyora data science programme closes the gap between academic theory and production data engineering. You master Python, exploratory analysis, inferential statistics, machine learning algorithms, deep learning foundations and MLOps deployment pipelines under mentors who do this work for a living.",
    highlights: [
      "STED Council recognised certification on completion",
      "70% hands-on project work with real industry datasets",
      "Weekly 1:1 mentor code reviews and architecture guidance",
      "Placement cell support, resume labs and mock interview panels",
    ],
    syllabus: [
      {
        module: "Python, NumPy & Pandas data manipulation",
        topics: ["Python for data work", "NumPy vectorisation", "Pandas transformation"],
      },
      {
        module: "Applied statistics & experiment design",
        topics: ["Descriptive and inferential statistics", "Hypothesis testing", "A/B design"],
      },
      {
        module: "Machine learning algorithms",
        topics: ["Scikit-Learn workflows", "XGBoost", "Model selection"],
      },
      {
        module: "Deep learning foundations",
        topics: ["PyTorch basics", "Neural network training", "Regularisation"],
      },
      {
        module: "Feature engineering & dimensionality reduction",
        topics: ["Feature construction", "Encoding strategies", "PCA"],
      },
      {
        module: "MLOps: tracking, deployment & monitoring",
        topics: ["Experiment tracking", "Model serving", "Monitoring and drift"],
      },
      {
        module: "Capstone: end-to-end machine learning project",
        topics: ["Problem framing", "Pipeline build", "Deployment and write-up"],
      },
    ],
    duration: "6 Months",
    mode: "offline",
    eligibility:
      "Basic computer literacy and logical problem-solving. Prior coding experience helps but is not required — foundational Python is taught from scratch.",
    fees: NO_FEE,
    certification: IT_CERT,
    careerOutcomes: [
      "Data Scientist",
      "Machine Learning Engineer",
      "Data Analyst",
      "Business Intelligence Analyst",
      "AI/ML Associate",
    ],
    employers: [
      "Product & e-commerce companies (e.g. Flipkart, Amazon)",
      "IT services & consulting enterprises (e.g. TCS, Infosys, Accenture)",
      "Fintech, banking & risk analytics units",
      "Specialised data & analytics consulting firms",
    ],
    faqs: [
      {
        q: "Do I need to know programming before joining?",
        a: "No. Foundational Python is taught from scratch; prior experience in any language is a bonus, not a prerequisite.",
      },
      {
        q: "What tools will I actually use?",
        a: "Python, NumPy, Pandas, Scikit-Learn, PyTorch, XGBoost, Jupyter and Git.",
      },
      {
        q: "What does the course cost?",
        a: "Fees, batch schedules and seat availability are shared during your free counselling session.",
      },
    ],
    featured: true,
    order: 5,
    seo: {
      title: "Data Science Course in Kochi — Python, ML & MLOps Training",
      description:
        "STED Council certified data science course in Kochi: Python, statistics, predictive modelling, machine learning and MLOps with 1:1 mentorship and placement support at Skyora Group.",
      keywords: [
        "data science course kochi",
        "data science training kerala",
        "python machine learning course kochi",
      ],
    },
  },
  {
    title: "AI & Machine Learning",
    slug: "ai-ml",
    category: "it",
    shortDescription:
      "Applied machine learning through deep learning — vision, NLP, LLMs and production MLOps.",
    description:
      "One track from applied machine learning to modern AI: predictive modelling, feature engineering and tuning, then neural network architectures, computer vision, natural language processing and the LLM work that now sits in production — finished with the MLOps that gets a model deployed and keeps it there. You ship vision, NLP and predictive models, not notebooks that never leave your laptop.",
    highlights: [
      "STED Council recognised certification on completion",
      "Supervised, unsupervised and ensemble methods in practice",
      "Hands-on development of vision, NLP and generative AI models",
      "Deployment with MLflow, FastAPI and Docker",
      "Weekly 1:1 feedback from active industry practitioners",
      "Interview-focused drills with the placement cell",
    ],
    syllabus: [
      {
        module: "Python for AI & ML",
        topics: ["NumPy", "Pandas", "Tensors", "Reproducible environments"],
      },
      {
        module: "Supervised learning: regression & classification",
        topics: ["Linear and logistic models", "Trees", "Metrics"],
      },
      {
        module: "Ensemble techniques",
        topics: ["Random Forest", "XGBoost", "LightGBM"],
      },
      {
        module: "Unsupervised learning & clustering",
        topics: ["K-Means", "PCA", "Anomaly detection"],
      },
      {
        module: "Model evaluation, tuning & cross-validation",
        topics: ["Validation strategy", "Hyperparameter search", "Leakage avoidance"],
      },
      {
        module: "Feature engineering & dimensionality reduction",
        topics: ["Feature design", "Selection", "Reduction"],
      },
      {
        module: "TensorFlow & PyTorch deep learning frameworks",
        topics: ["Framework fundamentals", "Training loops", "GPU workflows"],
      },
      {
        module: "Neural network architectures & optimisation",
        topics: ["CNNs and RNNs", "Optimisers", "Regularisation and tuning"],
      },
      {
        module: "Computer vision & image processing",
        topics: ["OpenCV", "Detection and segmentation", "Augmentation"],
      },
      {
        module: "Natural language processing",
        topics: ["Text representation", "Transformers", "Sequence tasks"],
      },
      {
        module: "Large language models & fine-tuning",
        topics: ["Prompting", "Fine-tuning approaches", "Evaluation"],
      },
      {
        module: "MLOps: serving, APIs & deployment",
        topics: ["MLflow tracking", "FastAPI serving", "Docker deployment", "Monitoring"],
      },
    ],
    // The legacy site listed AI and ML as separate six-month courses; how long
    // the combined course runs has not been confirmed.
    duration: "TODO: confirm duration of the combined AI & ML course",
    mode: "offline",
    eligibility:
      "Basic computer literacy and logical problem-solving. Foundational Python is taught from scratch.",
    fees: NO_FEE,
    certification: IT_CERT,
    careerOutcomes: [
      "AI Engineer",
      "Machine Learning Engineer",
      "MLOps Engineer",
      "Computer Vision Specialist",
      "NLP Engineer",
      "Predictive Modelling Specialist",
      "AI Solutions Associate",
    ],
    employers: [
      "AI product startups & technology ventures",
      "SaaS, fintech and product tech companies",
      "Global IT services & enterprise consultancies",
      "Enterprise R&D labs and innovation centres",
      "E-commerce recommendation and fraud detection units",
      "Healthcare, fintech and digital media automation teams",
    ],
    faqs: [
      {
        q: "Which tools does the AI & ML course use?",
        a: "Python with Scikit-Learn, XGBoost and LightGBM for applied machine learning; PyTorch, TensorFlow, Hugging Face and OpenCV for deep learning; MLflow, FastAPI and Docker for deployment.",
      },
      {
        q: "Does the course cover deployment?",
        a: "Yes — model serialisation, FastAPI endpoints, Docker and cloud deployment are a full module, not an afterthought.",
      },
    ],
    featured: true,
    order: 6,
    seo: {
      title: "AI & Machine Learning Course in Kochi — Deep Learning, LLMs & MLOps",
      description:
        "AI and machine learning course in Kochi: supervised and unsupervised learning, ensembles, PyTorch and TensorFlow, computer vision, NLP, large language models and MLOps deployment, with STED Council certification and placement support.",
      keywords: [
        "ai ml course kochi",
        "artificial intelligence course kochi",
        "machine learning course kochi",
        "deep learning training kochi",
        "mlops course kochi",
      ],
    },
  },
  {
    title: "Data Analytics",
    slug: "data-analytics",
    category: "it",
    shortDescription: "From raw spreadsheets to executive dashboards — SQL, Power BI and Tableau.",
    description:
      "Turn raw business data into decisions: advanced SQL, Power BI, Tableau and Python-driven cleaning, finished with the storytelling that makes a dashboard land in a leadership meeting.",
    highlights: [
      "STED Council recognised certification on completion",
      "Advanced SQL including window functions and CTEs",
      "Power BI data modelling with DAX, plus Tableau analytics",
      "Business intelligence storytelling and executive presentations",
    ],
    syllabus: [
      {
        module: "Advanced Excel & spreadsheet modelling",
        topics: ["Lookup and array work", "Pivot analysis", "Modelling patterns"],
      },
      {
        module: "SQL for analytics",
        topics: ["Joins", "Window functions", "CTEs and subqueries"],
      },
      {
        module: "Power BI dashboard design & data modelling",
        topics: ["Data modelling", "DAX measures", "Dashboard design"],
      },
      {
        module: "Tableau visual analytics & KPI reporting",
        topics: ["Visual grammar", "KPI dashboards", "Publishing"],
      },
      {
        module: "Python for data cleaning & analysis",
        topics: ["Pandas", "Matplotlib", "Automation"],
      },
      {
        module: "BI storytelling & executive presentations",
        topics: ["Narrative structure", "Chart choice", "Stakeholder review"],
      },
      {
        module: "Capstone: real-world business case study",
        topics: ["Scoping", "Analysis", "Executive readout"],
      },
    ],
    duration: "5 Months",
    mode: "offline",
    eligibility: "Basic computer literacy. No prior coding experience required.",
    fees: NO_FEE,
    certification: IT_CERT,
    careerOutcomes: [
      "Data Analyst",
      "Business Analyst",
      "MIS Executive",
      "Reporting Analyst",
      "Operations & Revenue Analyst",
    ],
    employers: [
      "IT consulting and professional services firms (e.g. TCS, Deloitte, KPMG)",
      "Banking, insurance and NBFC analytics divisions",
      "E-commerce, logistics and supply chain enterprises",
      "Global Capability Centres (GCCs) and corporate headquarters",
    ],
    faqs: [
      {
        q: "Is data analytics good for a non-coding background?",
        a: "Yes. The track starts in Excel and SQL, and the Python it teaches is for cleaning and analysis rather than software engineering.",
      },
      {
        q: "How long is the data analytics course?",
        a: "Five months at the Kochi centre, classroom plus lab.",
      },
    ],
    featured: true,
    order: 8,
    seo: {
      title: "Data Analytics Course in Kochi — SQL, Power BI & Tableau Training",
      description:
        "Five-month data analytics course in Kochi: advanced SQL, Power BI with DAX, Tableau and Python data cleaning, with STED Council certification and placement support at Skyora.",
      keywords: [
        "data analytics course kochi",
        "power bi training kerala",
        "sql course kochi",
        "tableau training kochi",
      ],
    },
  },
  {
    title: "Full Stack Web Development",
    slug: "full-stack-development",
    category: "it",
    shortDescription: "MERN, Next.js and TypeScript — production SaaS apps, deployed.",
    description:
      "Modern full-stack engineering with MongoDB, Express, React, Node, Next.js and TypeScript. You build production SaaS applications with RESTful APIs and cloud deployment, reviewed weekly by working developers.",
    highlights: [
      "STED Council recognised certification on completion",
      "MongoDB, Express, React, Node, Next.js and TypeScript",
      "RESTful API design and cloud deployment",
      "Weekly 1:1 code reviews with practitioner mentors",
    ],
    syllabus: [
      {
        module: "Web foundations",
        topics: ["HTML and CSS", "Modern JavaScript", "TypeScript basics"],
      },
      {
        module: "Front end with React",
        topics: ["Components and state", "Routing", "Data fetching"],
      },
      { module: "Next.js", topics: ["App Router", "Rendering strategies", "API routes"] },
      {
        module: "Back end with Node & Express",
        topics: ["RESTful API design", "Authentication", "Validation"],
      },
      { module: "MongoDB", topics: ["Schema design", "Queries and indexes", "Aggregation"] },
      {
        module: "Cloud deployment",
        topics: ["Environments and secrets", "CI basics", "Monitoring"],
      },
      { module: "Capstone: production SaaS application", topics: ["Scoping", "Build", "Ship"] },
    ],
    // TODO: the legacy site never published a duration for this course.
    duration: "TODO: confirm duration",
    mode: "offline",
    eligibility:
      "Basic computer literacy and logical problem-solving. No prior coding experience required.",
    fees: NO_FEE,
    certification: IT_CERT,
    careerOutcomes: [
      "Full Stack Developer",
      "Front End Developer",
      "Back End Developer",
      "Software Engineer",
    ],
    employers: IT_EMPLOYERS,
    faqs: [
      {
        q: "Which stack do you teach?",
        a: "MongoDB, Express, React and Node, extended with Next.js and TypeScript, deployed to the cloud.",
      },
    ],
    featured: true,
    order: 9,
    seo: {
      title: "Full Stack Web Development Course in Kochi — MERN, Next.js & TypeScript",
      description:
        "Full stack development course in Kochi covering MongoDB, Express, React, Node, Next.js and TypeScript with production projects, cloud deployment and placement support at Skyora.",
      keywords: [
        "full stack course kochi",
        "mern stack training kerala",
        "web development course kochi",
      ],
    },
  },
  {
    title: "Mobile App Development (Flutter)",
    slug: "mobile-app-development",
    category: "it",
    shortDescription: "Dart and Flutter — native-feeling iOS and Android apps, published.",
    description:
      "Craft high-performance iOS and Android applications with Dart and Flutter: state management, Firebase backends and the app store publishing process from signing to review.",
    highlights: [
      "STED Council recognised certification on completion",
      "Dart and Flutter for both platforms from one codebase",
      "State management patterns and Firebase backends",
      "App store publishing, end to end",
    ],
    syllabus: [
      { module: "Dart fundamentals", topics: ["Language basics", "Async", "Null safety"] },
      {
        module: "Flutter UI",
        topics: ["Widgets and layout", "Navigation", "Responsive design"],
      },
      {
        module: "State management",
        topics: ["Patterns and trade-offs", "Local state", "App-wide state"],
      },
      {
        module: "Firebase backends",
        topics: ["Authentication", "Firestore", "Cloud messaging"],
      },
      {
        module: "Publishing",
        topics: ["Build signing", "Store listings", "Release workflow"],
      },
      { module: "Capstone: shipped mobile application", topics: ["Scoping", "Build", "Publish"] },
    ],
    // TODO: the legacy site never published a duration for this course.
    duration: "TODO: confirm duration",
    mode: "offline",
    eligibility: "Basic computer literacy. No prior coding experience required.",
    fees: NO_FEE,
    certification: IT_CERT,
    careerOutcomes: ["Flutter Developer", "Mobile App Developer", "Cross-platform Developer"],
    employers: IT_EMPLOYERS,
    faqs: [
      {
        q: "Do I learn both iOS and Android?",
        a: "Yes — Flutter builds for both from a single Dart codebase, and publishing to both stores is part of the course.",
      },
    ],
    featured: false,
    order: 10,
    seo: {
      title: "Flutter Mobile App Development Course in Kochi",
      description:
        "Flutter and Dart mobile app development course in Kochi: state management, Firebase backends and app store publishing, with STED Council certification and placement support.",
      keywords: [
        "flutter course kochi",
        "mobile app development course kerala",
        "android ios course kochi",
      ],
    },
  },
];

export const aviationCourses = courses.filter((c) => c.category === "aviation");
export const itCourses = courses.filter((c) => c.category === "it");
export const featuredCourses = courses.filter((c) => c.featured);

export function getCourseBySlug(slug: string) {
  return courses.find((c) => c.slug === slug);
}
