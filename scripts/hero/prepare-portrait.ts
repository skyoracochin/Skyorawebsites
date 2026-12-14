/**
 * Builds the particle portrait's source image.
 *
 *   npm run hero:portrait
 *   npm run hero:portrait -- path/to/clean-face.png   # swap in a better source
 *
 * The hero's particle face is driven by an image, not geometry: every particle
 * takes its position and colour from a pixel. This script turns the source into
 * that image — face only, on pure black — so the client can sample it directly.
 *
 * The default source is the design mockup, which has website UI drawn over the
 * face. That UI is removed two ways:
 *   1. rectangles over the known overlays (navbar, taglines, stat, scroll button)
 *   2. a colour key: the face is saturated blue → magenta, while the UI is white,
 *      grey or orange. Anything dark, unsaturated or orange is dropped.
 *
 * Pass any other image (a clean export of a face with no UI drawn over it) and
 * it is used whole; the colour key alone handles the background.
 */
import sharp from "sharp";
import path from "node:path";

type Preset = {
  /** Region of the source holding the face. */
  crop: { left: number; top: number; width: number; height: number };
  /** UI overlays to blank out, in source-image coordinates. */
  masks: [x0: number, y0: number, x1: number, y1: number][];
  /** Background colour of the source, subtracted so faint specks fall to black. */
  ground: [number, number, number];
};

/**
 * Known sources. `portrait-face.png` is the sharper close crop of the mockup's
 * face (600×672) and is the default; `portrait-source.png` is the full mockup.
 */
const PRESETS: Record<string, Preset> = {
  "portrait-face.png": {
    crop: { left: 0, top: 36, width: 600, height: 606 },
    masks: [
      [0, 0, 600, 44], // navbar band
      [540, 0, 600, 50], // "Book Free Call" edge
      [548, 90, 600, 132], // "SKY / LEA" signature edge
      [0, 214, 150, 290], // "GHT" of the headline
      [0, 280, 105, 362], // "RA" of the headline
      [0, 372, 34, 430], // description edge
      [0, 640, 600, 672], // screenshot's bottom bar
    ],
    ground: [2, 15, 48],
  },
  "portrait-source.png": {
    crop: { left: 560, top: 60, width: 560, height: 607 },
    masks: [
      [0, 0, 1171, 66],
      [1010, 100, 1171, 155],
      [1060, 355, 1171, 420],
      [1090, 585, 1171, 650],
      [0, 0, 592, 667],
    ],
    ground: [0, 12, 38],
  },
};

const SOURCE = process.argv[2] ?? path.join(process.cwd(), "assets/hero/portrait-face.png");
const OUT = path.join(process.cwd(), "public/hero/portrait.webp");

const preset: Preset = PRESETS[path.basename(SOURCE)] ?? {
  // An unknown source is assumed to be a clean export: whole image, no overlays.
  crop: { left: 0, top: 0, width: 1e6, height: 1e6 },
  masks: [],
  ground: [0, 0, 0],
};
const CROP = preset.crop;
const MASKS = preset.masks;

/** Feather width, in source pixels, around each mask. */
const FEATHER = 40;

/**
 * 0 inside a mask, rising to 1 over FEATHER pixels outside it. A hard cut
 * leaves blocky stair-step edges in the dispersed dust around the head; a
 * feathered one fades out like the rest of the silhouette.
 */
function maskFade(x: number, y: number): number {
  let fade = 1;
  for (const [x0, y0, x1, y1] of MASKS) {
    const dx = Math.max(x0 - x, 0, x - (x1 - 1));
    const dy = Math.max(y0 - y, 0, y - (y1 - 1));
    const d = Math.hypot(dx, dy);
    if (d === 0) return 0;
    if (d < FEATHER) {
      const t = d / FEATHER;
      fade = Math.min(fade, t * t * (3 - 2 * t));
    }
  }
  return fade;
}

async function main() {
  const { data, info } = await sharp(SOURCE)
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const crop = {
    left: Math.min(CROP.left, info.width - 1),
    top: Math.min(CROP.top, info.height - 1),
    width: Math.min(CROP.width, info.width - CROP.left),
    height: Math.min(CROP.height, info.height - CROP.top),
  };

  const out = Buffer.alloc(crop.width * crop.height * 3);
  let kept = 0;

  for (let y = 0; y < crop.height; y += 1) {
    for (let x = 0; x < crop.width; x += 1) {
      const sx = x + crop.left;
      const sy = y + crop.top;
      const fade = maskFade(sx, sy);
      if (fade === 0) continue;

      const i = (sy * info.width + sx) * 3;
      const r = data[i]!;
      const g = data[i + 1]!;
      const b = data[i + 2]!;

      const max = Math.max(r, g, b);
      const min = Math.min(r, g, b);

      // Dark background, or unsaturated UI (white text, grey grid lines).
      if (max < 55 || max - min < 45) continue;
      // Orange UI (buttons, the stat number, the active nav underline).
      if (g > b && r > b) continue;

      // Subtract the navy ground so faint particles fade to true black rather
      // than leaving a blue haze the sampler would read as signal.
      const o = (y * crop.width + x) * 3;
      out[o] = Math.max(0, r - preset.ground[0]) * fade;
      out[o + 1] = Math.max(0, g - preset.ground[1]) * fade;
      out[o + 2] = Math.max(0, b - preset.ground[2]) * fade;
      kept += 1;
    }
  }

  // Remove the mockup's grid hairlines and crosshairs. A hairline pixel is lit
  // while both neighbours across the line are dark; the particle specks are
  // at least two pixels across, so they always have a lit neighbour.
  const W = crop.width;
  const H = crop.height;
  const lit = (x: number, y: number) => {
    if (x < 0 || y < 0 || x >= W || y >= H) return false;
    const o = (y * W + x) * 3;
    return Math.max(out[o]!, out[o + 1]!, out[o + 2]!) > 18;
  };
  const kill: number[] = [];
  for (let y = 0; y < H; y += 1) {
    for (let x = 0; x < W; x += 1) {
      if (!lit(x, y)) continue;
      const horizontalLine =
        !lit(x, y - 1) &&
        !lit(x, y + 1) &&
        lit(x - 1, y) &&
        lit(x + 1, y) &&
        lit(x - 2, y) &&
        lit(x + 2, y);
      const verticalLine =
        !lit(x - 1, y) &&
        !lit(x + 1, y) &&
        lit(x, y - 1) &&
        lit(x, y + 1) &&
        lit(x, y - 2) &&
        lit(x, y + 2);
      if (horizontalLine || verticalLine) kill.push(y * W + x);
    }
  }
  for (const i of kill) out.fill(0, i * 3, i * 3 + 3);
  console.log(`Removed ${kill.length} hairline pixels`);

  await sharp(out, { raw: { width: crop.width, height: crop.height, channels: 3 } })
    .webp({ quality: 92, effort: 6 })
    .toFile(OUT);

  console.log(
    `Wrote ${path.relative(process.cwd(), OUT)} — ${crop.width}×${crop.height}, ${kept.toLocaleString()} particle pixels`,
  );
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
