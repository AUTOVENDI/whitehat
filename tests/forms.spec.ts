// The brief form: errors that say how to fix the problem, success, spam
// handling, prefill, and the fallback without JavaScript.
import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';

const outbox = path.resolve('.outbox/test');
// Tests run in parallel, so each finds its own message by what it sent.
const sentWith = (text: string) => {
  if (!fs.existsSync(outbox)) return null;
  for (const f of fs.readdirSync(outbox).sort().reverse()) {
    const record = JSON.parse(fs.readFileSync(path.join(outbox, f), 'utf8'));
    if (JSON.stringify(record.values).includes(text)) return record;
  }
  return null;
};

test.use({ reducedMotion: 'reduce' });

test('empty submit shows each error with how to fix it, and a summary', async ({ page }) => {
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
});

test('a bad email gets a message that says what to type', async ({ page }) => {
  await page.goto('/contact/');
  await page.locator('#f-brief').fill('A line-side camera has to count defects on our bag line.');
  await page.locator('#f-email').fill('name@');
  await page.getByRole('button', { name: 'Send your brief' }).click();
  await expect(page.locator('#f-email-error')).toHaveText(/Enter an email address in the form name@company\.com\./);
});

test('a valid brief is sent and lands on the thank-you page', async ({ page }) => {
  await page.goto('/contact/?inputs=AC');
  await expect(page.locator('[data-input-box="A"]')).toBeChecked();
  await expect(page.locator('[data-input-box="C"]')).toBeChecked();
  await page.locator('#f-brief').fill('Our robot arm has to pick parts from a moving conveyor.');
  await page.locator('#f-email').fill('engineer@example.com');
  await page.waitForTimeout(2600); // a form sent within 2.5 s of loading arrives marked as possible spam
  await page.getByRole('button', { name: 'Send your brief' }).click();
  await expect(page).toHaveURL(/\/contact\/sent\/$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Your brief is with an engineer.');
  const sent = sentWith('robot arm');
  expect(sent?.values.brief).toContain('robot arm');
  expect(sent?.subject).not.toMatch(/^Possible spam/);
  expect(sent?.values.inputs).toEqual(['A', 'C']);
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

  test('the form posts, and the server redirects to the thank-you page', async ({ page }) => {
    await page.goto('/contact/');
    await page.locator('#f-brief').fill('Sent without JavaScript: the dashboard must read the PLC.');
    await page.locator('#f-email').fill('nojs@example.com');
    await page.getByRole('button', { name: 'Send your brief' }).click();
    await expect(page).toHaveURL(/\/contact\/sent\/$/);
    expect(sentWith('Sent without JavaScript')).not.toBeNull();
  });

  test('a server-side error keeps what was typed', async ({ request, baseURL }) => {
    const res = await request.post('/api/brief', {
      form: { form: 'brief', brief: 'Keep this text safe.', email: 'not-an-email' },
      headers: { Origin: new URL(baseURL!).origin },
      maxRedirects: 0,
    });
    expect(res.status()).toBe(422);
    const html = await res.text();
    expect(html).toContain('Enter an email address in the form name@company.com.');
    expect(html).toContain('Keep this text safe.');
    expect(html).toContain('<form method="post" action="/api/brief">');
  });

  test('the fallback page sends: fix one field and the brief goes through', async ({ page, baseURL }) => {
    await page.goto('/form-fallback.css'); // same origin, so the post below is allowed
    await page.setContent(
      `<form method="post" action="${baseURL}/api/brief"><input type="hidden" name="form" value="brief"><input name="brief" value="Fix one field."><input name="email" value="not-an-email"><input type="checkbox" name="inputs" value="C" checked><button>go</button></form>`,
    );
    await page.locator('button').click();
    await expect(page.locator('h1')).toHaveText('Some details need fixing');
    await expect(page.locator('#f-brief')).toHaveValue('Fix one field.');
    await expect(page.locator('input[name="inputs"][value="C"]')).toBeChecked();
    await page.locator('#f-email').fill('fixed@example.com');
    await page.getByRole('button', { name: 'Send your brief' }).click();
    await expect(page).toHaveURL(/\/contact\/sent\/$/);
    const fixed = sentWith('Fix one field.');
    expect(fixed?.values.brief).toBe('Fix one field.');
    expect(fixed?.values.inputs).toEqual(['C']);
  });
});

test('spam without a captcha: a bot is dropped, a brief that only looks like spam still arrives, marked', async ({ request }) => {
  const hp = await request.post('/api/brief', {
    form: { form: 'brief', brief: 'Honeypot bot message', email: 'bot@example.com', hp_field: 'http://spam.example' },
    headers: { Accept: 'application/json' },
  });
  expect(hp.status()).toBe(200);
  expect(sentWith('Honeypot bot message')).toBeNull();

  const fast = await request.post('/api/brief', {
    form: { form: 'brief', brief: 'A real brief, sent fast from a prefilled form.', email: 'fast@example.com', t: String(Date.now()) },
    headers: { Accept: 'application/json' },
  });
  expect(fast.status()).toBe(200);
  expect(sentWith('sent fast from a prefilled form')?.subject).toMatch(/^Possible spam: /);

  const links = await request.post('/api/brief', {
    form: { form: 'brief', brief: 'Datasheet https://a.example, schematic https://b.example, repo https://c.example, logs https://d.example', email: 'links@example.com' },
    headers: { Accept: 'application/json' },
  });
  expect(links.status()).toBe(200);
  expect(sentWith('logs https://d.example')?.subject).toMatch(/^Possible spam: /);
});

test('a flood from one address is refused after five forms in ten minutes, with a message that says so', async ({ request }) => {
  const headers = { Accept: 'application/json', 'X-Forwarded-For': '203.0.113.9' };
  for (let i = 1; i <= 5; i++) {
    const r = await request.post('/api/brief', { form: { form: 'brief', brief: `Flood test ${i}`, email: 'flood@example.com' }, headers });
    expect(r.status()).toBe(200);
  }
  const sixth = await request.post('/api/brief', { form: { form: 'brief', brief: 'Flood test 6', email: 'flood@example.com' }, headers });
  expect(sixth.status()).toBe(429);
  expect((await sixth.json()).error).toContain('wait ten minutes');
  expect(sentWith('Flood test 6')).toBeNull();
});

test('a post from another site is refused', async ({ request }) => {
  const res = await request.post('/api/brief', {
    form: { form: 'brief', brief: 'Cross-site', email: 'x@example.com' },
    headers: { Origin: 'https://evil.example' },
  });
  expect(res.status()).toBe(403);
});
