/**
 * Builds the two school logos from their master artwork.
 *
 *   npm run brand:schools
 *
 * Masters (assets/brand/):
 *   school-of-coding-source.jpg    green S mark + "SKYORA · The School of Coding"
 *   school-of-aviation-source.jpg  navy aircraft in a gold ring + "SKYORA · School of Aviation"
 *
 * Both sit on an off-white ground. The ground colour is sampled from the
 * corners; each pixel's opacity comes from how far it is from that ground, and
 * its colour is un-mixed from it, so edges stay clean instead of carrying a
 * pale fringe.
 *
 * The emblem and the wordmark are found automatically — the first empty band
 * of rows below the artwork — so each school gets:
 *
 *   public/brand/<school>.png         full lockup, for light grounds
 *   public/brand/<school>-light.png   full lockup recoloured for dark grounds
 *   public/brand/<school>-mark.png    emblem only, square, for light grounds
 *   public/brand/<school>-mark-light.png  emblem only, for dark grounds
 */
import sharp from "sharp";
import path from "node:path";

const SCHOOLS = ["school-of-coding", "school-of-aviation"] as const;

/** Distance from the ground below which a pixel is background, above which fully opaque. */
const CLEAR = 10;
const SOLID = 60;
/** Paper white used for the dark-ground variants (matches --color-paper). */
const PAPER = [242, 238, 230];

type Raw = { data: Buffer; width: number; height: number };

async function cutOut(file: string): Promise<Raw> {
  const { data, info } = await sharp(file)
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const { width, height } = info;

  // Ground colour: median of the four corner patches.
  const samples: number[][] = [];
  const corners: [number, number][] = [
    [4, 4],
    [width - 12, 4],
    [4, height - 12],
    [width - 12, height - 12],
  ];
  for (const [cx, cy] of corners) {
    for (let y = cy; y < cy + 8; y++)
      for (let x = cx; x < cx + 8; x++) {
        const i = (y * width + x) * 3;
        samples.push([data[i]!, data[i + 1]!, data[i + 2]!]);
      }
  }
  const ground = [0, 1, 2].map((c) => {
    const v = samples.map((s) => s[c]!).sort((a, b) => a - b);
    return v[Math.floor(v.length / 2)]!;
  });

  const out = Buffer.alloc(width * height * 4);
  for (let i = 0; i < width * height; i++) {
    const px = [data[i * 3]!, data[i * 3 + 1]!, data[i * 3 + 2]!];
    const ink = Math.max(...px.map((v, c) => ground[c]! - v), 0);
    const t = Math.min(1, Math.max(0, (ink - CLEAR) / (SOLID - CLEAR)));
    const a = t * t * (3 - 2 * t);
    for (let c = 0; c < 3; c++) {
      out[i * 4 + c] =
        a > 0.01 ? Math.round(Math.min(255, Math.max(0, (px[c]! - ground[c]! * (1 - a)) / a))) : 0;
    }
    out[i * 4 + 3] = Math.round(a * 255);
  }
  return { data: out, width, height };
}

/** Rows that contain any visible ink. */
function inkRows({ data, width, height }: Raw) {
  return Array.from({ length: height }, (_, y) => {
    let n = 0;
    for (let x = 0; x < width; x++) if (data[(y * width + x) * 4 + 3]! > 40) n++;
    return n > 2;
  });
}

/**
 * Where the emblem ends: the first clear band of empty rows (at least 2% of the
 * height) below the top of the artwork. The wordmark lines below have their
 * own gaps, so the first one — not the widest — is the emblem's edge.
 */
function emblemBottom(raw: Raw) {
  const rows = inkRows(raw);
  const minGap = Math.round(raw.height * 0.02);
  let run = 0;
  for (let y = rows.indexOf(true); y < rows.length; y++) {
    if (!rows[y]) {
      if (++run >= minGap) return y - run + 1;
    } else run = 0;
  }
  return raw.height;
}

/**
 * The dark-ground variant. Navy (blue-dominant) ink becomes paper white;
 * every other colour keeps its hue and is lifted until it reads on black —
 * the coding mark's greens stay green, the aviation gold stays gold.
 */
function lighten(raw: Raw): Raw {
  const data = Buffer.from(raw.data);
  for (let i = 0; i < raw.width * raw.height; i++) {
    const [r, g, b] = [data[i * 4]!, data[i * 4 + 1]!, data[i * 4 + 2]!];
    if (b > r + 20 && b > g + 10) {
      for (let c = 0; c < 3; c++) data[i * 4 + c] = PAPER[c]!;
      continue;
    }
    const lum = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
    const k = lum > 0 ? Math.max(1, 0.55 / lum) : 1;
    data[i * 4] = Math.min(255, Math.round(r * k));
    data[i * 4 + 1] = Math.min(255, Math.round(g * k));
    data[i * 4 + 2] = Math.min(255, Math.round(b * k));
  }
  return { ...raw, data };
}

async function write(
  raw: Raw,
  top: number,
  bottom: number,
  file: string,
  square: boolean,
  size: number,
) {
  const region = await sharp(raw.data, {
    raw: { width: raw.width, height: raw.height, channels: 4 },
  })
    .extract({ left: 0, top, width: raw.width, height: bottom - top })
    .png()
    .toBuffer();
  const trimmed = await sharp(region)
    .trim({ threshold: 1 })
    .png()
    .toBuffer({ resolveWithObject: true });
  let img = sharp(trimmed.data);
  if (square) {
    const side = Math.max(trimmed.info.width, trimmed.info.height);
    img = sharp(
      await img
        .extend({
          top: Math.floor((side - trimmed.info.height) / 2),
          bottom: Math.ceil((side - trimmed.info.height) / 2),
          left: Math.floor((side - trimmed.info.width) / 2),
          right: Math.ceil((side - trimmed.info.width) / 2),
          background: { r: 0, g: 0, b: 0, alpha: 0 },
        })
        .png()
        .toBuffer(),
    ).resize(size, size);
  } else {
    img = img.resize({ width: size, withoutEnlargement: true });
  }
  const info = await img.png({ compressionLevel: 9, effort: 10 }).toFile(file);
  return `${path.basename(file)} ${info.width}×${info.height} ${Math.round(info.size / 1024)} KB`;
}

async function main() {
  for (const school of SCHOOLS) {
    const raw = await cutOut(`assets/brand/${school}-source.jpg`);
    const light = lighten(raw);
    const split = emblemBottom(raw);
    const done = [
      await write(raw, 0, raw.height, `public/brand/${school}.png`, false, 900),
      await write(light, 0, raw.height, `public/brand/${school}-light.png`, false, 900),
      await write(raw, 0, split, `public/brand/${school}-mark.png`, true, 512),
      await write(light, 0, split, `public/brand/${school}-mark-light.png`, true, 512),
    ];
    console.log(`${school}: emblem ends at row ${split} of ${raw.height}\n  ${done.join("\n  ")}`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
