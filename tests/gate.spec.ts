// The AND gate: all 16 switch combinations, the message, keyboard use,
// reduced motion, the truth table link-up and JavaScript off.
import { test, expect, type Page } from '@playwright/test';
import { gateMessage, type InputKey } from '../src/lib/site';

const KEYS: InputKey[] = ['A', 'B', 'C', 'D'];
const sw = (page: Page, k: InputKey) => page.locator(`.hero [data-gate-input="${k}"]`);

test.use({ reducedMotion: 'reduce' });

test.describe('home gate', () => {
  test('all 16 combinations set the output, message, hat and truth table', async ({ page }) => {
    await page.goto('/');
    const current: Record<InputKey, boolean> = { A: true, B: true, C: true, D: true };
    for (let n = 0; n < 16; n++) {
      const want: Record<InputKey, boolean> = { A: !!(n & 8), B: !!(n & 4), C: !!(n & 2), D: !!(n & 1) };
      for (const k of KEYS) {
        if (current[k] !== want[k]) {
          await sw(page, k).click();
          current[k] = want[k];
        }
      }
      const msg = gateMessage(want);
      for (const k of KEYS) {
        await expect(sw(page, k)).toHaveAttribute('aria-pressed', String(want[k]));
        await expect(sw(page, k).locator('[data-value]')).toHaveText(want[k] ? '1' : '0');
        await expect(sw(page, k).locator('[data-word]')).toHaveText(want[k] ? 'on' : 'off');
      }
      await expect(page.locator('.hero [data-readout] [data-y]')).toHaveText(String(msg.y));
      await expect(page.locator('.hero [data-readout] [data-consequence]')).toHaveText(msg.consequence);
      await expect(page.locator('.hero [data-readout] [data-missing]')).toHaveText(msg.missing);
      await expect(page.locator('.hero [data-hat]')).toHaveAttribute('data-lit', String(msg.y));
      // The truth table lights the matching row, or shows the live row.
      const bits = KEYS.map((k) => (want[k] ? '1' : '0')).join('');
      const listed = ['0111', '1011', '1101', '1110', '1111'].includes(bits);
      if (listed) {
        await expect(page.locator(`[data-truth-table] tr[data-bits="${bits}"]`)).toHaveAttribute('data-lit', '1');
        await expect(page.locator('[data-truth-table] [data-live-row]')).toBeHidden();
      } else {
        await expect(page.locator('[data-truth-table] [data-live-row]')).toBeVisible();
      }
    }
  });

  test('the output is a polite live region and states are words and numbers', async ({ page }) => {
    await page.goto('/');
    const readout = page.locator('.hero [data-readout]');
    await expect(readout).toHaveAttribute('aria-live', 'polite');
    await sw(page, 'B').click();
    await expect(readout).toContainText('Y = 0');
    await expect(readout).toContainText('Missing: B software.');
    await expect(readout).toContainText('The app does not talk to the machine.');
  });

  test('keyboard: tab to a switch, toggle with Space and Enter', async ({ page }) => {
    await page.goto('/');
    await sw(page, 'A').focus();
    await expect(sw(page, 'A')).toBeFocused();
    await page.keyboard.press('Space');
    await expect(sw(page, 'A')).toHaveAttribute('aria-pressed', 'false');
    await page.keyboard.press('Tab');
    await expect(sw(page, 'B')).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(sw(page, 'B')).toHaveAttribute('aria-pressed', 'false');
    await expect(page.locator('.hero [data-readout] [data-missing]')).toHaveText('Missing: A hardware and B software.');
    // Every switch has an accessible name that matches its label.
    for (const [k, name] of [['A', 'A Hardware'], ['B', 'B Software'], ['C', 'C AI'], ['D', 'D Growth']] as const) {
      await expect(sw(page, k)).toHaveAccessibleName(name);
    }
  });

  test('traces run from every pad into the hat', async ({ page }) => {
    await page.goto('/');
    const paths = page.locator('.hero [data-traces="panel"] path.trace');
    await expect(paths).toHaveCount(5);
    for (let i = 0; i < 4; i++) {
      const d = await paths.nth(i).getAttribute('d');
      expect(d && d.length > 10).toBeTruthy();
    }
    await expect(page.locator('.hero')).toHaveAttribute('data-route', 'side');
  });
});

test.describe('motion', () => {
  test('reduced motion: final state at once, no intro', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('.hero')).not.toHaveAttribute('data-intro', /./);
    await expect(page.locator('.hero [data-hat]')).toHaveAttribute('data-lit', '1');
  });

  test('with motion: the inputs come on, then the hat lights', async ({ browser }) => {
    const ctx = await browser.newContext({ reducedMotion: 'no-preference', viewport: { width: 1440, height: 900 } });
    const page = await ctx.newPage();
    await page.goto('/');
    await expect(page.locator('.hero')).toHaveAttribute('data-intro', 'running');
    await expect(page.locator('.hero')).not.toHaveAttribute('data-intro', /./, { timeout: 4000 });
    await expect(page.locator('.hero [data-hat]')).toHaveAttribute('data-lit', '1');
    await ctx.close();
  });
});

test.describe('service page gate', () => {
  test('one switch for the page input; the others are links', async ({ page }) => {
    await page.goto('/services/hardware/');
    await expect(page.locator('.hero button[data-gate-input]')).toHaveCount(1);
    await expect(page.locator('.hero a[data-gate-input]')).toHaveCount(3);
    await sw(page, 'A').click();
    await expect(page.locator('.hero [data-readout] [data-consequence]')).toHaveText('The board fails in the field.');
    await expect(page.locator('.hero [data-hat]')).toHaveAttribute('data-lit', '0');
  });
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('the hero reads, the gate shows its on state and a note', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('For when it all has to work.');
    await expect(page.locator('.hero [data-readout] [data-y]')).toHaveText('1');
    await expect(page.locator('.hero noscript')).toHaveCount(1);
    await expect(page.locator('[data-truth-table] tr[data-bits="1111"]')).toHaveAttribute('data-lit', '1');
  });
});
