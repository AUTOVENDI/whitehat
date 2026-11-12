// Growth work (owner, 12 Nov 2026: "include all these for growth") and the
// quality platform's screen recording, added the same day. The growth files
// were made partly at and for other agencies, so the page has to say whose
// name each one carries, quote only figures that come with what they cost,
// and open the real file.
import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import { parse } from 'yaml';

const services = fs
  .readdirSync('content/growth')
  .filter((f) => f.endsWith('.yaml'))
  .map((f) => ({ id: f.replace(/\.yaml$/, ''), ...parse(fs.readFileSync(`content/growth/${f}`, 'utf8')) }));
const shown = services.filter((s) => s.pieces.length > 0);
const pieces = shown.flatMap((s) => s.pieces);

test.describe('the growth work page', () => {
  test('shows every service with files, and no service without', async ({ page }) => {
    await page.goto('/work/growth/');
    for (const s of services) {
      await expect(page.locator(`section#${s.id}`), s.id).toHaveCount(s.pieces.length ? 1 : 0);
    }
    await expect(page.locator('.gpiece, .greg__row')).toHaveCount(pieces.length);
    await expect(page.locator('h1')).toHaveText('Growth work.');
    await expect(page.locator('.phero .lead')).toContainText(`${pieces.length} files`);
  });

  test('every piece opens its own file on Google Drive', async ({ page }) => {
    await page.goto('/work/growth/');
    const hrefs = await page.locator('.gpiece__link, .greg__name a').evaluateAll((els) => els.map((e) => e.getAttribute('href')));
    expect(hrefs).toHaveLength(pieces.length);
    expect(new Set(hrefs).size).toBe(pieces.length);
    for (const href of hrefs) expect(href).toMatch(/^https:\/\/drive\.google\.com\/file\/d\/[\w-]+\/view$/);
  });

  test("says whose name a file carries wherever it carries another agency's", async ({ page }) => {
    await page.goto('/work/growth/');
    for (const p of pieces.filter((x) => x.credit)) {
      await expect(page.locator(`#${p.id}`), p.id).toContainText(p.credit);
    }
    // Globital's own case studies are credited, every one of them.
    const globital = pieces.filter((p) => /Globital/.test(p.credit ?? ''));
    expect(globital.length).toBeGreaterThan(0);
    await expect(page.getByText('A Globital case study')).toHaveCount(globital.length);
  });

  test('quotes a result only with what it cost', async ({ page }) => {
    await page.goto('/work/growth/');
    const results = await page.locator('.gpiece__result').allTextContents();
    expect(results.length).toBeGreaterThan(0);
    for (const r of results) expect(r, r).toMatch(/[$£R]\d/);
    // A file whose own figures disagree is listed with no result.
    await expect(page.locator('#ads-meal-plans .gpiece__result')).toHaveCount(0);
  });

  test('shows each first page whole, at rest in black and white', async ({ page }) => {
    await page.goto('/work/growth/');
    const img = page.locator('#ads-housing img');
    await img.scrollIntoViewIfNeeded();
    await expect.poll(() => img.evaluate((i: HTMLImageElement) => i.complete && i.naturalWidth)).toBeTruthy();
    expect(await img.evaluate((i) => getComputedStyle(i).objectFit)).toBe('contain');
    expect(await img.evaluate((i) => getComputedStyle(i).filter)).toContain('grayscale(1)');
  });

  test('is reached from the Growth practice, the work index, the menu and the footer', async ({ page }) => {
    await page.goto('/services/growth/');
    const evidence = page.locator('section', { has: page.locator('#evidence-title') });
    await expect(evidence.locator('a[href^="/work/growth/#"]')).toHaveCount(shown.length);
    await expect(evidence).not.toContainText('no growth results');
    await page.goto('/work/');
    await expect(page.locator('a[href="/work/growth/"]').first()).toBeAttached();
    await expect(page.locator('#mega-work a[href="/work/growth/"]').first()).toBeAttached();
    await expect(page.locator('footer a[href="/work/growth/"]')).toHaveCount(1);
  });
});

test.describe('the quality platform recording', () => {
  test('leads the case study with a still and plays in full', async ({ page }) => {
    await page.goto('/work/quality-inspection-platform/');
    await expect(page.locator('.chero__media img')).toBeVisible();
    const video = page.locator('.film video');
    await expect(video).toHaveCount(1);
    await expect(video.locator('source')).toHaveAttribute('src', '/media/clips/quality-dashboard.mp4');
    await expect(page.locator('.film')).toContainText('No inspections were logged in the periods shown');
    // The diagram no longer claims the screens are unpublished.
    await expect(page.locator('main')).not.toContainText('its screens are not shown');
  });

  test('is in the log, dated from the recording', async ({ page }) => {
    await page.goto('/log/');
    await expect(page.locator('#quality-dashboard')).toContainText('2026-09-05');
    const res = await page.request.get('/media/clips/quality-dashboard.mp4');
    expect(res.status()).toBe(200);
  });
});
