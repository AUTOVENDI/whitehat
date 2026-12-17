// node tools/write-vercel.mjs
// Writes vercel.json from the same redirects and headers every other host
// gets, so the hosts never drift apart. Run after changing either list.
import fs from 'node:fs';
import { redirects } from './redirects.mjs';
import { securityHeaders, discoveryHeaders, noindexPaths, cacheRules } from './postbuild-headers.mjs';

const asksForMarkdown = [{ type: 'header', key: 'accept', value: '.*text/markdown.*' }];

const config = {
  $schema: 'https://openapi.vercel.sh/vercel.json',
  buildCommand: 'npm run build',
  outputDirectory: 'dist',
  cleanUrls: false,
  trailingSlash: true,
  redirects: [
    ...redirects.map((r) => ({ source: r.from, destination: r.to, permanent: true })),
    // A client that asks for Markdown gets each page's Markdown version. A
    // redirect, because Vercel checks its files before it applies a rewrite.
    { source: '/', has: asksForMarkdown, destination: '/index.md', permanent: false },
    { source: '/:path((?!.*\\.).+)/', has: asksForMarkdown, destination: '/:path/index.md', permanent: false },
  ],
  headers: [
    { source: '/(.*)', headers: Object.entries({ ...securityHeaders, ...discoveryHeaders }).map(([key, value]) => ({ key, value })) },
    // The same cache rules as _headers (they once reached only /_astro/ here).
    ...cacheRules.map((r) => ({ source: r.path.replace(/\*$/, '(.*)'), headers: [{ key: 'Cache-Control', value: r.value }] })),
    {
      source: '/(.*)\\.md',
      headers: [
        { key: 'Content-Type', value: 'text/markdown; charset=utf-8' },
        { key: 'X-Robots-Tag', value: 'noindex' },
      ],
    },
    ...noindexPaths.map((source) => ({ source, headers: [{ key: 'X-Robots-Tag', value: 'noindex' }] })),
    { source: '/style-guide/(.*)', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] },
  ],
};
fs.writeFileSync('vercel.json', JSON.stringify(config, null, 2) + '\n');
console.log('wrote vercel.json');
