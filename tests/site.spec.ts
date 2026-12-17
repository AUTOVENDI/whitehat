// Every page: axe finds no violations, no console errors, no horizontal
// scroll at six widths. Plus the header action swap, the phone menu,
// redirects, real 404s and security headers.
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { createHash } from 'node:crypto';
import { listPages } from '../tools/lib/pages.mjs';

const pages: string[] = listPages(process.env.OUT_DIR || 'dist');
const widths = [320, 390, 768, 1024, 1440, 1920];

test.use({ reducedMotion: 'reduce' });

for (const path of pages) {
  test(`axe and console: ${path}`, async ({ page }) => {
    const errors: string[] = [];
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
    page.on('pageerror', (e) => errors.push(e.message));
    for (const width of [1440, 390]) {
      await page.setViewportSize({ width, height: width === 390 ? 844 : 900 });
      await page.goto(path, { waitUntil: 'networkidle' });
      const results = await new AxeBuilder({ page: page as never })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'])
        .analyze();
      const violations = results.violations.map((v) => `${width} px, ${v.id}: ${v.help} (${v.nodes.map((n) => n.target.join(' ')).slice(0, 3).join(' | ')})`);
      expect(violations, violations.join('\n')).toEqual([]);
    }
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

// Brief section 8: 48 px targets. Links set inside running text are exempt,
// as in WCAG 2.5.8. Everything else is at least 48 px tall. A short name in a
// list with commas ("HARP, ReFlex") is 48 px tall but as wide as its word.
for (const path of pages) {
  test(`standalone targets are at least 48 px: ${path}`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(path, { waitUntil: 'load' });
    const small = await page.evaluate(() => {
      const out: string[] = [];
      const hasTextBeside = (el: Element) =>
        Array.from(el.parentElement!.childNodes)
          .filter((n) => n !== el)
          .map((n) => n.textContent || '')
          .join('')
          .trim().length > 0;
      for (const el of Array.from(document.querySelectorAll('main a, main button, main summary, main select, header a, header button, footer a, footer button'))) {
        const r = el.getBoundingClientRect();
        if (!r.width || !r.height) continue;
        if (el.closest('.vh, .skip, [hidden], [aria-hidden="true"], [inert]')) continue;
        const beside = hasTextBeside(el);
        if (beside && getComputedStyle(el).display === 'inline') continue;
        const name = `${el.tagName} "${(el.textContent || '').trim().slice(0, 40)}"`;
        if (r.height < 47.5 || (!beside && r.width < 47.5)) {
          out.push(`${name} ${Math.round(r.width)}x${Math.round(r.height)}`);
          continue;
        }
        // A target only counts if nothing else covers it. Sample its centre
        // and points 12 px in from each corner (clear of a 16 px pin 1 cut).
        el.scrollIntoView({ block: 'center' });
        const b = el.getBoundingClientRect();
        const points = [
          [b.left + b.width / 2, b.top + b.height / 2],
          [b.left + 12, b.top + 12], [b.right - 12, b.top + 12],
          [b.left + 12, b.bottom - 12], [b.right - 12, b.bottom - 12],
        ];
        const covered = points.filter(([x, y]) => {
          const hit = document.elementFromPoint(x, y);
          return hit && !el.contains(hit);
        });
        if (covered.length) out.push(`${name} is partly covered by another element`);
      }
      window.scrollTo(0, 0);
      return out;
    });
    expect(small, small.join('\n')).toEqual([]);
  });
}

// Brand book, Graphic language: at most one big hat per page, low on a black
// panel, the brim off the right edge, at least a third of the panel, nothing on
// it. Case studies lead with the machine itself, so they have none.
for (const path of pages) {
  // The style guide shows both hat states as specimens.
  if (path === '/style-guide/') continue;
  test(`the big hat follows the brand book: ${path}`, async ({ page }) => {
    test.setTimeout(90_000);
    for (const width of [320, 390, 768, 1024, 1440, 1920, 2560]) {
      await page.setViewportSize({ width, height: width < 768 ? 844 : 900 });
      await page.goto(path, { waitUntil: 'load' });
      const report = await page.evaluate(() => {
        // Working pages leave the hat out below 1100 px (PageHero, hat="wide").
        const hats = Array.from(document.querySelectorAll<SVGSVGElement>('svg[data-hat]')).filter((h) => h.checkVisibility());
        if (!hats.length) return { count: 0, problems: [] as string[] };
        const hat = hats[0];
        const shape = hat.querySelector('path') as SVGPathElement;
        const panel = hat.closest('[data-hat-panel]') as HTMLElement;
        const h = hat.getBoundingClientRect();
        const p = panel.getBoundingClientRect();
        const problems: string[] = [];
        const visible = (Math.min(h.right, p.right) - h.left) / p.width;
        if (visible < 1 / 3) problems.push(`spans ${(visible * 100).toFixed(1)}% of the panel`);
        if (h.right <= p.right) problems.push('brim does not run off the right edge');
        // On phones the switches sit under the brim, so the hat is low but not last.
        if (p.bottom - h.bottom > 200 && (p.bottom - h.bottom) / p.height > 0.33) problems.push(`sits ${Math.round(p.bottom - h.bottom)} px above the bottom of a ${Math.round(p.height)} px panel`);
        // The panel follows the mode, and the lit hat takes its ink (owner, 6 Nov 2026).
        if (getComputedStyle(panel).backgroundColor !== getComputedStyle(document.body).backgroundColor) problems.push('panel does not follow the mode');
        if (hat.dataset.lit === '1' && getComputedStyle(shape).fill !== getComputedStyle(panel).color) problems.push('lit hat is not the ink of its panel');
        const inverse = hat.getScreenCTM()!.inverse();
        const onHat = (x: number, y: number) => {
          const pt = new DOMPoint(x, y).matrixTransform(inverse);
          return shape.isPointInFill(pt);
        };
        const hitsHat = (r: DOMRect | { left: number; top: number; width: number; height: number }) => {
          for (let i = 0; i <= 8; i++) {
            for (let j = 0; j <= 3; j++) {
              if (onHat(r.left + (r.width * i) / 8, r.top + (r.height * j) / 3)) return true;
            }
          }
          return false;
        };
        const walker = document.createTreeWalker(panel, NodeFilter.SHOW_TEXT);
        for (let n = walker.nextNode(); n; n = walker.nextNode()) {
          const text = (n.textContent || '').trim();
          const el = n.parentElement;
          if (!text || !el || el.closest('svg, .vh, [hidden], noscript, [aria-hidden="true"]')) continue;
          const range = document.createRange();
          range.selectNodeContents(n);
          for (const r of Array.from(range.getClientRects())) {
            if (r.width && r.height && hitsHat(r)) {
              problems.push(`text on the hat: "${text.slice(0, 40)}"`);
              break;
            }
          }
        }
        for (const el of Array.from(panel.querySelectorAll('a, button'))) {
          const r = el.getBoundingClientRect();
          if (r.width && r.height && hitsHat(r)) problems.push(`control on the hat: "${(el.textContent || '').trim().slice(0, 40)}"`);
        }
        return { count: hats.length, problems };
      });
      expect(report.count, `${path} at ${width}: number of big hats`).toBeLessThanOrEqual(1);
      expect(report.problems, `${path} at ${width}: ${report.problems.join('; ')}`).toEqual([]);
    }
  });
}

test('header action: outlined while another lime element is on screen, lime otherwise', async ({ page }) => {
  await page.goto('/');
  const action = page.locator('[data-header-action]');
  await expect(action).toHaveAttribute('data-state', 'quiet');
  await page.evaluate(() => window.scrollTo(0, document.querySelector('#about')!.getBoundingClientRect().top + window.scrollY));
  await expect(action).toHaveAttribute('data-state', 'lime');
  // The home page closes with the short form: its send button is the lime one.
  await page.evaluate(() => document.querySelector('#contact [data-submit]')!.scrollIntoView({ block: 'center' }));
  await expect(action).toHaveAttribute('data-state', 'quiet');
  // A page that closes with the lime band steps back for the band.
  await page.goto('/work/');
  await page.evaluate(() => document.querySelector('[data-theme="lime"]')!.scrollIntoView());
  await expect(action).toHaveAttribute('data-state', 'quiet');
});

// CLAUDE.md: one lime button per viewport, so the header action is outlined
// while another lime button or band is visible.
for (const path of pages) {
  // The style guide is a specimen sheet: it shows the button on each ground.
  if (path === '/style-guide/') continue;
  test(`at most one lime button in view at any scroll position: ${path}`, async ({ page }) => {
    test.setTimeout(90_000);
    for (const width of [1440, 390]) {
      await page.setViewportSize({ width, height: width === 390 ? 844 : 900 });
      await page.goto(path, { waitUntil: 'load' });
      const height = await page.evaluate(() => document.body.scrollHeight);
      for (let y = 0; y < height; y += 300) {
        await page.evaluate((top) => window.scrollTo(0, top), y);
        // The swap follows an IntersectionObserver, whose callback arrives
        // after the next frames. Wait two frames, then judge the settled
        // state: a real violation persists, a busy machine only delays it.
        await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
        const look = () => page.evaluate(() => {
          const lime = 'rgb(198, 244, 50)';
          const inView = (r: DOMRect) => r.width > 0 && r.bottom > 0 && r.top < window.innerHeight;
          const header = document.querySelector('header');
          const headerBottom = header ? header.getBoundingClientRect().bottom : 0;
          let buttons = 0;
          let headerLime = false;
          for (const b of Array.from(document.querySelectorAll('.btn'))) {
            const r = b.getBoundingClientRect();
            if (!inView(r)) continue;
            const inHeader = Boolean(b.closest('header'));
            // Buttons on the lime band are judged with the band, below.
            if (b.closest('[data-theme="lime"]')) continue;
            // The hero's lens is a clipped copy, not a second button.
            if (b.closest('[inert]')) continue;
            // Anything scrolled behind the sticky header is not on screen.
            if (!inHeader && r.bottom <= headerBottom) continue;
            if (getComputedStyle(b, '::before').backgroundColor !== lime) continue;
            buttons++;
            if (inHeader) headerLime = true;
          }
          const band = Array.from(document.querySelectorAll('[data-theme="lime"]')).some((el) => {
            const r = el.getBoundingClientRect();
            return inView(r) && r.bottom > headerBottom;
          });
          return { buttons, headerLime, band };
        });
        await expect
          .poll(
            async () => {
              const seen = await look();
              if (seen.buttons > 1) return `${seen.buttons} lime buttons in view`;
              if (seen.headerLime && seen.band) return 'header action lime beside the lime band';
              return 'ok';
            },
            { message: `${path} at ${width}, scroll ${y}`, timeout: 4000 },
          )
          .toBe('ok');
      }
    }
  });
}

// Motion (owner's request, 5 Nov 2026): blocks rise in as they scroll into
// view, photographs and clips turn to colour on hover. Decoration only:
// nothing on screen at arrival is hidden, nothing waits with reduced motion
// or without JavaScript, and lime is never seen through.
test.describe('motion, with motion allowed', () => {
  test.use({ reducedMotion: 'no-preference' });

  test('only blocks below the fold wait, and every one arrives as it scrolls in', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/work/skylock/', { waitUntil: 'networkidle' });
    const arrival = await page.evaluate(() => {
      const waiting = Array.from(document.querySelectorAll('.rv:not(.is-in)'));
      return {
        waiting: waiting.length,
        onScreen: waiting.filter((el) => el.getBoundingClientRect().top < window.innerHeight).length,
        limeSeeThrough: Array.from(document.querySelectorAll('.btn--action, [data-theme="lime"]')).filter((el) => getComputedStyle(el).opacity !== '1').length,
      };
    });
    expect(arrival.waiting).toBeGreaterThan(5);
    expect(arrival.onScreen, 'a block on screen at arrival was hidden').toBe(0);
    expect(arrival.limeSeeThrough, 'lime faded').toBe(0);
    const height = await page.evaluate(() => document.body.scrollHeight);
    for (let y = 0; y < height; y += 500) {
      await page.evaluate((top) => window.scrollTo(0, top), y);
      await page.waitForTimeout(60);
    }
    await expect.poll(() => page.evaluate(() => document.querySelectorAll('.rv:not(.is-in)').length)).toBe(0);
  });

  test('lime is never seen through, not even through a fading parent', async ({ page }) => {
    // Six pages at two widths, scrolled through in 350 px steps: the home page alone is 18,000 px on a phone.
    test.setTimeout(240_000);
    const seeThrough = () => page.evaluate(() => {
      const out: string[] = [];
      for (const el of Array.from(document.querySelectorAll<HTMLElement>('main .btn--action, main [data-lime], header .btn--action'))) {
        const r = el.getBoundingClientRect();
        if (!r.width || r.bottom < 0 || r.top > window.innerHeight) continue;
        let o = 1;
        for (let n: HTMLElement | null = el; n; n = n.parentElement) o *= Number(getComputedStyle(n).opacity);
        if (o < 0.999) out.push(`${(el.textContent || el.className).trim().slice(0, 30)} at ${o.toFixed(2)}`);
      }
      return out;
    });
    for (const path of ['/', '/studio/', '/work/', '/work/skylock/', '/services/hardware/', '/no-such-page/']) {
      for (const width of [1440, 390]) {
        await page.setViewportSize({ width, height: width === 390 ? 844 : 900 });
        await page.goto(path, { waitUntil: 'commit' });
        await page.waitForLoadState('domcontentloaded');
        for (const wait of [50, 300, 900]) {
          await page.waitForTimeout(wait);
          expect(await seeThrough(), `${path} at ${width}, arrival`).toEqual([]);
        }
        const height = await page.evaluate(() => document.body.scrollHeight);
        for (let y = 200; y < height; y += 350) {
          await page.evaluate((top) => window.scrollTo(0, top), y);
          await page.waitForTimeout(40);
          expect(await seeThrough(), `${path} at ${width}, scrolled to ${y}`).toEqual([]);
        }
      }
    }
  });

  test('focus never lands on something see-through, and print shows everything', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/work/skylock/', { waitUntil: 'networkidle' });
    await expect.poll(() => page.evaluate(() => document.querySelectorAll('.rv:not(.is-in)').length)).toBeGreaterThan(5);
    // A link far below the fold, reached by keyboard focus.
    const link = page.locator('.next .btn');
    await link.focus();
    const opacity = await link.evaluate((el) => {
      let o = 1;
      for (let n: Element | null = el; n; n = n.parentElement) o *= Number(getComputedStyle(n).opacity);
      return o;
    });
    expect(opacity).toBe(1);
    // Printed straight after arrival, nothing still waiting is hidden.
    await page.evaluate(() => window.dispatchEvent(new Event('beforeprint')));
    await page.emulateMedia({ media: 'print' });
    const hidden = await page.evaluate(() => Array.from(document.querySelectorAll<HTMLElement>('[data-rv], [data-rv] img, [data-rv] video, [data-rv] figcaption'))
      .filter((el) => getComputedStyle(el).display !== 'none' && !el.closest('.film, .next, .band-cta, .gallery, .site-header'))
      // Blocks and captions must be opaque; pictures must not be clipped by the scan (cut corners are fine).
      .filter((el) => getComputedStyle(el).opacity !== '1' || (/^(IMG|VIDEO)$/.test(el.tagName) && /inset/.test(getComputedStyle(el).clipPath) && getComputedStyle(el).clipPath !== 'inset(0px)'))
      .map((el) => el.tagName + '.' + el.className).slice(0, 5));
    expect(hidden, hidden.join(', ')).toEqual([]);
  });

  test('diagrams draw their traces as they arrive', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/work/skylock/', { waitUntil: 'networkidle' });
    const board = page.locator('.how__board .board');
    await expect(board).toHaveClass(/rv--draw/);
    const wire = board.locator('.board__wire').first();
    await expect.poll(() => wire.evaluate((el) => parseFloat(getComputedStyle(el).strokeDashoffset))).toBe(1);
    await board.scrollIntoViewIfNeeded();
    await expect.poll(() => wire.evaluate((el) => parseFloat(getComputedStyle(el).strokeDashoffset)), { timeout: 5000 }).toBe(0);
  });

  test('with JavaScript off nothing is hidden', async ({ browser }) => {
    const ctx = await browser.newContext({ javaScriptEnabled: false, reducedMotion: 'no-preference', viewport: { width: 1440, height: 900 } });
    const page = await ctx.newPage();
    await page.goto('/work/skylock/', { waitUntil: 'load' });
    await expect(page.locator('.rv')).toHaveCount(0);
    for (const sel of ['main h1', 'main h2', '.chero__media .photo', '.film .clip', '.band-cta']) {
      await expect(page.locator(sel).first()).toHaveCSS('opacity', '1');
    }
    await expect(page.locator('.chero__media img')).toHaveCSS('clip-path', 'none');
    await ctx.close();
  });
});

test('with reduced motion nothing waits to appear', async ({ page }) => {
  for (const path of ['/', '/work/', '/work/skylock/', '/log/']) {
    await page.goto(path, { waitUntil: 'load' });
    await expect(page.locator('.rv'), path).toHaveCount(0);
  }
});

test('photographs and clips rest in black and white and show their colour on hover', async ({ page }) => {
  await page.goto('/work/skylock/', { waitUntil: 'load' });
  const img = page.locator('.chero__media img');
  await expect(img).toHaveCSS('filter', /grayscale\(1\)/);
  await img.hover();
  await expect(img).toHaveCSS('filter', /grayscale\(0\)/);
  const video = page.locator('.film video').first();
  await expect(video).toHaveCSS('filter', /grayscale\(1\)/);
  await video.hover();
  await expect(video).toHaveCSS('filter', /grayscale\(0\)/);
  // A project card brings its photograph into colour from anywhere on the card.
  await page.goto('/work/', { waitUntil: 'load' });
  const card = page.locator('.wcard').first();
  await expect(card.locator('img')).toHaveCSS('filter', /grayscale\(1\)/);
  await card.locator('.wcard__body h3').hover();
  await expect(card.locator('img')).toHaveCSS('filter', /grayscale\(0\)/);
});

test('on touch screens a photograph shows its colour while it crosses the middle of the screen', async ({ browser }) => {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  await page.goto('/work/skylock/', { waitUntil: 'load' });
  const figure = page.locator('.chero__media .photo');
  await figure.evaluate((el) => el.scrollIntoView({ block: 'center' }));
  await expect(figure).toHaveClass(/is-lit/);
  await expect(figure.locator('img')).toHaveCSS('filter', /grayscale\(0\)/);
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await expect(figure).not.toHaveClass(/is-lit/);
  await ctx.close();
});

test.describe('how we work: the trace draws', () => {
  test.use({ reducedMotion: 'no-preference' });
  test('the trace draws once when it comes into view', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 700 });
    await page.goto('/how-we-work/', { waitUntil: 'load' });
    const seq = page.locator('[data-seq]');
    await expect(seq).toHaveAttribute('data-draw', 'ready');
    await seq.scrollIntoViewIfNeeded();
    await expect(seq).toHaveAttribute('data-draw', 'run');
    await expect
      .poll(() => seq.evaluate((el) => getComputedStyle(el, '::before').transform))
      .toBe('matrix(1, 0, 0, 1, 0, 0)');
  });
});

test('how we work: with reduced motion the trace is simply there', async ({ page }) => {
  await page.goto('/how-we-work/', { waitUntil: 'load' });
  const seq = page.locator('[data-seq]');
  await expect(seq).not.toHaveAttribute('data-draw', /.*/);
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

const WHATSAPP = new RegExp('^https://wa\\.me/923112721007\\?text=');

test('WhatsApp: in the header on every width but the narrowest, beside the short form, on the band, on contact and in the phone menu', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/work/');
  await expect(page.locator('.band-cta').getByRole('link', { name: 'WhatsApp an engineer' })).toHaveAttribute('href', WHATSAPP);
  await page.goto('/');
  const header = page.locator('.site-header .tool--wa');
  await expect(header).toBeVisible();
  await expect(header).toHaveAttribute('href', WHATSAPP);
  await expect(header).toHaveAttribute('aria-label', 'WhatsApp an engineer');
  await expect(header).toContainText('WhatsApp');
  await expect(page.locator('.bband').getByRole('link', { name: 'WhatsApp an engineer' })).toHaveAttribute('href', WHATSAPP);
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(header).toBeVisible();
  await expect(header.locator('span')).toBeHidden();
  await page.locator('[data-menu-button]').click();
  await expect(page.locator('#site-menu').getByRole('link', { name: 'WhatsApp an engineer' })).toHaveAttribute('href', WHATSAPP);
  await page.setViewportSize({ width: 320, height: 700 });
  await expect(header).toBeHidden();
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/contact/');
  await expect(page.locator('.phero').getByRole('link', { name: 'WhatsApp an engineer' })).toHaveAttribute('href', WHATSAPP);
  const message = new URL((await header.getAttribute('href'))!).searchParams.get('text');
  expect(message).toContain('WhiteHat Design Studio');
});

test('the footer carries the contact details and the social profiles', async ({ page }) => {
  await page.goto('/');
  const footer = page.locator('footer');
  await expect(footer.getByRole('link', { name: 'contact@whitehatdesignstudio.com' })).toHaveAttribute('href', 'mailto:contact@whitehatdesignstudio.com');
  await expect(footer.getByRole('link', { name: '+92 311 2721007' }).first()).toHaveAttribute('href', 'tel:+923112721007');
  await expect(footer.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute('href', 'https://www.linkedin.com/company/whitehat-design-studio');
  await expect(footer.getByRole('link', { name: 'Instagram' })).toHaveAttribute('href', 'https://www.instagram.com/whitehatdesignstudio/');
  await expect(footer.getByRole('link', { name: 'Facebook' })).toHaveAttribute('href', 'https://www.facebook.com/profile.php?id=61595845067799');
  const ld = await page.locator('script[type="application/ld+json"]').first().textContent();
  const org = JSON.parse(ld!)['@graph'].find((n: { '@type': string }) => n['@type'] === 'Organization');
  expect(org.sameAs).toContain('https://www.instagram.com/whitehatdesignstudio/');
  expect(org.telephone).toBe('+92 311 2721007');
});

test('what the owner confirmed is on the live site', async ({ page }) => {
  await page.goto('/contact/');
  await expect(page.locator('main')).toContainText('An engineer replies within 2 calendar days.');
  await page.goto('/studio/');
  await expect(page.locator('main')).toContainText('Named engineers');
  await page.goto('/work/reflex/');
  await expect(page.locator('main')).toContainText('Two conference papers at ICRAI 2024');
  await expect(page.locator('.to-confirm-tag')).toHaveCount(0);
});

test('old URLs redirect permanently', async ({ request }) => {
  for (const [from, to] of [
    ['/project_details.html', '/work/'],
    ['/project_details', '/work/'],
    ['/project_details/', '/work/'],
    ['/portfolio/', '/work/'],
    ['/index.html', '/'],
    ['/assets/SKYLOCK-CN0ACqkM.mp4', '/work/skylock/'],
  ]) {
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
  expect(h['content-security-policy']).toContain("form-action 'self' https://api.web3forms.com");
  expect(h['content-security-policy']).toContain("connect-src 'self' https://api.web3forms.com");
  expect(h['x-content-type-options']).toBe('nosniff');
  const txt = await (await request.get('/.well-known/security.txt')).text();
  expect(txt).toMatch(/^Contact: mailto:/m);
  expect(txt).toMatch(/^Expires: \d{4}-/m);
});

// Vercel reads vercel.json from the repository before it builds, so the file is
// committed, not written by the build. It once lacked the theme script's hash,
// which would have blocked the script on the live site while every test here,
// served from dist/_headers, passed (6 Nov 2026). Run tools/write-vercel.mjs.
test('vercel.json sends the same headers as the build', async ({ request }) => {
  const { readFileSync } = await import('node:fs');
  const vercel = JSON.parse(readFileSync('vercel.json', 'utf8'));
  const all = vercel.headers.find((h: { source: string }) => h.source === '/(.*)');
  const sent = (await request.get('/')).headers();
  for (const { key, value } of all.headers as { key: string; value: string }[]) {
    expect(value, `${key} in vercel.json`).toBe(sent[key.toLowerCase()]);
  }
});

// Fonts, media and social cards kept only /_astro/'s cache time on Vercel until
// 17 Dec 2026: one list now writes both files, and this compares what each serves.
test('vercel.json caches each kind of file as long as the build does', async ({ request }) => {
  const { readFileSync, readdirSync } = await import('node:fs');
  const vercel = JSON.parse(readFileSync('vercel.json', 'utf8'));
  const dist = process.env.OUT_DIR || 'dist';
  for (const dir of ['_astro', 'fonts', 'media', 'og']) {
    // The first file at any depth: the clips sit one folder down, in /media/clips/.
    const file = readdirSync(`${dist}/${dir}`, { recursive: true, withFileTypes: true }).find((e) => e.isFile());
    expect(file, `a file in /${dir}/`).toBeTruthy();
    const where = `${file!.parentPath}/${file!.name}`.replace(/\\/g, '/').split(`/${dir}/`).pop();
    const sent = (await request.get(`/${dir}/${where}`)).headers()['cache-control'];
    expect(sent, `the build's cache time for /${dir}/`).toBeTruthy();
    const rule = vercel.headers.find((h: { source: string }) => h.source === `/${dir}/(.*)`);
    expect(rule, `vercel.json has a rule for /${dir}/`).toBeTruthy();
    expect(rule.headers.find((x: { key: string }) => x.key === 'Cache-Control')?.value, `/${dir}/ on Vercel`).toBe(sent);
  }
});

test('the CSP holds: no inline scripts or styles in any page', async ({ request }) => {
  for (const path of pages) {
    const res = await request.get(path);
    const csp = res.headers()['content-security-policy'];
    const html = await res.text();
    // One inline script, the theme set before first paint, allowed by its hash.
    const inlineScripts = [...html.matchAll(/<script(?![^>]*\bsrc=)(?![^>]*application\/ld\+json)[^>]*>([\s\S]*?)<\/script>/g)];
    expect(inlineScripts.length, `${path}: inline scripts`).toBe(1);
    const hash = createHash('sha256').update(inlineScripts[0][1]).digest('base64');
    expect(csp, `${path}: the theme script's hash`).toContain(`'sha256-${hash}'`);
    expect(/<style[\s>]/.test(html), `${path} has an inline style element`).toBe(false);
    expect(/\sstyle="/.test(html), `${path} has a style attribute`).toBe(false);
  }
});
