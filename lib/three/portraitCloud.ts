import { makeRandom } from "./noise";

/**
 * Image-driven particle portrait.
 *
 * The face is not modelled — it is sampled. Every particle takes its position
 * and colour from a pixel of `public/hero/portrait.webp`, so the detail a
 * procedural head can never have (eyelids, lip edges, the highlight down the
 * nose) comes straight from the image.
 *
 * Depth comes from brightness: a blurred luminance map is treated as a relief,
 * so the lit planes of the face — brow, nose, cheekbones, lips — sit forward of
 * the darker ones. That is what lets the portrait parallax and turn toward the
 * cursor as a 3D object rather than sliding about as a flat sticker.
 *
 * How the reference look is achieved: dots of near-constant brightness whose
 * *density* follows the image. Bright planes (brow, nose, lips) are crowded
 * with dots; shadows (eye sockets, under the nose, the jaw line) are sparse,
 * so the dark gaps between dots survive and the face reads crisp.
 *
 * Two approaches that do not work, for whoever touches this next:
 *  - one particle per pixel on a grid aliases against the screen's pixel grid
 *    (moiré contour stripes);
 *  - dense particles larger than a pixel overlap, fill the gaps in, and the
 *    additive glow flattens the face into a uniform haze.
 *
 * Runs once in the browser after first paint; a few tens of milliseconds.
 */

export type PortraitCloud = {
  /** xyz, height-normalised: y spans -0.5…0.5, x keeps the image aspect. */
  positions: Float32Array;
  /** Linear rgb 0…1 taken from the source pixel. */
  colors: Float32Array;
  randoms: Float32Array;
  sizes: Float32Array;
  /** Unit vector per particle, used for scroll dissolve and scatter direction. */
  directions: Float32Array;
  count: number;
  /** Width / height of the source image, for framing. */
  aspect: number;
  /** Source height in pixels, so point size can be locked to one source pixel. */
  sourceHeight: number;
};

/** Below this luminance a pixel is background, not particle. */
const FLOOR = 0.07;
/** >1 concentrates dots on the lit planes and thins the shadows. */
const WEIGHT_GAMMA = 1.8;
/**
 * Depth range, in units of image height. Kept shallow on purpose: under
 * perspective, forward particles scale up relative to the ones behind, and a
 * deep relief shifts bright features off the darker skin around them — which
 * reads as blur. This is enough for parallax without smearing the face.
 */
const DEPTH = 0.05;
/** Fraction of particles thrown outward as dispersed dust around the edges. */
const HALO_FRACTION = 0.045;

async function loadPixels(url: string) {
  const image = new Image();
  image.decoding = "async";
  image.src = url;
  await image.decode();

  const canvas = document.createElement("canvas");
  canvas.width = image.naturalWidth;
  canvas.height = image.naturalHeight;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) throw new Error("2D canvas unavailable");
  ctx.drawImage(image, 0, 0);

  return ctx.getImageData(0, 0, canvas.width, canvas.height);
}

/** Separable box blur, run twice — close enough to gaussian for a relief map. */
function blur(src: Float32Array, w: number, h: number, radius: number) {
  const tmp = new Float32Array(src.length);
  let out = new Float32Array(src);

  for (let pass = 0; pass < 2; pass += 1) {
    // Horizontal.
    for (let y = 0; y < h; y += 1) {
      let acc = 0;
      for (let x = -radius; x <= radius; x += 1)
        acc += out[y * w + Math.min(w - 1, Math.max(0, x))]!;
      for (let x = 0; x < w; x += 1) {
        tmp[y * w + x] = acc / (radius * 2 + 1);
        const add = Math.min(w - 1, x + radius + 1);
        const sub = Math.max(0, x - radius);
        acc += out[y * w + add]! - out[y * w + sub]!;
      }
    }
    // Vertical.
    const next = new Float32Array(src.length);
    for (let x = 0; x < w; x += 1) {
      let acc = 0;
      for (let y = -radius; y <= radius; y += 1)
        acc += tmp[Math.min(h - 1, Math.max(0, y)) * w + x]!;
      for (let y = 0; y < h; y += 1) {
        next[y * w + x] = acc / (radius * 2 + 1);
        const add = Math.min(h - 1, y + radius + 1);
        const sub = Math.max(0, y - radius);
        acc += tmp[add * w + x]! - tmp[sub * w + x]!;
      }
    }
    out = next;
  }

  return out;
}

export async function samplePortrait(
  url: string,
  budget: number,
  seed = 31,
): Promise<PortraitCloud> {
  const { data, width: w, height: h } = await loadPixels(url);
  const rand = makeRandom(seed);

  // Luminance, and the cumulative weight table: denser where brighter.
  const lum = new Float32Array(w * h);
  const cdf = new Float64Array(w * h);
  let total = 0;
  for (let i = 0; i < w * h; i += 1) {
    const l = Math.max(data[i * 4]!, data[i * 4 + 1]!, data[i * 4 + 2]!) / 255;
    lum[i] = l;
    total += l > FLOOR ? l ** WEIGHT_GAMMA : 0;
    cdf[i] = total;
  }

  // Relief: wide blur so depth follows the planes of the face, not each speck.
  const relief = blur(lum, w, h, Math.round(h * 0.022));
  let reliefMax = 0;
  for (let i = 0; i < relief.length; i += 1) if (relief[i]! > reliefMax) reliefMax = relief[i]!;

  const haloCount = Math.floor(budget * HALO_FRACTION);
  const kept: number[] = [];
  for (let n = 0; n < budget - haloCount; n += 1) {
    const target = rand() * total;
    let lo = 0;
    let hi = cdf.length - 1;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (cdf[mid]! < target) lo = mid + 1;
      else hi = mid;
    }
    kept.push(lo);
  }

  const count = kept.length + haloCount;
  const aspect = w / h;
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const randoms = new Float32Array(count);
  const sizes = new Float32Array(count);
  const directions = new Float32Array(count * 3);

  for (let n = 0; n < count; n += 1) {
    const isHalo = n >= kept.length;
    // Halo particles reuse a random face pixel and are then thrown outward.
    const pixel = isHalo ? kept[Math.floor(rand() * kept.length)]! : kept[n]!;

    const px = pixel % w;
    const py = Math.floor(pixel / w);

    // Sub-pixel jitter: breaks any grid, so nothing aliases into moiré.
    let x = ((px + rand()) / w - 0.5) * aspect;
    let y = 0.5 - (py + rand()) / h;
    let z = (relief[pixel]! / (reliefMax || 1) - 0.45) * DEPTH;

    // Random unit direction, used for scatter and dissolve.
    const theta = rand() * Math.PI * 2;
    const u = rand() * 2 - 1;
    const s = Math.sqrt(1 - u * u);
    const dx = s * Math.cos(theta);
    const dy = u;
    const dz = s * Math.sin(theta);

    let brightness = 1;
    if (isHalo) {
      // Loose dust thrown out from the silhouette — the dispersed edge the
      // reference has on its left and crown.
      const reach = 0.02 + rand() ** 2 * 0.2;
      x += (dx - 0.55) * reach;
      y += Math.abs(dy) * reach * 0.6;
      z += dz * reach * 0.5;
      brightness = 0.5;
    }

    positions[n * 3] = x;
    positions[n * 3 + 1] = y;
    positions[n * 3 + 2] = z;

    // The dot takes the pixel's hue at near-full brightness — density, not
    // dimness, carries the tone — with a little of the original value kept
    // so the brightest highlights still read brightest.
    const pr = data[pixel * 4]! / 255;
    const pg = data[pixel * 4 + 1]! / 255;
    const pb = data[pixel * 4 + 2]! / 255;
    const peak = Math.max(pr, pg, pb, 1e-3);
    const value = (0.62 + 0.38 * lum[pixel]!) * brightness;
    colors[n * 3] = (pr / peak) * value;
    colors[n * 3 + 1] = (pg / peak) * value;
    colors[n * 3 + 2] = (pb / peak) * value;

    directions[n * 3] = dx;
    directions[n * 3 + 1] = dy;
    directions[n * 3 + 2] = dz;

    const r = rand();
    randoms[n] = r;
    // One source pixel wide, with the occasional slightly larger sparkle.
    sizes[n] = r > 0.993 ? 1.7 : 1;
  }

  return { positions, colors, randoms, sizes, directions, count, aspect, sourceHeight: h };
}
