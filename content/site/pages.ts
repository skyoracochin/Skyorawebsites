/**
 * Copy for the inner pages.
 *
 * Migrated from the legacy site and tightened. Facts — certification bodies,
 * employer names, department descriptions — are unchanged. Anything the legacy
 * site never published carries a TODO and is listed in content/TODO.md.
 *
 * Same shape as the CMS `Page` model, so Phase 3 can serve these from MongoDB
 * without touching a component.
 */

export const aviationPage = {
  eyebrow: "SKYORA AVIATION DEPARTMENT",
  title: "Aviation",
  lead: "From the check-in desk to cruising altitude.",
  about: {
    heading: "About the department",
    body: "The Skyora Aviation department trains the people who keep an airport moving — cabin crew, ground staff and airport operations teams. Every programme is built with working airline professionals, drilled in mock panels and real scenarios, and aligned with global aviation standards, so you walk into airline interviews already doing the job.",
  },
  certification: "Professional Aviation Academy Certificate",
  opportunities: {
    heading: "Opportunities",
    lead: "The aviation industry is hiring — and Skyora's placement cell works for you until you're in.",
    items: [
      {
        title: "Industry growth",
        body: "India is the world's fastest-growing aviation market — hundreds of new aircraft and thousands of cabin crew and airport hires every year.",
      },
      {
        title: "Placement support",
        body: "A dedicated placement cell, mock interviews, resume labs and interview scheduling until you're placed.",
      },
      {
        title: "Recognised certification",
        body: "Professional Aviation Academy Certificate — training aligned with international airline and airport standards.",
      },
      {
        title: "Hiring partners",
        body: "IndiGo, Air India, Vistara, SpiceJet, Akasa Air, airport terminal operators and ground handling companies.",
      },
    ],
  },
  cta: {
    heading: "Start your aviation career",
    body: "Talk to a counsellor today — free, no pressure. We'll map the right course, duration and batch for you.",
  },
  seo: {
    title: "Aviation Courses in Kochi — Cabin Crew, Ground Staff & Airport Ops",
    description:
      "Professional aviation courses in Kochi, Kerala — cabin crew training, ground staff and airport operations programmes with mock interviews, grooming drills and placement support at Skyora Group of Institutions.",
    keywords: ["aviation courses kochi", "cabin crew training kerala", "ground staff course kochi"],
  },
};

export const itPage = {
  eyebrow: "SKYORA IT & SOFTWARE DEPARTMENT",
  title: "IT & Software",
  lead: "Code, data, dashboards — shipped, not memorised.",
  about: {
    heading: "About the department",
    body: "The Skyora IT & Software department turns beginners into hireable engineers, analysts and data scientists. You learn by shipping: real datasets, real apps, real code reviews from mentors who work in the industry — with a STED Council certificate and a portfolio that speaks in interviews.",
  },
  certification: "STED Council Certificate",
  opportunities: {
    heading: "Opportunities",
    lead: "The IT industry is hiring — and Skyora's placement cell works for you until you're in.",
    items: [
      {
        title: "Industry growth",
        body: "Data, apps and AI keep expanding — companies hire analysts, data scientists and developers faster than universities produce them.",
      },
      {
        title: "Placement support",
        body: "A dedicated placement cell, mock interviews, resume labs and interview scheduling until you're placed.",
      },
      {
        title: "Recognised certification",
        body: "Certificate from the STED Council (Scientific & Technical Education Development Council) on successful course completion.",
      },
      {
        title: "Hiring partners",
        body: "TCS, Infosys, Wipro, Accenture, Cognizant, Amazon, Deloitte and fast-growing product startups.",
      },
    ],
  },
  cta: {
    heading: "Start your IT career",
    body: "Talk to a counsellor today — free, no pressure. We'll map the right course, duration and batch for you.",
  },
  seo: {
    title: "IT & Software Courses in Kochi — Data Science, AI, Full Stack & Analytics",
    description:
      "STED Council certified IT training in Kochi, Kerala — data science, AI & machine learning, data analytics and full stack development courses with mentor-led projects and placement support.",
    keywords: ["it courses kochi", "software training kerala", "data science course kochi"],
  },
};

export const aboutPage = {
  eyebrow: "ABOUT SKYORA GROUP OF INSTITUTIONS",
  title: "Built like an airport. Runs like a tech lab.",
  lead: "Two career tracks — Aviation and IT — with the same DNA: mentor-led, project-first, placement-obsessed.",
  story: {
    heading: "Our story",
    body: "Skyora started with one belief: careers shouldn't wait. We saw capable students stuck between theory-heavy training and employers who wanted job-ready skills. So we built an institute that runs like an airport and a tech lab at the same time — discipline, checklists and safety from aviation; sprints, code reviews and ship-it energy from IT.",
  },
  mission: {
    heading: "Mission",
    body: "To make every student job-ready — through small batches, working mentors and training built around what airlines and tech companies actually test for, not outdated theory.",
  },
  vision: {
    heading: "Vision",
    body: "To be the institute careers take flight from — where a village student and a city student get the same mentors, the same projects and the same shot at an airline cabin or a tech office.",
  },
  why: {
    heading: "Why students choose us",
    lead: "Small batches, working mentors and a placement cell that does not sleep.",
    items: [
      {
        title: "Learn by doing",
        body: "Every course is roughly 70% practical — live projects, mock interviews, real tools.",
      },
      {
        title: "Mentor-led batches",
        body: "Small batches, industry mentors, personal code and craft reviews every week.",
      },
      {
        title: "Placement engine",
        body: "A dedicated placement cell with a live vacancies board and interviews booked before you finish.",
      },
      {
        title: "Dual career tracks",
        body: "Aviation and IT under one roof — switch tracks with counselling support.",
      },
    ],
  },
  seo: {
    title: "About Skyora Group of Institutions — Our Story, Mission & Mentors",
    description:
      "Skyora Group of Institutions in Kochi, Kerala: our story, mission and mentor-led approach to aviation and IT career training. Small batches, real projects and active placement support.",
    keywords: [
      "skyora group of institutions",
      "about skyora kochi",
      "aviation it institute kerala",
    ],
  },
};

export const mentorshipPage = {
  eyebrow: "SKYORA MENTORSHIP PROGRAMME",
  title: "Mentored by people who do the job",
  lead: "One-on-one guidance from working airline professionals and tech engineers — mock interviews, resume prep and a clear roadmap to your first offer letter.",
  how: {
    heading: "How the programme works",
    lead: "Not a lecture series — a working relationship with someone who does the job you're training for.",
    items: [
      {
        title: "1:1 mentoring",
        body: "Every student is paired with a mentor from Aviation or IT — weekly one-on-one sessions, honest feedback and a plan built around your target job.",
      },
      {
        title: "Mock interviews",
        body: "Real interview panels — airline grooming rounds, HR screens and technical grills — recorded, reviewed and repeated until you walk in confident.",
      },
      {
        title: "Resume preparation",
        body: "Your resume, LinkedIn and portfolio rebuilt by mentors who actually screen candidates — highlighting the projects and skills employers scan for.",
      },
      {
        title: "Industry projects",
        body: "Real datasets, real apps and real airline scenarios — the same deliverables you'll be handed on day one of the job.",
      },
    ],
  },
  mentorsHeading: "Meet the mentors",
  mentorsLead:
    "Airline crew, data scientists, developers and placement specialists — every one of them works in the industry they teach.",
  cta: {
    heading: "Ready for your 1:1?",
    body: "Tell us your track and target job, and a counsellor matches you with the right mentor.",
  },
  seo: {
    title: "Career Mentorship in Kochi — 1:1 Guidance from Aviation & IT Professionals",
    description:
      "Skyora's mentorship programme in Kochi: 1:1 mentoring with aviation and IT professionals, mock interviews, resume preparation and a career roadmap with placement guidance.",
    keywords: [
      "career mentorship kochi",
      "1 on 1 mentoring kerala",
      "mock interview training kochi",
    ],
  },
};

export const placementsPage = {
  eyebrow: "PLACEMENT CELL",
  title: "From classroom to cockpit and code",
  lead: "Our placement cell works while you study — by the time you finish, the interviews are already booked.",
  recentHeading: "Recently placed",
  vacancies: {
    heading: "Open vacancies",
    emptyTitle: "No open vacancies listed right now",
    emptyBody:
      "New roles are added as they come in. Send an enquiry and the placement cell will match you as soon as one lands.",
  },
  partnersHeading: "Where our graduates get hired",
  seo: {
    title: "Placements & Career Opportunities — Aviation & IT Institute, Kochi",
    description:
      "Skyora Group placement records in Kochi, Kerala — student placements across airlines, ground handling and IT recruiters, with a live vacancies board and active hiring partners.",
    keywords: ["placements kochi", "aviation placement kerala", "it placement kochi"],
  },
};

export const achievementsPage = {
  eyebrow: "ACHIEVEMENTS",
  title: "Receipts, not promises",
  lead: "Certifications, shipped projects and placement letters — proof of what our students do.",
  emptyTitle: "More being added",
  emptyBody:
    "We are collecting and verifying the full record. In the meantime, the placement wall and the certifications page carry the evidence we can stand behind today.",
  seo: {
    title: "Achievements & Student Wins — Skyora, Kochi",
    description:
      "Certifications, projects and placement wins from students at Skyora Group of Institutions, Kochi.",
    keywords: ["skyora achievements", "student wins kochi"],
  },
};

export const certificationsPage = {
  eyebrow: "PAPERS THAT OPEN DOORS",
  title: "Certifications that employers recognise",
  lead: "Every Skyora programme ends with a certificate — from professional aviation training to the STED Council award for IT skills — plus your project portfolio and interview record.",
  listHeading: "The certificates",
  listLead: "One per department, plus the institute certificate every Skyora student receives.",
  cta: {
    heading: "Earn yours next",
    body: "Pick a course, finish the capstone, walk out with the certificate and the portfolio to back it up.",
  },
  seo: {
    title: "Certified Aviation & IT Courses in Kochi — Aviation Academy & STED Council",
    description:
      "Certifications at Skyora Group of Institutions, Kochi: the Aviation Academy Certificate, the STED Council certificate for IT programmes, and the Skyora institute certificate.",
    keywords: [
      "sted council certification",
      "aviation certificate kochi",
      "certified courses kerala",
    ],
  },
};

export const admissionsPage = {
  eyebrow: "ADMISSIONS",
  title: "How to join a batch",
  lead: "Five steps from first enquiry to your seat. No entrance exam, no application fee — just a counselling session that maps the right track for you.",
  steps: [
    {
      title: "Enquire",
      body: "Call, WhatsApp or send the form. A counsellor replies — usually the same day.",
    },
    {
      title: "Free counselling",
      body: "We talk through your background and your target job, then recommend a track, a course and a batch. No pressure, no fee.",
    },
    {
      title: "Apply",
      body: "Fill in the application with your education history and upload your documents. You get an application number to track it.",
    },
    {
      title: "Interaction round",
      body: "A short conversation with the department — for aviation, this also covers the grooming and communication standards airlines expect.",
    },
    {
      title: "Enrol",
      body: "Confirm your seat, settle the fee plan agreed in counselling, and join the batch on its start date.",
    },
  ],
  eligibility: {
    heading: "Eligibility",
    body: "Plus Two / 12th pass is the general baseline for both departments, and IT programmes assume no prior coding experience — foundational programming is taught from scratch. Aviation roles carry additional physical and medical standards set by the airlines themselves.",
    note: "TODO: confirm the exact age, height and vision criteria Skyora applies to cabin crew admissions, and whether ground roles carry their own standards.",
  },
  documents: {
    heading: "What to bring",
    items: [
      "Plus Two / 12th mark sheet",
      "Any higher qualification certificates",
      "Government photo ID (Aadhaar, passport or driving licence)",
      "Passport-size photographs",
      "Passport, if you already hold one — required for most airline roles",
    ],
  },
  dates: {
    heading: "Important dates",
    body: "Admissions are open for the new batch. Start dates, seat availability and the fee structure are confirmed during your counselling session.",
    note: "TODO: send the batch calendar — start dates and seat counts per course — and this becomes a live table.",
  },
  seo: {
    title: "Admissions in Kochi — Process, Eligibility & Important Dates",
    description:
      "How to join a batch at Skyora Group of Institutions, Kochi: the five-step admission process, eligibility for aviation and IT programmes, documents required and batch dates.",
    keywords: ["admissions kochi", "aviation course admission kerala", "it course admission kochi"],
  },
};

export const contactPage = {
  eyebrow: "CONTACT",
  title: "Connect us.",
  lead: "Pick a channel — a human always answers.",
  formHeading: "Send an enquiry",
  formNote: "Response within 24 hours — usually much faster. A counsellor calls you back, free.",
  visitHeading: "Visit the centre",
  privacyNote: "We never share your data. Enquiries are used only for admission counselling.",
  seo: {
    title: "Contact Skyora, Kochi — Admissions Enquiry",
    description:
      "Contact Skyora Group of Institutions in Kochi, Kerala. Call, WhatsApp or send an enquiry — a counsellor responds within 24 hours. Aviation and IT admissions open.",
    keywords: ["contact skyora", "aviation institute kochi contact", "it institute kochi contact"],
  },
};

export const coursesPage = {
  eyebrow: "ALL PROGRAMMES",
  title: "Nine courses. Two departments. One roof.",
  lead: "Every programme is mentor-led, roughly 70% practical, and mapped to what employers actually test for. Filter by department, mode or duration.",
  seo: {
    title: "All Courses — Aviation & IT Training in Kochi",
    description:
      "Every course at Skyora Group of Institutions, Kochi: cabin crew, ground staff, airport management and airline security, plus data science, AI & machine learning, data analytics, full stack and Flutter.",
    keywords: ["courses kochi", "aviation courses kerala", "it courses kochi"],
  },
};

export const blogPage = {
  eyebrow: "BLOG",
  title: "Notes from the cabin and the lab",
  lead: "Career guides, syllabus breakdowns and interview preparation from the mentors who run our batches.",
  emptyTitle: "First articles are being written",
  emptyBody:
    "Nothing published yet. In the meantime, the course pages carry the syllabus detail and the mentorship page explains how our batches actually run.",
  seo: {
    title: "Blog — Aviation & IT Career Guides from Kochi",
    description:
      "Career guides, syllabus breakdowns and interview preparation from the mentors at Skyora Group of Institutions, Kochi.",
    keywords: ["aviation career blog", "it career guide kochi"],
  },
};

export const kochiPage = {
  eyebrow: "KOCHI · ERNAKULAM",
  title: "Aviation and IT careers in Kochi",
  lead: "One city with an international airport on one side and a technology park on the other. Skyora trains for both, from a centre at Kadavanthara.",
  sections: [
    {
      heading: "Why Kochi is an aviation city",
      body: "Cochin International Airport is one of India's busiest, and the airlines, ground handling agencies and cargo operators working out of it hire locally and continuously — cabin crew, check-in and boarding agents, ramp coordinators, cargo and security staff. Training in Kochi means interviewing where the jobs are, without relocating first.",
    },
    {
      heading: "Why Kochi is a technology city",
      body: "Infopark at Kakkanad, along with the wider Ernakulam technology corridor, is where Kerala's software, analytics and product work concentrates. Employers there hire for exactly the skills our IT department teaches: data analytics, data science, AI and machine learning, and full stack development.",
    },
    {
      heading: "Where we are",
      body: "The centre is on the third floor of the Corner Stone Building, beside Kadavanthara Metro Station at Pillar No. 783 — on the metro line, with the airport and Infopark both reachable for interviews and drives.",
    },
  ],
  servingHeading: "Who we train",
  servingBody:
    "Students across Kochi, Ernakulam and the wider Kerala region — from Plus Two leavers choosing a first career to graduates switching into aviation or technology.",
  seo: {
    title: "Aviation & IT Training in Kochi, Ernakulam — Skyora",
    description:
      "Aviation and IT training in Kochi, Kerala. Cabin crew, ground staff and airport operations courses plus data science, AI and full stack development, near Kadavanthara Metro Station.",
    keywords: [
      "aviation training kochi",
      "it training ernakulam",
      "cabin crew course kochi",
      "data science course ernakulam",
    ],
  },
};
