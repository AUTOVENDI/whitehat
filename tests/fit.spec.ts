// Nothing is taller than the screen. The owner's screen is 1920 by 1080 at 125%,
// which leaves a browser window of about 1536 by 730, and a photograph that looked
// fine at 1440 by 900 stood more than two screens tall there (6 Nov 2026). Each
// picture on the site has to be seen whole, and the first screen of a page has to
// hold what that page is about.
import { test, expect, type Page } from '@playwright/test';
import { listPages } from '../tools/lib/pages.mjs';

const pages: string[] = listPages(process.env.OUT_DIR || 'dist').filter((p: string) => p.endsWith('/'));
// Case studies. The growth work and apps pages live under /work/ too, but they
// are portfolios, not one machine or one app on a first screen.
const cases = pages.filter((p) => /^\/work\/.+/.test(p) && p !== '/work/growth/' && p !== '/work/apps/');
const services = pages.filter((p) => /^\/services\/.+/.test(p));

const OWNER = { width: 1536, height: 730 };
const LAPTOPS = [OWNER, { width: 1366, height: 650 }, { width: 1280, height: 600 }, { width: 1440, height: 790 }];
const SCREENS = [...LAPTOPS, { width: 1920, height: 950 }, { width: 2560, height: 1300 }, { width: 1024, height: 660 }, { width: 820, height: 1100 }, { width: 390, height: 844 }, { width: 360, height: 640 }];

test.use({ reducedMotion: 'reduce' });

/** Runs in the page: whatever cannot be seen whole under the header. */
function tooTall() {
  const room = innerHeight - document.querySelector('.site-header')!.getBoundingClientRect().height;
  const found: string[] = [];
  const name = (el: Element) => `${el.tagName.toLowerCase()}.${(el.getAttribute('class') ?? '').split(' ')[0]} ${el.getAttribute('alt') ?? ''}`.trim();
  const check = (el: Element, limit = room) => {
    const h = el.getBoundingClientRect().height;
    if (h > limit) found.push(`${name(el)} is ${Math.round(h)} tall with ${Math.round(limit)} to spare`);
  };
  document.querySelectorAll('main img, main video, main canvas, main .board__svg, main .scene__stage, main .photo__frame, main .clip__frame').forEach((el) => check(el));
  // The code editor fits one screen at every size: on a phone it shows one pane at a time.
  document.querySelectorAll('main .wb').forEach((el) => check(el));
  // Below 1100 px these stack into a column to read down, not one thing to see at once.
  if (innerWidth >= 1100) document.querySelectorAll('main .lead-work, main .wcard').forEach((el) => check(el));
  // Pinned and taller than the window, the end of it could never be reached.
  document.querySelectorAll('main *').forEach((el) => {
    const s = getComputedStyle(el);
    if (s.position === 'sticky') check(el, innerHeight - (parseFloat(s.top) || 0));
  });
  return found;
}

/** Runs in the page: each photograph or clip shown with part of it cut off. */
function cutOff() {
  const found: string[] = [];
  for (const el of document.querySelectorAll<HTMLImageElement | HTMLVideoElement>('main img, main video')) {
    const r = el.getBoundingClientRect();
    if (r.width < 2 || r.height < 2 || !el.checkVisibility()) continue;
    const w = Number(el.getAttribute('width')) || ('naturalWidth' in el ? el.naturalWidth : el.videoWidth);
    const h = Number(el.getAttribute('height')) || ('naturalHeight' in el ? el.naturalHeight : el.videoHeight);
    if (!w || !h) continue;
    const box = r.width / r.height;
    let shown = getComputedStyle(el).objectFit === 'cover' ? Math.min(box / (w / h), w / h / box) : 1;
    // A frame that clips it: the nearest ancestor that hides what overflows.
    for (let a = el.parentElement; a && a !== document.body; a = a.parentElement) {
      const s = getComputedStyle(a);
      if (s.overflow !== 'visible' || s.clipPath !== 'none') {
        const q = a.getBoundingClientRect();
        const vw = Math.max(0, Math.min(q.right, r.right) - Math.max(q.left, r.left));
        const vh = Math.max(0, Math.min(q.bottom, r.bottom) - Math.max(q.top, r.top));
        shown *= (vw * vh) / (r.width * r.height);
        break;
      }
    }
    if (shown < 0.98) found.push(`${(el.getAttribute('alt') || el.currentSrc).slice(0, 48)} shows ${Math.round(shown * 100)}%`);
  }
  return found;
}

// Every photograph shows whole (owner, 6 Nov 2026: the pages cut off the
// important part of HARP and Auto Vendi, on phones and laptops both). Cards and
// galleries take each photograph's own shape instead of cutting it to theirs.
for (const screen of [OWNER, { width: 1280, height: 600 }, { width: 1024, height: 660 }, { width: 820, height: 1100 }, { width: 390, height: 844 }, { width: 360, height: 640 }]) {
  test(`every photograph shows whole at ${screen.width} by ${screen.height}`, async ({ page }) => {
    test.setTimeout(150_000);
    await page.setViewportSize(screen);
    const found: string[] = [];
    for (const path of pages) {
      await page.goto(path, { waitUntil: 'domcontentloaded' });
      // Lay out what the browser would skip until it nears the screen (no style tag: the content policy forbids one).
      await page.evaluate(() => document.querySelectorAll<HTMLElement>('*').forEach((el) => { if (getComputedStyle(el).contentVisibility === 'auto') el.style.contentVisibility = 'visible'; }));
      found.push(...(await page.evaluate(cutOff)).map((f) => `${path}: ${f}`));
    }
    expect(found).toEqual([]);
  });
}

for (const screen of SCREENS) {
  test(`nothing is taller than a ${screen.width} by ${screen.height} screen`, async ({ page }) => {
    test.setTimeout(150_000);
    await page.setViewportSize(screen);
    const found: string[] = [];
    for (const path of pages) {
      await page.goto(path, { waitUntil: 'domcontentloaded' });
      found.push(...(await page.evaluate(tooTall)).map((f) => `${path}: ${f}`));
    }
    expect(found).toEqual([]);
  });
}

test.describe('the first screen of a case study', () => {
  for (const screen of LAPTOPS) {
    test(`holds the whole machine at ${screen.width} by ${screen.height}`, async ({ page }) => {
      await page.setViewportSize(screen);
      for (const path of cases) {
        await page.goto(path);
        const media = await page.locator('.chero__media').boundingBox();
        expect(media!.y, path).toBeGreaterThanOrEqual(80);
        expect(media!.y + media!.height, path).toBeLessThanOrEqual(screen.height);
      }
    });
  }

  test('keeps every photograph its own shape', async ({ page }) => {
    await page.setViewportSize(OWNER);
    for (const path of cases) {
      await page.goto(path);
      const img = page.locator('.chero__media img');
      if (!(await img.count())) continue;
      await expect.poll(() => img.evaluate((i: HTMLImageElement) => i.complete && i.naturalWidth), { message: path }).toBeTruthy();
      const { shown, source } = await img.evaluate((i: HTMLImageElement) => {
        const b = i.getBoundingClientRect();
        return { shown: b.width / b.height, source: i.naturalWidth / i.naturalHeight };
      });
      expect(Math.abs(shown - source), path).toBeLessThan(0.02);
    }
  });

  test('never enlarges a small source', async ({ page }) => {
    await page.setViewportSize({ width: 2560, height: 1300 });
    await page.goto('/work/scenescribe/');
    expect((await page.locator('.chero__media img').boundingBox())!.width).toBeLessThanOrEqual(380);
  });

  test('stacks on a phone, with the photograph shorter than the screen', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/work/harp/');
    const copy = (await page.locator('.chero__copy').boundingBox())!;
    const media = (await page.locator('.chero__media').boundingBox())!;
    expect(media.y).toBeGreaterThan(copy.y + copy.height - 1);
    expect(media.height).toBeLessThan(844 - 64);
  });
});

test.describe('the home hero', () => {
  const read = (page: Page) =>
    page.evaluate(() => {
      const box = (s: string) => {
        const b = document.querySelector(s)!.getBoundingClientRect();
        return { left: b.left, top: b.top, right: b.right, bottom: b.bottom };
      };
      const real = '.hero__grid:not(.hero__grid--ghost) ';
      const hero = box('.hero');
      // Where the wires pass under the buttons: their height on the white, not out on the panel.
      const actions = box(`${real}.hero__actions`);
      let wires = Infinity;
      for (const p of document.querySelectorAll('[data-traces="page"] path')) {
        const n = (p.getAttribute('d') ?? '').match(/-?[0-9.]+/g)?.map(Number) ?? [];
        for (let i = 2; i + 1 < n.length; i += 2) if (n[i] + hero.left <= actions.right) wires = Math.min(wires, n[i + 1] + hero.top);
      }
      return {
        hero,
        actions,
        wires,
        lead: box(`${real}.hero__lead`),
        title: box(`${real}.hero__title`),
        switches: box('.gate__inputs'),
        help: box(`${real}.hero__help`),
        hat: box('[data-hat]'),
        labels: [...document.querySelectorAll('.hero__tag')].map((t) => {
          const b = t.getBoundingClientRect();
          return { text: t.textContent!.trim(), left: b.left, top: b.top, right: b.right, bottom: b.bottom };
        }),
      };
    });
  type Box = { left: number; top: number; right: number; bottom: number };
  const touching = (a: Box, b: Box) => a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;

  for (const screen of [...LAPTOPS, { width: 1920, height: 950 }, { width: 2560, height: 1300 }, { width: 1100, height: 700 }]) {
    test(`fits ${screen.width} by ${screen.height}, with its wires clear of the buttons`, async ({ page }) => {
      await page.setViewportSize(screen);
      await page.goto('/');
      const g = await read(page);
      expect(g.hero.bottom).toBeLessThanOrEqual(Math.max(screen.height, 80 + 960) + 1);
      expect(g.switches.bottom).toBeLessThanOrEqual(screen.height);
      expect(g.help.bottom).toBeLessThanOrEqual(screen.height);
      expect(g.hat.bottom).toBeLessThanOrEqual(g.hero.bottom);
      expect(g.actions.bottom).toBeLessThan(g.wires);
    });

    test(`keeps every wiring label clear at ${screen.width} by ${screen.height}`, async ({ page }) => {
      await page.setViewportSize(screen);
      await page.goto('/');
      const g = await read(page);
      expect(g.labels).toHaveLength(6);
      for (const l of g.labels) {
        // The labels' own side of the hero: the panel starts at 51%.
        expect(l.left, l.text).toBeGreaterThanOrEqual(screen.width * 0.51);
        for (const [what, box] of [['buttons', g.actions], ['lead', g.lead], ['headline', g.title]] as const) {
          // The headline's box takes the whole column: only its lines of words count.
          if (what === 'headline' && l.top >= box.bottom) continue;
          expect(touching(l, box), `${l.text} on the ${what}`).toBe(false);
        }
      }
      // No two labels touch, and they read in the order of the inputs, top to bottom.
      for (let i = 1; i < g.labels.length; i++) expect(g.labels[i].top).toBeGreaterThanOrEqual(g.labels[i - 1].bottom);
    });
  }

  for (const screen of [OWNER, { width: 1366, height: 650 }, { width: 1280, height: 600 }, { width: 1150, height: 620 }]) {
    test(`keeps the readout inside the hero with inputs off at ${screen.width} by ${screen.height}`, async ({ page }) => {
      await page.setViewportSize(screen);
      await page.goto('/');
      const switches = page.locator('.hero__grid:not(.hero__grid--ghost) [data-gate-input]');
      for (let i = 0; i < 3; i++) {
        await switches.nth(i).click();
        const top = await page.locator('[data-readout]').evaluate((el) => el.getBoundingClientRect().top - el.closest('.hero')!.getBoundingClientRect().top);
        expect(top).toBeGreaterThanOrEqual(0);
      }
    });
  }

  test('says all of a short readout to a screen reader', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 600 });
    await page.goto('/');
    await page.locator('.hero__grid:not(.hero__grid--ghost) [data-gate-input]').first().click();
    await expect(page.locator('[data-readout] [data-missing]')).toHaveText('Missing: A hardware.');
  });

  test('the headline does not run under the panel at the narrowest wide layout', async ({ page }) => {
    await page.setViewportSize({ width: 1100, height: 700 });
    await page.goto('/');
    const g = await read(page);
    expect(g.lead.right).toBeLessThanOrEqual(1100 * 0.51);
  });
});

test.describe('the scenes', () => {
  for (const screen of LAPTOPS) {
    test(`a service page shows its stage and its steps together at ${screen.width} by ${screen.height}`, async ({ page }) => {
      await page.setViewportSize(screen);
      for (const path of services) {
        await page.goto(path);
        const stage = (await page.locator('.scene__stage').boundingBox())!;
        const cap = (await page.locator('.scene__cap').boundingBox())!;
        expect(cap.x, path).toBeGreaterThan(stage.x + stage.width - 1);
        expect(Math.max(stage.height, cap.height), path).toBeLessThanOrEqual(screen.height - 80);
      }
    });

    test(`the six tabs, a stage and its steps share one screen at ${screen.width} by ${screen.height}`, async ({ page }) => {
      await page.setViewportSize(screen);
      await page.goto('/');
      const show = page.locator('.show');
      const tabs = page.locator('.show__tab');
      const first = (await tabs.first().boundingBox())!;
      const last = (await tabs.last().boundingBox())!;
      expect(last.y).toBe(first.y);
      const count = await tabs.count();
      for (let i = 0; i < count; i++) {
        await tabs.nth(i).click();
        expect((await show.boundingBox())!.height).toBeLessThanOrEqual(screen.height - 80);
      }
    });
  }

  test('a stage held narrow by a short screen keeps its wide layout', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 600 });
    await page.goto('/services/mobile-and-web-apps/');
    const stage = (await page.locator('.scene__stage').boundingBox())!;
    expect(stage.width / stage.height).toBeCloseTo(1.6, 1);
    await expect(page.locator('.sa-wire').first()).toBeVisible();
  });
});

test('the SKYLOCK console shows whole on the home page, with no gap under it', async ({ page }) => {
  await page.setViewportSize(OWNER);
  await page.goto('/');
  const frame = (await page.locator('.lead-work__media').boundingBox())!;
  const img = (await page.locator('.lead-work__media img').boundingBox())!;
  expect(Math.abs(frame.height - img.height)).toBeLessThanOrEqual(1);
  expect(img.width / img.height).toBeCloseTo(1728 / 932, 1);
});

test('the code editor works at its smallest', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 600 });
  await page.goto('/');
  const wb = page.locator('.wb');
  await wb.scrollIntoViewIfNeeded();
  // The editor's script may still be starting on a busy machine: open the file
  // until the editor says it is open, and only then run it.
  const file = wb.locator('[data-wb-open="motor"], button.wb__file', { hasText: 'motor_control.c' }).first();
  await expect(async () => {
    await file.click();
    await expect(file).toHaveAttribute('aria-current', 'true', { timeout: 1000 });
  }).toPass({ timeout: 15_000 });
  await expect(page.locator('[data-wb-run]')).toBeVisible();
  await page.locator('[data-wb-run]').click();
  await expect(page.locator('.wb__lines')).toContainText('rise', { timeout: 15_000 });
  const pane = await page.locator('.wb__stage').first().evaluate((el) => ({ shows: el.clientHeight, holds: el.scrollHeight, scrolls: getComputedStyle(el).overflowY }));
  expect(pane.scrolls).toBe('auto');
  expect(pane.shows).toBeGreaterThan(150);
  await page.locator('.wb__btn--max').click();
  await expect(wb).toHaveClass(/is-max/);
  expect((await wb.boundingBox())!.height).toBeGreaterThan(560);
});

test('the Work menu shows every preview photograph whole', async ({ page }) => {
  await page.setViewportSize(OWNER);
  await page.goto('/');
  await page.locator('.nav-item:has(.mega)').nth(1).hover();
  const photos = page.locator('img.mega__photo');
  expect(await photos.count()).toBeGreaterThan(5);
  for (const fit of await photos.evaluateAll((els) => els.map((e) => getComputedStyle(e).objectFit))) expect(fit).toBe('contain');
});

test.describe('Bovine Sense', () => {
  test('is off the site (owner, 6 Nov 2026)', async ({ page, request }) => {
    expect((await request.get('/work/bovine-sense/')).status()).toBe(404);
    for (const path of ['/', '/work/', '/services/hardware/', '/services/', '/log/']) {
      await page.goto(path);
      await expect(page.locator('html'), path).not.toContainText(/bovine|livestock|ear tag|agriculture/i);
    }
    for (const file of ['/sitemap-0.xml', '/robots.txt']) {
      const res = await request.get(file);
      if (res.ok()) expect((await res.text()).toLowerCase(), file).not.toContain('bovine');
    }
  });

  test('leaves the grids whole', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');
    const rowEnd = (l: { x: number; width: number }) => Math.round(l.x + l.width);
    await expect(page.locator('.wgrid .wcard')).toHaveCount(6);
    // Each row of photographs fills the width, here and on the owner's screen.
    for (const size of [{ width: 1440, height: 900 }, OWNER]) {
      await page.setViewportSize(size);
      const end = rowEnd((await page.locator('.wgrid').boundingBox())!);
      for (const row of await page.locator('.wgrid > .wrow').all()) {
        expect(rowEnd((await row.locator('.wcard').last().boundingBox())!), `${size.width}`).toBeGreaterThanOrEqual(end - 1);
      }
    }
    await page.goto('/work/');
    await expect(page.locator('.wgrid .wcard')).toHaveCount(7);
    // The filter counts the apps in the stores too (owner, 17 Nov 2026).
    const all = await page.locator('.wcard[data-inputs], .acard[data-inputs]').count();
    expect(all).toBeGreaterThan(7);
    await expect(page.locator('[data-filter-out]')).toContainText(`All ${all} projects`);
  });

  test('takes nothing from the IoT offer but its old example', async ({ page }) => {
    await page.goto('/services/hardware/');
    const item = page.locator('.build__item', { hasText: 'IoT devices' });
    await expect(item).toContainText("SceneScribe's cane carries an ESP32");
  });
});
