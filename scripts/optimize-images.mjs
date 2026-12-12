/**
 * Image pipeline. Originals live in assets-source/ (never served); polished,
 * correctly cropped WebP versions are written to public/images/optimized/.
 *
 *   npm run images:build
 *
 * Rules: crop (never stretch), only ever downscale (no upscaling), light
 * exposure/contrast/saturation grading, sharpening only after real downscaling.
 */
import sharp from "sharp";
import { mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const SRC = (p) => resolve(root, "assets-source/originals", p);
const OUT = (n) => resolve(root, "public/images/optimized", `${n}.webp`);
mkdirSync(resolve(root, "public/images/optimized"), { recursive: true });

// Grading presets
const BRANDED = { brightness: 1.0, saturation: 1.0, a: 1.04, b: -3 }; // already on-brand: barely touch
const STOCK = { brightness: 0.93, saturation: 0.88, a: 1.08, b: -6, cool: true }; // pull light stock photos toward the dark navy palette
const MUTED = { brightness: 0.9, saturation: 0.7, a: 1.08, b: -6, cool: true }; // very colourful stock (charts): calm it down
const UI = { brightness: 1.0, saturation: 1.0, a: 1.0, b: 0 }; // UI screenshots: no tonal change, no sharpening

const JOBS = [
  { out: "svc-web", src: "projects/project-details.jpg", ratio: 16 / 10, maxW: 1400, g: BRANDED },
  { out: "svc-mobile", src: "projects/project-middle1.jpg", ratio: 16 / 10, maxW: 1400, g: BRANDED, pos: "right" },
  { out: "svc-cloud", src: "projects/project-middle2.jpg", ratio: 16 / 10, maxW: 1400, g: BRANDED },
  { out: "svc-uiux", src: "projects/project-grid6.jpg", ratio: 16 / 10, maxW: 1400, g: STOCK },
  { out: "svc-ecom", src: "projects/work-gallery3.jpg", ratio: 16 / 10, maxW: 1400, g: STOCK },
  { out: "svc-seo", src: "projects/work-gallery1.jpg", ratio: 16 / 10, maxW: 1400, g: MUTED },
  { out: "intro-team", src: "hero/hero.jpg", ratio: 16 / 10, maxW: 1400, g: BRANDED },
  { out: "about-portrait", src: "services/what-we-do.jpg", ratio: 4 / 5, maxW: 900, g: BRANDED, pos: "north" },
  { out: "why-team", src: "services/why-choose-left.jpg", ratio: 4 / 3, maxW: 1100, g: BRANDED },
  { out: "tech-banner", src: "banner/banner-bg-two.jpg", ratio: 3.6, maxW: 1600, g: BRANDED, pos: "centre" },
  { out: "proj-dashboard", src: "projects/project-timeline1.jpg", ratio: 374 / 245, maxW: 374, g: UI },
  { out: "proj-restaurant", src: "projects/project-timeline2.jpg", ratio: 374 / 245, maxW: 374, g: UI },
  { out: "proj-travel", src: "projects/project-timeline3.jpg", ratio: 374 / 245, maxW: 374, g: UI },
];

async function run({ out, src, ratio, maxW, g, pos }) {
  const input = sharp(SRC(src));
  const { width, height } = await input.metadata();
  // Largest crop of the requested ratio that exists in the source, then cap at maxW. Never enlarge.
  const cropW = Math.min(width, Math.floor(height * ratio));
  const outW = Math.min(maxW, cropW);
  const outH = Math.round(outW / ratio);
  const downscale = cropW / outW;

  let img = input.resize({ width: outW, height: outH, fit: "cover", position: pos || "attention", withoutEnlargement: true });
  img = img.modulate({ brightness: g.brightness, saturation: g.saturation }).linear(g.a, g.b);
  if (g.cool) img = img.recomb([[0.98, 0, 0], [0, 1, 0], [0, 0, 1.04]]); // slightly cooler to sit with the blue brand
  if (downscale > 1.35) img = img.sharpen({ sigma: 0.6, m1: 0.6, m2: 0.8 }); // gentle, only when actually downscaled
  const info = await img.webp({ quality: 94, effort: 5 }).toFile(OUT(out));
  console.log(`${out.padEnd(16)} ${width}x${height} -> ${info.width}x${info.height}  ${(info.size / 1024).toFixed(0)} KB${downscale > 1.35 ? "  (sharpened)" : ""}`);
}

// AI service card: the robot close-up render composited on a branded navy studio backdrop.
async function aiCard() {
  const W = 1600, H = 1000;
  const bg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><defs>
    <radialGradient id="a" cx="28%" cy="45%" r="55%"><stop offset="0" stop-color="#2563eb" stop-opacity=".55"/><stop offset="1" stop-color="#2563eb" stop-opacity="0"/></radialGradient>
    <radialGradient id="b" cx="78%" cy="62%" r="45%"><stop offset="0" stop-color="#f58220" stop-opacity=".35"/><stop offset="1" stop-color="#f58220" stop-opacity="0"/></radialGradient>
    <linearGradient id="c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1736"/><stop offset="1" stop-color="#070d1b"/></linearGradient></defs>
    <rect width="100%" height="100%" fill="url(#c)"/><rect width="100%" height="100%" fill="url(#a)"/><rect width="100%" height="100%" fill="url(#b)"/></svg>`);
  const info = await sharp(bg).composite([{ input: resolve(root, "assets-source/renders/robot-closeup.png") }]).webp({ quality: 84, effort: 5 }).toFile(OUT("svc-ai"));
  console.log(`svc-ai           render ${W}x${H} -> ${info.width}x${info.height}  ${(info.size / 1024).toFixed(0)} KB`);
}

const premiumNames = new Set(["intro-team", "why-team", "svc-web", "svc-mobile", "svc-ai", "svc-cloud", "svc-uiux", "svc-ecom", "svc-seo", "hero-services", "hero-about", "hero-projects", "hero-contact"]);
for (const j of JOBS) if (!premiumNames.has(j.out)) await run(j);
for (const name of premiumNames) {
  await sharp(SRC(`premium/${name}.png`)).webp({ quality: 96, effort: 6 }).toFile(OUT(name));
}
