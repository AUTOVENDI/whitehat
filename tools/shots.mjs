// npm run shots
// Screenshots of every page at 390 and 1440 px for the visual review, into
// docs/qa/screens. Full page, lazy images loaded, reduced motion.
import { chromium } from 'playwright';
import fs from 'node:fs';
import { listPages, withServer, pageName } from './lib/pages.mjs';

const dir = process.env.OUT_DIR || 'dist';
const out = process.env.SHOTS_DIR || 'docs/qa/screens';
const only = process.argv.slice(2);
fs.mkdirSync(out, { recursive: true });
const pages = listPages(dir).filter((p) => !only.length || only.includes(p));

await withServer(dir, async (base) => {
  const browser = await chromium.launch();
  for (const width of [1440, 390]) {
    const ctx = await browser.newContext({ viewport: { width, height: width === 390 ? 844 : 900 }, reducedMotion: 'reduce' });
    const page = await ctx.newPage();
    for (const p of pages) {
      await page.goto(base + p, { waitUntil: 'networkidle' });
      await page.evaluate(async () => {
        // The browser skips these until they are near the screen. A full-page
        // picture has to show them.
        document.querySelectorAll('.wb, .show__panels').forEach((el) => { el.style.contentVisibility = 'visible'; });
        for (let y = 0; y < document.body.scrollHeight; y += 700) {
          window.scrollTo(0, y);
          await new Promise((r) => setTimeout(r, 50));
        }
        window.scrollTo(0, 0);
      });
      await page.waitForTimeout(300);
      await page.screenshot({ path: `${out}/${pageName(p)}-${width}.jpg`, fullPage: true, type: 'jpeg', quality: 72 });
    }
    await ctx.close();
  }
  await browser.close();
});
console.log(`Saved ${pages.length * 2} screenshots to ${out}`);
