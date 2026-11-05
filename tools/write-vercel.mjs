// node tools/write-vercel.mjs
// Writes vercel.json from the same redirects and headers every other host
// gets, so the hosts never drift apart. Run after changing either list.
import fs from 'node:fs';
import { redirects } from './redirects.mjs';
import { securityHeaders } from './postbuild-headers.mjs';

const config = {
  $schema: 'https://openapi.vercel.sh/vercel.json',
  buildCommand: 'npm run build',
  outputDirectory: 'dist',
  cleanUrls: false,
  trailingSlash: true,
  redirects: redirects.map((r) => ({ source: r.from, destination: r.to, permanent: true })),
  headers: [
    { source: '/(.*)', headers: Object.entries(securityHeaders).map(([key, value]) => ({ key, value })) },
    { source: '/_astro/(.*)', headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }] },
  ],
};
fs.writeFileSync('vercel.json', JSON.stringify(config, null, 2) + '\n');
console.log('wrote vercel.json');
