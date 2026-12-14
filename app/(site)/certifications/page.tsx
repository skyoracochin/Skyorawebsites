import type { Metadata } from "next";
import { CertGallery, type CertPanel } from "@/components/certifications/CertGallery";
import { Reveal } from "@/components/story/Reveal";
import { aviationCourses, certifications, certificationsPage, itCourses } from "@/content/site";
import type { Course } from "@/content/site/types";
import { JsonLd, breadcrumbJsonLd } from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildMetadata({
  seo: certificationsPage.seo,
  path: "/certifications",
});

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "Certifications", href: "/certifications" },
];

/**
 * /certifications — an editorial page on warm white:
 *
 *  1. hero: the word CERTIFICATIONS at full width;
 *  2. the gallery: every certificate, and every programme that awards one, as
 *     panels on a 3D ribbon that rearranges into a grid as you scroll;
 *  3. highlights: counts taken from the records;
 *  4. why they matter: the certificates' own stated points.
 *
 * The page sits one layer above the site-wide dark vignette, which would
 * otherwise smudge the edges of a light page.
 *
 * Facts are the `certifications` and course records. Nothing is invented: no
 * student names or issue dates are shown because none are published.
 */

const pad = (n: number) => String(n).padStart(2, "0");
const duration = (c: Course) => (c.duration.startsWith("TODO") ? null : c.duration);

export default function CertificationsRoute() {
  const [aviation, sted, institute] = certifications;
  if (!aviation || !sted || !institute) return null;

  const coursePanel = (
    c: Course,
    cert: typeof aviation,
    mark: CertPanel["mark"],
    category: string,
  ): CertPanel => ({
    id: c.slug,
    cert,
    mark,
    category,
    course: { title: c.title, slug: c.slug, duration: duration(c) },
  });

  const panels: CertPanel[] = [
    { id: "aviation", cert: aviation, mark: "aviation", category: "School of Aviation" },
    ...aviationCourses.map((c) => coursePanel(c, aviation, "aviation", "School of Aviation")),
    { id: "sted", cert: sted, mark: "coding", category: "School of Coding" },
    ...itCourses.map((c) => coursePanel(c, sted, "coding", "School of Coding")),
    { id: "institute", cert: institute, mark: "institute", category: "Institute" },
  ];

  const highlights = [
    { value: certifications.length, label: "Certificates awarded by Skyora" },
    {
      value: aviationCourses.length + itCourses.length,
      label: "Programmes that end with a certificate",
    },
    { value: 2, label: "Schools — Aviation and Coding" },
    { value: 2, label: "Certificates for every course: your school's and the institute's" },
  ];

  const reasons = [
    {
      title: "Practical learning, on record",
      body: "The Skyora Institute Certificate is backed by your capstone project and mentor evaluations, and includes your mock-interview and placement-readiness record.",
    },
    {
      title: "Skills validated by the issuer",
      body: `The ${sted.name} is issued by the ${sted.issuedBy} on successful course completion, and validates your data science, analytics or development skills.`,
    },
    {
      title: "Built on the industry's standards",
      body: "The Aviation Academy Certificate follows a curriculum aligned with international aviation standards, covering safety, service, DCS and ground operations.",
    },
    {
      title: "A step in your professional growth",
      body: certificationsPage.cta.body,
    },
  ];

  return (
    <div className="relative z-[21] bg-[#F5F5F2] text-[#171717]">
      {/* A dark bar behind the site header, which is transparent at the top of a page. */}
      <div aria-hidden className="absolute inset-x-0 top-0 h-16 bg-[#171717] lg:h-[4.5rem]" />
      <JsonLd data={breadcrumbJsonLd(breadcrumbs)} />

      {/* ── 1. Hero ───────────────────────────────────────────────────── */}
      <section
        aria-labelledby="cert-title"
        className="relative flex flex-col justify-between gap-12 px-4 pt-28 pb-14 sm:px-8 sm:pt-32 lg:min-h-svh lg:gap-0 lg:px-12 lg:pb-8"
      >
        <div className="flex items-start justify-between gap-6 font-mono text-[0.6875rem] tracking-[0.2em] text-[#777777] uppercase">
          <p>Skyora Group of Institutions</p>
          <p className="text-right">
            {pad(certifications.length)} certificates · {pad(panels.length - certifications.length)}{" "}
            programmes
          </p>
        </div>

        <div>
          <h1
            id="cert-title"
            className="font-display text-[clamp(2.6rem,12.2vw,15rem)] leading-[0.82] font-semibold tracking-[-0.055em] uppercase"
          >
            Certifications
          </h1>
          <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[#171717]/15 pt-7 md:grid-cols-[1.1fr_0.9fr] md:gap-16 lg:mt-12">
            <p className="font-display text-[clamp(1.5rem,2.8vw,2.6rem)] leading-[1.05] font-medium tracking-[-0.025em]">
              Recognising Skills. Celebrating Achievement.
            </p>
            <p className="max-w-md text-base leading-relaxed text-[#777777] sm:text-lg md:justify-self-end">
              Every certification represents a milestone in learning, practical experience and
              professional growth.
            </p>
          </div>
        </div>

        <p className="hidden items-center gap-3 font-mono text-[0.6875rem] tracking-[0.2em] text-[#777777] uppercase lg:flex">
          <span aria-hidden className="relative block h-9 w-px overflow-hidden bg-[#171717]/15">
            <span className="absolute inset-x-0 top-0 h-3 bg-[#171717] motion-safe:animate-[scroll-cue_1.8s_ease-in-out_infinite]" />
          </span>
          Scroll
        </p>
      </section>

      {/* ── 2. The gallery ────────────────────────────────────────────── */}
      <section aria-labelledby="gallery-title">
        <CertGallery panels={panels} />
      </section>

      {/* ── 3. Highlights ─────────────────────────────────────────────── */}
      <section aria-labelledby="highlights-title" className="px-4 py-24 sm:px-8 sm:py-32 lg:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <p className="font-mono text-[0.6875rem] tracking-[0.2em] text-[#777777] uppercase">
              Certification highlights
            </p>
            <h2
              id="highlights-title"
              className="font-display mt-4 text-[clamp(2rem,4.4vw,4rem)] leading-[0.9] font-semibold tracking-[-0.04em] uppercase"
            >
              {certificationsPage.listLead}
            </h2>
          </div>
          <dl className="grid grid-cols-2 border-t border-l border-[#171717]/15">
            {highlights.map((h, i) => (
              <Reveal key={h.label} delay={i * 80}>
                <div className="h-full border-r border-b border-[#171717]/15 p-6 sm:p-8">
                  <dd className="font-display text-[clamp(3rem,7vw,6rem)] leading-none font-semibold tracking-[-0.05em]">
                    {pad(h.value)}
                  </dd>
                  <dt className="mt-4 max-w-[16rem] text-sm leading-snug text-[#777777]">
                    {h.label}
                  </dt>
                </div>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      {/* ── 4. Why they matter ────────────────────────────────────────── */}
      <section
        aria-labelledby="why-title"
        className="bg-[#E7E7E4] px-4 py-24 sm:px-8 sm:py-32 lg:px-12"
      >
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="font-mono text-[0.6875rem] tracking-[0.2em] text-[#777777] uppercase">
              Why our certifications matter
            </p>
            <h2
              id="why-title"
              className="font-display mt-4 text-[clamp(2rem,4.4vw,4rem)] leading-[0.9] font-semibold tracking-[-0.04em] uppercase"
            >
              {certificationsPage.title}.
            </h2>
            <p className="mt-6 max-w-md leading-relaxed text-[#777777]">
              {certificationsPage.lead}
            </p>
          </div>
          <ol className="border-t border-[#171717]/15">
            {reasons.map((r, i) => (
              <Reveal as="li" key={r.title} delay={i * 60}>
                <div className="grid grid-cols-1 gap-3 border-b border-[#171717]/15 py-8 sm:grid-cols-[4rem_1fr] sm:gap-6">
                  <span className="font-mono text-sm text-[#777777]">{pad(i + 1)}</span>
                  <div>
                    <h3 className="font-display text-[clamp(1.35rem,2.2vw,1.9rem)] leading-tight font-semibold tracking-[-0.02em]">
                      {r.title}
                    </h3>
                    <p className="mt-3 max-w-xl leading-relaxed text-[#171717]/70">{r.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}
