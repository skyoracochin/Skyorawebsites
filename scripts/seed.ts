/**
 * Seeds MongoDB from the local content layer.
 *
 *   npm run seed
 *
 * Idempotent: every write is an upsert keyed by slug or page key, so running it
 * again after editing content/site/* refreshes the database without duplicating
 * anything. It never deletes documents the CMS created.
 *
 * Without MONGODB_URI it exits 0 with a message, so it is safe in a pipeline
 * before the Atlas cluster exists.
 */
import "dotenv/config";
import { connectToDatabase, disconnectFromDatabase, hasDatabase } from "../lib/db/connect";
import { Course, Page, SiteSettings } from "../lib/db/models";
import { courses } from "../content/site/courses";
import { home } from "../content/site/home";
import { site, stats } from "../content/site/site";

/** The homepage's six scenes, as CMS sections. */
function homeSections() {
  const scenes = [
    { type: "scene-keyhole", data: home.scene1 },
    { type: "scene-mind", data: home.scene2 },
    { type: "scene-two-worlds", data: home.scene3 },
    { type: "scene-seeds", data: home.scene4 },
    { type: "scene-book", data: home.scene5 },
    { type: "scene-crest", data: home.scene6 },
  ];
  return scenes.map((scene, i) => ({ ...scene, order: i, visible: true }));
}

async function seedSiteSettings() {
  await SiteSettings.findOneAndUpdate(
    { key: "default" },
    {
      $set: {
        key: "default",
        name: site.name,
        legalName: site.legalName,
        tagline: site.tagline,
        description: site.description,
        address: site.address,
        geo: site.geo,
        phoneDisplay: site.phone.display,
        phoneE164: site.phone.e164,
        whatsappNumber: site.whatsapp.number,
        whatsappDefaultMessage: site.whatsapp.defaultMessage,
        email: site.email,
        openingHours: site.openingHours,
        socials: site.socials,
        googleBusinessProfile: site.googleBusinessProfile,
        areaServed: site.areaServed,
        announcement: site.announcement,
        stats,
        defaultSeo: {
          title: `${site.name} — Aviation & IT Training in Kochi`,
          description: site.description,
        },
      },
    },
    { upsert: true, new: true },
  );
  return 1;
}

async function seedCourses() {
  let n = 0;
  for (const course of courses) {
    await Course.findOneAndUpdate(
      { slug: course.slug },
      {
        $set: {
          ...course,
          // Seeded content is publishable as-is; drafts are for staff edits.
          status: "published",
          deletedAt: null,
        },
      },
      { upsert: true, new: true },
    );
    n += 1;
  }
  return n;
}

async function seedPages() {
  const pages = [
    {
      key: "home",
      title: "Home",
      route: "/",
      sections: homeSections(),
      seo: {
        title: `${site.name} — Aviation & IT Training in Kochi`,
        description: site.description,
      },
    },
  ];

  for (const page of pages) {
    await Page.findOneAndUpdate(
      { key: page.key },
      { $set: { ...page, status: "published", deletedAt: null } },
      { upsert: true, new: true },
    );
  }
  return pages.length;
}

async function main() {
  if (!hasDatabase()) {
    console.log(
      "Skipping seed: MONGODB_URI is not set.\n" +
        "Copy .env.example to .env.local, add your Atlas connection string, then re-run `npm run seed`.",
    );
    return;
  }

  console.log("Connecting to MongoDB...");
  await connectToDatabase();

  const settings = await seedSiteSettings();
  const pages = await seedPages();
  const courseCount = await seedCourses();

  console.log(
    `Seeded: ${settings} site settings, ${pages} page(s) with ${homeSections().length} homepage scenes, ${courseCount} courses.`,
  );
}

main()
  .catch((err) => {
    console.error("Seed failed:", err);
    process.exitCode = 1;
  })
  .finally(() => disconnectFromDatabase());
