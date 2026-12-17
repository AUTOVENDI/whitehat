// The files machines read, written from the finished pages after every build, so
// they can never disagree with what a visitor sees: the sitemap, the Markdown
// version of each page, llms.txt, llms-full.txt and robots.txt.
import fs from 'node:fs';
import path from 'node:path';
import { pageToMarkdown } from './markdown.mjs';

const escapeXml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');
const decode = (s) => s.replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const attr = (html, re) => {
  const m = html.match(re);
  return m ? decode(m[1]) : null;
};

/** Search engines and assistants, by what they do. Every one is welcome,
 *  including the crawlers that train models: a studio nobody has heard of gains
 *  more from being known than it risks by being read (docs/DECISIONS.md).
 *  Each token is taken from its operator's own documentation (docs/SEO.md). */
const CRAWLERS = {
  'Search engines and the search behind assistants': ['Googlebot', 'Bingbot', 'Applebot', 'DuckDuckBot', 'OAI-SearchBot', 'Claude-SearchBot', 'PerplexityBot', 'meta-webindexer'],
  'Fetching a page because a person asked': ['ChatGPT-User', 'Claude-User', 'Perplexity-User', 'Meta-ExternalFetcher', 'DuckAssistBot'],
  'Training and grounding': ['GPTBot', 'ClaudeBot', 'Google-Extended', 'Applebot-Extended', 'Meta-ExternalAgent', 'Amazonbot', 'CCBot'],
};
const SIGNAL = 'Content-Signal: search=yes, ai-input=yes, ai-train=yes';

/** Every built page, with what the machine files need from it. */
export function readPages(dir, site) {
  const out = [];
  const walk = (d) => {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const p = path.join(d, e.name);
      if (e.isDirectory()) {
        if (['_astro', 'og', 'media', 'fonts', 'brand', '.well-known'].includes(e.name)) continue;
        walk(p);
      } else if (e.name === 'index.html') {
        const html = fs.readFileSync(p, 'utf8');
        const rel = path.relative(dir, path.dirname(p)).split(path.sep).join('/');
        const url = rel ? `/${rel}/` : '/';
        const robots = attr(html, /<meta name="robots" content="([^"]*)"/) || '';
        if (/noindex/.test(robots)) continue;
        const ld = html.match(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/);
        const graph = ld ? JSON.parse(ld[1])['@graph'] : [];
        out.push({
          url,
          html,
          graph,
          title: attr(html, /<title>([^<]*)<\/title>/),
          h1: null,
          description: attr(html, /<meta name="description" content="([^"]*)"/),
          page: graph.find((n) => n['@id'] === `${site}${url}#webpage`),
        });
      }
    }
  };
  walk(dir);
  return out.sort((a, b) => a.url.localeCompare(b.url));
}

function imagesOf(page, site) {
  const main = page.html.match(/<main\b[^>]*>([\s\S]*)<\/main>/)?.[1] || '';
  const found = new Set();
  for (const m of main.matchAll(/<img\b[^>]*\ssrc="(\/_astro\/[^"]+)"/g)) found.add(`${site}${m[1]}`);
  return [...found];
}

export function writeSitemap(dir, site, pages) {
  const urls = pages.map((p) => {
    const images = imagesOf(p, site);
    const videos = p.graph.filter((n) => [n['@type']].flat().includes('VideoObject'));
    return [
      '  <url>',
      `    <loc>${escapeXml(site + p.url)}</loc>`,
      p.page?.dateModified ? `    <lastmod>${p.page.dateModified}</lastmod>` : '',
      ...images.map((i) => `    <image:image><image:loc>${escapeXml(i)}</image:loc></image:image>`),
      ...videos.map((v) =>
        [
          '    <video:video>',
          `      <video:thumbnail_loc>${escapeXml(v.thumbnailUrl[0])}</video:thumbnail_loc>`,
          `      <video:title>${escapeXml(v.name)}</video:title>`,
          `      <video:description>${escapeXml(v.description.slice(0, 2048))}</video:description>`,
          `      <video:content_loc>${escapeXml(v.contentUrl)}</video:content_loc>`,
          `      <video:duration>${v.duration.replace(/\D/g, '')}</video:duration>`,
          `      <video:publication_date>${v.uploadDate}</video:publication_date>`,
          '    </video:video>',
        ].join('\n'),
      ),
      '  </url>',
    ]
      .filter(Boolean)
      .join('\n');
  });
  fs.writeFileSync(
    path.join(dir, 'sitemap-0.xml'),
    [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">',
      ...urls,
      '</urlset>',
      '',
    ].join('\n'),
  );
  const newest = pages.map((p) => p.page?.dateModified).filter(Boolean).sort().pop();
  const index = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    `  <sitemap><loc>${escapeXml(`${site}/sitemap-0.xml`)}</loc>${newest ? `<lastmod>${newest}</lastmod>` : ''}</sitemap>`,
    '</sitemapindex>',
    '',
  ].join('\n');
  fs.writeFileSync(path.join(dir, 'sitemap-index.xml'), index);
  // Plenty of crawlers and checkers try this address first.
  fs.writeFileSync(path.join(dir, 'sitemap.xml'), index);
}

const longDate = (iso) => new Date(`${iso.slice(0, 10)}T12:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

/** The Markdown version of each page, beside it as index.md. */
export function writeMarkdown(dir, site, pages) {
  for (const p of pages) {
    const body = pageToMarkdown(p.html, { site });
    const first = body.match(/^# (.+)$/m);
    const heading = first ? first[1] : p.title;
    const rest = (first ? body.replace(first[0], '') : body).replace(/\n{3,}/g, '\n\n').trim();
    p.markdown = [
      `# ${heading}`,
      '',
      `> ${p.description}`,
      '',
      `Page: ${site}${p.url}`,
      'Published by: WhiteHat Design Studio',
      p.page?.dateModified ? `Last updated: ${longDate(p.page.dateModified)}` : '',
      '',
      rest,
      '',
    ]
      .filter((l, i, all) => !(l === '' && all[i - 1] === ''))
      .join('\n');
    p.heading = heading;
    fs.writeFileSync(path.join(dir, `.${p.url}`, 'index.md'), p.markdown);
  }
}

/** A plain list of what is here, in the llms.txt format (llmstxt.org, v2). The
 *  words come from each page's own title and description. */
export function writeLlms(dir, site, pages, order) {
  const org = pages.find((p) => p.url === '/').graph.find((n) => n['@type'] === 'Organization' || [n['@type']].flat().includes('Organization'));
  const label = (p) => (p.url === '/' ? 'Home' : p.title.replace(/ \| WhiteHat Design Studio$/, ''));
  const entry = (p) => `- [${label(p)}](${site}${p.url}index.md): ${p.description}`;
  const by = (prefix) => pages.filter((p) => p.url !== prefix && p.url.startsWith(prefix)).sort((a, b) => (order[a.url] ?? 99) - (order[b.url] ?? 99));
  const named = (...urls) => urls.map((u) => pages.find((p) => p.url === u)).filter(Boolean);
  const companyPages = named('/', '/studio/', '/pakistan/', '/how-we-work/', '/procurement/', '/contact/', '/capability-statement/');
  const indexes = named('/services/', '/work/', '/guides/', '/log/');
  const tools = named('/handover-checklist/', '/brief-template/', '/input-check/');
  const legal = named('/privacy/', '/terms/', '/accessibility/');
  const lines = [
    '# WhiteHat Design Studio',
    '',
    `> ${org.description}`,
    '',
    `${org.disambiguatingDescription} Please use the full name, WhiteHat Design Studio: other companies use the shorter form.`,
    '',
    `Email ${org.email}. Phone and WhatsApp ${org.telephone}. Website ${site}/.`,
    '',
    '## Services',
    ...by('/services/').map(entry),
    '',
    '## Work',
    ...by('/work/').map(entry),
    '',
    '## Guides',
    ...by('/guides/').map(entry),
    '',
    '## Company',
    ...companyPages.map(entry),
    '',
    '## Tools and lists',
    ...tools.map(entry),
    ...indexes.map(entry),
    '',
    '## Optional',
    `- [Every page in one file](${site}/llms-full.txt): The Markdown of each page above, joined.`,
    `- [Sitemap](${site}/sitemap-index.xml): Every page, with the date it last changed.`,
    `- [Feed](${site}/rss.xml): New guides and case studies.`,
    ...legal.map(entry),
    '',
  ];
  fs.writeFileSync(path.join(dir, 'llms.txt'), lines.join('\n'));

  const full = [
    '# WhiteHat Design Studio: every page',
    '',
    `> ${org.description}`,
    '',
    ...[...companyPages, ...named('/services/'), ...by('/services/'), ...named('/work/'), ...by('/work/'), ...named('/guides/'), ...by('/guides/'), ...tools, ...named('/log/')].flatMap((p) => ['---', '', p.markdown.trim(), '']),
  ];
  fs.writeFileSync(path.join(dir, 'llms-full.txt'), full.join('\n'));
}

export function writeRobots(dir, site) {
  const group = (title, bots) => [`# ${title}`, ...bots.map((b) => `User-agent: ${b}`), SIGNAL, 'Allow: /', ''];
  const lines = [
    '# WhiteHat Design Studio. Search engines and AI assistants are welcome.',
    '',
    'User-agent: *',
    SIGNAL,
    'Allow: /',
    '',
    ...Object.entries(CRAWLERS).flatMap(([title, bots]) => group(title, bots)),
    `Sitemap: ${site}/sitemap-index.xml`,
    '',
  ];
  fs.writeFileSync(path.join(dir, 'robots.txt'), lines.join('\n'));
}
