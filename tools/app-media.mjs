// npm run media:apps -- <work id> [--ipad] <screenshot numbers...>
//
// Store screenshots for an app's case study (owner, 17 Nov 2026). Takes the
// app's listings from its file in content/work (`store.ios`, `store.play`),
// asks the store for its screenshots as they are today, and saves the ones
// named, by their place in the listing (1 is the first), to
// media-src/apps/<work id>-<n>.jpg, at most 1000 px wide. Each is recorded in
// tools/media.config.json with the address it came from, and tools/media.mjs
// then makes its black and white and colour masters like any photograph.
//
// The App Store gives iPhone screenshots, or iPad ones with --ipad; an app only
// on Google Play gives its Play screenshots. The originals stay in media-src,
// so the page keeps its screens if the store changes them or the app leaves.
//
//   npm run media:apps -- prymo-sports 2 3 4 5 6
//   npm run media:apps -- els --ipad 6 1 7 8 5
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { parse } from 'yaml';
import sharp from 'sharp';

const root = path.resolve(import.meta.dirname, '..');
const args = process.argv.slice(2);
const id = args.find((a) => !a.startsWith('--') && !/^\d+$/.test(a));
const ipad = args.includes('--ipad');
const shots = args.filter((a) => /^\d+$/.test(a)).map(Number);
if (!id || !shots.length) {
  console.error('Usage: npm run media:apps -- <work id> [--ipad] <screenshot numbers...>');
  process.exit(2);
}

const md = fs.readFileSync(path.join(root, 'content/work', `${id}.md`), 'utf8');
const store = parse(md.split(/^---$/m)[1]).store;
if (!store?.ios && !store?.play) throw new Error(`content/work/${id}.md has no store listing`);

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0 Safari/537.36';
const get = (url) => fetch(url, { headers: { 'user-agent': UA, 'accept-language': 'en-GB,en;q=0.9' }, signal: AbortSignal.timeout(60_000) });

/** The listing's screenshots, in its own order, at 1000 px wide. */
async function screenshots() {
  if (store.ios) {
    for (const country of ['us', 'gb', 'pk', 'ch', 'de', 'au', 'ca', 'ae']) {
      const res = await get(`https://itunes.apple.com/lookup?id=${store.ios}&country=${country}&entity=software`);
      if (!res.ok) continue;
      const app = (await res.json()).results?.[0];
      if (!app) continue;
      const urls = ipad ? app.ipadScreenshotUrls : app.screenshotUrls;
      // Apple serves any size from the same address: 1000 wide, height to match.
      return urls.map((u) => u.replace(/\/[^/]+$/, '/1000x0w.jpg'));
    }
    throw new Error(`App Store id ${store.ios} is in none of the storefronts tried`);
  }
  for (const gl of ['us', 'gb', 'pk', 'ch', 'de']) {
    const res = await get(`https://play.google.com/store/apps/details?id=${encodeURIComponent(store.play)}&hl=en&gl=${gl}`);
    if (!res.ok) continue;
    const html = await res.text();
    const urls = [...html.matchAll(/<img[^>]+src="(https:\/\/play-lh\.googleusercontent\.com\/[^"=]+)[^"]*"[^>]*alt="Screenshot image"/g)].map((m) => m[1]);
    return [...new Set(urls)].map((u) => `${u}=w1000`);
  }
  throw new Error(`Google Play package ${store.play} answered in none of the countries tried`);
}

const urls = await screenshots();
const dir = path.join(root, 'media-src/apps');
fs.mkdirSync(dir, { recursive: true });
const configFile = path.join(root, 'tools/media.config.json');
const config = JSON.parse(fs.readFileSync(configFile, 'utf8'));
const made = [];
for (const n of shots) {
  const url = urls[n - 1];
  if (!url) throw new Error(`${id}: the listing has ${urls.length} screenshots, not ${n}`);
  const res = await get(url);
  if (!res.ok) throw new Error(`${id} ${n}: HTTP ${res.status} from ${url}`);
  const photo = `${id}-${n}`;
  const src = `apps/${photo}.jpg`;
  const saved = await sharp(Buffer.from(await res.arrayBuffer()))
    .flatten({ background: '#ffffff' })
    .resize({ width: 1000, withoutEnlargement: true })
    .jpeg({ quality: 90, mozjpeg: true, chromaSubsampling: '4:4:4' })
    .toFile(path.join(root, 'media-src', src));
  // A phone screen in portrait never shows wider than about 330 px, so its
  // masters stop at 800; a tablet's landscape screen keeps the full 1000.
  const entry = { id: photo, src, ...(saved.height > saved.width ? { width: 800 } : {}), origin: url.replace(/\/1000x0w\.jpg$/, '').replace(/=w1000$/, '') };
  const at = config.photos.findIndex((p) => p.id === photo);
  if (at >= 0) config.photos[at] = entry;
  else config.photos.push(entry);
  made.push(photo);
  console.log(`${photo} from screenshot ${n}${ipad ? ' (iPad)' : ''}`);
}
// The config keeps one entry to a line, as it is written by hand.
const line = (o) => `{ ${Object.entries(o).map(([k, v]) => `${JSON.stringify(k)}: ${typeof v === 'object' && v ? line(v) : JSON.stringify(v)}`).join(', ')} }`;
const list = (a) => `[\n${a.map((o) => `    ${line(o)}`).join(',\n')}\n  ]`;
fs.writeFileSync(configFile, `{\n  "$comment": ${JSON.stringify(config.$comment)},\n  "photos": ${list(config.photos)},\n  "clips": ${list(config.clips)}\n}\n`);
// The masters, through the same pipeline as every photograph.
execFileSync(process.execPath, [path.join(root, 'tools/media.mjs'), ...made], { stdio: 'inherit', cwd: root });
