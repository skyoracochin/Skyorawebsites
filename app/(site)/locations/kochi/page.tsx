import type { Metadata } from "next";
import Link from "next/link";
import { Photo, type PhotoKey } from "@/components/about/parts";
import {
  EditorialClose,
  EditorialHero,
  EditorialPage,
  PillLink,
  edH2,
  edKicker,
  edPx,
  edRule,
  pad,
} from "@/components/site/Editorial";
import { Reveal } from "@/components/story/Reveal";
import { addressOneLine, featuredCourses, kochiPage, site } from "@/content/site";
import { JsonLd, breadcrumbJsonLd, organizationJsonLd, pageJsonLd } from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/metadata";
import { telHref } from "@/lib/utils";

export const metadata: Metadata = buildMetadata({ seo: kochiPage.seo, path: "/locations/kochi" });

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "Kochi", href: "/locations/kochi" },
];

/**
 * /locations/kochi — light editorial. The two "why Kochi" blocks sit beside a
 * photograph each, the centre's details on a grey band, the programmes as
 * ruled rows, and a dark closing panel. Copy is `kochiPage`; NAP is `site`.
 */
export default function KochiRoute() {
  const [aviationCity, techCity, whereWeAre] = kochiPage.sections;
  const [statement, ...rest] = kochiPage.lead.split(". ");
  const features: { block: typeof aviationCity; image: PhotoKey; focus: string }[] = [
    { block: aviationCity, image: "plane-belly", focus: "object-top" },
    { block: techCity, image: "coding-face", focus: "object-[50%_38%]" },
  ];
  const duration = (d: string) => (d.startsWith("TODO") ? null : d);

  return (
    <EditorialPage>
      <JsonLd data={pageJsonLd([organizationJsonLd(), breadcrumbJsonLd(breadcrumbs)])} />

      <EditorialHero
        id="kochi-title"
        kicker={kochiPage.eyebrow}
        meta="Kadavanthara · Kochi"
        title={kochiPage.title}
        statement={`${statement}.`}
        lead={rest.join(". ")}
      />

      {/* Why Kochi — aviation, then technology */}
      <section aria-label="Why Kochi" className={`${edPx} pb-24 sm:pb-32`}>
        <div className={`border-t ${edRule}`}>
          {features.map(({ block, image, focus }, i) =>
            block ? (
              <div
                key={block.heading}
                className={`grid items-center gap-8 border-b ${edRule} py-12 sm:py-16 lg:grid-cols-2 lg:gap-20`}
              >
                <div className={i % 2 ? "lg:order-2" : undefined}>
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] bg-[#171717]/10 lg:aspect-[5/4]">
                    <Photo
                      image={image}
                      sizes="(min-width: 1024px) 45vw, 100vw"
                      className={focus}
                    />
                  </div>
                </div>
                <Reveal>
                  <p className="font-mono text-sm text-[#777777]">{pad(i + 1)}</p>
                  <h2 className={`${edH2} mt-4`}>{block.heading}.</h2>
                  <p className="mt-7 max-w-xl text-lg leading-relaxed text-[#555555]">
                    {block.body}
                  </p>
                </Reveal>
              </div>
            ) : null,
          )}
        </div>
      </section>

      {/* The centre */}
      {whereWeAre && (
        <section aria-labelledby="centre-title" className={`bg-[#E7E7E4] ${edPx} py-24 sm:py-32`}>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <p className={edKicker}>The centre</p>
              <h2 id="centre-title" className={`${edH2} mt-4`}>
                {whereWeAre.heading}.
              </h2>
              <p className="mt-8 max-w-xl text-lg leading-relaxed text-[#555555]">
                {whereWeAre.body}
              </p>
            </div>

            <div className="rounded-[1.75rem] bg-[#F5F5F2] p-7 sm:p-10">
              <address className="not-italic">
                <p className={edKicker}>Address</p>
                <p className="font-display mt-3 text-[clamp(1.25rem,2vw,1.6rem)] leading-snug font-medium tracking-[-0.015em]">
                  {addressOneLine}
                </p>
                <div
                  className={`mt-8 grid grid-cols-1 gap-6 border-t ${edRule} pt-6 sm:grid-cols-2`}
                >
                  <div>
                    <p className={edKicker}>Phone</p>
                    <a
                      href={telHref(site.phone.e164)}
                      className="mt-2 inline-flex min-h-8 items-center text-lg font-medium hover:underline"
                    >
                      {site.phone.display}
                    </a>
                  </div>
                  <div>
                    <p className={edKicker}>Email</p>
                    <a
                      href={`mailto:${site.email}`}
                      className="mt-2 inline-flex min-h-8 items-center text-lg font-medium break-all hover:underline"
                    >
                      {site.email}
                    </a>
                  </div>
                </div>
              </address>

              {/*
                TODO: embed the Google Map and link the Google Business Profile
                once the coordinates and the profile URL are confirmed. Embedding a
                map pinned to the wrong spot is worse than linking the address.
              */}
              <p className={`mt-8 border-t ${edRule} pt-6 leading-relaxed text-[#777777]`}>
                We are on the metro line at Kadavanthara. Ask a counsellor for directions when you
                book a visit.
              </p>
              <div className="mt-6">
                <PillLink href="/contact" tone="dark">
                  Get directions
                </PillLink>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Who we train */}
      <section aria-labelledby="train-title" className={`${edPx} py-24 sm:py-32`}>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className={edKicker}>Programmes in Kochi</p>
            <h2 id="train-title" className={`${edH2} mt-4`}>
              {kochiPage.servingHeading}.
            </h2>
            <p className="mt-6 max-w-md leading-relaxed text-[#777777]">{kochiPage.servingBody}</p>
          </div>

          <ul className={`border-t ${edRule}`}>
            {featuredCourses.slice(0, 6).map((c, i) => (
              <Reveal as="li" key={c.slug} delay={i * 50}>
                <Link
                  href={`/courses/${c.slug}`}
                  className={`group grid grid-cols-1 gap-2 border-b ${edRule} py-7 sm:grid-cols-[4rem_1fr_auto] sm:items-baseline sm:gap-6`}
                >
                  <span className="font-mono text-sm text-[#777777]">{pad(i + 1)}</span>
                  <span>
                    <span className="block font-mono text-[0.6875rem] tracking-[0.18em] text-[#777777] uppercase">
                      {c.category === "aviation" ? "School of Aviation" : "School of Coding"}
                      {duration(c.duration) && ` · ${duration(c.duration)}`}
                    </span>
                    <span className="font-display mt-2 block text-[clamp(1.35rem,2.2vw,1.9rem)] leading-tight font-semibold tracking-[-0.02em] group-hover:underline">
                      {c.title}
                    </span>
                    <span className="mt-2 block max-w-xl leading-relaxed text-[#777777]">
                      {c.shortDescription}
                    </span>
                  </span>
                  <span
                    aria-hidden
                    className="hidden h-11 w-11 place-items-center rounded-full border border-[#171717]/20 transition-colors group-hover:bg-[#171717] group-hover:text-white sm:grid"
                  >
                    →
                  </span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <EditorialClose
        id="kochi-close"
        kicker="Skyora · Kochi"
        title="Training in Kochi, hiring in Kochi."
        body="Book a free counselling session at the Kadavanthara centre and map your route into aviation or technology."
        primary={{ href: "/contact", label: "Book free call" }}
        secondary={{ href: "/courses", label: "All courses" }}
      />
    </EditorialPage>
  );
}
