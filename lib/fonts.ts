import localFont from "next/font/local";
import { JetBrains_Mono } from "next/font/google";

/**
 * Clash Display — display face for the huge, tight headlines.
 * Satoshi — body copy.
 * Both are self-hosted variable woff2 from Fontshare under the ITF Free Font
 * Licence (see public/fonts/LICENSE-*.txt). The licence permits self-hosting
 * but forbids subsetting or format conversion, so the files are served as
 * shipped and `adjustFontFallback` is left to Next's defaults.
 */
export const clash = localFont({
  src: [
    { path: "../public/fonts/ClashDisplay-Variable.woff2", weight: "200 700", style: "normal" },
  ],
  variable: "--font-clash",
  display: "swap",
  preload: true,
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
});

export const satoshi = localFont({
  src: [{ path: "../public/fonts/Satoshi-Variable.woff2", weight: "300 900", style: "normal" }],
  variable: "--font-satoshi",
  display: "swap",
  preload: true,
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
});

/** JetBrains Mono for small labels, stats and the preloader readout. */
export const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const fontVariables = [clash.variable, satoshi.variable, jetbrains.variable].join(" ");
