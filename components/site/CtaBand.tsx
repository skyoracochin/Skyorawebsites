import { ButtonLink } from "@/components/ui/button";
import { Glow } from "@/components/fx/Glow";
import { site } from "@/content/site";
import { telHref, whatsappHref } from "@/lib/utils";
import { Container } from "./Container";
import { Crest } from "./Logo";

/**
 * Closing call to action, repeated at the foot of every inner page.
 *
 * A lit panel rather than bare centred text — after a long dark page the CTA has
 * to feel like arriving somewhere, not like another paragraph.
 *
 * Three channels, because the legacy site's own data says visitors use all
 * three: the form, the phone and WhatsApp.
 */
export function CtaBand({
  heading,
  body,
  primaryHref = "/admissions/apply",
  primaryLabel = "Apply now",
  courseName,
}: {
  heading: string;
  body: string;
  primaryHref?: string;
  primaryLabel?: string;
  /** Prefills the WhatsApp message when the CTA sits on a course page. */
  courseName?: string;
}) {
  const message = courseName
    ? `Hi Skyora, I would like to enquire about the ${courseName} course in Kochi.`
    : site.whatsapp.defaultMessage;

  return (
    <section className="py-14 sm:py-20 lg:py-28">
      <Container>
        <div className="border-line bg-raised/40 relative isolate overflow-hidden rounded-3xl border px-7 py-16 text-center sm:px-12 lg:py-20">
          <Glow
            colour="amber"
            size={620}
            opacity={0.17}
            className="-top-80 left-1/2 -translate-x-1/2"
          />
          <Glow colour="teal" size={420} opacity={0.1} className="-bottom-56 -left-28" />

          <Crest className="mx-auto h-20 w-20" />

          <h2 className="font-display mx-auto mt-7 max-w-2xl text-[clamp(1.875rem,4.5vw,3.25rem)] leading-[1.03] font-semibold tracking-[-0.03em] text-balance">
            {heading}
          </h2>
          <p className="text-muted mx-auto mt-5 max-w-xl text-lg leading-relaxed text-pretty">
            {body}
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <ButtonLink href={primaryHref} size="lg">
              {primaryLabel}
            </ButtonLink>
            <ButtonLink href="/contact" variant="secondary" size="lg">
              Book free call
            </ButtonLink>
          </div>

          <p className="text-muted mt-8 text-sm">
            Or reach us directly —{" "}
            <a
              href={telHref(site.phone.e164)}
              className="inline-flex min-h-7 items-center text-amber-300 hover:underline"
            >
              {site.phone.display}
            </a>{" "}
            <span aria-hidden className="opacity-40">
              ·
            </span>{" "}
            <a
              href={whatsappHref(site.whatsapp.number, message)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-7 items-center text-teal-300 hover:underline"
            >
              WhatsApp
            </a>
          </p>
        </div>
      </Container>
    </section>
  );
}
