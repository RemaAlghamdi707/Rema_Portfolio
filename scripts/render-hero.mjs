// Renders the hero's glass "</>" into three transparent layers: node scripts/render-hero.mjs [size]
// A small signed-distance ray marcher, so the artwork needs no 3D library in the browser.
import { mkdir } from "node:fs/promises";
import sharp from "sharp";

const SIZE = Number(process.argv[2] ?? 1100);
const SAMPLES = 3;
const OUT = "public/images/hero-code";

const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const mul = (a, s) => [a[0] * s, a[1] * s, a[2] * s];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const norm = (a) => mul(a, 1 / Math.hypot(a[0], a[1], a[2]));
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
const clamp = (v, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
const smooth = (lo, hi, v) => {
  const t = clamp((v - lo) / (hi - lo));
  return t * t * (3 - 2 * t);
};
const hex = (h) => [1, 3, 5].map((i) => (parseInt(h.slice(i, i + 2), 16) / 255) ** 2.2);

const PRIMARY = hex("#7955d9");
const DEEP = hex("#5738b5");
const LAVENDER = hex("#e9e3f5");
const PAPER = hex("#f8f7f4");

const HALF_WIDTH = 0.165;
const HALF_DEPTH = 0.2;
const BEVEL = 0.13;

// Each glyph is a stroked polyline in its own plane, extruded with rounded edges.
const GLYPHS = {
  open: { z: -0.05, points: [[-0.72, 0.6], [-1.32, 0], [-0.72, -0.6]], top: PRIMARY, bottom: DEEP },
  slash: { z: 0.22, points: [[-0.23, -0.82], [0.23, 0.82]], top: hex("#9b7cf0"), bottom: PRIMARY },
  close: { z: -0.05, points: [[0.72, 0.6], [1.32, 0], [0.72, -0.6]], top: PRIMARY, bottom: DEEP },
};

function segment(x, y, [ax, ay], [bx, by]) {
  const dx = bx - ax;
  const dy = by - ay;
  const t = clamp(((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy));
  return Math.hypot(x - ax - dx * t, y - ay - dy * t);
}

function distance(glyph, [x, y, z]) {
  const p = glyph.points;
  let d = segment(x, y, p[0], p[1]);
  if (p.length > 2) {
    // Smooth union softens the inner corner of the bracket.
    const other = segment(x, y, p[1], p[2]);
    const k = 0.07;
    const h = clamp(0.5 + (0.5 * (other - d)) / k);
    d = other + (d - other) * h - k * h * (1 - h);
  }
  const a = d - HALF_WIDTH + BEVEL;
  const b = Math.abs(z - glyph.z) - HALF_DEPTH + BEVEL;
  return Math.hypot(Math.max(a, 0), Math.max(b, 0)) + Math.min(Math.max(a, b), 0) - BEVEL;
}

function normal(glyph, p) {
  const e = 0.0015;
  const k = [[1, -1, -1], [-1, -1, 1], [-1, 1, -1], [1, 1, 1]];
  let n = [0, 0, 0];
  for (const v of k) n = add(n, mul(v, distance(glyph, add(p, mul(v, e)))));
  return norm(n);
}

// The whole composition is tilted; rays are rotated into model space instead.
const rad = (deg) => (deg * Math.PI) / 180;
const [yaw, pitch, roll] = [rad(-27), rad(14), rad(-5)];
function toModel([x, y, z]) {
  [x, y] = [x * Math.cos(-roll) - y * Math.sin(-roll), x * Math.sin(-roll) + y * Math.cos(-roll)];
  [y, z] = [y * Math.cos(pitch) - z * Math.sin(pitch), y * Math.sin(pitch) + z * Math.cos(pitch)];
  [x, z] = [x * Math.cos(yaw) - z * Math.sin(yaw), x * Math.sin(yaw) + z * Math.cos(yaw)];
  return [x, y, z];
}
function toWorld([x, y, z]) {
  [x, z] = [x * Math.cos(-yaw) - z * Math.sin(-yaw), x * Math.sin(-yaw) + z * Math.cos(-yaw)];
  [y, z] = [y * Math.cos(-pitch) - z * Math.sin(-pitch), y * Math.sin(-pitch) + z * Math.cos(-pitch)];
  [x, y] = [x * Math.cos(roll) - y * Math.sin(roll), x * Math.sin(roll) + y * Math.cos(roll)];
  return [x, y, z];
}

// Studio lighting: a pale room with a few soft boxes, which draw the glossy streaks.
function softbox(d, direction, width, height, strength) {
  const c = norm(direction);
  const facing = dot(d, c);
  if (facing <= 0) return 0;
  const right = norm([c[2], 0, -c[0]]);
  const up = [c[1] * right[2] - c[2] * right[1], c[2] * right[0] - c[0] * right[2], c[0] * right[1] - c[1] * right[0]];
  const u = Math.abs(dot(d, right) / facing) / width;
  const v = Math.abs(dot(d, up) / facing) / height;
  return strength * (1 - smooth(0.7, 1.3, u)) * (1 - smooth(0.7, 1.3, v));
}

function environment(d) {
  const sky = mix(mix(hex("#4a3596"), LAVENDER, smooth(-0.75, 0.15, d[1])), PAPER, smooth(0.15, 0.9, d[1]));
  const light =
    softbox(d, [-0.6, 0.65, 0.5], 0.45, 0.22, 2.6) +
    softbox(d, [0.85, 0.15, 0.35], 0.09, 0.8, 1.7) +
    softbox(d, [-0.95, -0.1, -0.1], 0.12, 0.7, 1.0) +
    softbox(d, [0.1, 0.95, -0.35], 0.7, 0.18, 1.2) +
    softbox(d, [0.25, 0.3, 0.92], 0.07, 0.05, 1.4);
  return [sky[0] + light, sky[1] + light, sky[2] + light * 1.02];
}

const reflect = (d, n) => add(d, mul(n, -2 * dot(d, n)));
function refract(d, n, eta) {
  const cos = -dot(d, n);
  const k = 1 - eta * eta * (1 - cos * cos);
  return k < 0 ? null : norm(add(mul(d, eta), mul(n, eta * cos - Math.sqrt(k))));
}

function shade(glyph, p, dir) {
  const n = normal(glyph, p);
  const fresnel = 0.045 + 0.955 * (1 - clamp(-dot(dir, n))) ** 5;
  const mirrored = environment(toWorld(reflect(dir, n)));

  // Follow the ray through the glass to find how thick it is and where it leaves.
  let inner = refract(dir, n, 1 / 1.46) ?? dir;
  let q = add(p, mul(n, -0.006));
  let travelled = 0;
  let exit = null;
  for (let bounce = 0; bounce < 2 && !exit; bounce++) {
    for (let i = 0; i < 90; i++) {
      const d = -distance(glyph, q);
      if (d < 0.0012) break;
      const step = Math.max(d, 0.004);
      q = add(q, mul(inner, step));
      travelled += step;
    }
    const back = normal(glyph, q);
    exit = refract(inner, mul(back, -1), 1.46);
    if (!exit) {
      inner = reflect(inner, back);
      q = add(q, mul(back, -0.008));
    }
  }
  const behind = environment(toWorld(exit ?? inner));

  // Tint runs from light at the top to deep at the bottom; thicker glass is richer.
  const height = smooth(-0.8, 0.8, p[1] + p[0] * 0.12);
  const tint = mix(glyph.bottom, glyph.top, height);
  const density = clamp(1 - Math.exp(-travelled * 3.2), 0.5, 0.94);
  const key = clamp(dot(toWorld(n), norm([-0.45, 0.7, 0.55])));
  const body = tint.map((c, i) => c * (0.58 + 0.62 * key) * density + behind[i] * (1 - density) * (0.35 + c));
  // A faint lavender rim, as light gathers along the rounded edges.
  const rim = (1 - clamp(-dot(dir, n))) ** 2.4;
  const lit = mix(body, LAVENDER, rim * 0.34);
  return lit.map((c, i) => c * (1 - fresnel) + mirrored[i] * (fresnel + 0.025));
}

const CAMERA = 9;
const HALF_VIEW = 1.68;

function trace(glyph, sx, sy) {
  const origin = toModel([0, 0, CAMERA]);
  const dir = toModel(norm([sx * HALF_VIEW, sy * HALF_VIEW, -CAMERA]));
  let t = CAMERA - 2.4;
  for (let i = 0; i < 160 && t < CAMERA + 2.4; i++) {
    const p = add(origin, mul(dir, t));
    const d = distance(glyph, p);
    if (d < 0.0008) return shade(glyph, p, dir);
    t += d;
  }
  return null;
}

// Highlights roll off instead of clipping; mid tones keep the brand colours.
const tone = (c) => (c < 0.7 ? c : 0.7 + 0.3 * (1 - Math.exp(-(c - 0.7) / 0.3)));
const encode = (c) => Math.round(255 * clamp(tone(c)) ** (1 / 2.2));

await mkdir(OUT, { recursive: true });
for (const [name, glyph] of Object.entries(GLYPHS)) {
  const pixels = Buffer.alloc(SIZE * SIZE * 4);
  for (let y = 0; y < SIZE; y++) {
    for (let x = 0; x < SIZE; x++) {
      const sum = [0, 0, 0];
      let hits = 0;
      for (let j = 0; j < SAMPLES; j++) {
        for (let i = 0; i < SAMPLES; i++) {
          const sx = ((x + (i + 0.5) / SAMPLES) / SIZE) * 2 - 1;
          const sy = 1 - ((y + (j + 0.5) / SAMPLES) / SIZE) * 2;
          const color = trace(glyph, sx, sy);
          if (!color) continue;
          hits++;
          for (let c = 0; c < 3; c++) sum[c] += color[c];
        }
      }
      if (!hits) continue;
      const o = (y * SIZE + x) * 4;
      for (let c = 0; c < 3; c++) pixels[o + c] = encode(sum[c] / hits);
      pixels[o + 3] = Math.round((255 * hits) / (SAMPLES * SAMPLES));
    }
  }
  await sharp(pixels, { raw: { width: SIZE, height: SIZE, channels: 4 } })
    .webp({ quality: 90, alphaQuality: 100 })
    .toFile(`${OUT}/${name}.webp`);
  console.log(`rendered ${name}`);
}

// A flat composite on the page background, for checking the artwork.
if (process.argv[3]) {
  await sharp({ create: { width: SIZE, height: SIZE, channels: 4, background: "#e9e3f5" } })
    .composite(["open", "slash", "close"].map((name) => ({ input: `${OUT}/${name}.webp` })))
    .png()
    .toFile(process.argv[3]);
}
