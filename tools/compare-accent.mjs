// node tools/compare-accent.mjs
// Home page in the lime build and the mono build (PUBLIC_ACCENT=mono), at
// desktop and phone sizes, for the QA report (brief section 4).
import { chromium } from 'playwright';
import { withServer } from './lib/pages.mjs';

const shots = [];
for (const [build, dir] of [['lime', 'dist'], ['mono', 'dist-mono']]) {
  await withServer(dir, async (base) => {
    const browser = await chromium.launch();
    for (const [name, width, height] of [['desktop', 1440, 900], ['phone', 390, 844]]) {
      const page = await browser.newPage({ viewport: { width, height }, reducedMotion: 'reduce' });
      await page.goto(base + '/', { waitUntil: 'networkidle' });
      const file = `docs/qa/accent-${build}-${name}.png`;
      await page.screenshot({ path: file });
      // A second view scrolled to the truth table and the closing band.
      await page.evaluate(() => document.querySelector('#about')?.scrollIntoView());
      await page.screenshot({ path: `docs/qa/accent-${build}-${name}-table.png` });
      await page.evaluate(() => document.querySelector('[data-theme="lime"]')?.scrollIntoView({ block: 'center' }));
      await page.waitForTimeout(150);
      await page.screenshot({ path: `docs/qa/accent-${build}-${name}-band.png` });
      shots.push(file);
      await page.close();
    }
    await browser.close();
  });
}
console.log(shots.join('\n'));
