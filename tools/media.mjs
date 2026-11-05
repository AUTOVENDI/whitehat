// npm run media
// Turns the real photographs and test clips in media-src/ into the site's
// high-contrast black and white versions (brand book, Imagery: "Publish in
// high-contrast black and white by default").
//
//   photos -> src/assets/photos/<id>.jpg   (masters; Astro makes AVIF and WebP)
//   clips  -> public/media/clips/<id>.mp4  (muted, H.264, black and white)
//             src/assets/posters/<id>.jpg   (poster frame, black and white)
//
// Missing sources? Run `node tools/fetch-media.mjs` first.
// Clips need ffmpeg: set FFMPEG_PATH, or have ffmpeg on PATH.

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import sharp from 'sharp';

const root = path.resolve(import.meta.dirname, '..');
const config = JSON.parse(fs.readFileSync(path.join(root, 'tools/media.config.json'), 'utf8'));
const src = (p) => path.join(root, 'media-src', p);
const only = process.argv.slice(2); // optional ids

const out = {
  photos: path.join(root, 'src/assets/photos'),
  posters: path.join(root, 'src/assets/posters'),
  clips: path.join(root, 'public/media/clips'),
};
for (const dir of Object.values(out)) fs.mkdirSync(dir, { recursive: true });

/** High-contrast black and white, with no tint. Stretch the histogram, add
 *  contrast around the midpoint, then a light sharpen for small sources. */
async function blackAndWhite(input, file) {
  const img = sharp(input).rotate().grayscale();
  // Stretch: ignore the extreme 0.5% so a stray highlight does not flatten the rest.
  const { data, info } = await img.clone().raw().toBuffer({ resolveWithObject: true });
  const hist = new Uint32Array(256);
  for (let i = 0; i < data.length; i += info.channels) hist[data[i]]++;
  const total = data.length / info.channels;
  const cut = total * 0.005;
  let lo = 0, hi = 255, acc = 0;
  for (let v = 0; v < 256; v++) { acc += hist[v]; if (acc > cut) { lo = v; break; } }
  acc = 0;
  for (let v = 255; v >= 0; v--) { acc += hist[v]; if (acc > cut) { hi = v; break; } }
  const stretch = 255 / Math.max(1, hi - lo);
  const contrast = 1.18;
  // y = contrast * (stretch * (x - lo) - 128) + 128
  const a = contrast * stretch;
  const b = contrast * (-stretch * lo - 128) + 128;
  await img
    .linear(a, b)
    .sharpen({ sigma: 0.6 })
    .toColourspace('b-w')
    .jpeg({ quality: 90, mozjpeg: true, chromaSubsampling: '4:4:4' })
    .toFile(file);
  const meta = await sharp(file).metadata();
  return `${meta.width}x${meta.height}`;
}

function ffmpegPath() {
  if (process.env.FFMPEG_PATH) return process.env.FFMPEG_PATH;
  return 'ffmpeg';
}

function ffmpeg(args) {
  execFileSync(ffmpegPath(), ['-hide_banner', '-loglevel', 'error', '-y', ...args], { stdio: 'inherit' });
}

for (const photo of config.photos) {
  if (only.length && !only.includes(photo.id)) continue;
  const input = src(photo.src);
  if (!fs.existsSync(input)) { console.warn(`missing ${photo.src}`); continue; }
  const size = await blackAndWhite(input, path.join(out.photos, `${photo.id}.jpg`));
  console.log(`photo ${photo.id} ${size}`);
}

for (const clip of config.clips) {
  if (only.length && !only.includes(clip.id)) continue;
  const input = src(clip.src);
  if (!fs.existsSync(input)) { console.warn(`missing ${clip.src}`); continue; }
  const trim = [];
  if (clip.start) trim.push('-ss', String(clip.start));
  if (clip.duration) trim.push('-t', String(clip.duration));
  const mp4 = path.join(out.clips, `${clip.id}.mp4`);
  // Black and white (hue=s=0 keeps neutral chroma), a little contrast,
  // at most 540 px wide, no sound, fast start for streaming.
  ffmpeg([
    ...trim, '-i', input,
    '-an',
    '-vf', "hue=s=0,eq=contrast=1.15:brightness=0.01,scale='min(540,iw)':-2:flags=lanczos",
    '-c:v', 'libx264', '-profile:v', 'high', '-preset', 'slow', '-crf', '27',
    '-pix_fmt', 'yuv420p', '-movflags', '+faststart',
    mp4,
  ]);
  const frame = path.join(out.posters, `${clip.id}.png`);
  ffmpeg(['-ss', String(clip.posterAt ?? 1), '-i', mp4, '-frames:v', '1', frame]);
  const size = await blackAndWhite(frame, path.join(out.posters, `${clip.id}.jpg`));
  fs.rmSync(frame);
  const kb = Math.round(fs.statSync(mp4).size / 1024);
  console.log(`clip ${clip.id} ${kb} KB, poster ${size}`);
}
