import type { Metadata } from "next";
import { LegalPage } from "@/components/site/LegalPage";
import { addressOneLine, site } from "@/content/site";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildMetadata({
  seo: {
    title: "Privacy Policy",
    description:
      "How Skyora Group of Institutions collects, uses and protects the personal information you share through enquiries and applications.",
  },
  path: "/privacy",
});

/**
 * TODO: have this reviewed by a lawyer before launch, and fill in the
 * registered entity name, the grievance officer's contact and the data
 * retention periods. Everything below describes what the site actually does
 * today — nothing is claimed that the build does not implement.
 */
export default function PrivacyRoute() {
  return (
    <LegalPage
      title="Privacy policy"
      lead="What we collect when you enquire, why we collect it, and what we do not do with it."
      updated="November 2026"
    >
      <div>
        <h2>Who we are</h2>
        <p>
          {site.name} operates this website and runs aviation and IT training from {addressOneLine}.
          You can reach us at <a href={`mailto:${site.email}`}>{site.email}</a> or{" "}
          {site.phone.display}.
        </p>
      </div>

      <div>
        <h2>What we collect</h2>
        <p>We only collect what an admissions counsellor needs in order to help you:</p>
        <ul>
          <li>Your name, phone number and email address, when you send an enquiry or apply.</li>
          <li>
            Which track you are interested in, your preferred callback time, and anything you choose
            to write in the message field.
          </li>
          <li>
            For enrolled students, the education history and documents required to process an
            admission.
          </li>
          <li>
            Basic, anonymous usage information — which pages are visited and which links are clicked
            — so we can tell which parts of the site are useful.
          </li>
        </ul>
        <p>
          We do not collect payment card details through this website, and we never ask for
          passwords or financial information in an enquiry form.
        </p>
      </div>

      <div>
        <h2>Why we use it</h2>
        <ul>
          <li>To call or message you back about the course you asked about.</li>
          <li>To process an application and, if you enrol, to administer your admission.</li>
          <li>To improve the website.</li>
        </ul>
        <p>
          We do not sell your information, and we do not share it with other institutes, agents or
          advertisers.
        </p>
      </div>

      <div>
        <h2>WhatsApp and phone</h2>
        <p>
          If you contact us through WhatsApp, your message is also handled under WhatsApp&rsquo;s
          own privacy terms. Starting a WhatsApp conversation from this site shares your phone
          number with us, which is how we reply.
        </p>
      </div>

      <div>
        <h2>How long we keep it</h2>
        <p>
          Enquiries are kept for as long as we are actively counselling you, and student records for
          as long as we are required to retain them for academic and certification purposes.
        </p>
        <p>
          TODO: confirm the exact retention periods Skyora applies, so this section can state them
          precisely.
        </p>
      </div>

      <div>
        <h2>Your choices</h2>
        <p>
          You can ask us to stop contacting you, to correct your details, or to delete your enquiry,
          at any time. Write to <a href={`mailto:${site.email}`}>{site.email}</a> and we will act on
          it.
        </p>
      </div>

      <div>
        <h2>Cookies and analytics</h2>
        <p>
          The website measures traffic without cookies by default. If we later enable Google
          Analytics, a cookie notice will appear before any analytics cookie is set.
        </p>
      </div>

      <div>
        <h2>Changes</h2>
        <p>If this policy changes, the date at the top of this page changes with it.</p>
      </div>
    </LegalPage>
  );
}
