/**
 * Builds the site's logo files from the master artwork.
 *
 *   npm run brand:logo
 *   npm run brand:logo -- path/to/new-logo.png
 *
 * The master (assets/brand/skyora-logo-source.jpg) is gold on a white square.
 * The site is dark, so the white is removed: each pixel's opacity comes from
 * how far it is from white, then its colour is un-mixed from the white it was
 * blended with, so edges stay clean gold instead of carrying a pale fringe.
 *
 * Writes:
 *   public/brand/skyora-logo.png   transparent badge, 640px — header, footer, CTA
 *   app/icon.png                   transparent badge, 512px — browser tab icon
 *   app/apple-icon.png             badge on the site's dark ground, 180px
 */
import sharp from "sharp";
import path from "node:path";

const SOURCE = process.argv[2] ?? path.join(process.cwd(), "assets/brand/skyora-logo-source.jpg");

/** Distance-from-white below which a pixel is background, and above which it is fully opaque. */
const CLEAR = 14;
const SOLID = 70;

async function main() {
  const { data, info } = await sharp(SOURCE)
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const out = Buffer.alloc(info.width * info.height * 4);
  for (let i = 0; i < info.width * info.height; i += 1) {
    const r = data[i * 3]!;
    const g = data[i * 3 + 1]!;
    const b = data[i * 3 + 2]!;

    // Gold is far from white in the blue channel, so min(r,g,b) is a robust
    // "how much ink is here" measure; cream highlights still clear SOLID.
    const ink = 255 - Math.min(r, g, b);
    const t = Math.min(1, Math.max(0, (ink - CLEAR) / (SOLID - CLEAR)));
    const a = t * t * (3 - 2 * t);

    // Un-mix from white: observed = a·C + (1 − a)·255.
    const unmix = (v: number) =>
      a > 0.01 ? Math.round(Math.min(255, Math.max(0, (v - 255 * (1 - a)) / a))) : 0;

    out[i * 4] = unmix(r);
    out[i * 4 + 1] = unmix(g);
    out[i * 4 + 2] = unmix(b);
    out[i * 4 + 3] = Math.round(a * 255);
  }

  // Trim to the badge, then square it up with a little breathing room.
  const trimmed = await sharp(out, { raw: { width: info.width, height: info.height, channels: 4 } })
    .trim({ threshold: 1 })
    .png()
    .toBuffer({ resolveWithObject: true });
  const side = Math.max(trimmed.info.width, trimmed.info.height);
  const pad = Math.round(side * 0.02);
  const square = await sharp(trimmed.data)
    .extend({
      top: Math.floor((side - trimmed.info.height) / 2) + pad,
      bottom: Math.ceil((side - trimmed.info.height) / 2) + pad,
      left: Math.floor((side - trimmed.info.width) / 2) + pad,
      right: Math.ceil((side - trimmed.info.width) / 2) + pad,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    })
    .png()
    .toBuffer();

  await sharp(square)
    .resize(640, 640)
    .png({ palette: true, quality: 90, effort: 10, compressionLevel: 9 })
    .toFile("public/brand/skyora-logo.png");
  await sharp(square)
    .resize(512, 512)
    .png({ palette: true, quality: 90, effort: 10, compressionLevel: 9 })
    .toFile("app/icon.png");
  await sharp({ create: { width: 180, height: 180, channels: 4, background: "#070b0f" } })
    .composite([
      { input: await sharp(square).resize(156, 156).png().toBuffer(), left: 12, top: 12 },
    ])
    .png()
    .toFile("app/apple-icon.png");

  console.log("Wrote public/brand/skyora-logo.png, app/icon.png, app/apple-icon.png");
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
