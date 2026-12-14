import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/content/site";

/**
 * The share card every page inherits — what WhatsApp, LinkedIn, Facebook and
 * X show when a Skyora link is pasted, and what the Organization JSON-LD
 * points to as its image. Brand ground, the crest, the name, and the two
 * schools with the city, so a shared link reads as "aviation and IT, Kochi".
 */
export const alt = `${site.name} — Aviation & IT Institute in Kochi, Kerala`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const crest = await readFile(join(process.cwd(), "public/brand/skyora-logo.png"));
  const crestSrc = `data:image/png;base64,${crest.toString("base64")}`;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "72px 80px",
        background:
          "radial-gradient(60% 70% at 15% 20%, rgba(255,181,71,0.22), transparent 70%), radial-gradient(55% 65% at 90% 85%, rgba(45,212,191,0.20), transparent 70%), #070B0F",
        color: "#F3ECE2",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={crestSrc} width={128} height={128} alt="" />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 52, fontWeight: 700, letterSpacing: -1 }}>Skyora</div>
          <div style={{ fontSize: 26, color: "#8B9AA6", letterSpacing: 6 }}>
            GROUP OF INSTITUTIONS
          </div>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 72, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2 }}>
          Aviation &amp; IT Institute
        </div>
        <div
          style={{
            fontSize: 72,
            fontWeight: 700,
            lineHeight: 1.05,
            letterSpacing: -2,
            color: "#FFB547",
          }}
        >
          in Kochi, Kerala
        </div>
        <div style={{ display: "flex", gap: 18, marginTop: 36, fontSize: 28 }}>
          <div
            style={{
              display: "flex",
              padding: "10px 22px",
              borderRadius: 999,
              border: "2px solid rgba(255,181,71,0.6)",
              color: "#FFD08A",
            }}
          >
            School of Aviation
          </div>
          <div
            style={{
              display: "flex",
              padding: "10px 22px",
              borderRadius: 999,
              border: "2px solid rgba(45,212,191,0.6)",
              color: "#7FF3E1",
            }}
          >
            School of Coding
          </div>
        </div>
      </div>
    </div>,
    size,
  );
}
