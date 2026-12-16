// npm run check:copy
// Copy lint on the rendered text of every page in the production build:
// banned words, em and en dashes, exclamation marks, emoji, wrong name
// spellings, square-bracket placeholders, durations not in calendar days,
// the full name on first mention and in every title, and sentence case in
// headings, buttons and navigation. Reads text as a browser renders it,
// including alt text, labels and the head's title and descriptions.
import { chromium } from 'playwright';
import fs from 'node:fs';
import { parse } from 'yaml';
import { listPages, withServer } from './lib/pages.mjs';
import { findBanned, DASH, WRONG_NAME, UK_ENTITY } from './lib/copy-rules.mjs';

const dir = process.env.OUT_DIR || 'dist';
// Words allowed to start with a capital inside a sentence.
const PROPER = new Set(`WhatsApp Instagram Facebook Web3Forms WhiteHat Design Studio HARP Auto Vendi AUTOVENDI II SceneScribe ReFlex NERC National Engineering Robotics Contest
Raspberry Pi STM32 ESP32 AI Y A B C D SKYLOCK Ultralytics Kalman TensorRT PySide6 UK United Kingdom Pakistan England Wales Scotland Northern Ireland Excel PDF React TypeScript Tailwind CSS
Node.js Express PostgreSQL Supabase Recharts Android YOLOv8 YOLO SLAM Gazebo MobileNetV2 TensorFlow Lite EMG TPU QTR-8A PID Wi-Fi NDA ISO PEC
NTN e-PADS VAT Companies House WCAG Multiverse Security Jr Plausible Analytics Umami Vercel European Union Global Privacy Control GPC ICRAI COMPECC September April November
I LinkedIn Clutch FBR SECP IDTA API IoT Fusion SolidWorks Prusa Slicer Python C++ AA ICO Gerber STEP CAD JavaScript Kinect Linux NoIR OK
Hardware Software Growth Step Input Output Rev Inputs Type Sector Built Does Result Year Email Phone City Address Hours Tested Conditions Project Papers Sources Next`.split(/\s+/));
// The facts file names people and places, and their names are proper nouns too.
const facts = parse(fs.readFileSync('content/facts.yaml', 'utf8'));
// So are the names of the work and of the apps in the stores, their publishers
// (owner, 17 Nov 2026), and the stores and services their pages name.
const front = (file) => parse(fs.readFileSync(file, 'utf8').split(/^---$/m)[1] ?? '') ?? {};
const work = fs.readdirSync('content/work').filter((f) => f.endsWith('.md')).map((f) => front(`content/work/${f}`));
const listedApps = fs.existsSync('content/apps.yaml') ? parse(fs.readFileSync('content/apps.yaml', 'utf8')) ?? [] : [];
for (const w of `App Store Google Play iPad PSA OAuth Figma Stripe Threads Instagram Connecticut Switzerland Zurich London Kevin Harper Mateo Swiss`.split(/\s+/)) PROPER.add(w);
for (const name of [
  ...(facts.people ?? []).map((p) => p.name),
  ...(facts.offices ?? []).map((o) => o.city),
  ...work.map((w) => w.name),
  ...work.map((w) => w.store?.publisher),
  ...listedApps.map((a) => a.name),
]) {
  if (name) for (const w of words(name)) PROPER.add(w.replace(/[,.]$/, ''));
}

function words(s) {
  return s.split(/\s+/).filter(Boolean);
}

/** Title Case inside a heading: capitalised words after the first that are
 *  not proper nouns, and not starting a new sentence. */
function titleCaseWords(text) {
  const bad = [];
  const sentences = text.split(/(?<=[.:?]|\d\.)\s+/);
  for (const sentence of sentences) {
    const ws = words(sentence).slice(1);
    for (const raw of ws) {
      // A possessive is still the name: "Arezio's" is Arezio.
      const w = raw.replace(/^[("'‘“]+|[)"'.,:;?’”]+$/g, '').replace(/['’]s$/, '');
      if (!/^[A-Z]/.test(w)) continue;
      if (PROPER.has(w)) continue;
      if (/^[A-Z0-9-]+s?$/.test(w)) continue; // acronyms, their plurals and part numbers
      if (/^[A-Z][a-z]+[A-Z]/.test(w)) continue; // camel-cased names
      bad.push(w);
    }
  }
  return bad;
}

const pages = listPages(dir);
const problems = [];
const add = (page, kind, detail) => problems.push({ page, kind, detail });

await withServer(dir, async (base) => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  for (const p of pages) {
    await page.goto(base + p, { waitUntil: 'load' });
    const data = await page.evaluate(() => {
      // innerText leaves out what the browser skips until it nears the screen
      // (content-visibility: auto), so show it all first: copy far down a long
      // page is copy too. Set through the object model, which the content
      // policy allows, not a style attribute.
      document.querySelectorAll('*').forEach((el) => { if (getComputedStyle(el).contentVisibility === 'auto') el.style.contentVisibility = 'visible'; });
      const meta = (sel) => document.querySelector(sel)?.getAttribute('content') || '';
      const attrs = [];
      for (const el of document.querySelectorAll('[alt], [aria-label], [title], [placeholder]')) {
        for (const a of ['alt', 'aria-label', 'title', 'placeholder']) {
          const v = el.getAttribute(a);
          if (v) attrs.push(v);
        }
      }
      // Code is code, not copy: brackets and operators are allowed in it. Banned
      // words are still checked, against its own text below.
      const code = Array.from(document.querySelectorAll('[data-code]')).map((c) => c.textContent || '').join('\n');
      document.querySelectorAll('[data-code]').forEach((c) => c.remove());
      // Text inside closed details elements is real content too.
      document.querySelectorAll('details').forEach((d) => (d.open = true));
      const svgText = Array.from(document.querySelectorAll('svg text, svg title, svg desc')).map((t) => t.textContent || '');
      const heads = Array.from(document.querySelectorAll('h1, h2, h3, h4, button, .btn, summary, legend, th, nav a')).flatMap((e) => Array.from(e.querySelectorAll(':scope > *')).length > 1 && getComputedStyle(e).display !== 'inline'
        ? Array.from(e.children).map((c) => (c.innerText || '').replace(/\s+/g, ' ').trim()).filter(Boolean)
        : [(e.innerText || '').replace(/\s+/g, ' ').trim()]);
      return {
        title: document.title,
        description: meta('meta[name="description"]'),
        ogTitle: meta('meta[property="og:title"]'),
        ogDesc: meta('meta[property="og:description"]'),
        body: document.body.innerText,
        code,
        attrs,
        svgText,
        heads,
      };
    });
    const all = [data.title, data.description, data.ogTitle, data.ogDesc, data.body, ...data.attrs, ...data.svgText].join('\n');

    const withCode = `${all}\n${data.code}`;
    for (const b of findBanned(withCode)) add(p, 'banned word', `"${b.word}" in "...${b.context}..."`);
    if (DASH.test(all)) add(p, 'dash', 'em or en dash in the text');
    const bang = all.match(/[^\s]*!\s/);
    if (/!/.test(all.replace(/<!--|!==|!=/g, ''))) add(p, 'exclamation', bang ? bang[0] : 'an exclamation mark');
    if (/\p{Emoji_Presentation}/u.test(all)) add(p, 'emoji', 'an emoji');
    if (/White Hat|Whitehat|\bWHDS\b|\bWH\b/.test(all)) add(p, 'name', (all.match(/White Hat|Whitehat|\bWHDS\b|\bWH\b/) || [])[0]);
    const uk = all.match(UK_ENTITY);
    if (uk) add(p, 'uk entity', uk[0]);
    const bracket = all.match(/\[[^\]\n]{1,80}\]/);
    if (bracket) add(p, 'placeholder', bracket[0]);
    const dur = all.match(/\b\d+\s*(?:business|working)\s+days?\b|\b\d+\s*(?:weeks?|months?|years?)\b/i);
    if (dur) add(p, 'duration', `"${dur[0]}": give durations in calendar days`);
    if (!data.title.includes('WhiteHat Design Studio')) add(p, 'title', `title "${data.title}" lacks the full name`);
    if (data.title.length > 70) add(p, 'title', `title is ${data.title.length} characters, over 70: "${data.title}"`);
    if (data.description.length > 170) add(p, 'description', `description is ${data.description.length} characters, over 170`);
    const first = data.body.search(/WhiteHat/);
    if (first >= 0 && !data.body.slice(first).startsWith('WhiteHat Design Studio')) {
      add(p, 'first mention', `first "WhiteHat" in the text is not "WhiteHat Design Studio": "${data.body.slice(first, first + 50)}"`);
    }
    for (const h of data.heads) {
      const bad = titleCaseWords(h);
      if (bad.length) add(p, 'sentence case', `"${h}" (${bad.join(', ')})`);
    }
  }
  await browser.close();
});

fs.mkdirSync('reports', { recursive: true });
fs.writeFileSync('reports/copy.json', JSON.stringify({ pages: pages.length, problems }, null, 2));
if (problems.length) {
  console.log(`Copy lint: ${problems.length} problems on ${new Set(problems.map((p) => p.page)).size} of ${pages.length} pages`);
  for (const p of problems) console.log(`  ${p.page}  [${p.kind}] ${p.detail}`);
  process.exit(1);
}
console.log(`Copy lint: ${pages.length} pages, no problems.`);
