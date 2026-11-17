// npm run media
// Turns the real photographs and test clips in media-src/ into the site's
// versions. The brand book publishes images in high-contrast black and white
// by default; since 5 Nov 2026 the owner also wants them to turn to their
// real colour on hover, so each one is kept in colour too.
//
//   photos -> src/assets/photos/<id>.jpg         (black and white masters, for
//                                                 search results and sharing)
//             src/assets/photos-colour/<id>.jpg  (colour masters; the page shows
//                                                 them through a black and white
//                                                 filter until hover)
//   clips  -> public/media/clips/<id>.mp4        (muted, H.264, colour; the page
//                                                 shows them in black and white
//                                                 until hover or play)
//             src/assets/posters/<id>.jpg         (poster frame, colour)
//
// A photo can also be a still from a clip (`frameOf`), cropped like the clip.
// Missing sources? Run `node tools/fetch-media.mjs` first.
// Clips need ffmpeg: set FFMPEG_PATH, or have ffmpeg on PATH.

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import sharp from 'sharp';

const root = path.resolve(import.meta.dirname, '..');
const config = JSON.parse(fs.readFileSync(path.join(root, 'tools/media.config.json'), 'utf8'));
const src = (p) => path.join(root, 'media-src', p);
const only = process.argv.slice(2); // optional ids

const out = {
  photos: path.join(root, 'src/assets/photos'),
  colour: path.join(root, 'src/assets/photos-colour'),
  posters: path.join(root, 'src/assets/posters'),
  clips: path.join(root, 'public/media/clips'),
};
for (const dir of Object.values(out)) fs.mkdirSync(dir, { recursive: true });

/** The tonal stretch both versions share: ignore the extreme 0.5% of the
 *  grey histogram so a stray highlight does not flatten the rest. */
async function levels(input) {
  const { data, info } = await sharp(input).rotate().grayscale().raw().toBuffer({ resolveWithObject: true });
  const hist = new Uint32Array(256);
  for (let i = 0; i < data.length; i += info.channels) hist[data[i]]++;
  const total = data.length / info.channels;
  const cut = total * 0.005;
  let lo = 0, hi = 255, acc = 0;
  for (let v = 0; v < 256; v++) { acc += hist[v]; if (acc > cut) { lo = v; break; } }
  acc = 0;
  for (let v = 255; v >= 0; v--) { acc += hist[v]; if (acc > cut) { hi = v; break; } }
  return { lo, stretch: 255 / Math.max(1, hi - lo) };
}

/** At most `width` pixels wide, when the photo sets one: a phone screenshot
 *  never shows wider than about 330 px, so its masters need no more than 800. */
const fit = (img, width) => (width ? img.resize({ width, withoutEnlargement: true }) : img);

/** High-contrast black and white, with no tint: stretch, contrast around the
 *  midpoint, a light sharpen. */
async function blackAndWhite(input, file, width) {
  const { lo, stretch } = await levels(input);
  const contrast = 1.18;
  // y = contrast * (stretch * (x - lo) - 128) + 128
  const a = contrast * stretch;
  const b = contrast * (-stretch * lo - 128) + 128;
  await fit(sharp(input).rotate(), width)
    .grayscale()
    .linear(a, b)
    .sharpen({ sigma: 0.6 })
    .toColourspace('b-w')
    .jpeg({ quality: 90, mozjpeg: true, chromaSubsampling: '4:4:4' })
    .toFile(file);
  const meta = await sharp(file).metadata();
  return `${meta.width}x${meta.height}`;
}

/** The same photograph in colour: the same stretch on every channel, so a
 *  grey filter with the same contrast (tokens.css, --tone-photo) gives back
 *  the black and white version, and removing the filter shows real colour. */
async function colour(input, file, width) {
  const { lo, stretch } = await levels(input);
  await fit(sharp(input).rotate(), width)
    .flatten({ background: '#000000' })
    .linear(stretch, -stretch * lo)
    .sharpen({ sigma: 0.6 })
    .jpeg({ quality: 88, mozjpeg: true, chromaSubsampling: '4:4:4' })
    .toFile(file);
}

function ffmpegPath() {
  if (process.env.FFMPEG_PATH) return process.env.FFMPEG_PATH;
  return 'ffmpeg';
}

function ffmpeg(args) {
  execFileSync(ffmpegPath(), ['-hide_banner', '-loglevel', 'error', '-y', ...args], { stdio: 'inherit' });
}

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'wh-media-'));

for (const photo of config.photos) {
  if (only.length && !only.includes(photo.id)) continue;
  let input = src(photo.src ?? '');
  if (photo.frameOf) {
    // A still from a clip: one frame, cropped like the clip.
    const clip = src(photo.frameOf.src);
    if (!fs.existsSync(clip)) { console.warn(`missing ${photo.frameOf.src}`); continue; }
    input = path.join(tmp, `${photo.id}.png`);
    const vf = photo.frameOf.crop ? ['-vf', `crop=${photo.frameOf.crop}`] : [];
    ffmpeg(['-ss', String(photo.frameOf.at), '-i', clip, '-frames:v', '1', ...vf, input]);
  }
  if (!fs.existsSync(input)) { console.warn(`missing ${photo.src}`); continue; }
  const size = await blackAndWhite(input, path.join(out.photos, `${photo.id}.jpg`), photo.width);
  await colour(input, path.join(out.colour, `${photo.id}.jpg`), photo.width);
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
  // Colour, at most 540 px wide (a landscape screen recording may set its
  // own width), no sound, fast start for streaming. The page applies the
  // black and white (hue=s=0 and contrast 1.15 before 5 Nov 2026) as a filter.
  const width = clip.width ?? 540;
  const vf = [clip.crop && `crop=${clip.crop}`, `scale='min(${width},iw)':-2:flags=lanczos`].filter(Boolean).join(',');
  ffmpeg([
    ...trim, '-i', input,
    '-an',
    '-vf', vf,
    '-c:v', 'libx264', '-profile:v', 'high', '-preset', 'slow', '-crf', '27',
    '-pix_fmt', 'yuv420p', '-movflags', '+faststart',
    mp4,
  ]);
  const frame = path.join(tmp, `${clip.id}-poster.png`);
  ffmpeg(['-ss', String(clip.posterAt ?? 1), '-i', mp4, '-frames:v', '1', frame]);
  await colour(frame, path.join(out.posters, `${clip.id}.jpg`));
  const meta = await sharp(path.join(out.posters, `${clip.id}.jpg`)).metadata();
  const kb = Math.round(fs.statSync(mp4).size / 1024);
  console.log(`clip ${clip.id} ${kb} KB, poster ${meta.width}x${meta.height}`);
}

fs.rmSync(tmp, { recursive: true, force: true });
