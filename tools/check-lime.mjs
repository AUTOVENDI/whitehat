// npm run check:lime
// Lime share: full-page screenshots of every page at 1440 and 390 px, and the
// share of pixels that are lime (#C6F432) or lime-hover (#A9D61F), counting
// anti-aliased edges as lime when they are close to either. No page may be
// above 10% (brief section 4). Black and white shares are reported too: the
// brief asks for about 90% split roughly evenly across the site.
import { chromium } from 'playwright';
import sharp from 'sharp';
import fs from 'node:fs';
import { listPages, withServer, pageName } from './lib/pages.mjs';

const dir = process.env.OUT_DIR || 'dist';
const LIMIT = 10;
const widths = [1440, 390];
const targets = [
  [198, 244, 50],
  [169, 214, 31],
];
const near = (r, g, b) => targets.some(([R, G, B]) => Math.abs(r - R) + Math.abs(g - G) + Math.abs(b - B) <= 60);

const pages = listPages(dir);
const results = [];
const shotsDir = process.env.LIME_SHOTS || '';

await withServer(dir, async (base) => {
  const browser = await chromium.launch();
  for (const width of widths) {
    const ctx = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: 'reduce', deviceScaleFactor: 1 });
    const page = await ctx.newPage();
    for (const p of pages) {
      await page.goto(base + p, { waitUntil: 'networkidle' });
      await page.evaluate(async () => {
        // The browser skips these until they are near the screen. They count.
        document.querySelectorAll('.wb, .show__panels').forEach((el) => { el.style.contentVisibility = 'visible'; });
        for (let y = 0; y < document.body.scrollHeight; y += 700) {
          window.scrollTo(0, y);
          await new Promise((r) => setTimeout(r, 40));
        }
        window.scrollTo(0, 0);
      });
      await page.waitForTimeout(250);
      const png = await page.screenshot({ fullPage: true });
      if (shotsDir) fs.writeFileSync(`${shotsDir}/${pageName(p)}-${width}.png`, png);
      const { data, info } = await sharp(png).removeAlpha().raw().toBuffer({ resolveWithObject: true });
      let lime = 0;
      let black = 0;
      let white = 0;
      for (let i = 0; i < data.length; i += 3) {
        const [r, g, b] = [data[i], data[i + 1], data[i + 2]];
        if (near(r, g, b)) lime++;
        else if (r < 40 && g < 40 && b < 40) black++;
        else if (r > 215 && g > 215 && b > 215) white++;
      }
      const total = info.width * info.height;
      const pct = (n) => Math.round((n / total) * 10000) / 100;
      results.push({ page: p, width, height: info.height, share: pct(lime), black: pct(black), white: pct(white) });
    }
    await ctx.close();
  }
  await browser.close();
});

fs.mkdirSync('reports', { recursive: true });
// Each build keeps its own results: reports/lime.json for dist, and for
// example reports/lime-dist-mono.json for the black and white build.
const out = dir === 'dist' ? 'reports/lime.json' : `reports/lime-${dir.replace(/[^a-z0-9-]/gi, '')}.json`;
fs.writeFileSync(out, JSON.stringify(results, null, 2));
const gated = results;
const over = gated.filter((r) => r.share > LIMIT);
console.log('Lime share (percent of page pixels)');
console.log('page'.padEnd(40) + '1440'.padStart(8) + '390'.padStart(8));
for (const p of pages) {
  const a = results.find((r) => r.page === p && r.width === 1440);
  const b = results.find((r) => r.page === p && r.width === 390);
  console.log(p.padEnd(40) + `${a?.share.toFixed(2)}%`.padStart(8) + `${b?.share.toFixed(2)}%`.padStart(8));
}
if (over.length) {
  console.log(`\n${over.length} page widths above ${LIMIT}%:`);
  over.forEach((r) => console.log(`  ${r.page} at ${r.width}px: ${r.share}%`));
  process.exit(1);
}
const avg = (k) => (gated.reduce((s, r) => s + r[k] * r.height, 0) / gated.reduce((s, r) => s + r.height, 0)).toFixed(1);
console.log(`\nNo page above ${LIMIT}%. Highest: ${Math.max(...gated.map((r) => r.share)).toFixed(2)}%.`);
console.log(`Across the site: black ${avg('black')}%, white ${avg('white')}%, lime ${avg('share')}%.`);
