/**
 * Re-encodes oversized images in public/images in place.
 *
 * These are screenshots and scanned certificates that were committed at full
 * camera/scanner resolution — one is 1091px square at 1 MB. Nothing on the page
 * displays them wider than ~900 CSS px, so the extra pixels are pure download
 * cost on the project cards and the publications carousel.
 *
 * In place, keeping the original filename and format, so no data file or
 * component reference has to change. Every file is git-tracked, so the whole
 * operation is undone with `git checkout -- public/images`.
 *
 * Run with: npm run optimize:images
 */
import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const DIR = "public/images";
const MAX_WIDTH = 1200; // comfortably above the largest on-screen size
const MIN_BYTES = 120 * 1024; // leave already-small files alone
const QUALITY = 82;

const encoders = {
  ".jpg": (p) => p.jpeg({ quality: QUALITY, mozjpeg: true }),
  ".jpeg": (p) => p.jpeg({ quality: QUALITY, mozjpeg: true }),
  ".png": (p) => p.png({ quality: QUALITY, compressionLevel: 9, palette: true }),
  ".webp": (p) => p.webp({ quality: QUALITY }),
};

const kb = (b) => (b / 1024).toFixed(0).padStart(5);

const files = await fs.readdir(DIR);
let before = 0;
let after = 0;
let touched = 0;

for (const name of files) {
  const ext = path.extname(name).toLowerCase();
  const encode = encoders[ext];
  if (!encode) continue;

  const file = path.join(DIR, name);
  const original = await fs.stat(file);
  if (original.size < MIN_BYTES) continue;

  const input = await fs.readFile(file);
  const meta = await sharp(input).metadata();

  let pipeline = sharp(input).rotate(); // honour EXIF orientation
  if (meta.width > MAX_WIDTH) {
    pipeline = pipeline.resize({ width: MAX_WIDTH, withoutEnlargement: true });
  }

  const output = await encode(pipeline).toBuffer();

  // Only keep the result if it is actually smaller — re-encoding an already
  // well-compressed file can grow it.
  if (output.length >= original.size) {
    console.log(`  skip  ${kb(original.size)} KB  ${name} (re-encode was larger)`);
    continue;
  }

  await fs.writeFile(file, output);
  before += original.size;
  after += output.length;
  touched += 1;
  const saved = (100 * (1 - output.length / original.size)).toFixed(0);
  console.log(
    `  ok    ${kb(original.size)} -> ${kb(output.length)} KB  (-${saved}%)  ${name}`
  );
}

console.log(
  `\n${touched} files: ${(before / 1024 / 1024).toFixed(2)} MB -> ` +
    `${(after / 1024 / 1024).toFixed(2)} MB ` +
    `(saved ${((before - after) / 1024 / 1024).toFixed(2)} MB)`
);
