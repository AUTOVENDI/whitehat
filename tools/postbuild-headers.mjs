// Headers shared by tools/postbuild.mjs (Netlify, Cloudflare) and
// tools/write-vercel.mjs (Vercel).
// Both forms post to Web3Forms: with JavaScript by fetch, without it directly.
import crypto from 'node:crypto';
import fs from 'node:fs';
import { parse } from 'yaml';

const forms = 'https://api.web3forms.com';
// The one inline script: the theme, set before first paint so a dark page never
// flashes white. BaseLayout inlines this file, and this is its hash.
const boot = crypto.createHash('sha256').update(fs.readFileSync('src/scripts/boot.inline.js', 'utf8').trim()).digest('base64');

// Counting (src/scripts/track.ts) posts straight to Umami Cloud, so its origin
// joins connect-src while a website ID is in content/facts.yaml, and not
// otherwise. Change it here and in track.ts together.
const facts = parse(fs.readFileSync('content/facts.yaml', 'utf8'));
const counting = facts.analytics?.umamiWebsiteId ? ' https://gateway.umami.is' : '';

export function csp() {
  return [
    "default-src 'self'",
    `script-src 'self' 'sha256-${boot}'`,
    "style-src 'self'",
    "img-src 'self'",
    "font-src 'self'",
    `connect-src 'self' ${forms}${counting}`,
    "media-src 'self'",
    "manifest-src 'self'",
    "frame-src 'none'",
    "worker-src 'none'",
    "object-src 'none'",
    "base-uri 'none'",
    `form-action 'self' ${forms}`,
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

// Where a machine can find the plain version of this site (RFC 8288).
export const discoveryHeaders = {
  Link: '</llms.txt>; rel="describedby"; type="text/plain", </sitemap-index.xml>; rel="sitemap"; type="application/xml"',
};

// How long a browser may keep each kind of file, the same on every host.
// Hashed names under /_astro/ never change, so they keep for a year; fonts and
// media keep for 30 calendar days; social cards for one.
export const cacheRules = [
  { path: '/_astro/*', value: 'public, max-age=31536000, immutable' },
  { path: '/fonts/*', value: 'public, max-age=2592000' },
  { path: '/media/*', value: 'public, max-age=2592000' },
  { path: '/og/*', value: 'public, max-age=86400' },
];

// Served for machines, not as search results.
export const noindexPaths = ['/llms.txt', '/llms-full.txt', '/search.json'];
