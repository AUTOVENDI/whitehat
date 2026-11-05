// Runs after `astro build`. Writes the files every static host needs into the
// output folder: security headers and redirects (Netlify and Cloudflare
// Pages read _headers and _redirects; Vercel reads vercel.json, kept in step
// by tools/check-config.mjs), robots.txt and /.well-known/security.txt.
import fs from 'node:fs';
import path from 'node:path';
import { parse } from 'yaml';
import { redirects } from './redirects.mjs';

const out = path.resolve(process.env.OUT_DIR || 'dist');
const site = (process.env.SITE_URL || 'https://www.whitehatdesignstudio.com').replace(/\/$/, '');
const facts = parse(fs.readFileSync('content/facts.yaml', 'utf8'));
const analytics = process.env.PUBLIC_PLAUSIBLE_DOMAIN ? new URL(process.env.PUBLIC_PLAUSIBLE_SRC || 'https://plausible.io/js/script.tagged-events.js').origin : null;

export function csp() {
  const extra = analytics ? ` ${analytics}` : '';
  return [
    "default-src 'self'",
    `script-src 'self'${extra}`,
    "style-src 'self'",
    "img-src 'self'",
    "font-src 'self'",
    `connect-src 'self'${extra}`,
    "media-src 'self'",
    "manifest-src 'self'",
    "frame-src 'none'",
    "worker-src 'none'",
    "object-src 'none'",
    "base-uri 'none'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    'upgrade-insecure-requests',
  ].join('; ');
}

export const securityHeaders = {
  'Content-Security-Policy': csp(),
  'Strict-Transport-Security': 'max-age=63072000; includeSubDomains',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()',
  'Cross-Origin-Opener-Policy': 'same-origin',
};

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
