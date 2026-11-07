// Runs after `astro build`. Writes the files every static host needs into the
// output folder: security headers and redirects (Netlify and Cloudflare
// Pages read _headers and _redirects; Vercel reads vercel.json, kept in step
// by tools/write-vercel.mjs), /.well-known/security.txt, and what search engines
// and assistants read: the sitemap, robots.txt, llms.txt and a Markdown version
// of every page.
import fs from 'node:fs';
import path from 'node:path';
import { parse } from 'yaml';
import { redirects } from './redirects.mjs';
import { securityHeaders, discoveryHeaders, noindexPaths } from './postbuild-headers.mjs';
import { readPages, writeLlms, writeMarkdown, writeRobots, writeSitemap } from './lib/machine-files.mjs';

const out = path.resolve(process.env.OUT_DIR || 'dist');
const site = (process.env.SITE_URL || 'https://www.whitehatdesignstudio.com').replace(/\/$/, '');
const facts = parse(fs.readFileSync('content/facts.yaml', 'utf8'));
const headers = [
  '/*',
  ...Object.entries({ ...securityHeaders, ...discoveryHeaders }).map(([k, v]) => `  ${k}: ${v}`),
  '',
  '/_astro/*',
  '  Cache-Control: public, max-age=31536000, immutable',
  '',
  '/fonts/*',
  '  Cache-Control: public, max-age=2592000',
  '',
  '/media/*',
  '  Cache-Control: public, max-age=2592000',
  '',
  '/og/*',
  '  Cache-Control: public, max-age=86400',
  '',
  '/*.md',
  '  Content-Type: text/markdown; charset=utf-8',
  '  X-Robots-Tag: noindex',
  '',
  ...noindexPaths.flatMap((p) => [p, '  X-Robots-Tag: noindex', '']),
  '/style-guide/*',
  '  X-Robots-Tag: noindex, nofollow',
  '',
].join('\n');
fs.writeFileSync(path.join(out, '_headers'), headers);

fs.writeFileSync(path.join(out, '_redirects'), redirects.map((r) => `${r.from} ${r.to} 301!`).join('\n') + '\n');

// security.txt (RFC 9116): Contact and Expires are required; Expires must be
// less than a year ahead, so it is set 180 days from each build.
const expires = new Date(Date.now() + 180 * 24 * 3600 * 1000).toISOString().replace(/\.\d+Z$/, '.000Z');
const contact = facts.securityContact || `mailto:${facts.offices.find((o) => o.id === 'pk').email}`;
fs.mkdirSync(path.join(out, '.well-known'), { recursive: true });
fs.writeFileSync(
  path.join(out, '.well-known', 'security.txt'),
  [
    `Contact: ${contact.includes(':') ? contact : `mailto:${contact}`}`,
    `Expires: ${expires}`,
    'Preferred-Languages: en',
    `Canonical: ${site}/.well-known/security.txt`,
    '',
  ].join('\n'),
);

// The order pages sit in, from the content files.
const order = {};
for (const [folder, prefix] of [['content/services', 'services'], ['content/work', 'work'], ['content/guides', 'guides']]) {
  if (!fs.existsSync(folder)) continue;
  for (const name of fs.readdirSync(folder)) {
    const m = fs.readFileSync(path.join(folder, name), 'utf8').match(/^order:\s*(\d+)/m);
    if (m) order[`/${prefix}/${name.replace(/\.md$/, '')}/`] = Number(m[1]);
  }
}

const pages = readPages(out, site);
writeRobots(out, site);
writeSitemap(out, site, pages);
writeMarkdown(out, site, pages);
writeLlms(out, site, pages, order);

console.log(`postbuild: wrote headers, redirects, security.txt, robots.txt, the sitemap, llms.txt and ${pages.length} Markdown pages to ${path.relative(process.cwd(), out)}`);
