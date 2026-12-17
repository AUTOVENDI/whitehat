// npm run check:seo
// What a search engine or an AI assistant actually reads, checked on the
// production build. Every indexable page: title, description, one h1, canonical,
// robots preview rules, social cards, a dated structured-data graph that resolves
// and matches the visible text, images with alt text and dimensions, enough
// words to be worth a result, a Markdown twin, and a place in the link graph.
// The site as a whole: sitemap, robots.txt, llms.txt, the feed and the
// IndexNow key. Nothing here needs a network or a browser.
import fs from 'node:fs';
import path from 'node:path';
import { parse as parseYaml } from 'yaml';
import { findBanned, DASH, WRONG_NAME, UK_ENTITY } from './lib/copy-rules.mjs';

const dir = path.resolve(process.env.OUT_DIR || 'dist');
const site = (process.env.SITE_URL || 'https://www.whitehatdesignstudio.com').replace(/\/$/, '');
const NAME = 'WhiteHat Design Studio';
const MAX_TITLE = 65;
const DESC = [90, 160];
const MIN_WORDS = 120;
const MAX_DEPTH = 3;
// Legal notices are short on purpose and earn no links from the body of a page.
const LEGAL = new Set(['/privacy/', '/terms/', '/accessibility/']);
// A request form only, by the brief (section 6): no words to add.
const FORMS = new Set(['/capability-statement/']);
// Who must be welcome in robots.txt.
const CRAWLERS = [
  'Googlebot', 'Bingbot', 'OAI-SearchBot', 'ChatGPT-User', 'GPTBot', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User',
  'PerplexityBot', 'Perplexity-User', 'Applebot', 'Google-Extended', 'Applebot-Extended', 'meta-webindexer',
];

const problems = [];
const fail = (where, kind, detail) => problems.push({ where, kind, detail });

// Read the build.
function htmlFiles(d, out = []) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) {
      if (['_astro', 'og', 'media', 'fonts', 'brand'].includes(e.name)) continue;
      htmlFiles(p, out);
    } else if (e.name === 'index.html') out.push(p);
  }
  return out;
}
const urlOf = (file) => {
  const rel = path.relative(dir, path.dirname(file)).split(path.sep).join('/');
  return rel ? `/${rel}/` : '/';
};
const decode = (s) => s.replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const attr = (html, re) => {
  const m = html.match(re);
  return m ? decode(m[1]) : null;
};
const metaName = (html, name) => attr(html, new RegExp(`<meta name="${name}" content="([^"]*)"`));
const metaProp = (html, prop) => attr(html, new RegExp(`<meta property="${prop}" content="([^"]*)"`));
const mainOf = (html) => {
  const m = html.match(/<main\b[^>]*>([\s\S]*)<\/main>/);
  return m ? m[1] : '';
};
const textOf = (html) =>
  decode(
    html
      .replace(/<script[\s\S]*?<\/script>/g, ' ')
      .replace(/<style[\s\S]*?<\/style>/g, ' ')
      .replace(/<svg[\s\S]*?<\/svg>/g, ' ')
      .replace(/<[^>]+>/g, ' '),
  ).replace(/\s+/g, ' ').trim();
const exists = (p) => fs.existsSync(path.join(dir, p.split('#')[0].split('?')[0]));
const localPath = (url) => (url.startsWith(site) ? url.slice(site.length) || '/' : null);
/** A path on this site that resolves to something in the build. */
function resolves(url) {
  const p = localPath(url);
  if (p === null) return true;
  const clean = p.split('#')[0];
  return exists(clean.endsWith('/') ? `${clean}index.html` : clean);
}

const pages = htmlFiles(dir).map((file) => {
  const html = fs.readFileSync(file, 'utf8');
  const robots = metaName(html, 'robots') || '';
  return { url: urlOf(file), file, html, indexable: !/noindex/i.test(robots), robots };
});
const indexable = pages.filter((p) => p.indexable);
if (!indexable.length) fail('build', 'pages', 'no indexable pages found');

// Every page.
const titles = new Map();
const descriptions = new Map();
const graphs = new Map();
for (const p of indexable) {
  const { url, html } = p;
  const full = site + url;
  const title = attr(html, /<title>([^<]*)<\/title>/) || '';
  const description = metaName(html, 'description') || '';
  const main = mainOf(html);

  if (!title.includes(NAME)) fail(url, 'title', `lacks the full name: "${title}"`);
  if (title.length > MAX_TITLE) fail(url, 'title', `${title.length} characters, over ${MAX_TITLE}: "${title}"`);
  if (titles.has(title)) fail(url, 'title', `same title as ${titles.get(title)}`);
  titles.set(title, url);

  if (description.length < DESC[0] || description.length > DESC[1]) fail(url, 'description', `${description.length} characters, wants ${DESC[0]} to ${DESC[1]}: "${description}"`);
  if (descriptions.has(description)) fail(url, 'description', `same description as ${descriptions.get(description)}`);
  descriptions.set(description, url);

  const h1s = (html.match(/<h1\b/g) || []).length;
  if (h1s !== 1) fail(url, 'h1', `${h1s} h1 elements`);

  const canonical = attr(html, /<link rel="canonical" href="([^"]*)"/);
  if (canonical !== full) fail(url, 'canonical', `"${canonical}", wants "${full}"`);
  if (!/max-image-preview:large/.test(p.robots) || !/max-snippet:-1/.test(p.robots) || !/max-video-preview:-1/.test(p.robots)) {
    fail(url, 'robots', `meta robots lacks the preview rules: "${p.robots}"`);
  }
  if (!/<html[^>]*\slang="en-GB"/.test(html)) fail(url, 'lang', 'html lang is not en-GB');

  for (const prop of ['og:title', 'og:description', 'og:url', 'og:image', 'og:image:alt', 'og:site_name', 'og:type']) {
    if (!metaProp(html, prop)) fail(url, 'open graph', `no ${prop}`);
  }
  if (metaProp(html, 'og:url') !== full) fail(url, 'open graph', 'og:url is not the canonical');
  const ogImage = metaProp(html, 'og:image') || '';
  if (ogImage && !resolves(ogImage)) fail(url, 'open graph', `image missing from the build: ${ogImage}`);
  for (const name of ['twitter:card', 'twitter:title', 'twitter:description', 'twitter:image']) {
    if (!metaName(html, name)) fail(url, 'twitter', `no ${name}`);
  }

  // Structured data: one graph, and every reference in it lands.
  const blocks = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  if (blocks.length !== 1) fail(url, 'json-ld', `${blocks.length} blocks, wants one graph`);
  let graph = [];
  try {
    const parsed = JSON.parse(blocks[0] || '{}');
    graph = parsed['@graph'] || [];
    if (parsed['@context'] !== 'https://schema.org') fail(url, 'json-ld', 'no schema.org context');
  } catch (e) {
    fail(url, 'json-ld', `does not parse: ${e.message}`);
  }
  graphs.set(url, graph);
  const types = (n) => [n['@type']].flat();
  const byId = new Map(graph.filter((n) => n['@id']).map((n) => [n['@id'], n]));
  const has = (t) => graph.some((n) => types(n).includes(t));
  if (!has('Organization')) fail(url, 'json-ld', 'no Organization');
  if (!has('WebSite')) fail(url, 'json-ld', 'no WebSite');
  // No stars, ever: a client's words show as words, never as review or rating
  // markup (the leads plan, 3.11).
  if (/"@type":\s*"(?:Review|AggregateRating|Rating)"|"(?:review|reviews|aggregateRating|reviewRating|ratingValue)":/.test(blocks[0] || '')) {
    fail(url, 'json-ld', 'review or rating markup');
  }
  const page = byId.get(`${full}#webpage`);
  if (!page) fail(url, 'json-ld', 'no WebPage with this page as its @id');
  else {
    if (page.url !== full) fail(url, 'json-ld', 'WebPage url is not the canonical');
    if (page.name !== title) fail(url, 'json-ld', 'WebPage name differs from the title');
    if (page.description !== description) fail(url, 'json-ld', 'WebPage description differs from the meta description');
    if (!/^\d{4}-\d{2}-\d{2}/.test(page.dateModified || '')) fail(url, 'json-ld', 'WebPage has no dateModified');
    if (!/^\d{4}-\d{2}-\d{2}/.test(page.datePublished || '')) fail(url, 'json-ld', 'WebPage has no datePublished');
    if (page.dateModified < page.datePublished) fail(url, 'json-ld', 'dateModified is before datePublished');
  }
  // Every page below the top level has a trail, and a trail in the graph is
  // one a visitor can see.
  const crumbs = graph.find((n) => types(n).includes('BreadcrumbList'));
  if (!crumbs && url.split('/').filter(Boolean).length >= 2) fail(url, 'json-ld', 'no BreadcrumbList');
  if (crumbs) {
    {
      const items = crumbs.itemListElement;
      if (items[items.length - 1].item !== full) fail(url, 'json-ld', 'the last breadcrumb is not this page');
      if (items[0].item !== `${site}/`) fail(url, 'json-ld', 'the first breadcrumb is not the home page');
      if (!/aria-label="Breadcrumb"/.test(html)) fail(url, 'breadcrumb', 'structured breadcrumbs with none on the page');
    }
  }
  const walk = (v, seen = new Set()) => {
    if (Array.isArray(v)) return v.forEach((x) => walk(x, seen));
    if (v && typeof v === 'object') {
      const keys = Object.keys(v);
      if (keys.length === 1 && keys[0] === '@id' && !byId.has(v['@id'])) fail(url, 'json-ld', `reference to nothing: ${v['@id']}`);
      Object.values(v).forEach((x) => walk(x, seen));
    } else if (typeof v === 'string') {
      if (/^https?:\/\//.test(v) && !resolves(v)) fail(url, 'json-ld', `missing from the build: ${v}`);
      if (/undefined|\bnull\b|\[object/.test(v)) fail(url, 'json-ld', `empty value leaked: "${v.slice(0, 60)}"`);
    }
  };
  walk(graph);

  // What the graph says has to be on the page (Google, AI features: structured
  // data must match the visible text).
  const visible = textOf(main);
  for (const q of graph.filter((n) => types(n).includes('FAQPage')).flatMap((n) => n.mainEntity || [])) {
    if (!visible.includes(q.name)) fail(url, 'faq', `question not on the page: "${q.name}"`);
    if (!visible.includes(q.acceptedAnswer.text)) fail(url, 'faq', `answer not on the page: "${q.acceptedAnswer.text.slice(0, 60)}"`);
  }
  for (const a of graph.filter((n) => types(n).includes('Article'))) {
    for (const k of ['headline', 'description', 'image', 'author', 'publisher', 'datePublished', 'dateModified']) {
      if (!a[k]) fail(url, 'article', `no ${k}`);
    }
    if ((a.headline || '').length > 110) fail(url, 'article', 'headline over 110 characters');
    if (!visible.includes(a.headline)) fail(url, 'article', `headline not on the page: "${a.headline}"`);
  }
  for (const v of graph.filter((n) => types(n).includes('VideoObject'))) {
    for (const k of ['name', 'description', 'thumbnailUrl', 'uploadDate', 'contentUrl', 'duration']) {
      if (!v[k]) fail(url, 'video', `no ${k} on ${v.name}`);
    }
    if (v.contentUrl && !html.includes(localPath(v.contentUrl) || v.contentUrl)) fail(url, 'video', `not on this page: ${v.contentUrl}`);
  }

  // Words, images, links.
  const words = visible.split(/\s+/).filter(Boolean).length;
  p.words = words;
  if (words < MIN_WORDS && !LEGAL.has(url) && !FORMS.has(url)) fail(url, 'thin', `${words} words in the main content`);
  for (const m of main.matchAll(/<img\b[^>]*>/g)) {
    if (!/\salt="/.test(m[0])) fail(url, 'image', `no alt: ${m[0].slice(0, 80)}`);
    if (!/\swidth="/.test(m[0]) || !/\sheight="/.test(m[0])) fail(url, 'image', `no dimensions: ${m[0].slice(0, 80)}`);
  }

  // The Markdown twin, advertised and real.
  const twin = attr(html, /<link rel="alternate" type="text\/markdown" href="([^"]*)"/);
  if (twin !== `${url}index.md`) fail(url, 'markdown', `alternate link is "${twin}"`);
  else if (!exists(twin)) fail(url, 'markdown', 'twin missing from the build');
  else {
    const md = fs.readFileSync(path.join(dir, twin), 'utf8');
    if (!md.startsWith('# ')) fail(twin, 'markdown', 'does not open with a heading');
    if (!md.includes(full)) fail(twin, 'markdown', 'does not name its page');
    if (/<\/?[a-z][^>]*>/i.test(md.replace(/`[^`]*`/g, ''))) fail(twin, 'markdown', `HTML left in it: ${md.match(/<\/?[a-z][^>]*>/i)[0]}`);
    if (md.length < 200 && !LEGAL.has(url)) fail(twin, 'markdown', `only ${md.length} characters`);
    checkCopy(twin, md);
  }
}

// Pages that must stay out.
for (const p of pages.filter((x) => !x.indexable)) {
  if (/<link rel="canonical"/.test(p.html)) fail(p.url, 'noindex', 'a noindex page should not claim a canonical');
  if (/application\/ld\+json/.test(p.html)) fail(p.url, 'noindex', 'a noindex page should not carry structured data');
}
const notFound = path.join(dir, '404.html');
if (!fs.existsSync(notFound)) fail('/404.html', 'not found', 'no 404 page');
else if (!/noindex/.test(metaName(fs.readFileSync(notFound, 'utf8'), 'robots') || '')) fail('/404.html', 'not found', 'should be noindex');

// The link graph: how far each page is from the home page, and whether
// anything in the body of another page points at it.
const links = new Map();
const inBody = new Map(indexable.map((p) => [p.url, new Set()]));
for (const p of indexable) {
  const hrefs = (html) => [...html.matchAll(/<a\b[^>]*\shref="([^"#?]*)/g)].map((m) => m[1]).filter((h) => h.startsWith('/'));
  links.set(p.url, new Set(hrefs(p.html)));
  for (const h of hrefs(mainOf(p.html))) if (h !== p.url && inBody.has(h)) inBody.get(h).add(p.url);
  for (const m of mainOf(p.html).matchAll(/<a\b[^>]*>([\s\S]*?)<\/a>/g)) {
    const t = textOf(m[1]);
    const label = /aria-label="[^"]+"/.test(m[0]);
    if (!t && !label && !/<img\b[^>]*alt="[^"]+"/.test(m[1])) fail(p.url, 'link', `a link with no text: ${m[0].slice(0, 90)}`);
    if (/^(click here|here|read more|learn more|more)$/i.test(t)) fail(p.url, 'link', `a link that says nothing: "${t}"`);
  }
}
const depth = new Map([['/', 0]]);
for (const queue = ['/']; queue.length; ) {
  const u = queue.shift();
  for (const next of links.get(u) || []) {
    if (!depth.has(next)) {
      depth.set(next, depth.get(u) + 1);
      queue.push(next);
    }
  }
}
for (const p of indexable) {
  if (!depth.has(p.url)) fail(p.url, 'orphan', 'no link path from the home page');
  else if (depth.get(p.url) > MAX_DEPTH) fail(p.url, 'depth', `${depth.get(p.url)} clicks from the home page`);
  if (p.url !== '/' && !LEGAL.has(p.url) && inBody.get(p.url).size === 0) fail(p.url, 'orphan', 'no link from the body of any other page');
}

// The sitemap: exactly the indexable pages, with dates that match the pages.
const read = (f) => (fs.existsSync(path.join(dir, f)) ? fs.readFileSync(path.join(dir, f), 'utf8') : null);
const index = read('sitemap-index.xml');
const map = read('sitemap-0.xml') || '';
if (!index || !index.includes(`${site}/sitemap-0.xml`)) fail('sitemap', 'index', 'sitemap-index.xml does not list sitemap-0.xml');
const entries = new Map([...map.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((m) => [(m[1].match(/<loc>([^<]*)<\/loc>/) || [])[1], m[1]]));
for (const p of indexable) {
  const e = entries.get(site + p.url);
  if (!e) {
    fail(p.url, 'sitemap', 'indexable but not listed');
    continue;
  }
  const lastmod = (e.match(/<lastmod>([^<]*)<\/lastmod>/) || [])[1];
  const wp = (graphs.get(p.url) || []).find((n) => n['@id'] === `${site}${p.url}#webpage`);
  if (!lastmod) fail(p.url, 'sitemap', 'no lastmod');
  else if (wp && lastmod !== wp.dateModified) fail(p.url, 'sitemap', `lastmod ${lastmod} differs from dateModified ${wp.dateModified}`);
}
for (const u of entries.keys()) {
  const p = localPath(u) ?? u;
  if (!indexable.some((x) => x.url === p)) fail(u, 'sitemap', 'listed but not an indexable page');
}
const imageCount = (map.match(/<image:image>/g) || []).length;
const videoCount = (map.match(/<video:video>/g) || []).length;
if (!imageCount) fail('sitemap', 'images', 'no image entries');
if (!videoCount) fail('sitemap', 'video', 'no video entries');

// robots.txt
const robots = read('robots.txt') || '';
if (!robots) fail('robots.txt', 'missing', 'not in the build');
if (!robots.includes(`Sitemap: ${site}/sitemap-index.xml`)) fail('robots.txt', 'sitemap', 'no Sitemap line');
if (/^Disallow:\s*\/\s*$/m.test(robots)) fail('robots.txt', 'blocked', 'something is disallowed from the whole site');
for (const bot of CRAWLERS) if (!new RegExp(`^User-agent: ${bot}$`, 'm').test(robots)) fail('robots.txt', 'crawler', `${bot} is not named`);
if (!/^Content-Signal:/m.test(robots)) fail('robots.txt', 'signal', 'no Content-Signal line');
// Lighthouse fails the file on a line it does not know, and Agentmap is one.
if (/^Agentmap:/mi.test(robots)) fail('robots.txt', 'unknown', 'Agentmap fails the Lighthouse robots audit');

// llms.txt: the format, its links, and everything that should be in it.
function linksIn(md) {
  return [...md.matchAll(/\]\((https?:\/\/[^)\s]+)\)/g)].map((m) => m[1]);
}
const llms = read('llms.txt') || '';
if (!llms) fail('llms.txt', 'missing', 'not in the build');
if (!/^# .+/.test(llms)) fail('llms.txt', 'format', 'does not open with an h1');
if (!/^> .+/m.test(llms)) fail('llms.txt', 'format', 'no blockquote summary');
if (!/^## /m.test(llms)) fail('llms.txt', 'format', 'no sections');
for (const l of linksIn(llms)) if (l.startsWith(site) && !resolves(l)) fail('llms.txt', 'link', `missing from the build: ${l}`);
for (const p of indexable) {
  if (LEGAL.has(p.url)) continue;
  if (!llms.includes(`${site}${p.url}index.md`)) fail('llms.txt', 'coverage', `does not list ${p.url}`);
}
checkCopy('llms.txt', llms);
const llmsFull = read('llms-full.txt') || '';
if (llmsFull.length < 5000) fail('llms-full.txt', 'missing', 'missing or short');
checkCopy('llms-full.txt', llmsFull);

// The feed.
const rss = read('rss.xml') || '';
if (!/<rss\b[^>]*version="2\.0"/.test(rss)) fail('rss.xml', 'format', 'not RSS 2.0');
const rssItems = (rss.match(/<item>/g) || []).length;
if (rssItems < 5) fail('rss.xml', 'items', `${rssItems} items`);
for (const m of rss.matchAll(/<link>([^<]*)<\/link>/g)) if (!resolves(m[1])) fail('rss.xml', 'link', `missing from the build: ${m[1]}`);
checkCopy('rss.xml', rss);

// IndexNow: the key file sits at the root and holds its own name.
const facts = parseYaml(fs.readFileSync('content/facts.yaml', 'utf8'));
const key = facts.search?.indexNowKey;
if (!key) fail('indexnow', 'key', 'no key in content/facts.yaml');
else if ((read(`${key}.txt`) || '').trim() !== key) fail('indexnow', 'key', 'key file missing or wrong');

function checkCopy(where, text) {
  for (const b of findBanned(text)) fail(where, 'banned word', `"${b.word}" in "...${b.context}..."`);
  if (DASH.test(text)) fail(where, 'dash', 'em or en dash');
  if (/!(?!\[)/.test(text.replace(/<!\[CDATA\[|<!--/g, ''))) fail(where, 'exclamation', 'an exclamation mark');
  if (WRONG_NAME.test(text)) fail(where, 'name', text.match(WRONG_NAME)[0]);
  if (UK_ENTITY.test(text)) fail(where, 'uk entity', text.match(UK_ENTITY)[0]);
}

fs.mkdirSync('reports', { recursive: true });
const summary = {
  pages: pages.length,
  indexable: indexable.length,
  deepest: Math.max(...depth.values()),
  words: Object.fromEntries(indexable.map((p) => [p.url, p.words])),
  images: imageCount,
  videos: videoCount,
  feedItems: rssItems,
  problems,
};
fs.writeFileSync('reports/seo.json', JSON.stringify(summary, null, 2));
if (problems.length) {
  console.log(`Search gate: ${problems.length} problems`);
  const shown = process.argv.includes('--all') ? problems : problems.slice(0, 80);
  for (const p of shown) console.log(`  ${p.where}  [${p.kind}] ${p.detail}`);
  if (shown.length < problems.length) console.log(`  ...and ${problems.length - shown.length} more (--all, or reports/seo.json)`);
  process.exit(1);
}
console.log(`Search gate: ${indexable.length} indexable pages of ${pages.length}, deepest ${summary.deepest} clicks, ${imageCount} images and ${videoCount} videos in the sitemap, ${rssItems} feed items, no problems.`);
