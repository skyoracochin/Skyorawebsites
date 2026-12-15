import type { Metadata } from "next";
import Image from "next/image";
import {
  EditorialHero,
  EditorialPage,
  edKicker,
  edPx,
  edRule,
  pad,
} from "@/components/site/Editorial";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildMetadata({
  seo: {
    title: "Privacy Policy, Rules & Regulations",
    description:
      "The Skyora Student Handbook: privacy policy, code of conduct, campus rules, fees and refunds, assessments, grievance procedure and student declaration.",
  },
  path: "/privacy",
});

/** The handbook itself, as supplied by Skyora. Replace the file to update it. */
const PDF = "/documents/skyora-student-handbook-privacy-policy.pdf";

/** The handbook's own contents page, so the page is readable before the PDF opens. */
const sections = [
  "Student Code of Conduct",
  "Student Privacy Policy",
  "Anti-Ragging, Harassment and Safety",
  "Common Campus Rules",
  "Skyora School of Aviation",
  "Skyora School of AI & Coding",
  "Fees, Payments and Refunds",
  "Assessments and Certification",
  "Student Grievance and Disciplinary Procedure",
  "Parent and Guardian Communication",
  "Policy Amendments",
  "Student Declaration and Undertaking",
];

const pill =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-[0.9375rem] font-medium transition-colors duration-300 focus-visible:ring-4 focus-visible:ring-amber-400/40 focus-visible:outline-none";

/**
 * /privacy — the Skyora Student Handbook (Privacy Policy, Rules &
 * Regulations) as a PDF. Mouse/trackpad devices get the document embedded
 * straight under the title; touch devices get a full-width open button and
 * the contents, because mobile browsers render only the first page of an
 * embedded PDF, or none.
 */
export default function PrivacyRoute() {
  return (
    <EditorialPage>
      <EditorialHero
        id="privacy-title"
        kicker="Student Handbook"
        meta="PDF · 16 pages"
        title="Privacy policy"
        statement="Privacy Policy, Rules & Regulations."
        aside={
          <div className="flex flex-wrap gap-3 md:justify-self-end">
            <a
              href={PDF}
              target="_blank"
              rel="noopener"
              className={`${pill} bg-[#171717] text-white hover:bg-black`}
            >
              Open PDF <span aria-hidden>↗</span>
            </a>
            <a
              href={PDF}
              download
              className={`${pill} border border-[#171717]/25 text-[#171717] hover:border-[#171717]`}
            >
              Download <span aria-hidden>↓</span>
            </a>
          </div>
        }
      />

      {/* Mouse and trackpad devices: the document itself, right under the title,
          sized to one screen so a full page width reads without page scrolling. */}
      <section
        id="handbook"
        aria-label="Student Handbook (PDF)"
        className={`${edPx} -mt-6 hidden scroll-mt-24 pb-16 sm:-mt-12 sm:pb-24 pointer-fine:block`}
      >
        <div className={`relative overflow-hidden rounded-2xl border ${edRule} bg-white`}>
          {/* The Skyora crest, floating over the page's empty left margin, just
              under the viewer toolbar. Clicks pass through to the PDF. */}
          <Image
            src="/brand/skyora-logo.png"
            alt=""
            aria-hidden
            width={640}
            height={640}
            sizes="96px"
            className="pointer-events-none absolute top-[4.75rem] left-5 z-10 h-16 w-16 drop-shadow-[0_6px_14px_rgba(0,0,0,0.28)] xl:left-7 xl:h-20 xl:w-20"
          />
          <object
            data={`${PDF}#view=FitH&navpanes=0`}
            type="application/pdf"
            aria-label="Skyora Student Handbook — Privacy Policy, Rules & Regulations (PDF)"
            className="block h-[calc(100svh-6.5rem)] min-h-[32rem] w-full"
          >
            <p className="p-8">
              Your browser can&rsquo;t show the PDF here.{" "}
              <a href={PDF} target="_blank" rel="noopener" className="underline">
                Open the handbook
              </a>{" "}
              instead.
            </p>
          </object>
        </div>
      </section>

      {/* Touch devices (phones and tablets): an embedded PDF shows only its first
          page or cannot scroll there, so give the contents and open it in full. */}
      <section
        aria-labelledby="contents-title"
        className={`${edPx} -mt-6 pb-16 sm:-mt-12 sm:pb-24 pointer-fine:hidden`}
      >
        <a
          href={PDF}
          target="_blank"
          rel="noopener"
          className={`${pill} w-full bg-[#171717] text-white hover:bg-black`}
        >
          Read the full handbook (PDF) <span aria-hidden>↗</span>
        </a>
        <p id="contents-title" className={`${edKicker} mt-12`}>
          Contents
        </p>
        <ol className={`mt-6 grid grid-cols-1 border-t ${edRule} sm:grid-cols-2 sm:gap-x-12`}>
          {sections.map((title, i) => (
            <li key={title} className={`flex gap-5 border-b ${edRule} py-4`}>
              <span className="font-mono text-sm text-[#777777]">{pad(i + 1)}</span>
              <span className="leading-snug">{title}</span>
            </li>
          ))}
        </ol>
      </section>
    </EditorialPage>
  );
}
