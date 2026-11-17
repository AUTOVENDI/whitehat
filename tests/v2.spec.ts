// Version 2 (owner, 6 Nov 2026): light and dark, the black logo on the white bar,
// the hover menus, the lens across the whole hero, the scenes, the workbench and
// search. The workbench tests matter most: its numbers have to be real, so a bad
// setting has to fail.
import { test, expect, type Page } from '@playwright/test';

const SERVICES = ['hardware', 'software', 'mobile-and-web-apps', 'ai', 'ai-automations', 'growth'];

test.describe('light and dark', () => {
  test('the site is light by default, whatever the system prefers', async ({ browser }) => {
    const ctx = await browser.newContext({ colorScheme: 'dark' });
    const page = await ctx.newPage();
    await page.goto('/');
    await expect(page.locator('html')).toHaveAttribute('data-mode', 'light');
    expect(await page.evaluate(() => getComputedStyle(document.body).backgroundColor)).toBe('rgb(255, 255, 255)');
    await ctx.close();
  });

  test('the switch changes the mode, says what it will do, and is remembered', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');
    const toggle = page.locator('.site-header__tools [data-theme-toggle]');
    await expect(toggle).toHaveAttribute('aria-label', 'Switch to dark mode');
    await toggle.click();
    await expect(page.locator('html')).toHaveAttribute('data-mode', 'dark');
    await expect(toggle).toHaveAttribute('aria-label', 'Switch to light mode');
    await expect(page.locator('meta[name="theme-color"]')).toHaveAttribute('content', '#000000');
    await page.goto('/work/');
    await expect(page.locator('html')).toHaveAttribute('data-mode', 'dark');
    expect(await page.evaluate(() => getComputedStyle(document.body).backgroundColor)).toBe('rgb(0, 0, 0)');
  });

  test('a dark page is dark before anything paints', async ({ browser }) => {
    const ctx = await browser.newContext();
    await ctx.addInitScript(() => localStorage.setItem('wh-mode', 'dark'));
    const page = await ctx.newPage();
    await page.route('**/_astro/*.css', (r) => r.abort());
    await page.goto('/', { waitUntil: 'commit' });
    await page.waitForSelector('html[data-mode="dark"]');
    await ctx.close();
  });

  test('the hat panel follows the mode, and the workbench and the screens keep their own grounds', async ({ page }) => {
    const ground = (sel: string) => page.locator(sel).first().evaluate((el) => getComputedStyle(el).backgroundColor);
    for (const mode of ['light', 'dark']) {
      await page.addInitScript((m) => localStorage.setItem('wh-mode', m), mode);
      await page.goto('/');
      // No dark card in light mode (owner, 6 Nov 2026).
      expect(await ground('.hero__panel:not(.hero__panel--ghost)'), mode).toBe(mode === 'light' ? 'rgb(255, 255, 255)' : 'rgb(0, 0, 0)');
      expect(await page.locator('[data-hat] .bighat__shape').evaluate((el) => getComputedStyle(el).fill), mode).toBe(mode === 'light' ? 'rgb(0, 0, 0)' : 'rgb(255, 255, 255)');
      expect(await ground('.wb'), mode).toBe('rgb(0, 0, 0)');
      expect(await ground('.sa-phone'), mode).toBe('rgb(255, 255, 255)');
    }
  });
});

test.describe('the logo (owner, 6 Nov 2026)', () => {
  test('black on the white bar, white on black, and never a black tab', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');
    const ink = page.locator('.site-header .logo-ink');
    const white = page.locator('.site-header .logo-white');
    await expect(ink).toBeVisible();
    await expect(ink).toHaveAttribute('src', '/brand/whitehat-logo-one-ink.svg');
    await expect(white).toBeHidden();
    await expect(page.locator('.site-header .logo-panel')).toHaveCount(0);
    expect((await ink.boundingBox())!.width).toBeGreaterThanOrEqual(180);
    await page.locator('.site-header__tools [data-theme-toggle]').click();
    await expect(white).toBeVisible();
    await expect(ink).toBeHidden();
    expect((await white.boundingBox())!.width).toBeGreaterThanOrEqual(180);
  });

  test('the phone header fits the logo and its controls at 180 px or more', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 780 });
    await page.goto('/');
    const box = await page.locator('.site-header .logo-ink').boundingBox();
    expect(box!.width).toBeGreaterThanOrEqual(180);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);
  });
});

test.describe('the header menus', () => {
  test.beforeEach(async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');
  });

  test('hover opens the menu, a row shows its preview, leaving closes it', async ({ page }) => {
    const item = page.locator('[data-nav]').first();
    const mega = page.locator('#mega-services');
    await expect(mega).toBeHidden();
    await item.locator('.nav-link').hover();
    await expect(mega).toBeVisible();
    await expect(item.locator('.nav-caret')).toHaveAttribute('aria-expanded', 'true');
    await page.locator('[data-mega-row="ai-automations"]').hover();
    await expect(page.locator('[data-mega-pane="ai-automations"]')).toBeVisible();
    await expect(page.locator('[data-mega-pane="ai-automations"]')).toHaveClass(/is-live/);
    await expect(page.locator('[data-mega-pane="hardware"]')).toBeHidden();
    await page.mouse.move(200, 800);
    await expect(mega).toBeHidden();
  });

  test('all six practices are in the menu, including the two new ones', async ({ page }) => {
    await page.locator('[data-nav]').first().locator('.nav-link').hover();
    for (const id of SERVICES) await expect(page.locator(`#mega-services a[data-mega-row="${id}"]`)).toHaveAttribute('href', `/services/${id}/`);
  });

  test('the keyboard opens it with the caret and Escape puts focus back', async ({ page }) => {
    const caret = page.locator('[data-nav]').first().locator('.nav-caret');
    await caret.focus();
    await page.keyboard.press('Enter');
    await expect(caret).toHaveAttribute('aria-expanded', 'true');
    await expect(page.locator('#mega-services')).toBeVisible();
    await page.keyboard.press('Tab');
    await expect(page.locator('#mega-services a').first()).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(caret).toHaveAttribute('aria-expanded', 'false');
    await expect(caret).toBeFocused();
  });

  test('moving from the menu to the next one swaps them', async ({ page }) => {
    await page.locator('[data-nav]').nth(0).locator('.nav-link').hover();
    await expect(page.locator('#mega-services')).toBeVisible();
    await page.locator('[data-nav]').nth(1).locator('.nav-link').hover();
    await expect(page.locator('#mega-work')).toBeVisible();
    await expect(page.locator('#mega-services')).toBeHidden();
  });

  test('without JavaScript hover still opens it', async ({ browser }) => {
    const ctx = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 1440, height: 900 } });
    const page = await ctx.newPage();
    await page.goto('/');
    await page.locator('[data-nav]').first().locator('.nav-link').hover();
    await expect(page.locator('#mega-services')).toBeVisible();
    await ctx.close();
  });
});

test.describe('the lens', () => {
  test.use({ reducedMotion: 'no-preference' });
  const area = (page: Page) =>
    page.locator('[data-lens]').evaluate((el) => {
      const pts = [...getComputedStyle(el).clipPath.matchAll(/(-?[\d.]+)px/g)].map((m) => Number(m[1]));
      if (pts.length < 8) return 0;
      return Math.max(...pts.filter((_, i) => i % 2 === 0)) - Math.min(...pts.filter((_, i) => i % 2 === 0));
    });

  test('it follows the pointer over the page and over the panel', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');
    await page.waitForTimeout(1600);
    expect(await area(page), 'no window at rest').toBe(0);
    await page.mouse.move(300, 300);
    await page.mouse.move(320, 310, { steps: 4 });
    await expect.poll(() => area(page)).toBeGreaterThan(150);
    // Over the hat, on the panel: the window is above the panel and shows it the other way round.
    await page.mouse.move(1150, 560, { steps: 8 });
    await expect
      .poll(() => page.locator('[data-lens]').evaluate((el) => {
        const xs = [...getComputedStyle(el).clipPath.matchAll(/(-?[\d.]+)px/g)].map((m) => Number(m[1])).filter((_, i) => i % 2 === 0);
        return Math.min(...xs);
      }))
      .toBeGreaterThan(900);
    const z = await page.evaluate(() => ({
      lens: Number(getComputedStyle(document.querySelector('[data-lens]')!).zIndex),
      panel: Number(getComputedStyle(document.querySelector('[data-hero-panel]')!).zIndex),
    }));
    expect(z.lens).toBeGreaterThan(z.panel);
    const ghost = page.locator('.hero__panel--ghost');
    await expect(ghost).toHaveCSS('background-color', 'rgb(0, 0, 0)');
    await expect(ghost.locator('.bighat__shape')).toHaveCSS('fill', 'rgb(255, 255, 255)');
    await page.mouse.move(700, 880);
    await page.mouse.move(700, 895);
  });

  test('leaving the hero closes it', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');
    await page.waitForTimeout(1200);
    await page.mouse.move(300, 300);
    await page.mouse.move(320, 310, { steps: 4 });
    await expect.poll(() => area(page)).toBeGreaterThan(100);
    await page.mouse.move(300, 20);
    await expect.poll(() => area(page)).toBeLessThan(2);
  });

  test('the real controls stay usable under it, and it follows them', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');
    await page.waitForTimeout(2400);
    const a = page.locator('button[data-gate-input="A"]');
    await a.hover();
    await expect.poll(() => area(page)).toBeGreaterThan(100);
    await a.click();
    await expect(a).toHaveAttribute('aria-pressed', 'false');
    await expect(page.locator('[data-ghost-input="A"]')).toHaveAttribute('data-on', '0');
    await expect(page.locator('[data-ghost-input="A"] [data-word]')).toHaveText('off');
    await expect(page.locator('[data-hat-ghost]')).toHaveAttribute('data-lit', '0');
    await expect(page.locator('.hero__panel--ghost [data-consequence]')).toHaveText('The board fails in the field.');
    await page.locator('.hero__actions a', { hasText: 'See the work' }).first().click();
    await expect(page).toHaveURL(/\/work\/$/);
  });

  test('it takes no focus and hides nothing from assistive technology', async ({ page }) => {
    await page.goto('/');
    const lens = page.locator('[data-lens]');
    await expect(lens).toHaveAttribute('inert', '');
    await expect(lens).toHaveAttribute('aria-hidden', 'true');
    await expect(lens.locator('a, button')).toHaveCount(0);
    await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
    await expect(page.locator('svg[data-hat]')).toHaveCount(1);
  });
});

test('on a touch screen the lens takes its walk without an error', async ({ browser }) => {
  const ctx = await browser.newContext({ viewport: { width: 412, height: 823 }, isMobile: true, hasTouch: true, reducedMotion: 'no-preference' });
  const page = await ctx.newPage();
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  await page.goto('/');
  await page.waitForTimeout(9000);
  expect(errors, errors.join('\n')).toEqual([]);
  await ctx.close();
});

test.describe('with reduced motion', () => {
  test.use({ reducedMotion: 'reduce' });
  test('there is no lens', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');
    await page.mouse.move(300, 300);
    await page.mouse.move(320, 310, { steps: 4 });
    await page.waitForTimeout(300);
    const clip = await page.locator('[data-lens]').evaluate((el) => getComputedStyle(el).clipPath);
    expect(clip).not.toMatch(/[1-9]\d*(\.\d+)?px/);
  });
});

test.describe('the scenes', () => {
  test.use({ reducedMotion: 'no-preference' });

  for (const id of SERVICES) {
    test(`it plays, says what it is, and a step can be pressed: ${id}`, async ({ page }) => {
      await page.setViewportSize({ width: 1440, height: 900 });
      await page.goto(`/services/${id}/`);
      const scene = page.locator('[data-scene]').first();
      await expect(scene.locator('figcaption')).toContainText(id === 'ai' ? 'A real recording from SKYLOCK' : 'Sample data');
      await scene.scrollIntoViewIfNeeded();
      // A block below the fold rises in once it is on screen. Wait until it has
      // stopped moving, or the click lands where the caption is about to be.
      await scene.evaluate(
        (el) =>
          new Promise<void>((done) => {
            let last = '';
            let same = 0;
            const step = () => {
              const b = el.getBoundingClientRect();
              const now = `${Math.round(b.top)},${Math.round(b.left)}`;
              same = now === last ? same + 1 : 0;
              last = now;
              if (same >= 10) done();
              else requestAnimationFrame(step);
            };
            step();
          }),
      );
      const stage = scene.locator('[data-scene-stage]');
      await expect(stage).toHaveClass(/\bs1\b/);
      const steps = scene.locator('[data-scene-step]');
      const n = await steps.count();
      expect(n).toBeGreaterThanOrEqual(4);
      await steps.last().click();
      await expect(stage).toHaveClass(new RegExp(`\\bs${n}\\b`));
      await expect(steps.last()).toHaveAttribute('aria-current', 'step');
      const toggle = scene.locator('[data-scene-toggle]');
      await expect(toggle).toHaveText('Play');
      await steps.first().click();
      await expect(stage).not.toHaveClass(new RegExp(`\\bs${n}\\b`));
      await toggle.click();
      await expect(toggle).toHaveText('Pause');
    });
  }

  test('it runs by itself, and pausing all motion stops it on its finished state', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/services/ai-automations/');
    const scene = page.locator('[data-scene]').first();
    await scene.scrollIntoViewIfNeeded();
    const stage = scene.locator('[data-scene-stage]');
    await expect(stage).toHaveClass(/\bs2\b/, { timeout: 5000 });
    await page.locator('[data-motion-toggle]').click();
    await expect(page.locator('html')).toHaveAttribute('data-motion', 'off');
    await expect(stage).toHaveClass(/\bs5\b/);
    await expect(scene.locator('[data-scene-toggle]')).toBeHidden();
  });

  test('without JavaScript each scene shows its finished state and its steps as words', async ({ browser }) => {
    const ctx = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 1440, height: 900 } });
    const page = await ctx.newPage();
    await page.goto('/services/mobile-and-web-apps/');
    const stage = page.locator('[data-scene-stage]').first();
    await expect(stage).toHaveClass(/\bs4\b/);
    await expect(page.locator('[data-scene-step]').first()).toContainText('An inspector opens');
    await ctx.close();
  });

  test('the AI scene uses the real clip, and it only loads once it is wanted', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/services/ai/');
    const video = page.locator('.si-video video');
    await expect(video).toHaveAttribute('data-src', '/media/clips/skylock-tracking.mp4');
    expect(await video.evaluate((v: HTMLVideoElement) => v.getAttribute('src'))).toBeNull();
    await video.scrollIntoViewIfNeeded();
    await expect.poll(() => video.evaluate((v: HTMLVideoElement) => v.getAttribute('src'))).toBe('/media/clips/skylock-tracking.mp4');
  });
});

test.describe('the showcase on the home page', () => {
  test('tabs swap the scene, by pointer and by arrow key', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');
    await expect(page.locator('#panel-hardware')).toBeVisible();
    await page.locator('#tab-mobile-and-web-apps').click();
    await expect(page.locator('#panel-mobile-and-web-apps')).toBeVisible();
    await expect(page.locator('#panel-hardware')).toBeHidden();
    await page.keyboard.press('ArrowDown');
    await expect(page.locator('#tab-ai')).toBeFocused();
    await expect(page.locator('#panel-ai')).toBeVisible();
  });
});

test.describe('the workbench', () => {
  test.use({ reducedMotion: 'reduce' });

  const open = async (page: Page, id: string) => {
    await page.locator(`.wb__tree [data-wb-open="${id}"]`).click();
  };
  const run = (page: Page) => page.locator('[data-wb-run]').click();
  const term = (page: Page) => page.locator('[data-wb-term]');

  test.beforeEach(async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');
    await page.locator('[data-wb]').scrollIntoViewIfNeeded();
    await expect(page.locator('[data-wb-run]')).toBeVisible();
  });

  test('opening a file shows its code, its tab, its preview and its language', async ({ page }) => {
    await open(page, 'motor');
    await expect(page.locator('[data-wb-pane="motor"]')).toBeVisible();
    await expect(page.locator('[data-wb-pane="readme"]')).toBeHidden();
    await expect(page.locator('[data-wb-tab="motor"]')).toBeVisible();
    await expect(page.locator('[data-wb-preview="motor"]')).toBeVisible();
    await expect(page.locator('[data-wb-lang]')).toHaveText('C');
    await open(page, 'sql');
    await expect(page.locator('[data-wb-lang]')).toHaveText('SQL');
    await expect(page.locator('[data-wb-tab="motor"]')).toBeVisible();
    await page.locator('[data-wb-close="sql"]').click();
    await expect(page.locator('[data-wb-tab="sql"]')).toBeHidden();
    await expect(page.locator('[data-wb-pane="sql"]')).toBeHidden();
  });

  test('the motor really is simulated: good gains pass, bad gains fail, and the code changes', async ({ page }) => {
    await open(page, 'motor');
    await run(page);
    await expect(term(page)).toContainText('pass');
    await expect(page.locator('[data-wb-spin="A"] b')).toHaveText('1');
    await expect(page.locator('[data-wb-verdict]')).toContainText('Pass');
    const line = await page.locator('[data-wb-line]').getAttribute('d');

    const kd = page.locator('[data-wb-gain="KD"]');
    await kd.fill('0.05');
    await expect(page.locator('[data-bind="KD"]')).toHaveText('0.05');
    await expect(page.locator('[data-wb-verdict]')).toContainText('Fault');
    await expect(page.locator('[data-wb-spin="A"] b')).toHaveText('0');
    await expect(page.locator('[data-wb-problems]')).toHaveText('1');
    await expect(page.locator('[data-wb-line]')).not.toHaveAttribute('d', line!);
    const over = parseFloat((await page.locator('[data-wb-os]').textContent())!);
    expect(over, 'too little damping must overshoot').toBeGreaterThan(10);

    await kd.fill('0.8');
    await expect(page.locator('[data-wb-verdict]')).toContainText('Pass');
    await expect(page.locator('[data-wb-spin="A"] b')).toHaveText('1');
  });

  test('the app and the dashboard read one record', async ({ page }) => {
    await open(page, 'phone');
    await expect(page.locator('[data-wb-total]')).toHaveText('128');
    await page.locator('[data-wb-result="fault"]').click();
    await page.locator('[data-wb-send]').click();
    await expect(page.locator('[data-wb-total]')).toHaveText('129');
    await expect(page.locator('[data-wb-faults]')).toHaveText('7');
    await expect(page.locator('[data-wb-rows] li').first()).toContainText('1042');
    await expect(page.locator('[data-wb-rows] li').first()).toContainText('Fault');
    await expect(page.locator('[data-wb-spin="B"] b')).toHaveText('1');
  });

  test('the automation waits for a person, and sending back sends nothing', async ({ page }) => {
    await open(page, 'flow');
    await run(page);
    await expect(term(page)).toContainText('waiting for a person');
    await expect(page.locator('[data-wb-node="4"]')).not.toHaveClass(/is-on/);
    await expect(page.locator('[data-wb-spin="C"] b')).toHaveText('0');
    await page.locator('[data-wb-reject]').click();
    await expect(term(page)).toContainText('sent back, nothing went out');
    await expect(page.locator('[data-wb-spin="C"] b')).toHaveText('0');
    await run(page);
    await expect(page.locator('[data-wb-approve]')).toBeEnabled();
    await page.locator('[data-wb-approve]').click();
    await expect(term(page)).toContainText('approved, reply sent, record saved');
    await expect(page.locator('[data-wb-node="5"]')).toHaveClass(/is-on/);
    await expect(page.locator('[data-wb-spin="C"] b')).toHaveText('1');
  });

  test('the report recomputes from its rows, and the query changes with it', async ({ page }) => {
    await open(page, 'sql');
    await expect(page.locator('[data-bind="range"]')).toHaveText('30 days');
    await page.locator('[data-wb-range="90"]').click();
    await expect(page.locator('[data-bind="range"]')).toHaveText('90 days');
    await expect(page.locator('[data-wb-qual]')).toHaveText('105');
    await expect(page.locator('[data-wb-enq]')).toHaveText('245');
    await expect(page.locator('[data-wb-spin="D"] b')).toHaveText('1');
  });

  test('Y goes to 1 only when all four inputs pass, and falls when one fails', async ({ page }) => {
    const y = page.locator('[data-wb-ystat]');
    await expect(y).toHaveText('Y = 0');
    await open(page, 'motor');
    await run(page);
    await expect(page.locator('[data-wb-spin="A"] b')).toHaveText('1');
    await open(page, 'phone');
    await page.locator('[data-wb-send]').click();
    await open(page, 'flow');
    await run(page);
    await page.locator('[data-wb-approve]').click();
    await expect(page.locator('[data-wb-spin="C"] b')).toHaveText('1');
    await expect(y).toHaveText('Y = 0');
    await open(page, 'sql');
    await run(page);
    await expect(y).toHaveText('Y = 1');
    await expect(y).toHaveClass(/is-true/);
    await expect(term(page)).toContainText('Y = 1. It works, and customers are using it.');
    await open(page, 'motor');
    await page.locator('[data-wb-gain="KD"]').fill('0.05');
    await expect(y).toHaveText('Y = 0');
    await open(page, 'readme');
    await expect(page.locator('[data-wb-yline]')).toHaveText('Still to pass: A.');
  });

  test('the code has no highlighter marks in it, and matches what runs', async ({ page }) => {
    const text = await page.locator('[data-wb-pane="track"]').textContent();
    expect(text).not.toContain('tk-');
    expect(text).toContain('np.diag([0.5, 0.5, 120, 120])');
    expect(text).toContain('np.eye(2) * 64');
    const c = await page.locator('[data-wb-pane="motor"]').textContent();
    expect(c).toContain('#define KD 0.80f');
  });

  test('the window fills the screen and comes back with Escape', async ({ page }) => {
    const max = page.locator('[data-wb-max]');
    await max.click();
    await expect(page.locator('[data-wb]')).toHaveClass(/is-max/);
    await expect(max).toHaveAttribute('aria-label', 'Back to the page');
    await max.focus();
    await page.keyboard.press('Escape');
    await expect(page.locator('[data-wb]')).not.toHaveClass(/is-max/);
  });
});

// On a phone the editor is one screen with one pane at a time (owner, 6 Nov
// 2026: the phone version, the editor most of all, could be better).
test.describe('the workbench on a phone', () => {
  test.use({ reducedMotion: 'reduce', viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });

  const shows = (page: Page) =>
    page.evaluate(() => ['.wb__editor', '.wb__preview', '.wb__term'].filter((s) => document.querySelector(s)!.checkVisibility()));

  test('fits one screen and shows one pane at a time', async ({ page }) => {
    await page.goto('/');
    const wb = page.locator('[data-wb]');
    await wb.scrollIntoViewIfNeeded();
    await expect(page.locator('[data-wb-run]')).toBeVisible();
    const room = await page.evaluate(() => innerHeight - document.querySelector('.site-header')!.getBoundingClientRect().height);
    expect((await wb.boundingBox())!.height).toBeLessThanOrEqual(room);
    expect(await shows(page)).toEqual(['.wb__editor']);
    // The brief's 48 px targets, measured once the script has shown the buttons.
    for (const b of await page.locator('[data-wb] button:visible').all()) {
      expect((await b.boundingBox())!.height, await b.textContent() ?? '').toBeGreaterThanOrEqual(47.5);
    }
    await page.locator('[data-wb-view="preview"]').click();
    expect(await shows(page)).toEqual(['.wb__preview']);
    await expect(page.locator('[data-wb-view="preview"]')).toHaveAttribute('aria-pressed', 'true');
    await page.locator('[data-wb-view="term"]').click();
    expect(await shows(page)).toEqual(['.wb__term']);
    await expect(page.locator('[data-wb-term]')).toContainText('one repository, four inputs');
  });

  test('a file opens on its code, which wraps, and a run shows its result', async ({ page }) => {
    await page.goto('/');
    await page.locator('[data-wb]').scrollIntoViewIfNeeded();
    await expect(page.locator('[data-wb-run]')).toBeVisible();
    await page.locator('[data-wb-view="term"]').click();
    await page.locator('.wb__tree [data-wb-open="motor"]').click();
    expect(await shows(page)).toEqual(['.wb__editor']);
    const pane = page.locator('[data-wb-pane="motor"]');
    await expect(pane).toBeVisible();
    // Wrapped, the code needs no sideways scrolling to be read.
    const sideways = await pane.evaluate((el) => el.scrollWidth - el.clientWidth);
    expect(sideways).toBeLessThanOrEqual(1);
    await page.locator('[data-wb-run]').click();
    await expect(page.locator('[data-wb-verdict]')).toBeVisible();
    await expect(page.locator('[data-wb-verdict]')).toContainText('Pass');
    expect(await shows(page)).toEqual(['.wb__preview']);
    await expect(page.locator('[data-wb-spin="A"] b')).toHaveText('1');
    await page.locator('[data-wb-view="term"]').click();
    await expect(page.locator('[data-wb-term]')).toContainText('rise');
  });

  test('without JavaScript the panes stack, and the switches stay out of the way', async ({ browser }) => {
    const ctx = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 }, isMobile: true });
    const page = await ctx.newPage();
    await page.goto('/');
    await expect(page.locator('.wb__views')).toBeHidden();
    await expect(page.locator('[data-wb-pane="readme"]')).toBeVisible();
    await expect(page.locator('.wb__preview')).toBeVisible();
    await expect(page.locator('.wb__term')).toBeVisible();
    await ctx.close();
  });
});

test('the steps keep their number on every ground, in both modes', async ({ browser }) => {
  for (const mode of ['light', 'dark']) {
    const ctx = await browser.newContext({ reducedMotion: 'reduce', viewport: { width: 1440, height: 900 } });
    await ctx.addInitScript((m) => localStorage.setItem('wh-mode', m), mode);
    const page = await ctx.newPage();
    await page.goto('/');
    const pin = page.locator('.proc__tab[aria-selected="true"] .proc__pin').first();
    const { color, background } = await pin.evaluate((el) => { const s = getComputedStyle(el); return { color: s.color, background: s.backgroundColor }; });
    expect(color, mode).not.toBe(background);
    await ctx.close();
  }
});

test.describe('on a phone a working page starts on its work', () => {
  test.use({ reducedMotion: 'reduce', viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });

  test('the contact form and the first project are on the first screen', async ({ page }) => {
    await page.goto('/contact/');
    await expect(page.locator('svg[data-hat]')).toBeHidden();
    expect((await page.locator('form textarea').first().boundingBox())!.y).toBeLessThan(844);
    await page.goto('/work/');
    await expect(page.locator('svg[data-hat]')).toBeHidden();
    expect((await page.locator('.wcard img').first().boundingBox())!.y).toBeLessThan(844 - 120);
  });

  test('the email stays on one line in the office card', async ({ page }) => {
    await page.goto('/contact/');
    const link = page.locator('.office a[href^="mailto:"]').first();
    await link.scrollIntoViewIfNeeded();
    const lines = await link.evaluate((el) => el.getClientRects().length);
    const box = (await link.boundingBox())!;
    expect(lines).toBe(1);
    expect(box.height).toBeLessThanOrEqual(48);
  });
});

test('on a tablet the code and its preview sit side by side on one screen', async ({ page }) => {
  await page.setViewportSize({ width: 820, height: 1100 });
  await page.goto('/');
  const wb = page.locator('[data-wb]');
  await wb.scrollIntoViewIfNeeded();
  // Measured together, so a scroll still settling cannot come between them.
  const [code, preview] = await page.evaluate(() => ['.wb__editor', '.wb__preview'].map((s) => document.querySelector(s)!.getBoundingClientRect().toJSON()));
  expect(Math.abs(code.y - preview.y)).toBeLessThanOrEqual(1);
  expect(code.x + code.width).toBeLessThanOrEqual(preview.x + 1);
  await expect(page.locator('.wb__views')).toBeHidden();
  const room = await page.evaluate(() => innerHeight - document.querySelector('.site-header')!.getBoundingClientRect().height);
  expect((await wb.boundingBox())!.height).toBeLessThanOrEqual(room);
});

test.describe('the workbench, with motion', () => {
  test.use({ reducedMotion: 'no-preference' });

  test('the tour runs when it comes on screen, and the tracker beats its raw detections', async ({ page }) => {
    test.setTimeout(90_000);
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');
    await page.locator('[data-wb]').scrollIntoViewIfNeeded();
    const term = page.locator('[data-wb-term]');
    await expect(term).toContainText('pass', { timeout: 15_000 });
    await expect(page.locator('[data-wb-spin="A"] b')).toHaveText('1');
    await expect(page.locator('[data-wb-spin="C"] b')).toHaveText('1', { timeout: 30_000 });
    const out = (await term.textContent())!;
    const m = out.match(/detections off by ([\d.]+) px, filter off by ([\d.]+) px/);
    expect(m, 'the tracker printed its result').not.toBeNull();
    expect(Number(m![2])).toBeLessThan(Number(m![1]));
    await expect(page.locator('[data-wb-ystat]')).toHaveText('Y = 1', { timeout: 30_000 });
  });

  test('touching it stops the tour', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');
    await page.locator('[data-wb]').scrollIntoViewIfNeeded();
    await expect(page.locator('[data-wb-tour]')).toBeVisible();
    await page.locator('.wb__tree [data-wb-open="sql"]').click();
    await expect(page.locator('[data-wb-tour]')).toBeHidden();
    await page.waitForTimeout(3000);
    await expect(page.locator('[data-wb-pane="sql"]')).toBeVisible();
  });
});

test.describe('search', () => {
  test.beforeEach(async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');
    await expect(page.locator('.site-header__tools [data-palette-open]')).toBeVisible();
  });

  test('Ctrl K opens it, a search finds real things, Enter goes there', async ({ page }) => {
    await page.keyboard.press('Control+k');
    const input = page.locator('[data-pal-input]');
    await expect(input).toBeFocused();
    await input.fill('automation');
    await expect(page.locator('.pal__opt b').first()).toContainText('AI automations');
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/\/services\/ai-automations\/$/);
  });

  test('the slash key opens it, arrows move, Escape closes', async ({ page }) => {
    await page.keyboard.press('/');
    const input = page.locator('[data-pal-input]');
    await expect(input).toBeFocused();
    const first = page.locator('.pal__opt').first();
    await expect(first).toHaveAttribute('aria-selected', 'true');
    await page.keyboard.press('ArrowDown');
    await expect(first).toHaveAttribute('aria-selected', 'false');
    await expect(page.locator('.pal__opt').nth(1)).toHaveAttribute('aria-selected', 'true');
    await page.keyboard.press('Escape');
    await expect(page.locator('[data-palette]')).toBeHidden();
  });

  test('what it cannot find goes to an engineer, with the question typed', async ({ page, context }) => {
    // Stubbed: no test talks to WhatsApp.
    await context.route(/wa\.me/, (route) => route.fulfill({ status: 200, contentType: 'text/html', body: 'ok' }));
    await page.locator('.site-header__tools [data-palette-open]').click();
    await page.locator('[data-pal-input]').fill('can you build a zeppelin');
    const row = page.locator('.pal__opt').last();
    await expect(row).toContainText('Ask an engineer: can you build a zeppelin');
    const popup = context.waitForEvent('page');
    await page.keyboard.press('Enter');
    const opened = await popup;
    await opened.waitForURL(/wa\.me/);
    const url = new URL(opened.url());
    expect(url.pathname).toBe('/923112721007');
    expect(url.searchParams.get('text')).toContain('can you build a zeppelin');
  });

  test('on a phone it opens from the menu', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    await page.locator('[data-menu-button]').click();
    await page.locator('#site-menu [data-palette-open]').click();
    await expect(page.locator('[data-pal-input]')).toBeFocused();
    await page.locator('[data-pal-input]').fill('harp');
    await expect(page.locator('.pal__opt b').first()).toHaveText('HARP');
  });

  test('its index covers the site and never mentions what stays off it', async ({ request }) => {
    const items: { group: string; title: string; href: string; text: string }[] = await (await request.get('/search.json')).json();
    for (const id of SERVICES) expect(items.some((i) => i.href === `/services/${id}/`)).toBe(true);
    expect(items.some((i) => i.title === 'SKYLOCK')).toBe(true);
    expect(items.some((i) => i.group === 'Questions')).toBe(true);
    const all = JSON.stringify(items).toLowerCase();
    for (const word of ['automated gun', ' gun', 'emotion detection', 'whitehatdesign.co.uk']) expect(all).not.toContain(word);
  });
});

test.describe('from circuit board to customer', () => {
  test.use({ reducedMotion: 'no-preference' });

  test('the stack builds as the words pass, and the inputs light as it reaches them', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');
    const story = page.locator('[data-story]');
    const count = story.locator('[data-story-count]');
    await story.locator('[data-step="2"]').scrollIntoViewIfNeeded();
    await page.evaluate(() => document.querySelector('[data-step="2"]')!.scrollIntoView({ block: 'center' }));
    await expect(count).toHaveText('3');
    await expect(story.locator('[data-story-input="B"]')).toHaveClass(/is-on/);
    await expect(story.locator('[data-story-input="C"]')).not.toHaveClass(/is-on/);
    await expect(story.locator('[data-layer="2"]')).toHaveClass(/is-now/);
    await page.evaluate(() => document.querySelector('[data-step="6"]')!.scrollIntoView({ block: 'center' }));
    await expect(count).toHaveText('7');
    await expect(story.locator('[data-story-input="D"]')).toHaveClass(/is-on/);
  });

  test('without JavaScript the whole stack shows', async ({ browser }) => {
    const ctx = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 1440, height: 900 } });
    const page = await ctx.newPage();
    await page.goto('/');
    await expect(page.locator('[data-story-count]')).toHaveText('7');
    await expect(page.locator('[data-story-input].is-on')).toHaveCount(4);
    await ctx.close();
  });
});

test('on a phone the scene keeps the moment that matters in view', async ({ browser }) => {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  await page.goto('/services/mobile-and-web-apps/');
  const steps = page.locator('[data-scene-step]');
  await steps.first().click();
  // Step 1: the phone's button is not under the dashboard.
  const covered = () => page.evaluate(() => {
    const a = document.querySelector('.sa-v1 .sa-btn')!.getBoundingClientRect();
    const b = document.querySelector('.sa-web')!.getBoundingClientRect();
    return a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
  });
  await expect.poll(covered).toBe(false);
  // Step 4: the sign-off on the phone clears the dashboard.
  await steps.last().click();
  await expect
    .poll(() => page.evaluate(() => {
      const a = document.querySelector('.sa-toast')!.getBoundingClientRect();
      const b = document.querySelector('.sa-web')!.getBoundingClientRect();
      return a.bottom <= b.top + 1;
    }))
    .toBe(true);
  await ctx.close();
});

test('what the privacy notice says about the browser is true', async ({ page }) => {
  await page.goto('/privacy/');
  const main = page.locator('main');
  await expect(main).toContainText('that choice is kept in your browser');
  await expect(main).toContainText('What you type is not sent to us or to anyone else.');
  await expect(main).not.toContainText('Nothing is stored in your browser');
  await page.goto('/');
  await page.locator('[data-motion-toggle]').click();
  expect(await page.evaluate(() => Object.keys(localStorage).sort())).toEqual(['wh-motion']);
  expect(await page.evaluate(() => document.cookie)).toBe('');
});

test('printing keeps the words and drops the moving parts', async ({ page }) => {
  await page.goto('/');
  await page.emulateMedia({ media: 'print' });
  for (const sel of ['.hero__lens', '.hero__panel', '.wb', '.scene__stage', '.show__tabs']) {
    await expect(page.locator(sel).first()).toBeHidden();
  }
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(page.locator('#panel-growth [data-scene-step]').first()).toBeVisible();
});

test('HARP and the award say no more than the sources', async ({ page }) => {
  await page.goto('/services/');
  await expect(page.locator('main')).toContainText('HARP: the language model runs on the robot itself.');
  // The sources say "built around" a Raspberry Pi 5, and the clips show a laptop too.
  await expect(page.locator('main')).not.toContainText("robot's own Raspberry Pi 5");
  await page.goto('/work/tree-planting-robot/');
  await expect(page.locator('main')).toContainText('Best Engineering Design Award at the National Engineering Robotics Contest, selected from 22 teams.');
});

test('with reduced motion the stack stays beside the words on a wide screen', async ({ browser }) => {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  await page.goto('/');
  await page.evaluate(() => document.querySelector('[data-step="4"]')!.scrollIntoView({ block: 'center' }));
  await expect(page.locator('[data-story-count]')).toHaveText('5');
  await expect(page.locator('.story__stage')).toBeInViewport();
  await ctx.close();
});

test('each story layer names a project that shows what the layer says', async ({ page }) => {
  await page.goto('/');
  const story = page.locator('[data-story]');
  const links = (step: number) => story.locator(`[data-step="${step}"] a`).evaluateAll((els) => els.map((e) => e.getAttribute('href')));
  // What the STM32 does on SKYLOCK is not ours to state; the ESP32 in SceneScribe's cane is.
  expect(await links(1)).toEqual(['/work/scenescribe/']);
  // Two claims, two projects: a phone app and a web app.
  expect(await links(3)).toEqual(['/work/auto-vendi/', '/work/quality-inspection-platform/']);
  await expect(story).not.toContainText('asks a person');
});

test('AI automations shows only work that used AI, led by its business automation', async ({ page }) => {
  await page.goto('/services/ai-automations/');
  const evidence = page.locator('section', { has: page.locator('#evidence-title') });
  // Every piece of evidence carries input C. SociePRO AI (owner, 17 Nov 2026)
  // replaced "We have no business automation to publish yet".
  const inputs = await evidence.locator('[data-inputs]').evaluateAll((els) => els.map((e) => e.getAttribute('data-inputs') ?? ''));
  expect(inputs.length).toBeGreaterThan(1);
  for (const i of inputs) expect(i).toContain('C');
  const hrefs = await evidence.locator('[data-inputs]').evaluateAll((els) => els.map((e) => e.getAttribute('href')));
  expect(hrefs).toEqual(['/work/scenescribe/', '/work/sociepro-ai/', '/work/prymo-sports/']);
  await expect(evidence).not.toContainText('We have no business automation');
});

test('the small demos are drawings: no readings to mistake for results', async ({ page }) => {
  await page.goto('/services/');
  await expect(page.locator('.mini').first()).toBeAttached();
  await expect(page.locator('.mini text')).toHaveCount(0);
});

test('all six practices have a page, in the nav, the footer and the sitemap', async ({ page, request }) => {
  const map = await (await request.get('/sitemap-0.xml')).text();
  for (const id of SERVICES) {
    const res = await page.goto(`/services/${id}/`);
    expect(res?.status()).toBe(200);
    await expect(page.locator('footer').locator(`a[href="/services/${id}/"]`)).toHaveCount(1);
    await expect(page.locator('#site-menu').locator(`a[href="/services/${id}/"]`)).toHaveCount(1);
    expect(map).toContain(`/services/${id}/`);
  }
});

test('a service page sends its own practice to the form', async ({ page }) => {
  await page.goto('/services/ai-automations/');
  await page.locator('.shero .btn--action').click();
  await expect(page).toHaveURL(/\/contact\/\?need=ai-automations$/);
  await expect(page.locator('[data-need="ai-automations"]')).toBeChecked();
  await expect(page.locator('[data-need="ai"]')).not.toBeChecked();
});

test('hovering a project plays its clip over the photograph, and only then', async ({ browser }) => {
  const ctx = await browser.newContext({ reducedMotion: 'no-preference', viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto('/work/');
  const card = page.locator('.wcard--harp');
  await expect(card.locator('video')).toHaveCount(0);
  await card.scrollIntoViewIfNeeded();
  await card.hover();
  await expect(card.locator('video')).toHaveCount(1);
  await expect(card.locator('video')).toHaveAttribute('src', /\/media\/clips\//);
  await expect(card.locator('video')).toHaveJSProperty('muted', true);
  await ctx.close();
});

test('the work filter still keeps only what used every input', async ({ page }) => {
  await page.goto('/work/');
  await page.locator('[data-filter-input="B"]').click();
  await page.locator('[data-filter-input="C"]').click();
  const shown = page.locator('.wgrid .wcard:not([hidden])');
  await expect(shown).toHaveCount(3);
  // The apps carry their inputs too: Prymo Sports, U-Grade and SociePRO AI join B and C.
  const apps = page.locator('.agrid .acard:not([hidden])');
  await expect(apps).toHaveCount(3);
  await expect(page.locator('[data-filter-out]')).toContainText('6 projects use');
  await page.locator('[data-filter-input="D"]').click();
  await expect(shown).toHaveCount(0);
  await expect(apps).toHaveCount(0);
  await expect(page.locator('.appsec')).toBeHidden();
  await expect(page.locator('[data-filter-none]')).toBeVisible();
});

test('a dark page passes the same accessibility rules', async ({ browser }) => {
  // Six full pages through axe; the work page now carries the apps as well.
  test.setTimeout(150_000);
  const { default: AxeBuilder } = await import('@axe-core/playwright');
  const ctx = await browser.newContext({ reducedMotion: 'reduce', viewport: { width: 1440, height: 900 } });
  await ctx.addInitScript(() => localStorage.setItem('wh-mode', 'dark'));
  const page = await ctx.newPage();
  for (const path of ['/', '/services/ai-automations/', '/work/', '/work/skylock/', '/contact/', '/privacy/']) {
    await page.goto(path, { waitUntil: 'networkidle' });
    const results = await new AxeBuilder({ page: page as never }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']).analyze();
    const v = results.violations.map((x) => `${path}: ${x.id} (${x.nodes.map((n) => n.target.join(' ')).slice(0, 3).join(' | ')})`);
    expect(v, v.join('\n')).toEqual([]);
  }
  await ctx.close();
});
