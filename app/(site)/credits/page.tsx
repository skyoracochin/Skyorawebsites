import type { Metadata } from "next";
import { LegalPage } from "@/components/site/LegalPage";
import { aviationImages } from "@/content/site/aviationImages";
import { aboutImages } from "@/content/site/aboutImages";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildMetadata({
  seo: {
    title: "Photo Credits",
    description: "Credits for the photographs used on the Skyora Group of Institutions website.",
    noindex: true,
  },
  path: "/credits",
});

/**
 * Attribution for licensed photography.
 *
 * The /aviation and /about photographs are from Wikimedia Commons under
 * public-domain, CC0, CC BY and CC BY-SA licences. CC BY and CC BY-SA require a credit naming the
 * author, the licence and the source — this page, linked from the footer on
 * every page, is where that credit lives. Do not remove it while those photos
 * are in use.
 */
export default function CreditsRoute() {
  const groups = [
    {
      heading: "Aviation and About pages — aviation photography",
      // Photographs Skyora supplied carry no source and are not credited here.
      credits: Object.values(aviationImages).filter((c) => c.source),
    },
    {
      heading: "About page — technology photography",
      credits: Object.values(aboutImages).filter((c) => c.source),
    },
  ];

  return (
    <LegalPage
      title="Photo credits"
      lead="The photographs on our Aviation, course and About pages are used under the licences below. Thank you to the photographers."
      updated="November 2026"
    >
      {groups.map((g) => (
        <div key={g.heading}>
          <h2>{g.heading}</h2>
          <ul>
            {g.credits.map((c) => (
              <li key={c.src}>
                <a href={c.source} target="_blank" rel="noopener noreferrer">
                  {c.title.replace(/\.(jpe?g|png)$/i, "")}
                </a>{" "}
                by {c.author || "Unknown author"}, {c.license}, via Wikimedia Commons.
              </li>
            ))}
          </ul>
        </div>
      ))}
    </LegalPage>
  );
}
