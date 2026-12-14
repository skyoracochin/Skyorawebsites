import type { Metadata } from "next";
import Link from "next/link";
import {
  EditorialHero,
  EditorialPage,
  edKicker,
  edPx,
  edRule,
  pad,
} from "@/components/site/Editorial";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { aviationCourses, itCourses, site } from "@/content/site";
import { JsonLd, breadcrumbJsonLd } from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/metadata";
import { telHref, whatsappHref } from "@/lib/utils";

export const metadata: Metadata = buildMetadata({
  seo: {
    title: "Apply — Aviation & IT Admissions",
    description:
      "Apply for an aviation or IT programme at Skyora Group of Institutions, Kochi. Send your details and a counsellor takes you through the rest.",
    keywords: ["apply skyora", "aviation course application kochi"],
  },
  path: "/admissions/apply",
});

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "Admissions", href: "/admissions" },
  { label: "Apply", href: "/admissions/apply" },
];

/**
 * /admissions/apply — light editorial. The form is the enquiry form on a white
 * card (as on /contact); beside it, the programmes by school and the direct
 * channels.
 *
 * The full multi-step application — education history, document upload,
 * application number — needs the Admission collection and file storage, which
 * land in Phase 3. Until then this captures the enquiry so nobody hits a dead
 * end, and the copy promises only a call back.
 */
export default function ApplyRoute() {
  const schools = [
    { name: "School of Aviation", courses: aviationCourses },
    { name: "School of Coding", courses: itCourses },
  ];

  return (
    <EditorialPage>
      <JsonLd data={breadcrumbJsonLd(breadcrumbs)} />

      <EditorialHero
        id="apply-title"
        kicker="Application"
        meta="No application fee"
        title="Apply for a batch"
        statement="Send your details — a counsellor calls you back."
        lead="The call confirms the track, the batch and the documents. There is no application fee."
      />

      <section aria-label="Application form" className={`${edPx} pb-24 sm:pb-32`}>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,32rem)_1fr] lg:gap-20">
          <div className="rounded-[1.75rem] bg-white p-6 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.35)] sm:p-9">
            <h2 className="font-display text-[clamp(1.6rem,2.4vw,2.1rem)] leading-tight font-semibold tracking-[-0.03em]">
              Your details
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#777777]">
              Step one of the application. A counsellor collects your education history and
              documents on the call.
            </p>
            <div className="mt-7">
              <EnquiryForm source="landing" tone="light" submitLabel="Send application" />
            </div>
          </div>

          <div>
            <p className={edKicker}>Choosing a course?</p>
            <p className="font-display mt-4 max-w-xl text-[clamp(1.4rem,2.4vw,2.1rem)] leading-[1.1] font-medium tracking-[-0.02em]">
              You do not need to decide before applying — counselling covers it.
            </p>

            <div className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-2">
              {schools.map((school) => (
                <div key={school.name}>
                  <p className={edKicker}>
                    {school.name} · {pad(school.courses.length)}
                  </p>
                  <ul className={`mt-4 border-t ${edRule}`}>
                    {school.courses.map((c) => (
                      <li key={c.slug}>
                        <Link
                          href={`/courses/${c.slug}`}
                          className={`group flex min-h-12 items-center justify-between gap-4 border-b ${edRule} py-3 text-[0.9375rem] transition-colors hover:text-black`}
                        >
                          <span className="group-hover:underline">{c.title}</span>
                          <span
                            aria-hidden
                            className="text-[#777777] transition-transform group-hover:translate-x-1"
                          >
                            →
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="mt-14 rounded-[1.75rem] bg-[#171717] p-7 text-white sm:p-9">
              <p className="font-mono text-[0.6875rem] tracking-[0.2em] text-white/55 uppercase">
                Prefer to talk?
              </p>
              <p className="mt-3 font-sans text-2xl font-semibold tracking-[0.01em]">
                {site.phone.display}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={telHref(site.phone.e164)}
                  className="inline-flex min-h-11 items-center rounded-full bg-amber-400 px-5 text-sm font-medium text-[#171717] hover:bg-amber-300"
                >
                  Call now
                </a>
                <a
                  href={whatsappHref(site.whatsapp.number, site.whatsapp.defaultMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center rounded-full border border-white/30 px-5 text-sm font-medium hover:border-white"
                >
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </EditorialPage>
  );
}
