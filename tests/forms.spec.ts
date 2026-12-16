// The brief and capability statement forms: errors that say how to fix the
// problem, what goes to Web3Forms, what happens when it refuses, prefill, and
// the plain form without JavaScript. Web3Forms is stubbed here, so the suite
// never sends a real email.
import { test, expect, type Page } from '@playwright/test';

const API = 'https://api.web3forms.com/submit';
const KEY = 'ff1b19a5-8392-4db1-be01-ae08bc77e6b5';

/** Answer Web3Forms' endpoint, and keep what the page sent to it. */
async function stub(page: Page, status = 200, body: object = { success: true, body: { message: 'Email sent successfully!' } }) {
  const sent: Record<string, string>[] = [];
  await page.route(API, async (route) => {
    sent.push(route.request().postDataJSON());
    await route.fulfill({
      status,
      contentType: 'application/json',
      headers: { 'Access-Control-Allow-Origin': '*' },
      body: JSON.stringify(body),
    });
  });
  return sent;
}

test.use({ reducedMotion: 'reduce' });

test('empty submit shows each error with how to fix it, and a summary', async ({ page }) => {
  const sent = await stub(page);
  await page.goto('/contact/');
  await page.getByRole('button', { name: 'Send your brief' }).click();
  const summary = page.locator('[data-error-summary]');
  await expect(summary).toBeVisible();
  await expect(summary).toBeFocused();
  await expect(summary).toContainText('Tell us what has to work. One sentence is enough.');
  await expect(summary).toContainText('Enter your work email, so an engineer can reply.');
  await expect(page.locator('#f-brief')).toHaveAttribute('aria-invalid', 'true');
  await expect(page.locator('#f-brief-error')).toBeVisible();
  // The summary links move focus to the field.
  await summary.getByRole('link', { name: /work email/ }).click();
  await expect(page.locator('#f-email')).toBeFocused();
  expect(sent).toEqual([]);
});

test('a bad email gets a message that says what to type', async ({ page }) => {
  const sent = await stub(page);
  await page.goto('/contact/');
  await page.locator('#f-brief').fill('A line-side camera has to count defects on our bag line.');
  await page.locator('#f-email').fill('name@');
  await page.getByRole('button', { name: 'Send your brief' }).click();
  await expect(page.locator('#f-email-error')).toHaveText(/Enter an email address in the form name@company\.com\./);
  expect(sent).toEqual([]);
});

test('a valid brief goes to Web3Forms and lands on the thank-you page', async ({ page }) => {
  const sent = await stub(page);
  await page.goto('/contact/?inputs=AC');
  await expect(page.locator('[data-input-box="A"]')).toBeChecked();
  await expect(page.locator('[data-input-box="C"]')).toBeChecked();
  await page.locator('#f-brief').fill('Our robot arm has to pick parts from a moving conveyor.');
  await page.locator('#f-email').fill('engineer@example.com');
  await page.getByRole('button', { name: 'Send your brief' }).click();
  await expect(page).toHaveURL(/\/contact\/sent\/$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Your brief is with an engineer.');
  expect(sent).toHaveLength(1);
  expect(sent[0]).toMatchObject({
    access_key: KEY,
    subject: 'New brief from the website',
    from_name: 'WhiteHat Design Studio website',
    message: 'Our robot arm has to pick parts from a moving conveyor.',
    email: 'engineer@example.com',
    'Need: Hardware': 'Yes',
    'Need: AI': 'Yes',
  });
  // The honeypot stays out, and only the plain form asks for a redirect.
  expect(sent[0]).not.toHaveProperty('botcheck');
  expect(sent[0]).not.toHaveProperty('redirect');
  expect(sent[0]).not.toHaveProperty('Need: Software');
});

test('a capability statement request goes with its own subject', async ({ page }) => {
  const sent = await stub(page);
  await page.goto('/capability-statement/');
  await page.locator('#f-company').fill('An institution');
  await page.locator('#f-name').fill('A Buyer');
  await page.locator('#f-email').fill('buyer@example.com');
  await page.locator('#f-purpose').fill('For a supplier review.');
  await page.getByRole('button', { name: 'Request the capability statement' }).click();
  await expect(page).toHaveURL(/\/capability-statement\/sent\/$/);
  expect(sent[0]).toMatchObject({
    access_key: KEY,
    subject: 'Capability statement request from the website',
    company: 'An institution',
    name: 'A Buyer',
    message: 'For a supplier review.',
  });
});

test('when Web3Forms refuses, the text stays in the form and the reader gets the email address', async ({ page }) => {
  await stub(page, 400, { success: false, body: { message: 'Invalid form' } });
  await page.goto('/contact/');
  await page.locator('#f-brief').fill('Keep this text safe.');
  await page.locator('#f-email').fill('engineer@example.com');
  await page.getByRole('button', { name: 'Send your brief' }).click();
  const status = page.locator('[data-status]');
  await expect(status).toContainText('Your text is still in the form.');
  await expect(status.getByRole('link', { name: 'contact@whitehatdesignstudio.com' })).toHaveAttribute('href', 'mailto:contact@whitehatdesignstudio.com');
  await expect(page.locator('#f-brief')).toHaveValue('Keep this text safe.');
  await expect(page.getByRole('button', { name: 'Send your brief' })).toBeEnabled();
});

test('too many forms: the message says to wait, and the text stays', async ({ page }) => {
  await stub(page, 429, { success: false, message: 'Too many requests. Please try later!' });
  await page.goto('/contact/');
  await page.locator('#f-brief').fill('Sent once too often.');
  await page.locator('#f-email').fill('engineer@example.com');
  await page.getByRole('button', { name: 'Send your brief' }).click();
  await expect(page.locator('[data-status]')).toContainText('several forms came from your connection');
  await expect(page.locator('#f-brief')).toHaveValue('Sent once too often.');
});

test('no connection: the text stays and the reader gets the email address', async ({ page }) => {
  await page.route(API, (route) => route.abort());
  await page.goto('/contact/');
  await page.locator('#f-brief').fill('Sent from a tunnel.');
  await page.locator('#f-email').fill('engineer@example.com');
  await page.getByRole('button', { name: 'Send your brief' }).click();
  await expect(page.locator('[data-status]')).toContainText('No connection. Your text is still in the form.');
  await expect(page.locator('#f-brief')).toHaveValue('Sent from a tunnel.');
});

test('the honeypot is out of sight and out of the tab order', async ({ page }) => {
  await page.goto('/contact/');
  const box = page.locator('input[name="botcheck"]');
  await expect(box).toHaveAttribute('type', 'checkbox');
  await expect(box).toHaveAttribute('tabindex', '-1');
  await expect(box).not.toBeChecked();
  const left = await box.evaluate((el) => el.getBoundingClientRect().right);
  expect(left).toBeLessThan(0);
});

test('the input check carries its answer into the brief', async ({ page }) => {
  await page.goto('/input-check/');
  for (const [k, v] of [['A', '1'], ['B', '0'], ['C', '1'], ['D', '1']]) {
    await page.locator(`input[name="q${k}"][value="${v}"]`).check();
  }
  await expect(page.locator('[data-result]')).toHaveText('Y = 0. Missing: B software.');
  await page.locator('[data-check-send]').click();
  await expect(page).toHaveURL(/\/contact\/\?inputs=B&brief=/);
  await expect(page.locator('#f-brief')).toHaveValue(/Our weak input is B software\./);
  await expect(page.locator('[data-input-box="B"]')).toBeChecked();
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  for (const [path, button, thanks] of [
    ['/contact/', 'Send your brief', '/contact/sent/'],
    ['/capability-statement/', 'Request the capability statement', '/capability-statement/sent/'],
  ]) {
    test(`the plain form posts to Web3Forms and comes back to the thank-you page: ${path}`, async ({ page, baseURL }) => {
      let posted = '';
      await page.route(API, async (route) => {
        posted = route.request().postData() ?? '';
        // Web3Forms answers a plain form with a redirect to the \`redirect\` field.
        await route.fulfill({ status: 303, headers: { Location: `${baseURL}${thanks}` } });
      });
      await page.goto(path);
      const form = page.locator('form[data-brief-form]');
      await expect(form).toHaveAttribute('action', API);
      await expect(form).toHaveAttribute('method', 'post');
      await expect(form.locator('input[name="access_key"]')).toHaveValue(KEY);
      // Web3Forms only follows an absolute address on the site's own domain.
      await expect(form.locator('input[name="redirect"]')).toHaveValue(`https://www.whitehatdesignstudio.com${thanks}`);
      if (path === '/contact/') {
        await page.locator('#f-brief').fill('Sent without JavaScript: the dashboard must read the PLC.');
      } else {
        await page.locator('#f-company').fill('An institution');
        await page.locator('#f-name').fill('A Buyer');
      }
      await page.locator('#f-email').fill('nojs@example.com');
      await page.getByRole('button', { name: button }).click();
      await expect(page).toHaveURL(new RegExp(`${thanks}$`));
      const fields = new URLSearchParams(posted);
      expect(fields.get('access_key')).toBe(KEY);
      expect(fields.get('email')).toBe('nojs@example.com');
      expect(fields.has('botcheck')).toBe(false);
      // The page it was sent from travels without JavaScript too.
      expect(fields.get('Sent from')).toBe(path);
    });
  }
});

test('a brief says which page it was sent from, the page before, and the campaign', async ({ page, baseURL }) => {
  const sent = await stub(page);
  await page.goto('/contact/?utm_source=linkedin&utm_medium=social&utm_campaign=dec&brief=Count%20bags', { referer: `${baseURL}/work/?x=private` });
  await page.locator('#f-email').fill('engineer@example.com');
  await page.locator('details.bform__more summary').click();
  await page.locator('#f-found').fill('A post on LinkedIn');
  await page.getByRole('button', { name: 'Send your brief' }).click();
  await expect(page).toHaveURL(/\/contact\/sent\/$/);
  expect(sent[0]).toMatchObject({
    'Sent from': '/contact/',
    'Previous page': '/work/',
    Campaign: 'utm_source=linkedin&utm_medium=social&utm_campaign=dec',
    'How they found us': 'A post on LinkedIn',
  });
});

test('another website that sent the visitor is named by its host only', async ({ page }) => {
  const sent = await stub(page);
  await page.goto('/contact/', { referer: 'https://www.example.org/some/page?q=secret' });
  await page.locator('#f-brief').fill('Our line needs a vision check.');
  await page.locator('#f-email').fill('engineer@example.com');
  await page.getByRole('button', { name: 'Send your brief' }).click();
  await expect(page).toHaveURL(/\/contact\/sent\/$/);
  expect(sent[0]['Previous page']).toBe('www.example.org');
});

test('under Global Privacy Control a brief carries only the page it was sent from', async ({ page, baseURL }) => {
  await page.addInitScript(() => Object.defineProperty(Navigator.prototype, 'globalPrivacyControl', { get: () => true }));
  const sent = await stub(page);
  await page.goto('/contact/?utm_source=linkedin', { referer: `${baseURL}/work/` });
  await page.locator('#f-brief').fill('Our line needs a vision check.');
  await page.locator('#f-email').fill('engineer@example.com');
  await page.getByRole('button', { name: 'Send your brief' }).click();
  await expect(page).toHaveURL(/\/contact\/sent\/$/);
  expect(sent[0]['Sent from']).toBe('/contact/');
  expect(sent[0]).not.toHaveProperty('Previous page');
  expect(sent[0]).not.toHaveProperty('Campaign');
});
