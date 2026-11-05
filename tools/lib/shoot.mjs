// Screenshot helper used by tools/shots.mjs and ad hoc checks.
// node tools/lib/shoot.mjs <url> <out.png> <width> [height] [--full]
import { chromium } from 'playwright';
const [url, out, width = '1440', height = '900', ...flags] = process.argv.slice(2);
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: Number(width), height: Number(height) }, reducedMotion: flags.includes('--motion') ? 'no-preference' : 'reduce' });
await page.goto(url, { waitUntil: 'networkidle' });
if (flags.includes('--full')) {
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); }
    window.scrollTo(0, 0);
  });
  await page.waitForLoadState('networkidle');
}
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(400);
await page.screenshot({ path: out, fullPage: flags.includes('--full') });
await browser.close();
