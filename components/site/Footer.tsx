import Link from "next/link";
import { cacheLife } from "next/cache";
import { HashLink } from "@/components/scroll/HashLink";
import { addressOneLine, footerGroups, legalNav, site } from "@/content/site";
import { telHref, whatsappHref } from "@/lib/utils";
import { FooterField } from "./FooterField";

/**
 * `cacheComponents` treats `new Date()` in render as unstable, which is fair —
 * a prerendered page would freeze the year. Reading it inside a cached boundary
 * with a one-day life keeps the footer static while still rolling over.
 */
async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

const SOCIALS = [
  { label: "Instagram", href: site.socials.instagram },
  { label: "LinkedIn", href: site.socials.linkedin },
  { label: "Facebook", href: site.socials.facebook },
];

const heading = "font-mono text-xs tracking-[0.12em] text-white/45 uppercase";
const link =
  "inline-flex min-h-7 items-center text-sm text-white/90 transition-colors duration-300 hover:text-white hover:underline hover:underline-offset-4";

/**
 * Footer, and the canonical on-page home of the NAP.
 *
 * Every contact string comes from `site` in content/site/site.ts — the same
 * object the contact page and the LocalBusiness JSON-LD read, because Google
 * treats a mismatched address or phone number as a different business.
 *
 * Near-black, quiet and typographic, under a particle field (FooterField):
 * stippled ridges, stars and the School of Coding portrait in particles. Then
 * a monospace statement with one lit word beside a single button, four link
 * columns, a hairline and the legal line.
 */
export function Footer() {
  return (
    <footer className="relative isolate overflow-hidden bg-[#0a0a0a] text-white">
      {/* The field: the top of the footer, fading into the statement below. */}
      <div className="relative h-[clamp(20rem,60vw,46rem)]">
        <FooterField className="absolute inset-0 h-full w-full" />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-b from-transparent to-[#0a0a0a]"
        />
      </div>

      <div className="relative mx-auto max-w-[75rem] px-5 sm:px-10">
        {/* Statement + call to action */}
        <div className="-mt-[clamp(2rem,5vw,5rem)] flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <p className="max-w-3xl font-mono text-[clamp(1.75rem,3.6vw,3rem)] leading-[1.18] tracking-[-0.02em] text-white/45">
            Careers take <span className="text-white">flight</span>
            <br />
            at Skyora — learn,
            <br />
            build and grow
          </p>
          <Link
            href="/contact"
            className="inline-flex min-h-12 shrink-0 items-center justify-center self-start bg-white px-5 text-[0.9375rem] font-medium text-[#0a0a0a] transition-colors duration-300 hover:bg-white/85"
          >
            Book a free call
          </Link>
        </div>

        {/* Link columns */}
        <div className="mt-20 grid grid-cols-2 gap-x-6 gap-y-12 sm:mt-28 lg:grid-cols-3">
          {footerGroups.map((group) => (
            <nav key={group.title} aria-label={group.title}>
              <h2 className={heading}>{group.title}</h2>
              <ul className="mt-5 space-y-1.5">
                {group.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className={link}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="col-span-2 lg:col-span-1">
            <h2 className={heading}>Get in touch</h2>
            <address className="mt-5 space-y-1.5 not-italic">
              <a href={telHref(site.phone.e164)} className={link}>
                {site.phone.display}
              </a>
              <br />
              <a
                href={whatsappHref(site.whatsapp.number, site.whatsapp.defaultMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className={link}
              >
                WhatsApp
              </a>
              <br />
              <a href={`mailto:${site.email}`} className={`${link} break-all`}>
                {site.email}
              </a>
              <p className="pt-2 text-sm leading-relaxed text-white/55">{addressOneLine}</p>
            </address>
            <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-1">
              {SOCIALS.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="me noopener noreferrer"
                    className="inline-flex min-h-7 items-center font-mono text-xs tracking-[0.1em] text-white/55 uppercase transition-colors hover:text-white"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Hairline + legal */}
        <div className="mt-20 flex flex-col gap-5 border-t border-white/15 pt-8 pb-32 sm:mt-24 md:flex-row md:items-center md:justify-between xl:pb-10">
          <div className="space-y-1.5">
            <p className="font-mono text-xs tracking-[0.08em] text-white/45 uppercase">
              © <CopyrightYear /> {site.name}. All rights reserved.
            </p>
            <p className="text-xs text-white/35">
              We never share your data. Enquiries are used only for admission counselling.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 min-[1400px]:pr-0 md:pr-20">
            {legalNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="inline-flex min-h-7 items-center font-mono text-xs tracking-[0.08em] text-white/45 uppercase transition-colors hover:text-white"
              >
                {item.label}
              </Link>
            ))}
            <HashLink
              href="#main"
              className="inline-flex min-h-7 items-center gap-2 font-mono text-xs tracking-[0.08em] text-white/45 uppercase transition-colors hover:text-white"
            >
              Back to top <span aria-hidden>↑</span>
            </HashLink>
          </div>
        </div>
      </div>
    </footer>
  );
}
