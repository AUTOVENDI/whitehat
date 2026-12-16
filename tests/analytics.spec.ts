// Counting with Umami (src/scripts/track.ts): what a page sends, and when it
// sends nothing. These tests serve the build under the live address inside
// the test browser, with a test website ID in place of the real one: the real
// host rule and the real content security policy run, every post to Umami is
// answered here, and nothing leaves the machine.
import fs from 'node:fs';
import { test, expect, type Page } from '@playwright/test';
import { parse } from 'yaml';

const LIVE = 'https://www.whitehatdesignstudio.com';
const UMAMI = 'https://gateway.umami.is/api/send';
const ID = '6f0c8a52-3d4b-4c1e-9a7f-2b5d8e1c4a90';
/** Umami answers any site's posts (read 16 Dec 2026), and the page reads its reply. */
const CORS = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': 'POST, OPTIONS' };

const facts = parse(fs.readFileSync('content/facts.yaml', 'utf8'));
test.skip(!facts.analytics?.umamiWebsiteId, 'Counting is off: no Umami website ID in content/facts.yaml, so the policy does not let a page reach Umami.');

interface Sent {
  body: { type: string; payload: Record<string, unknown> & { name?: string; data?: Record<string, unknown> } };
  headers: Record<string, string>;
}

/** Serve the build at `origin` with a website ID set, and keep what is counted. */
async function serve(page: Page, baseURL: string, origin = LIVE) {
  const sent: Sent[] = [];
  await page.route(UMAMI, async (route) => {
    const req = route.request();
    if (req.method() !== 'POST') return route.fulfill({ status: 204, headers: CORS });
    sent.push({ body: req.postDataJSON(), headers: await req.allHeaders() });
    return route.fulfill({ status: 200, contentType: 'application/json', headers: CORS, body: JSON.stringify({ cache: 'cache-token', sessionId: 's', visitId: 'v' }) });
  });
  await page.route(`${origin}/**`, async (route) => {
    const url = new URL(route.request().url());
    const res = await route.fetch({ url: `${baseURL}${url.pathname}${url.search}`, maxRedirects: 0 });
    const headers = { ...res.headers() };
    delete headers['content-encoding'];
    delete headers['content-length'];
    if (headers.location) headers.location = headers.location.replace(baseURL, origin);
    let body = await res.body();
    if ((headers['content-type'] || '').includes('text/html')) {
      const html = body.toString('utf8').replace(/\sdata-umami(?:-host)?="[^"]*"/g, '');
      body = Buffer.from(html.replace('<html ', `<html data-umami="${ID}" data-umami-host="www.whitehatdesignstudio.com" `));
    }
    return route.fulfill({ status: res.status(), headers, body });
  });
  return sent;
}

/** Let a click be counted without leaving the page. */
const stayOnPage = (page: Page) => page.evaluate(() => window.addEventListener('click', (e) => e.preventDefault()));

const settle = (page: Page) => page.waitForLoadState('load').then(() => page.waitForTimeout(400));

test.use({ reducedMotion: 'reduce' });

test('the content security policy lets a page reach Umami, and nothing else new', async ({ request }) => {
  const csp = (await request.get('/')).headers()['content-security-policy'];
  expect(csp).toContain("connect-src 'self' https://api.web3forms.com https://gateway.umami.is;");
});

test('one page view per load, with the ID, the page and no cookie', async ({ page, baseURL }) => {
  const sent = await serve(page, baseURL!);
  await page.goto(`${LIVE}/work/`);
  await expect.poll(() => sent.length).toBe(1);
  const { body, headers } = sent[0];
  expect(body.type).toBe('event');
  expect(body.payload).toMatchObject({ website: ID, hostname: 'www.whitehatdesignstudio.com', url: '/work/', referrer: '' });
  expect(body.payload).not.toHaveProperty('name');
  expect(headers.cookie).toBeUndefined();
  expect(await page.evaluate(() => document.cookie)).toBe('');
  await settle(page);
  expect(sent).toHaveLength(1);
});

test('only the campaign tags of an address are sent, never the rest', async ({ page, baseURL }) => {
  const sent = await serve(page, baseURL!);
  await page.goto(`${LIVE}/contact/?brief=Our%20secret%20line&utm_source=linkedin&utm_medium=social`, { referer: 'https://www.google.com/search?q=robotics' });
  await expect.poll(() => sent.length).toBe(1);
  expect(sent[0].body.payload.url).toBe('/contact/?utm_source=linkedin&utm_medium=social');
  expect(sent[0].body.payload.referrer).toBe('https://www.google.com/');
  expect(JSON.stringify(sent[0].body)).not.toContain('secret');
  // The tags ride on the links to the form, so the brief can say where it came from.
  await page.goto(`${LIVE}/work/?utm_source=linkedin`);
  await expect(page.locator('.site-header [data-header-action]')).toHaveAttribute('href', '/contact/?utm_source=linkedin');
});

test('the ways to get in touch are counted by name, with the cache token', async ({ page, baseURL }) => {
  const sent = await serve(page, baseURL!);
  await page.goto(`${LIVE}/work/`);
  await expect.poll(() => sent.length).toBe(1);
  await stayOnPage(page);
  const footer = page.locator('footer');
  await page.locator('.site-header [data-header-action]').click();
  await page.locator('.site-header .tool--wa').click();
  await footer.getByRole('link', { name: '+92 311 2721007' }).first().click();
  await footer.getByRole('link', { name: 'contact@whitehatdesignstudio.com' }).first().click();
  await footer.getByRole('link', { name: 'LinkedIn' }).click();
  await expect.poll(() => sent.length).toBe(6);
  const events = sent.slice(1).map((s) => [s.body.payload.name, s.body.payload.data]);
  expect(events).toEqual([
    ['Talk to an engineer', { place: 'header' }],
    ['WhatsApp', { place: 'header' }],
    ['Phone click', { place: 'page' }],
    ['Email click', { place: 'page' }],
    ['Outbound', { host: 'www.linkedin.com' }],
  ]);
  // After the first answer, each send hands back Umami's token, kept in memory only.
  expect(sent[5].headers['x-umami-cache']).toBe('cache-token');
});

test('the WhatsApp line names the page, and stays general on the home page', async ({ page, baseURL }) => {
  await serve(page, baseURL!);
  await page.goto(`${LIVE}/work/`);
  const href = await page.locator('.site-header .tool--wa').getAttribute('href');
  expect(href).toMatch(/^https:\/\/wa\.me\/923112721007\?text=/);
  expect(new URL(href!).searchParams.get('text')).toBe('Hello WhiteHat Design Studio, I am on your page "Engineering case studies" and would like to talk to an engineer about my project.');
  await page.goto(`${LIVE}/`);
  const home = await page.locator('.site-header .tool--wa').getAttribute('href');
  expect(new URL(home!).searchParams.get('text')).toBe('Hello WhiteHat Design Studio, I would like to talk to an engineer about my project.');
});

test('nothing is sent under Global Privacy Control', async ({ page, baseURL }) => {
  await page.addInitScript(() => Object.defineProperty(Navigator.prototype, 'globalPrivacyControl', { get: () => true }));
  const sent = await serve(page, baseURL!);
  await page.goto(`${LIVE}/work/`);
  await settle(page);
  expect(sent).toEqual([]);
});

test('nothing is sent once the visitor turned counting off', async ({ page, baseURL }) => {
  await page.addInitScript(() => localStorage.setItem('wh-count-off', 'true'));
  const sent = await serve(page, baseURL!);
  await page.goto(`${LIVE}/work/`);
  await settle(page);
  expect(sent).toEqual([]);
});

test('nothing is sent anywhere but the live site', async ({ page, baseURL }) => {
  const sent = await serve(page, baseURL!, baseURL!);
  await page.goto('/work/');
  await settle(page);
  expect(sent).toEqual([]);
});
