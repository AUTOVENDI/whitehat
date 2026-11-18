// Apps in the stores (owner, 17 Nov 2026: "use these projects as well for
// complete case studies especially the ones live across the stores"). Each app
// is client work published under the client's name, so the site has to link
// the real listings, say where each runs, keep the clients' figures off the
// page, and keep the apps from crowding out the machines.
import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import { parse } from 'yaml';

const front = (f: string) => parse(fs.readFileSync(`content/work/${f}`, 'utf8').split(/^---$/m)[1]);
const apps = fs
  .readdirSync('content/work')
  .filter((f) => f.endsWith('.md'))
  .map((f) => ({ id: f.replace(/\.md$/, ''), ...front(f) }))
  .filter((w) => w.kind === 'app')
  .sort((a, b) => a.order - b.order);
const listed = parse(fs.readFileSync('content/apps.yaml', 'utf8')) as { id: string; name: string; ios?: string; play?: string; web?: string; design?: string }[];
const iosUrl = (id: string) => `https://apps.apple.com/app/id${id}`;
const playUrl = (pkg: string) => `https://play.google.com/store/apps/details?id=${pkg}`;
const figmaUrl = (key: string) => `https://www.figma.com/design/${key}`;
const linksOf = (s: { ios?: string; play?: string; web?: string }) => [...(s.ios ? [iosUrl(s.ios)] : []), ...(s.play ? [playUrl(s.play)] : []), ...(s.web ? [s.web] : [])];
// Every app was designed by us too (owner, 17 Nov 2026): its design files follow its listings.
const allLinksOf = (a: { store: Record<string, string>; design?: { file: string }[] }) => [...linksOf(a.store), ...(a.design ?? []).map((d) => figmaUrl(d.file))];
// A store figure: "5K+ downloads", "4.8 stars", "120 ratings".
const STORE_FIGURE = /\b\d[\d.,]*\s*[KMk]?\+?\s*(downloads|installs|ratings|reviews|stars)\b/i;

test('there are app case studies, each with a live store listing on file', () => {
  expect(apps.length).toBeGreaterThanOrEqual(10);
  for (const a of apps) expect(a.store.ios || a.store.play, a.id).toBeTruthy();
  // Every app but U-Grade has its design file on record.
  expect(apps.filter((a) => !(a.design ?? []).length).map((a) => a.id)).toEqual(['u-grade']);
  // Each design screen was saved from its file and made into a master like a photograph.
  const config = JSON.parse(fs.readFileSync('tools/media.config.json', 'utf8')) as { photos: { id: string; src: string; origin: string }[] };
  for (const a of apps) {
    for (const d of a.design ?? []) {
      for (const s of d.screens ?? []) {
        const entry = config.photos.find((p) => p.id === s.id);
        expect(entry?.src, s.id).toBe(`design/${s.id}.png`);
        expect(entry?.origin, s.id).toBe(figmaUrl(d.file));
        expect(fs.existsSync(`src/assets/photos-colour/${s.id}.jpg`), s.id).toBe(true);
      }
    }
  }
});

test.describe('the apps page', () => {
  test('lists every app case study and every app on the register, each with its own store links', async ({ page }) => {
    await page.goto('/work/apps/');
    await expect(page.locator('h1')).toHaveText('Apps in the stores.');
    await expect(page.locator('.arow')).toHaveCount(apps.length);
    for (const a of apps) {
      const row = page.locator(`.arow#${a.id}`);
      await expect(row.locator('h3 a')).toHaveAttribute('href', `/work/${a.id}/`);
      expect(await row.locator('.stores__link').evaluateAll((els) => els.map((e) => e.getAttribute('href'))), a.id).toEqual(allLinksOf(a));
    }
    await expect(page.locator('.also__item')).toHaveCount(listed.length);
    for (const l of listed) {
      expect(await page.locator(`.also__item#${l.id} .stores__link`).evaluateAll((els) => els.map((e) => e.getAttribute('href'))), l.id).toEqual([...linksOf(l), ...(l.design ? [figmaUrl(l.design)] : [])]);
    }
  });

  test('says when the listings were checked and that the clients figures stay theirs', async ({ page }) => {
    await page.goto('/work/apps/');
    await expect(page.locator('.phero .lead')).toContainText(/checked every listing on \d{1,2} [A-Z][a-z]+ \d{4}/);
    await expect(page.locator('main')).toContainText('we do not publish them');
    await expect(page.locator('main')).toContainText('no longer in the stores');
  });
});

test.describe('an app case study', () => {
  for (const a of apps) {
    test(`${a.id} links its listings, says where it runs and shows its screens`, async ({ page }) => {
      await page.goto(`/work/${a.id}/`);
      const hero = page.locator('.chero');
      expect(await hero.locator('.stores__link').evaluateAll((els) => els.map((e) => e.getAttribute('href')))).toEqual(allLinksOf(a));
      const plate = page.locator('.spec');
      await expect(plate).toContainText('Designed and built by');
      await expect(plate).toContainText('Runs on');
      await expect(plate).toContainText(/checked \d{1,2} [A-Z][a-z]+ \d{4}/);
      if (a.store.publisher) await expect(plate).toContainText(a.store.publisher);
      // Every screen the file names is on the page: the lead, one beside the steps, the rest in the
      // gallery, and the frames from its design file under their own heading.
      const drawn = (a.design ?? []).flatMap((d: { screens?: { id: string }[] }) => d.screens ?? []);
      await expect(page.locator('main .photo img')).toHaveCount(a.photos.length + drawn.length);
      await expect(page.locator('#screens-title')).toHaveText('Screens from the store.');
      if (drawn.length) {
        const section = page.locator('section[aria-labelledby="design-title"]');
        await expect(section.locator('h2')).toHaveText('From the design file.');
        await expect(section).toContainText('sample data');
        await expect(section.locator('.photo img')).toHaveCount(drawn.length);
        expect(await section.locator('.stores__link').evaluateAll((els) => els.map((e) => e.getAttribute('href')))).toEqual(a.design.map((d: { file: string }) => figmaUrl(d.file)));
      } else {
        await expect(page.locator('#design-title')).toHaveCount(0);
      }
      // The graph describes the app with the same listings.
      const graph = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent())!);
      const node = graph['@graph'].find((n: { '@type': string }) => n['@type'] === 'Article').about;
      expect(node['@type']).toBe('MobileApplication');
      expect(node.sameAs).toEqual(linksOf(a.store));
    });
  }

  test('never shows a store figure', async ({ page }) => {
    for (const path of ['/work/apps/', ...apps.map((a) => `/work/${a.id}/`)]) {
      await page.goto(path);
      expect(await page.locator('main').innerText(), path).not.toMatch(STORE_FIGURE);
    }
  });
});

test.describe('the apps beside the machines', () => {
  test('the work page keeps the machines in their grid and the apps in their own section', async ({ page }) => {
    await page.goto('/work/');
    await expect(page.locator('.wgrid .wcard')).toHaveCount(7);
    await expect(page.locator('.appsec .acard')).toHaveCount(apps.length);
    await expect(page.locator('.appsec a[href="/work/apps/"]')).toBeAttached();
  });

  test('the Work menu gives the apps one row, to their page', async ({ page }) => {
    await page.goto('/');
    const menu = page.locator('#mega-work');
    await expect(menu.locator('a.mega__row[href="/work/apps/"]')).toHaveCount(1);
    for (const a of apps) await expect(menu.locator(`a.mega__row[href="/work/${a.id}/"]`)).toHaveCount(0);
    await expect(page.locator('footer a[href="/work/apps/"]')).toHaveCount(1);
  });

  test('the home page shows the apps that are on both stores', async ({ page }) => {
    await page.goto('/');
    const both = apps.filter((a) => a.store.ios && a.store.play);
    expect(await page.locator('.homeapps .acard').evaluateAll((els) => els.map((e) => e.getAttribute('href')))).toEqual(both.map((a) => `/work/${a.id}/`));
  });

  test('the apps practice shows every app as evidence, and says both phones', async ({ page }) => {
    await page.goto('/services/mobile-and-web-apps/');
    await expect(page.locator('.evapps .acard')).toHaveCount(apps.length);
    await expect(page.locator('main')).toContainText('iPhone and Android.');
  });
});
