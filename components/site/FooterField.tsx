"use client";

import { useEffect, useRef } from "react";

/**
 * The footer's particle field: a night landform of stippled particles under a
 * scatter of stars, with two figures on the crest of the hill reaching out to
 * clasp hands — one solid and bright, one faint, as if still arriving.
 *
 * Plain canvas 2D — no WebGL, no dependencies, no image files. Everything is
 * generated once from a fixed seed, so every visit looks the same; only
 * positions move: the land breathes slowly, stars twinkle, and particles near
 * the pointer are pushed aside and drift back. It animates only while on
 * screen and the tab is visible, and draws one still frame under reduced
 * motion.
 *
 * Geometry is in shares of the canvas (x and y from 0 to 1). The figures are
 * drawn from soft shapes on an offscreen canvas and stippled.
 */

/* ── Land ─────────────────────────────────────────────────────────────── */

type Ridge = {
  /** Crest height at x (0–1), with a slow phase for breathing. */
  y: (t: number, ph: number) => number;
  from: number;
  to: number;
  n: number;
  /** How far the lit surface falls away below the crest. */
  fall: number;
  light: number;
};

const RIDGES: Ridge[] = [
  // The crest the figures stand on: high at the left edge, sloping gently
  // down to the right, with a slow swell.
  {
    y: (t, ph) => 0.42 + 0.22 * t + 0.03 * Math.sin(t * 3.2) + 0.006 * Math.sin(t * 9 + ph),
    from: -0.02,
    to: 1.02,
    n: 15000,
    fall: 0.2,
    light: 1,
  },
  // The dimmer hill rising behind the faint figure, merging into the crest.
  {
    y: (t, ph) =>
      0.43 - 0.13 * Math.sin(Math.PI * Math.min(1, t / 0.62)) + 0.006 * Math.sin(t * 8 + ph),
    from: -0.02,
    to: 0.62,
    n: 4500,
    fall: 0.12,
    light: 0.5,
  },
  // A front ridge sweeping from the left down to the bottom right.
  {
    y: (t, ph) => 0.75 + 0.22 * Math.pow(Math.max(0, t), 1.4) + 0.008 * Math.sin(t * 7 + ph * 1.3),
    from: 0.07,
    to: 1.02,
    n: 6500,
    fall: 0.06,
    light: 0.75,
  },
  // A low arc rising under the right half.
  {
    y: (t, ph) =>
      1.0 - 0.14 * Math.sin((Math.PI * (t - 0.34)) / 0.75) + 0.006 * Math.sin(t * 11 + ph),
    from: 0.34,
    to: 1.02,
    n: 3400,
    fall: 0.05,
    light: 0.6,
  },
];

/* ── Figures ──────────────────────────────────────────────────────────── */

/** Silhouette space: 200 units tall, body centred on x = 50, feet at y ≈ 198. */
const CX = 50;
const HAND = { x: -36, y: 50 };
const BRIGHT_AT = 0.58; // the bright figure's x, as a share of the width
const FIGURE_H = 0.34; // figure height, as a share of the canvas height

/** Draws a tapered limb through `pts`, narrowing from w0 to w1. */
function limb(c: CanvasRenderingContext2D, pts: [number, number][], w0: number, w1: number) {
  const segs = pts.length - 1;
  const steps = 8;
  for (let i = 0; i < segs; i++) {
    const [ax, ay] = pts[i]!;
    const [bx, by] = pts[i + 1]!;
    for (let s = 0; s < steps; s++) {
      c.lineWidth = w0 + (w1 - w0) * ((i + s / steps) / segs);
      c.beginPath();
      c.moveTo(ax + ((bx - ax) * s) / steps, ay + ((by - ay) * s) / steps);
      c.lineTo(ax + ((bx - ax) * (s + 1)) / steps, ay + ((by - ay) * (s + 1)) / steps);
      c.stroke();
    }
  }
}

/** One standing figure, seen from behind, reaching to its left. */
function drawFigure(c: CanvasRenderingContext2D) {
  c.fillStyle = c.strokeStyle = "#fff";
  c.lineCap = c.lineJoin = "round";
  // Head and neck.
  c.beginPath();
  c.ellipse(50, 15, 10.5, 12.5, 0, 0, Math.PI * 2);
  c.fill();
  c.fillRect(45, 24, 10, 10);
  // Torso: rounded shoulders, narrowing to the waist and hips.
  c.beginPath();
  c.moveTo(33, 40);
  c.quadraticCurveTo(34, 31, 50, 31);
  c.quadraticCurveTo(66, 31, 67, 40);
  c.quadraticCurveTo(66, 75, 63, 104);
  c.lineTo(37, 104);
  c.quadraticCurveTo(34, 75, 33, 40);
  c.fill();
  // Legs, slightly apart, tapering to the ankles.
  limb(
    c,
    [
      [44, 100],
      [43, 150],
      [43, 196],
    ],
    15,
    9,
  );
  limb(
    c,
    [
      [56, 100],
      [58, 150],
      [59, 196],
    ],
    15,
    9,
  );
  // Hanging arm with a small hand.
  limb(
    c,
    [
      [64, 38],
      [70, 72],
      [72, 104],
    ],
    9,
    6,
  );
  c.beginPath();
  c.ellipse(72, 108, 3.2, 5, 0, 0, Math.PI * 2);
  c.fill();
  // Reaching arm, rising a little towards the hand.
  limb(
    c,
    [
      [36, 38],
      [8, 44],
      [HAND.x + 4, HAND.y],
    ],
    9,
    6,
  );
  c.beginPath();
  c.ellipse(HAND.x, HAND.y, 5.5, 3.6, -0.2, 0, Math.PI * 2);
  c.fill();
}

function rng(seed: number) {
  let s = seed;
  return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
}
function gauss(r: () => number) {
  return Math.sqrt(-2 * Math.log(r() + 1e-9)) * Math.cos(2 * Math.PI * r());
}

/** Stipples the silhouette, softened, into points in silhouette space. */
function stipple(count: number, seed: number) {
  const W = 150;
  const H = 205;
  const OX = 48; // the reaching arm extends to x ≈ −42
  const off = document.createElement("canvas");
  off.width = W;
  off.height = H;
  const c = off.getContext("2d");
  if (!c) return [];
  c.filter = "blur(1.2px)";
  c.translate(OX, 2);
  drawFigure(c);
  const { data } = c.getImageData(0, 0, W, H);
  const r = rng(seed);
  const pts: { x: number; y: number; a: number }[] = [];
  for (let i = 0; i < count * 8 && pts.length < count; i++) {
    const px = r() * W;
    const py = r() * H;
    const alpha = data[(Math.floor(py) * W + Math.floor(px)) * 4 + 3]! / 255;
    // Soft edges: density follows the blurred alpha.
    if (r() > alpha) continue;
    pts.push({ x: px - OX, y: py - 2, a: 0.5 + r() * 0.5 });
  }
  return pts;
}

/* ── Component ────────────────────────────────────────────────────────── */

export function FooterField({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const rand = rng(20261127);

    // Land: each ridge is a bright crest with a surface of particles falling
    // away beneath it, thinning with distance — read as a lit landform.
    const land = RIDGES.flatMap((r, ri) =>
      Array.from({ length: r.n }, () => {
        const crest = rand() < 0.3;
        const down = crest ? Math.abs(gauss(rand)) * 0.012 : Math.pow(rand(), 1.8) * r.fall;
        const up = !crest && rand() < 0.08 ? -rand() * 0.02 : 0;
        const a = crest
          ? 0.55 + rand() * 0.45
          : (0.15 + rand() * 0.55) * Math.max(0, 1 - down / (r.fall * 1.15));
        return {
          ri,
          t: r.from + rand() * (r.to - r.from),
          off: down + up,
          a: r.light * a,
          s: rand() < 0.025 ? 2 : 1,
          k: rand(),
        };
      }),
    );
    const stars = Array.from({ length: 220 }, () => ({
      x: rand(),
      y: rand() * 0.6,
      a: 0.15 + rand() * 0.75,
      s: rand() < 0.07 ? 2 : 1,
      tw: rand() * Math.PI * 2,
    }));

    type FigPoint = { x: number; y: number; a: number; b: 0 | 1; dx: number; dy: number };
    // b = 0: the bright figure; b = 1: the faint one, mirrored, reaching back.
    const figure: FigPoint[] = [
      ...stipple(11000, 11).map((p) => ({ ...p, b: 0 as const, dx: 0, dy: 0 })),
      ...stipple(4600, 23).map((p) => ({ ...p, a: p.a * 0.55, b: 1 as const, dx: 0, dy: 0 })),
    ];

    let w = 0;
    let h = 0;
    const pointer = { x: -1e4, y: -1e4 };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const push = (p: FigPoint, x: number, y: number) => {
      const dx = x - pointer.x;
      const dy = y - pointer.y;
      const d2 = dx * dx + dy * dy;
      if (!still && d2 < 6400) {
        const f = (1 - d2 / 6400) * 1.6;
        const d = Math.sqrt(d2) || 1;
        p.dx += (dx / d) * f;
        p.dy += (dy / d) * f;
      }
      p.dx *= 0.92;
      p.dy *= 0.92;
    };

    const draw = (time: number) => {
      const ph = still ? 0 : time * 0.0004;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "#fff";

      for (const s of stars) {
        ctx.globalAlpha = s.a * (still ? 1 : 0.6 + 0.4 * Math.sin(time * 0.0011 + s.tw));
        ctx.fillRect(s.x * w, s.y * h, s.s, s.s);
      }

      // Fewer land particles on narrow screens, so density looks the same.
      const keep = Math.min(1, 0.3 + w / 1500);
      for (const p of land) {
        if (p.k > keep) continue;
        const r = RIDGES[p.ri]!;
        ctx.globalAlpha = p.a;
        ctx.fillRect(p.t * w, (r.y(p.t, ph) + p.off) * h, p.s, p.s);
      }

      // The figures stand on the hill's crest; their hands meet between them.
      const ground = RIDGES[0]!.y(BRIGHT_AT, ph) * h;
      const sc = (FIGURE_H * h) / 200;
      const ax = BRIGHT_AT * w;
      const aTop = ground - 196 * sc;
      const handX = ax + (HAND.x - CX) * sc;
      const handY = aTop + HAND.y * sc;
      // The faint figure mirrors the bright one, a touch smaller (further
      // back), placed so its hand lands on the same point.
      const sb = sc * 0.92;
      const bx = handX - (CX - HAND.x) * sb;
      const bTop = handY - HAND.y * sb;

      for (const p of figure) {
        const x = p.b === 0 ? ax + (p.x - CX) * sc : bx + (CX - p.x) * sb;
        const y = p.b === 0 ? aTop + p.y * sc : bTop + p.y * sb;
        push(p, x, y);
        // Feet dissolve into the crest.
        const fade = Math.min(1, (198 - p.y) / 26);
        ctx.globalAlpha = p.a * fade;
        ctx.fillRect(x + p.dx, y + p.dy, 1.25, 1.25);
      }
      ctx.globalAlpha = 1;
    };

    resize();
    const ro = new ResizeObserver(() => {
      resize();
      if (still) draw(0);
    });
    ro.observe(canvas);

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
    };
    const onLeave = () => {
      pointer.x = pointer.y = -1e4;
    };
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerleave", onLeave);

    let raf = 0;
    let visible = false;
    const loop = (t: number) => {
      draw(t);
      raf = requestAnimationFrame(loop);
    };
    const sync = () => {
      cancelAnimationFrame(raf);
      if (!still && visible && !document.hidden) raf = requestAnimationFrame(loop);
    };
    const io = new IntersectionObserver(([entry]) => {
      visible = Boolean(entry?.isIntersecting);
      sync();
    });
    io.observe(canvas);
    document.addEventListener("visibilitychange", sync);
    if (still) draw(0);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className={className} />;
}
