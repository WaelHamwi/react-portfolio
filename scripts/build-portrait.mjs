/**
 * Derives the two portrait assets from the source photo.
 *
 * They have opposite requirements, so one file cannot serve both:
 *   - the social card wants a large image (LinkedIn/X downscale, they do not
 *     upscale), and is referenced by og:image / twitter:image / JSON-LD;
 *   - the hero portrait renders at 112 CSS px and only needs enough pixels for
 *     a high-DPR screen.
 *
 * Run with: npm run build:portrait
 */
import fs from "node:fs";
import sharp from "sharp";

const SOURCE = "public/images/my img.jpg"; // the untouched original
const SOCIAL = "public/images/wael-hamwi.jpg";
const AVATAR = "public/images/wael-hamwi-avatar.jpg";

const input = fs.readFileSync(SOURCE); // read fully: sharp must not hold a handle
const meta = await sharp(input).metadata();

const social = await sharp(input)
  .rotate()
  .resize({ width: 1200, withoutEnlargement: true })
  .jpeg({ quality: 86, mozjpeg: true })
  .toBuffer();
fs.writeFileSync(SOCIAL, social);
const socialMeta = await sharp(social).metadata();

const avatar = await sharp(input)
  .rotate()
  .resize({ width: 384, height: 384, fit: "cover", position: "attention" })
  .jpeg({ quality: 86, mozjpeg: true })
  .toBuffer();
fs.writeFileSync(AVATAR, avatar);

const kb = (b) => (b / 1024).toFixed(0);
console.log(`source      ${meta.width}x${meta.height}  ${kb(input.length)} KB`);
console.log(`social      ${socialMeta.width}x${socialMeta.height}  ${kb(social.length)} KB  -> ${SOCIAL}`);
console.log(`avatar      384x384  ${kb(avatar.length)} KB  -> ${AVATAR}`);
console.log(`\nog:image:width=${socialMeta.width}  og:image:height=${socialMeta.height}`);
