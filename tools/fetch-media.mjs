// node tools/fetch-media.mjs
// Downloads the original photographs and clips named in tools/media.config.json
// into media-src/, so `npm run media` can rebuild the black and white versions.
// The clips are not kept in git because of their size. Existing files are left
// alone unless you pass --force.

import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const config = JSON.parse(fs.readFileSync(path.join(root, 'tools/media.config.json'), 'utf8'));
const force = process.argv.includes('--force');

let fetched = 0;
let failed = 0;
let offline = 0;
// Stills taken from a clip (frameOf) come with the clip.
for (const item of [...config.photos.filter((p) => !p.frameOf), ...config.clips]) {
  const file = path.join(root, 'media-src', item.src);
  if (!force && fs.existsSync(file)) continue;
  if (!item.origin) {
    console.warn(`no origin recorded for ${item.src}`);
    failed++;
    continue;
  }
  // A file the owner supplied directly (the quality platform's recording) was
  // never online: its origin says where it came from instead of an address.
  if (!/^https?:\/\//.test(item.origin)) {
    console.warn(`${item.src} is not online (${item.origin}): copy it into media-src/ by hand`);
    offline++;
    continue;
  }
  try {
    const res = await fetch(item.origin, { headers: { 'User-Agent': 'whitehat-site-media/1.0' } });
    if (!res.ok) throw new Error(`answered ${res.status}`);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, Buffer.from(await res.arrayBuffer()));
    console.log(`fetched ${item.src}`);
    fetched++;
  } catch (err) {
    console.warn(`could not fetch ${item.origin}: ${err.message}`);
    failed++;
  }
}
console.log(`${fetched} fetched, ${failed} failed, ${offline} to copy by hand. Now run: npm run media`);
if (failed) process.exit(1);
