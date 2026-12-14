import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { itPage } from "@/content/site";
import { ITManifesto } from "@/components/it/ITManifesto";
import { ITArchitecture } from "@/components/it/ITArchitecture";
import { ITProgrammes } from "@/components/it/ITProgrammes";
import { ITClose } from "@/components/it/ITClose";
import { buildMetadata } from "@/lib/seo/metadata";
import { JsonLd, breadcrumbJsonLd } from "@/lib/seo/jsonld";

export const metadata: Metadata = buildMetadata({ seo: itPage.seo, path: "/it" });

/**
 * /it — the IT & Software department as four scroll-driven scenes on one dark,
 * textured ground:
 *
 *   1. the statement, lit word by word        (ITManifesto)
 *   2. the department drawn as a system       (ITArchitecture)
 *   3. every programme, one panel at a time   (ITProgrammes)
 *   4. the call to action, into the footer    (ITClose)
 *
 * Every fact is read from the site's own records — `itPage` and `itCourses` —
 * through content/site/itStory.ts. Teal, the IT brand colour, is the only
 * accent, set once here for the shared story components.
 */

const TEAL = {
  "--color-story": "#0f766e",
  "--color-story-bright": "#2dd4bf",
} as CSSProperties;

export default function ITRoute() {
  return (
    <div style={TEAL} className="bg-ink">
      <JsonLd
        data={breadcrumbJsonLd([
          { label: "Home", href: "/" },
          { label: "IT & Software", href: "/it" },
        ])}
      />
      <ITManifesto />
      <ITArchitecture />
      <ITProgrammes />
      <ITClose />
    </div>
  );
}
