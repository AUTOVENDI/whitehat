// Search and assistants, in a browser: what tools/check-seo.mjs cannot see by
// reading files. The answer on each guide is on the first screen, at the
// owner's laptop size and on a phone; the structured data parses in the page;
// a client that asks for Markdown gets Markdown; machine files are not indexed.
import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';

const dir = process.env.OUT_DIR || 'dist';
const guides = fs
  .readdirSync(path.join(dir, 'guides'), { withFileTypes: true })
  .filter((e) => e.isDirectory())
  .map((e) => `/guides/${e.name}/`);

test.use({ reducedMotion: 'reduce' });

for (const size of [
  { width: 1536, height: 730 },
  { width: 390, height: 844 },
]) {
  test(`every guide's short answer is on the first screen at ${size.width} by ${size.height}`, async ({ page }) => {
    expect(guides.length).toBeGreaterThanOrEqual(8);
    await page.setViewportSize(size);
    for (const g of guides) {
      await page.goto(g);
      const box = await page.locator('.answer__text').boundingBox();
      expect(box, `${g}: no answer`).not.toBeNull();
      // The first line of the answer at least, under the header and above the fold.
      expect(box!.y, `${g}: the answer starts below the first screen`).toBeLessThan(size.height - 40);
    }
  });
}

test('the structured data parses in the page and names the studio', async ({ page }) => {
  for (const p of ['/', '/services/hardware/', '/work/skylock/', guides[0], '/pakistan/', '/log/']) {
    await page.goto(p);
    const raw = await page.locator('script[type="application/ld+json"]').textContent();
    const graph = JSON.parse(raw!)['@graph'] as Record<string, unknown>[];
    const org = graph.find((n) => n['@type'] === 'Organization');
    expect(org?.name, p).toBe('WhiteHat Design Studio');
    expect(graph.some((n) => String(n['@id']).endsWith('#webpage')), p).toBe(true);
  }
});

test('a client that asks for Markdown gets the Markdown page', async ({ request }) => {
  const res = await request.get('/work/skylock/', { headers: { Accept: 'text/markdown, text/html;q=0.8' } });
  expect(res.status()).toBe(200);
  expect(res.url()).toMatch(/\/work\/skylock\/index\.md$/);
  expect(res.headers()['content-type']).toContain('text/markdown');
  const md = await res.text();
  expect(md.startsWith('# SKYLOCK')).toBe(true);
  expect(md).toContain('https://www.whitehatdesignstudio.com/work/skylock/');
  // A browser still gets the page.
  const html = await request.get('/work/skylock/', { headers: { Accept: 'text/html,application/xhtml+xml,*/*;q=0.8' } });
  expect(html.headers()['content-type']).toContain('text/html');
});

test('the files for machines are served, and kept out of the index', async ({ request }) => {
  for (const f of ['/llms.txt', '/llms-full.txt', '/work/skylock/index.md']) {
    const res = await request.get(f);
    expect(res.status(), f).toBe(200);
    expect(res.headers()['x-robots-tag'], f).toContain('noindex');
  }
  const home = await request.get('/');
  expect(home.headers()['link']).toContain('</llms.txt>; rel="describedby"');
  const robots = await (await request.get('/robots.txt')).text();
  expect(robots).toContain('User-agent: OAI-SearchBot');
  expect(robots).not.toMatch(/^Disallow: \/\s*$/m);
  const rss = await request.get('/rss.xml');
  expect(await rss.text()).toContain('<rss version="2.0"');
});

test('a guide waiting for a fact is published only once the fact is in', async ({ request }) => {
  const facts = fs.readFileSync('content/facts.yaml', 'utf8');
  const waiting = /^\s*legalName:\s*null/m.test(facts);
  const page = await request.get('/guides/verify-a-company-in-pakistan/');
  const llms = await (await request.get('/llms.txt')).text();
  if (waiting) {
    expect(page.status()).toBe(404);
    expect(llms).not.toContain('verify-a-company-in-pakistan');
  } else {
    expect(page.status()).toBe(200);
    expect(llms).toContain('verify-a-company-in-pakistan');
    // It sends readers to check us, so the registered name must be there to check.
    const legal = facts.match(/^\s*legalName:\s*(.+)$/m)![1].trim();
    expect(await (await request.get('/procurement/')).text()).toContain(legal);
  }
});
