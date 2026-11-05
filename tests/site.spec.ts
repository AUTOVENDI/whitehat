// Every page: axe finds no violations, no console errors, no horizontal
// scroll at six widths. Plus the header action swap, the phone menu,
// redirects, real 404s and security headers.
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { listPages } from '../tools/lib/pages.mjs';

const pages: string[] = listPages(process.env.OUT_DIR || 'dist');
const widths = [320, 390, 768, 1024, 1440, 1920];

test.use({ reducedMotion: 'reduce' });

for (const path of pages) {
  test(`axe and console: ${path}`, async ({ page }) => {
    const errors: string[] = [];
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
    page.on('pageerror', (e) => errors.push(e.message));
    await page.goto(path, { waitUntil: 'networkidle' });
    const results = await new AxeBuilder({ page: page as never })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'])
      .analyze();
    const violations = results.violations.map((v) => `${v.id}: ${v.help} (${v.nodes.map((n) => n.target.join(' ')).slice(0, 3).join(' | ')})`);
    expect(violations, violations.join('\n')).toEqual([]);
    expect(errors, errors.join('\n')).toEqual([]);
  });

  test(`no horizontal scroll at six widths: ${path}`, async ({ page }) => {
    for (const width of widths) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(path, { waitUntil: 'load' });
      const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(over, `${path} at ${width}px scrolls sideways by ${over}px`).toBeLessThanOrEqual(0);
    }
  });
}

test('header action: outlined while another lime element is on screen, lime otherwise', async ({ page }) => {
  await page.goto('/');
  const action = page.locator('[data-header-action]');
  await expect(action).toHaveAttribute('data-state', 'quiet');
  await page.evaluate(() => window.scrollTo(0, document.querySelector('#about')!.getBoundingClientRect().top + window.scrollY));
  await expect(action).toHaveAttribute('data-state', 'lime');
  await page.evaluate(() => document.querySelector('[data-theme="lime"]')!.scrollIntoView());
  await expect(action).toHaveAttribute('data-state', 'quiet');
});

test('at most one lime button in the viewport at any scroll position', async ({ page }) => {
  await page.goto('/');
  const height = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < height; y += 300) {
    await page.evaluate((top) => window.scrollTo(0, top), y);
    await page.waitForTimeout(60);
    const count = await page.evaluate(() => {
      const lime = 'rgb(198, 244, 50)';
      return Array.from(document.querySelectorAll('.btn')).filter((b) => {
        const r = b.getBoundingClientRect();
        if (r.bottom <= 80 && !b.closest('header')) return false;
        if (r.bottom <= 0 || r.top >= window.innerHeight || r.width === 0) return false;
        return getComputedStyle(b, '::before').backgroundColor === lime;
      }).length;
    });
    expect(count, `lime buttons visible at scroll ${y}`).toBeLessThanOrEqual(1);
  }
});

test('phone menu opens, traps the page and closes with Escape', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const button = page.locator('[data-menu-button]');
  await button.click();
  await expect(button).toHaveAttribute('aria-expanded', 'true');
  await expect(page.locator('#site-menu')).toBeVisible();
  await expect(page.locator('#main')).toHaveAttribute('inert', '');
  await page.keyboard.press('Escape');
  await expect(button).toHaveAttribute('aria-expanded', 'false');
  await expect(button).toBeFocused();
});

test('old URLs redirect permanently', async ({ request }) => {
  for (const [from, to] of [['/project_details.html', '/work/'], ['/index.html', '/']]) {
    const res = await request.get(from, { maxRedirects: 0 });
    expect(res.status()).toBe(301);
    expect(res.headers()['location']).toBe(to);
  }
});

test('unknown pages return 404 with Output Y = 0', async ({ page }) => {
  const res = await page.goto('/no-such-page/');
  expect(res?.status()).toBe(404);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Output Y = 0.');
});

test('security headers and security.txt', async ({ request }) => {
  const res = await request.get('/');
  const h = res.headers();
  expect(h['content-security-policy']).toContain("script-src 'self'");
  expect(h['content-security-policy']).toContain("frame-ancestors 'none'");
  expect(h['x-content-type-options']).toBe('nosniff');
  const txt = await (await request.get('/.well-known/security.txt')).text();
  expect(txt).toMatch(/^Contact: mailto:/m);
  expect(txt).toMatch(/^Expires: \d{4}-/m);
});

test('the CSP holds: no inline scripts or styles in any page', async ({ request }) => {
  for (const path of pages) {
    const html = await (await request.get(path)).text();
    const inlineScripts = [...html.matchAll(/<script(?![^>]*\bsrc=)(?![^>]*application\/ld\+json)[^>]*>/g)];
    expect(inlineScripts.length, `${path} has an inline script`).toBe(0);
    expect(/<style[\s>]/.test(html), `${path} has an inline style element`).toBe(false);
    expect(/\sstyle="/.test(html), `${path} has a style attribute`).toBe(false);
  }
});
