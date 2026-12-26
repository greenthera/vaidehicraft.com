import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

// Link-preview images for the LIANA pages (WhatsApp, LinkedIn, Facebook, X).
// Each main photo is placed whole, centred on the cream card colour, as a 1200×630 JPG kept small enough for WhatsApp.
// The output folder is generated on every build (git-ignored), so new pieces get a share image automatically.
const root = fileURLToPath(new URL('..', import.meta.url));
const images = JSON.parse(await fs.readFile(path.join(root, 'src/data/liana-event-images.json'), 'utf8'));
const output = path.join(root, 'public/images/events/infinity-4/liana/share');
const width = 1200, height = 630, padding = 36, maxBytes = 200 * 1024;
const background = { r: 0xea, g: 0xe4, b: 0xd9 };

await fs.mkdir(output, { recursive: true });
let made = 0, current = 0;
for (const [key, image] of Object.entries(images)) {
  const source = path.join(root, 'public', image.src);
  const target = path.join(output, `${key}.jpg`);
  try {
    const [from, to] = await Promise.all([fs.stat(source), fs.stat(target)]);
    if (to.mtimeMs >= from.mtimeMs && to.size > 0 && to.size <= maxBytes) { current++; continue; }
  } catch (error) { if (error.code !== 'ENOENT') throw error; }
  const photo = await sharp(source).rotate().resize({ width: width - padding * 2, height: height - padding * 2, fit: 'inside' }).toBuffer();
  let quality = 84, bytes;
  do {
    bytes = await sharp({ create: { width, height, channels: 3, background } })
      .composite([{ input: photo, gravity: 'centre' }])
      .jpeg({ quality, mozjpeg: true, chromaSubsampling: '4:2:0' })
      .toBuffer();
    quality -= 6;
  } while (bytes.length > maxBytes && quality >= 50);
  if (bytes.length > maxBytes) throw new Error(`Share image for ${key} is still ${Math.round(bytes.length / 1024)} KB`);
  await fs.writeFile(target, bytes);
  made++;
}
// Remove share images for pieces that no longer exist.
for (const name of await fs.readdir(output)) if (name.endsWith('.jpg') && !(path.parse(name).name in images)) await fs.rm(path.join(output, name));
console.log(made ? `LIANA share images: made ${made}, ${current} already current.` : `LIANA share images are current (${current}).`);
