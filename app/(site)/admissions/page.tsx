import type { Metadata } from "next";
import { Photo } from "@/components/about/parts";
import {
  EditorialClose,
  EditorialHeading,
  EditorialHero,
  EditorialList,
  EditorialPage,
  PillLink,
  edH2,
  edKicker,
  edPx,
  edRule,
  pad,
} from "@/components/site/Editorial";
import { Reveal } from "@/components/story/Reveal";
import { admissionsPage } from "@/content/site";
import { JsonLd, breadcrumbJsonLd } from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildMetadata({ seo: admissionsPage.seo, path: "/admissions" });

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "Admissions", href: "/admissions" },
];

/**
 * /admissions — light editorial: the title at full width, a wide photograph,
 * the five steps as numbered rows, eligibility and documents on a grey band,
 * the dates note, and a dark closing panel. Copy is `admissionsPage`.
 */
export default function AdmissionsRoute() {
  const { steps, eligibility, documents, dates } = admissionsPage;
  const [statement, ...rest] = admissionsPage.lead.split(". ");

  return (
    <EditorialPage>
      <JsonLd data={breadcrumbJsonLd(breadcrumbs)} />

      <EditorialHero
        id="admissions-title"
        kicker="Admissions · Skyora Group of Institutions"
        meta={`${pad(steps.length)} steps to your seat`}
        title={admissionsPage.title}
        statement={`${statement}.`}
        aside={
          <div className="md:justify-self-end">
            <p className="max-w-md text-base leading-relaxed text-[#777777] sm:text-lg">
              {rest.join(". ")}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <PillLink href="/admissions/apply" tone="dark">
                Apply now
              </PillLink>
              <PillLink href="/contact" tone="outline-dark">
                Book free call
              </PillLink>
            </div>
          </div>
        }
      />

      <div className={edPx}>
        <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-[#171717]/10 sm:aspect-[21/9]">
          <Photo image="ground-crew" sizes="100vw" className="object-[50%_40%]" priority />
        </div>
      </div>

      {/* The process */}
      <section aria-labelledby="process-title" className={`${edPx} py-24 sm:py-32`}>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <EditorialHeading
            id="process-title"
            kicker="The process"
            title="From first call to your seat."
            body="No entrance exam and no application fee."
          />
          <EditorialList items={steps} />
        </div>
      </section>

      {/* Eligibility + documents */}
      <section
        aria-labelledby="eligibility-title"
        className={`bg-[#E7E7E4] ${edPx} py-24 sm:py-32`}
      >
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className={edKicker}>Who can apply</p>
            <h2 id="eligibility-title" className={`${edH2} mt-4`}>
              {eligibility.heading}.
            </h2>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-[#555555]">
              {eligibility.body}
            </p>
          </div>

          <div className="rounded-[1.75rem] bg-[#F5F5F2] p-7 sm:p-10">
            <p className={edKicker}>{documents.heading}</p>
            <ul className={`mt-6 border-t ${edRule}`}>
              {documents.items.map((item, i) => (
                <Reveal as="li" key={item} delay={i * 50}>
                  <div className={`flex items-start gap-4 border-b ${edRule} py-4`}>
                    <span
                      aria-hidden
                      className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#171717] text-white"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        className="h-3.5 w-3.5 fill-none stroke-current"
                        strokeWidth="2.5"
                      >
                        <path d="m5 12.5 4.5 4.5L19 7.5" />
                      </svg>
                    </span>
                    <span className="leading-snug">{item}</span>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Dates */}
      <section aria-labelledby="dates-title" className={`${edPx} py-24 sm:py-32`}>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <p className={edKicker} id="dates-title">
            {dates.heading}
          </p>
          <p className="font-display text-[clamp(1.6rem,3.2vw,3rem)] leading-[1.06] font-medium tracking-[-0.025em]">
            {dates.body}
          </p>
        </div>
      </section>

      <EditorialClose
        id="apply-close"
        kicker="Ready when you are"
        title="Start your application."
        body="It takes a few minutes, and a counsellor calls you back to confirm the track, the batch and the documents."
        primary={{ href: "/admissions/apply", label: "Apply now" }}
        secondary={{ href: "/contact", label: "Book free call" }}
      />
    </EditorialPage>
  );
}
