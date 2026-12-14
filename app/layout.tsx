import type { Metadata, Viewport } from "next";
import { fontVariables } from "@/lib/fonts";
import { site } from "@/content/site";
import { absoluteUrl } from "@/lib/utils";
import { Grain, Vignette } from "@/components/fx/Grain";
import "./globals.css";

/**
 * Root layout and the metadata every route inherits: title template, the
 * site-wide description, locale and language alternates, local-search geo tags
 * for Kochi, search-console verification, and robots directives that allow
 * large image previews and full snippets (which AI overviews quote from).
 *
 * Verification codes come from the environment so they never live in the repo:
 * GOOGLE_SITE_VERIFICATION and BING_SITE_VERIFICATION.
 */
export const metadata: Metadata = {
  metadataBase: new URL(absoluteUrl("/")),
  title: {
    default: `${site.name} — Aviation & IT Institute in Kochi, Kerala`,
    template: `%s | ${site.shortName}`,
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: absoluteUrl("/") }],
  creator: site.name,
  publisher: site.name,
  category: "education",
  alternates: { canonical: "/", languages: { "en-IN": "/", "x-default": "/" } },
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image" },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  formatDetection: { telephone: true, email: true, address: true },
  verification: {
    ...(process.env.GOOGLE_SITE_VERIFICATION
      ? { google: process.env.GOOGLE_SITE_VERIFICATION }
      : {}),
    ...(process.env.BING_SITE_VERIFICATION
      ? { other: { "msvalidate.01": process.env.BING_SITE_VERIFICATION } }
      : {}),
  },
  // Local-search geo tags. ICBM / geo.position are added once the centre's
  // coordinates are confirmed (site.geo, content/TODO.md).
  other: {
    "geo.region": "IN-KL",
    "geo.placename": "Kochi, Kerala, India",
    ...(site.geo.latitude !== null && site.geo.longitude !== null
      ? {
          "geo.position": `${site.geo.latitude};${site.geo.longitude}`,
          ICBM: `${site.geo.latitude}, ${site.geo.longitude}`,
        }
      : {}),
  },
};

export const viewport: Viewport = {
  themeColor: "#070B0F",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${fontVariables} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <a
          href="#main"
          className="focus-visible:text-void sr-only focus-visible:not-sr-only focus-visible:fixed focus-visible:top-4 focus-visible:left-4 focus-visible:z-70 focus-visible:rounded-full focus-visible:bg-amber-400 focus-visible:px-5 focus-visible:py-2.5 focus-visible:text-sm focus-visible:font-medium"
        >
          Skip to content
        </a>
        <Vignette />
        <Grain />
        {children}
      </body>
    </html>
  );
}
