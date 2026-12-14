/**
 * Perlin 3D noise, CPU side.
 *
 * Used to fold the brain surface into gyri and to steer the filament curves.
 * The GPU does its own cheap wobble in the shader; this is only for geometry
 * built once at mount, so clarity beats micro-optimisation.
 *
 * Seeded and deterministic: the same seed always produces the same brain, which
 * matters because a hero that re-shuffles on every navigation reads as a glitch.
 */

const PERM = new Uint8Array(512);

/** Typed-array reads, narrowed past noUncheckedIndexedAccess. */
const at = (a: Uint8Array, i: number) => a[i] as number;

function seedPermutation(seed: number) {
  const p = new Uint8Array(256);
  for (let i = 0; i < 256; i += 1) p[i] = i;

  // Mulberry-ish LCG — we only need repeatable shuffling, not statistical rigour.
  let s = seed >>> 0;
  const rand = () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };

  for (let i = 255; i > 0; i -= 1) {
    const j = Math.floor(rand() * (i + 1));
    const tmp = at(p, i);
    p[i] = at(p, j);
    p[j] = tmp;
  }
  for (let i = 0; i < 512; i += 1) PERM[i] = at(p, i & 255);
}

seedPermutation(1618);

const fade = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);
const lerp = (a: number, b: number, t: number) => a + t * (b - a);

function grad(hash: number, x: number, y: number, z: number) {
  const h = hash & 15;
  const u = h < 8 ? x : y;
  const v = h < 4 ? y : h === 12 || h === 14 ? x : z;
  return ((h & 1) === 0 ? u : -u) + ((h & 2) === 0 ? v : -v);
}

/** Classic improved Perlin noise, roughly in [-1, 1]. */
export function perlin3(x: number, y: number, z: number): number {
  const xi = Math.floor(x) & 255;
  const yi = Math.floor(y) & 255;
  const zi = Math.floor(z) & 255;

  const xf = x - Math.floor(x);
  const yf = y - Math.floor(y);
  const zf = z - Math.floor(z);

  const u = fade(xf);
  const v = fade(yf);
  const w = fade(zf);

  const a = at(PERM, xi) + yi;
  const aa = at(PERM, a) + zi;
  const ab = at(PERM, a + 1) + zi;
  const b = at(PERM, xi + 1) + yi;
  const ba = at(PERM, b) + zi;
  const bb = at(PERM, b + 1) + zi;

  return lerp(
    lerp(
      lerp(grad(at(PERM, aa), xf, yf, zf), grad(at(PERM, ba), xf - 1, yf, zf), u),
      lerp(grad(at(PERM, ab), xf, yf - 1, zf), grad(at(PERM, bb), xf - 1, yf - 1, zf), u),
      v,
    ),
    lerp(
      lerp(grad(at(PERM, aa + 1), xf, yf, zf - 1), grad(at(PERM, ba + 1), xf - 1, yf, zf - 1), u),
      lerp(
        grad(at(PERM, ab + 1), xf, yf - 1, zf - 1),
        grad(at(PERM, bb + 1), xf - 1, yf - 1, zf - 1),
        u,
      ),
      v,
    ),
    w,
  );
}

/** Fractal Brownian motion — octaves of Perlin, for the cortical folding. */
export function fbm3(x: number, y: number, z: number, octaves = 3, gain = 0.5, lacunarity = 2) {
  let sum = 0;
  let amplitude = 1;
  let frequency = 1;
  let norm = 0;

  for (let i = 0; i < octaves; i += 1) {
    sum += amplitude * perlin3(x * frequency, y * frequency, z * frequency);
    norm += amplitude;
    amplitude *= gain;
    frequency *= lacunarity;
  }

  return sum / norm;
}

/** Deterministic pseudo-random stream, so a given seed rebuilds the same brain. */
export function makeRandom(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}
