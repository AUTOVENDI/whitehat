// Runs after `astro build`. Writes the files every static host needs into the
// output folder: security headers and redirects (Netlify and Cloudflare
// Pages read _headers and _redirects; Vercel reads vercel.json, kept in step
// by tools/write-vercel.mjs), robots.txt and /.well-known/security.txt.
import fs from 'node:fs';
import path from 'node:path';
import { parse } from 'yaml';
import { redirects } from './redirects.mjs';
import { securityHeaders } from './postbuild-headers.mjs';

const out = path.resolve(process.env.OUT_DIR || 'dist');
const site = (process.env.SITE_URL || 'https://www.whitehatdesignstudio.com').replace(/\/$/, '');
const facts = parse(fs.readFileSync('content/facts.yaml', 'utf8'));
const headers = [
  '/*',
  ...Object.entries(securityHeaders).map(([k, v]) => `  ${k}: ${v}`),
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
  '/style-guide/*',
  '  X-Robots-Tag: noindex, nofollow',
  '',
].join('\n');
fs.writeFileSync(path.join(out, '_headers'), headers);

fs.writeFileSync(path.join(out, '_redirects'), redirects.map((r) => `${r.from} ${r.to} 301!`).join('\n') + '\n');

fs.writeFileSync(
  path.join(out, 'robots.txt'),
  ['User-agent: *', 'Allow: /', 'Disallow: /style-guide/', 'Disallow: /api/', '', `Sitemap: ${site}/sitemap-index.xml`, ''].join('\n'),
);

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

console.log(`postbuild: wrote _headers, _redirects, robots.txt and .well-known/security.txt to ${path.relative(process.cwd(), out)}`);
