// npm run media:growth [-- --force] [ids...]
// Page one of each growth file, as the picture on /work/growth/. Google Drive
// renders a shared file's first page as a thumbnail; this fetches it for every
// piece in content/growth/*.yaml with a page to show, and writes a colour
// master to src/assets/growth/<id>.jpg. The page shows it through the same
// black and white filter as the photographs until hover (src/styles/motion.css).
// A piece whose first page says nothing (a deck's title slide, a spreadsheet)
// sets `page: false` and is listed in words instead.
//
// Nothing is cropped: the master is the whole page at its own shape, at most
// 720 px wide, on white where the page is transparent.
import fs from 'node:fs';
import path from 'node:path';
import { parse } from 'yaml';
import sharp from 'sharp';

const root = path.resolve(import.meta.dirname, '..');
const dir = path.join(root, 'content/growth');
const out = path.join(root, 'src/assets/growth');
fs.mkdirSync(out, { recursive: true });

const args = process.argv.slice(2);
const force = args.includes('--force');
const only = args.filter((a) => !a.startsWith('--'));

const pieces = fs
  .readdirSync(dir)
  .filter((f) => f.endsWith('.yaml'))
  .flatMap((f) => (parse(fs.readFileSync(path.join(dir, f), 'utf8')).pieces ?? []).map((p) => ({ ...p, from: f })))
  .filter((p) => p.page !== false);

const driveId = (url) => url.match(/\/d\/([^/]+)/)?.[1] ?? new URL(url).searchParams.get('id');

let made = 0;
let failed = 0;
for (const p of pieces) {
  if (only.length && !only.includes(p.id)) continue;
  const file = path.join(out, `${p.id}.jpg`);
  if (fs.existsSync(file) && !force && !only.length) continue;
  const id = driveId(p.file);
  if (!id) {
    console.warn(`${p.from}: ${p.id} has no Google Drive file id in ${p.file}`);
    failed++;
    continue;
  }
  try {
    const res = await fetch(`https://drive.google.com/thumbnail?id=${id}&sz=w1600`, { redirect: 'follow', signal: AbortSignal.timeout(120_000) });
    const type = res.headers.get('content-type') || '';
    if (!res.ok || !type.startsWith('image/')) throw new Error(`HTTP ${res.status} ${type}: is the file shared with anyone who has the link?`);
    const buf = Buffer.from(await res.arrayBuffer());
    await sharp(buf)
      .flatten({ background: '#ffffff' })
      .resize({ width: 720, withoutEnlargement: true })
      .jpeg({ quality: 84, mozjpeg: true, chromaSubsampling: '4:4:4' })
      .toFile(file);
    const meta = await sharp(file).metadata();
    console.log(`page ${p.id} ${meta.width}x${meta.height}`);
    made++;
  } catch (e) {
    console.warn(`${p.from}: ${p.id} failed: ${e.message}`);
    failed++;
  }
}
console.log(`${made} made, ${failed} failed, ${pieces.length} pieces with a page`);
if (failed) process.exitCode = 1;
