// node tools/lib/split.mjs <image> <outPrefix> [width=760] [chunk=1900]
import sharp from 'sharp';
const [src, prefix, width = '760', chunk = '1900'] = process.argv.slice(2);
const meta = await sharp(src).metadata();
const w = Number(width);
const scale = w / meta.width;
const h = Math.round(meta.height * scale);
const buf = await sharp(src).resize(w).toBuffer();
const n = Math.ceil(h / Number(chunk));
for (let i = 0; i < n; i++) {
  const top = i * Number(chunk);
  await sharp(buf).extract({ left: 0, top, width: w, height: Math.min(Number(chunk), h - top) }).toFile(`${prefix}-${i}.png`);
}
console.log(`${src}: ${meta.width}x${meta.height} -> ${n} parts`);
