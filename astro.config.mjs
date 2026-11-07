// @ts-check
import { defineConfig } from 'astro/config';

const site = process.env.SITE_URL || 'https://www.whitehatdesignstudio.com';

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
});
