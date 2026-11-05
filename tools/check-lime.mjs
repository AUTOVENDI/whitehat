// npm run check:lime
// Lime share: full-page screenshots of every page at 1440 and 390 px, and the
// share of pixels that are lime (#C6F432) or lime-hover (#A9D61F), counting
// anti-aliased edges as lime when they are close to either. No page may be
// above 10% (brief section 4). The style guide is a component catalogue and
// is reported but not gated.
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
      for (let i = 0; i < data.length; i += 3) if (near(data[i], data[i + 1], data[i + 2])) lime++;
      const share = (lime / (info.width * info.height)) * 100;
      results.push({ page: p, width, height: info.height, share: Math.round(share * 100) / 100 });
    }
    await ctx.close();
  }
  await browser.close();
});

fs.mkdirSync('reports', { recursive: true });
fs.writeFileSync('reports/lime.json', JSON.stringify(results, null, 2));
const gated = results.filter((r) => r.page !== '/style-guide/');
const over = gated.filter((r) => r.share > LIMIT);
console.log('Lime share (percent of page pixels)');
console.log('page'.padEnd(40) + '1440'.padStart(8) + '390'.padStart(8));
for (const p of pages) {
  const a = results.find((r) => r.page === p && r.width === 1440);
  const b = results.find((r) => r.page === p && r.width === 390);
  console.log(p.padEnd(40) + `${a?.share.toFixed(2)}%`.padStart(8) + `${b?.share.toFixed(2)}%`.padStart(8) + (p === '/style-guide/' ? '  (not gated)' : ''));
}
if (over.length) {
  console.log(`\n${over.length} page widths above ${LIMIT}%:`);
  over.forEach((r) => console.log(`  ${r.page} at ${r.width}px: ${r.share}%`));
  process.exit(1);
}
console.log(`\nNo page above ${LIMIT}%. Highest: ${Math.max(...gated.map((r) => r.share)).toFixed(2)}%.`);
