/**
 * Content layer entry point.
 *
 * Components import from `@/content/site` only — never from the individual
 * modules. In Phase 3 these exports are replaced by async accessors that read
 * from MongoDB, which keeps the swap to a single file.
 */
export * from "./types";
export {
  site,
  stats,
  nav,
  footerNav,
  footerGroups,
  moreNav,
  legalNav,
  addressOneLine,
} from "./site";
export { home, sceneOrder, type SceneId } from "./home";
export { courses, aviationCourses, itCourses, featuredCourses, getCourseBySlug } from "./courses";
export { mentors, testimonials, placementRecords, certifications, achievements } from "./people";
export {
  aviationPage,
  itPage,
  aboutPage,
  mentorshipPage,
  placementsPage,
  achievementsPage,
  certificationsPage,
  admissionsPage,
  contactPage,
  coursesPage,
  blogPage,
  kochiPage,
} from "./pages";
