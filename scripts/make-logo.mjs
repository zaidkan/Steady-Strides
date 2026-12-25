// Rebuilds src/assets/brand/*.png from the opaque master: node scripts/make-logo.mjs
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const path = (p) => fileURLToPath(new URL(`../${p}`, import.meta.url));
const NAVY = [11, 42, 91];
const GOLD = [200, 150, 42];
const WHITE = [255, 255, 255];

const { data, info } = await sharp(
  path('assets/brand/steady-strides-logo-full.png'),
)
  .removeAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });
const { width: W, height: H } = info;

// Each pixel is one ink over white: solve for that ink's coverage.
const coverage = new Float32Array(W * H);
const isGold = new Uint8Array(W * H);
for (let p = 0; p < W * H; p++) {
  const d = [0, 1, 2].map((c) => 255 - data[p * 3 + c]);
  isGold[p] = d[2] > d[0] ? 1 : 0;
  const k = (isGold[p] ? GOLD : NAVY).map((v) => 255 - v);
  coverage[p] =
    (d[0] * k[0] + d[1] * k[1] + d[2] * k[2]) /
    (k[0] * k[0] + k[1] * k[1] + k[2] * k[2]);
}

const near = (x, y, r, test) => {
  for (let j = Math.max(y - r, 0); j <= Math.min(y + r, H - 1); j++)
    for (let i = Math.max(x - r, 0); i <= Math.min(x + r, W - 1); i++)
      if (test(coverage[j * W + i])) return true;
  return false;
};

const alpha = new Uint8Array(W * H);
const box = [W, H, 0, 0];
const markBox = [W, H, 0, 0];
const grow = (b, x, y) => {
  b[0] = Math.min(b[0], x);
  b[1] = Math.min(b[1], y);
  b[2] = Math.max(b[2], x + 1);
  b[3] = Math.max(b[3], y + 1);
};
// The S-mark sits above the tagline and left of the lettering.
const inMark = (x, y) => x < 520 && y < 1360;

for (let y = 0; y < H; y++)
  for (let x = 0; x < W; x++) {
    const p = y * W + x;
    // Below the floor is paper or the faint textured box behind the mark;
    // anything with no real ink within 3px is noise.
    if (coverage[p] <= 0.045 || !near(x, y, 3, (c) => c > 0.5)) continue;
    // Texture inside a stroke is solid ink, not translucency.
    alpha[p] = !near(x, y, 2, (c) => c < 0.75)
      ? 255
      : Math.round(255 * Math.min((coverage[p] - 0.045) / 0.89, 1));
    if (alpha[p] < 16) continue;
    grow(box, x, y);
    if (inMark(x, y)) grow(markBox, x, y);
  }

// Copy a window of the source into a transparent RGBA canvas and save it.
async function save(name, [left, top, w, h], size, navy, keep = () => true) {
  const out = Buffer.alloc(w * h * 4);
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const sx = left + x;
      const sy = top + y;
      const inside = sx >= 0 && sy >= 0 && sx < W && sy < H && keep(sx, sy);
      const p = sy * W + sx;
      out.set(inside && isGold[p] ? GOLD : navy, (y * w + x) * 4);
      out[(y * w + x) * 4 + 3] = inside ? alpha[p] : 0;
    }
  await sharp(out, { raw: { width: w, height: h, channels: 4 } })
    .resize(size)
    .png({ palette: true, quality: 100, effort: 10, compressionLevel: 9 })
    .toFile(path(`src/assets/brand/${name}.png`));
}

const PAD = 24;
const full = [
  box[0] - PAD,
  box[1] - PAD,
  box[2] - box[0] + 2 * PAD,
  box[3] - box[1] + 2 * PAD,
];
await save('logo-full', full, 1200, NAVY);
await save('logo-reversed', full, 1200, WHITE);

// Square, mark centred, filling 472/512 of the height as before.
const side = Math.round(((markBox[3] - markBox[1]) * 512) / 472);
await save(
  'logo-mark',
  [
    Math.round((markBox[0] + markBox[2] - side) / 2),
    Math.round((markBox[1] + markBox[3] - side) / 2),
    side,
    side,
  ],
  512,
  NAVY,
  inMark,
);
