import type { Metadata } from "next";
import { LegalPage } from "@/components/site/LegalPage";
import { site } from "@/content/site";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildMetadata({
  seo: {
    title: "Terms of Use",
    description:
      "The terms on which Skyora Group of Institutions provides this website and the information published on it.",
  },
  path: "/terms",
});

/**
 * TODO: have this reviewed by a lawyer before launch, and confirm the
 * registered entity name, the governing jurisdiction and the refund policy that
 * applies to enrolled students.
 */
export default function TermsRoute() {
  return (
    <LegalPage
      title="Terms of use"
      lead="The terms on which we provide this website and the information published on it."
      updated="November 2026"
    >
      <div>
        <h2>About these terms</h2>
        <p>
          This website is operated by {site.name}. By using it you accept these terms. If you do not
          accept them, please do not use the site.
        </p>
      </div>

      <div>
        <h2>Course information</h2>
        <p>
          Course content, durations, batch schedules and certifications are described as accurately
          as we can, but they may change — syllabi are updated to track what employers test for, and
          batch dates depend on enrolment. The details confirmed during your counselling session and
          in your admission paperwork are the ones that apply to you.
        </p>
      </div>

      <div>
        <h2>Placement support</h2>
        <p>
          Skyora runs a placement cell that prepares students, arranges mock interviews and
          schedules interviews with hiring partners. Placement support is a service we provide; it
          is not a guarantee of employment, and hiring decisions rest with the employer.
        </p>
      </div>

      <div>
        <h2>Fees and admission</h2>
        <p>
          Fees, instalment plans and seat availability are confirmed in writing during admission.
        </p>
        <p>TODO: state the refund and withdrawal policy here once confirmed.</p>
      </div>

      <div>
        <h2>Enquiries you send us</h2>
        <p>
          Please give accurate details when you enquire or apply — we use them to call you back and
          to process an admission. Do not submit anyone else&rsquo;s personal information without
          their knowledge.
        </p>
      </div>

      <div>
        <h2>Our content</h2>
        <p>
          The text, design, logo and course material on this site belong to {site.name}. You are
          welcome to read and share links to it; please do not republish it as your own.
        </p>
      </div>

      <div>
        <h2>Third-party names</h2>
        <p>
          Airline, employer and certification body names are used to describe the industry we train
          for and the bodies that certify our programmes. Those names remain the property of their
          respective owners.
        </p>
      </div>

      <div>
        <h2>Contact</h2>
        <p>
          Questions about these terms: <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
      </div>
    </LegalPage>
  );
}
