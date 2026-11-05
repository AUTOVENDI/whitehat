// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const site = process.env.SITE_URL || 'https://www.whitehatdesignstudio.com';

// Pages that exist but must not be indexed or listed.
const unlisted = ['/style-guide/', '/contact/sent/', '/capability-statement/sent/', '/404/'];

export default defineConfig({
  site,
  outDir: process.env.OUT_DIR || 'dist',
  trailingSlash: 'always',
  build: {
    format: 'directory',
    // A strict CSP (style-src 'self') needs every stylesheet to be a file.
    inlineStylesheets: 'never',
  },
  vite: {
    build: {
      // Never inline scripts or assets as data URIs: CSP allows 'self' only.
      assetsInlineLimit: 0,
    },
  },
  devToolbar: { enabled: false },
  integrations: [
    sitemap({
      filter: (page) => !unlisted.some((path) => page.endsWith(path)),
    }),
  ],
});
