import { mkdir, readdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ASSETS = path.join(import.meta.dirname, "../src/assets/images");
const LOGOS = path.join(ASSETS, "tech");
const STICKERS = path.join(ASSETS, "tech-stickers");

const PIXEL_RATIO = 4;
const LOGO_SIZE = 44 * PIXEL_RATIO;
const BORDER_WIDTH = 5 * PIXEL_RATIO;
const INK_WIDTH = 1 * PIXEL_RATIO;
const PADDING = BORDER_WIDTH + INK_WIDTH;
const STICKER_SIZE = LOGO_SIZE + PADDING * 2;

const SVG_DENSITY = 600;
const VISIBLE_ALPHA = 64;

const INK = "#191816";
const SURFACE = "#fffdf8";
const TRANSPARENT = { r: 0, g: 0, b: 0, alpha: 0 };

function renderLogo(file: string) {
  return sharp(path.join(LOGOS, file), { density: SVG_DENSITY })
    .resize(LOGO_SIZE, LOGO_SIZE, { fit: "contain", background: TRANSPARENT })
    .extend({
      top: PADDING,
      right: PADDING,
      bottom: PADDING,
      left: PADDING,
      background: TRANSPARENT,
    })
    .png()
    .toBuffer();
}

function measureDistances(alpha: Buffer) {
  const edges: [number, number][] = [];
  const isVisible = (x: number, y: number) =>
    alpha[y * STICKER_SIZE + x] >= VISIBLE_ALPHA;

  for (let y = PADDING; y < STICKER_SIZE - PADDING; y++) {
    for (let x = PADDING; x < STICKER_SIZE - PADDING; x++) {
      const isSurrounded =
        isVisible(x - 1, y) &&
        isVisible(x + 1, y) &&
        isVisible(x, y - 1) &&
        isVisible(x, y + 1);
      if (isVisible(x, y) && !isSurrounded) edges.push([x, y]);
    }
  }

  return Float64Array.from({ length: STICKER_SIZE ** 2 }, (_, index) => {
    const x = index % STICKER_SIZE;
    const y = Math.floor(index / STICKER_SIZE);
    if (isVisible(x, y)) return 0;

    let nearest = Infinity;
    for (const [edgeX, edgeY] of edges) {
      nearest = Math.min(nearest, (edgeX - x) ** 2 + (edgeY - y) ** 2);
    }
    return Math.sqrt(nearest);
  });
}

function fillEnclosedHoles(distances: Float64Array) {
  const isBeyondBorder = (index: number) => distances[index] > BORDER_WIDTH - 1;
  const outside = new Set([0]);

  for (const index of outside) {
    const x = index % STICKER_SIZE;
    const neighbours = [
      x > 0 ? index - 1 : index,
      x < STICKER_SIZE - 1 ? index + 1 : index,
      index - STICKER_SIZE,
      index + STICKER_SIZE,
    ];
    for (const neighbour of neighbours) {
      if (isBeyondBorder(neighbour)) outside.add(neighbour);
    }
  }

  return distances.map((distance, index) =>
    isBeyondBorder(index) && !outside.has(index) ? 0 : distance,
  );
}

function createSilhouette(
  distances: Float64Array,
  radius: number,
  color: string,
) {
  const coverage = Buffer.from(
    Uint8Array.from(distances, (distance) =>
      Math.round(255 * Math.min(1, Math.max(0, radius - distance + 0.5))),
    ),
  );

  return sharp({
    create: {
      width: STICKER_SIZE,
      height: STICKER_SIZE,
      channels: 3,
      background: color,
    },
  })
    .joinChannel(coverage, {
      raw: { width: STICKER_SIZE, height: STICKER_SIZE, channels: 1 },
    })
    .png()
    .toBuffer();
}

async function generateSticker(file: string) {
  const logo = await renderLogo(file);
  const alpha = await sharp(logo)
    .ensureAlpha()
    .extractChannel("alpha")
    .raw()
    .toBuffer();
  const distances = fillEnclosedHoles(measureDistances(alpha));

  const [outline, border] = await Promise.all([
    createSilhouette(distances, BORDER_WIDTH + INK_WIDTH, INK),
    createSilhouette(distances, BORDER_WIDTH, SURFACE),
  ]);

  await sharp(outline)
    .composite([{ input: border }, { input: logo }])
    .webp({ quality: 90, alphaQuality: 100 })
    .toFile(path.join(STICKERS, `${path.parse(file).name}.webp`));
}

const files = await readdir(LOGOS);
const logos = files.filter((file) => /\.(svg|webp)$/.test(file));

await mkdir(STICKERS, { recursive: true });
await Promise.all(logos.map(generateSticker));

console.log(`Generated ${logos.length} stickers`);
