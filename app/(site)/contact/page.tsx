import type { ReactNode } from "react";
import type { Metadata } from "next";
import { Container } from "@/components/site/Container";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { Marble } from "@/components/it/Marble";
import { addressOneLine, contactPage, site } from "@/content/site";
import { JsonLd, breadcrumbJsonLd, organizationJsonLd, pageJsonLd } from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/metadata";
import { telHref, whatsappHref } from "@/lib/utils";

export const metadata: Metadata = buildMetadata({ seo: contactPage.seo, path: "/contact" });

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "Contact", href: "/contact" },
];

/**
 * /contact — one dark stage over a slow liquid-marble field.
 *
 *  1. stage: the enquiry form in a white card on the left; "Connect us." in
 *     very large type on the right, with the two promises underneath;
 *  2. a ruled row of direct channels and the centre's address;
 *
 * Every contact detail comes from `site` (the single NAP source). The map is a
 * search link until the centre's coordinates are confirmed (content/TODO.md).
 */

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      className="h-5 w-5 fill-none stroke-current"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  );
}

const PHONE = (
  <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
);
const CHAT = <path d="M20 12a8 8 0 0 1-11.8 7L4 20l1-4.2A8 8 0 1 1 20 12z" />;
const MAIL = (
  <>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m4 7 8 6 8-6" />
  </>
);
const PIN = (
  <>
    <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" />
    <circle cx="12" cy="9.5" r="2.5" />
  </>
);

const BOLT = <path d="M13 3 5 13h6l-1 8 8-10h-6l1-8z" />;
const STEPS = <path d="M4 19h4v-4h4v-4h4V7h4" />;

export default function ContactRoute() {
  const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(addressOneLine)}`;

  const channels = [
    {
      label: "Call the admissions office",
      value: site.phone.display,
      href: telHref(site.phone.e164),
      icon: PHONE,
      external: false,
    },
    {
      label: "WhatsApp",
      value: site.whatsapp.display,
      href: whatsappHref(site.whatsapp.number, site.whatsapp.defaultMessage),
      icon: CHAT,
      external: true,
    },
    {
      label: "Email",
      value: site.email,
      href: `mailto:${site.email}`,
      icon: MAIL,
      external: false,
    },
    {
      label: contactPage.visitHeading,
      value: addressOneLine,
      href: mapsHref,
      icon: PIN,
      external: true,
    },
  ];

  const promises = [
    {
      icon: BOLT,
      title: "Quick response.",
      body: "A counsellor calls you back — usually within a few hours, always within 24.",
    },
    {
      icon: STEPS,
      title: "Clear next steps.",
      body: "A free counselling session maps the right course and batch, with fees and timings explained in full.",
    },
  ];

  return (
    <>
      <JsonLd data={pageJsonLd([organizationJsonLd(), breadcrumbJsonLd(breadcrumbs)])} />

      {/* ── 1. Stage ──────────────────────────────────────────────────── */}
      <section
        aria-labelledby="contact-title"
        className="bg-ink relative isolate overflow-hidden text-white"
      >
        <Marble className="absolute inset-0 -z-10 h-full w-full" />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-[radial-gradient(70%_60%_at_70%_35%,transparent,rgba(8,9,11,0.55))]"
        />
        <Container className="grid grid-cols-1 gap-12 pt-28 pb-16 sm:pt-32 lg:min-h-svh lg:grid-cols-[minmax(0,27rem)_minmax(0,1fr)] lg:items-center lg:gap-20 lg:pb-20">
          {/* Right on desktop, first on phones: the heading. */}
          <div className="lg:order-2">
            <h1
              id="contact-title"
              className="font-display text-[clamp(3.25rem,9vw,8.25rem)] leading-[0.88] font-semibold tracking-[-0.045em] uppercase"
            >
              Connect
              <br />
              us.
            </h1>
            <p className="mt-8 max-w-md text-xl leading-snug text-white/90 sm:text-2xl">
              {contactPage.lead} Aviation or IT — tell us where you want to go.
            </p>

            <ul className="mt-12 grid max-w-2xl grid-cols-1 gap-8 border-t border-white/15 pt-8 sm:grid-cols-2">
              {promises.map((p) => (
                <li key={p.title}>
                  <p className="flex items-center gap-3 font-semibold">
                    <span className="text-white/80">
                      <Icon>{p.icon}</Icon>
                    </span>
                    {p.title}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-white/60">{p.body}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* Left on desktop: the form card. */}
          <div className="lg:order-1">
            <div className="text-ink rounded-2xl bg-white p-6 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8)] sm:p-8">
              <h2 className="font-display text-[1.75rem] leading-tight font-semibold tracking-[-0.03em]">
                Have a course in mind?
              </h2>
              <div className="mt-6">
                <EnquiryForm source="contact" tone="light" submitLabel="Send message" />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ── 2. Direct channels ────────────────────────────────────────── */}
      <section aria-label="Other ways to reach us" className="bg-ink text-white">
        <Container className="pb-20">
          <ul className="grid grid-cols-1 border border-white/12 sm:grid-cols-2 lg:grid-cols-4">
            {channels.map((c) => (
              <li
                key={c.label}
                className="border-white/12 not-first:border-t sm:not-first:border-t-0 sm:even:border-l sm:nth-[n+3]:border-t lg:not-first:border-l lg:nth-[n+3]:border-t-0"
              >
                <a
                  href={c.href}
                  {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex h-full items-start gap-4 p-6 transition-colors duration-300 hover:bg-white/[0.04]"
                >
                  <span className="mt-0.5 text-amber-300">
                    <Icon>{c.icon}</Icon>
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm text-white/55">{c.label}</span>
                    <span className="mt-1 block font-medium [overflow-wrap:anywhere] group-hover:underline group-hover:underline-offset-4">
                      {c.value}
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}
