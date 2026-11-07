// npm run preview
// Serves the production build the way a static host does: real 404s, the
// redirects from tools/redirects.mjs as 301s, and the security headers from
// dist/_headers. The forms post to Web3Forms, not to this server.
//
// Usage: node tools/serve.mjs [--dir dist] [--port 4321]

import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { redirects } from './redirects.mjs';

const args = process.argv.slice(2);
const opt = (name, fallback) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args[i + 1] : fallback;
};
const root = path.resolve(opt('dir', process.env.OUT_DIR || 'dist'));
const port = Number(opt('port', process.env.PORT || 4321));

const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json',
  '.xml': 'application/xml',
  '.txt': 'text/plain; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.mp4': 'video/mp4',
  '.webmanifest': 'application/manifest+json',
};

/** Parse public/_headers (Netlify and Cloudflare format) for local parity. */
function loadHeaders() {
  const file = path.join(root, '_headers');
  if (!fs.existsSync(file)) return [];
  const rules = [];
  let current = null;
  for (const line of fs.readFileSync(file, 'utf8').split(/\r?\n/)) {
    if (!line.trim() || line.trim().startsWith('#')) continue;
    if (!/^\s/.test(line)) {
      current = { pattern: line.trim(), headers: [] };
      rules.push(current);
    } else if (current) {
      const i = line.indexOf(':');
      current.headers.push([line.slice(0, i).trim(), line.slice(i + 1).trim()]);
    }
  }
  return rules;
}
const headerRules = loadHeaders();
const matches = (pattern, url) => {
  const re = new RegExp('^' + pattern.split('*').map((s) => s.replace(/[.+?^${}()|[\]\\]/g, '\\$&')).join('.*') + '$');
  return re.test(url);
};

function send(res, status, body, headers = {}) {
  res.writeHead(status, headers);
  res.end(body);
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  for (const rule of headerRules) {
    if (matches(rule.pattern, url.pathname)) for (const [k, v] of rule.headers) res.setHeader(k, v);
  }

  const redirect = redirects.find((r) => r.from === url.pathname);
  if (redirect) return send(res, 301, '', { Location: redirect.to });

  // As on Vercel: a client that asks for Markdown gets the Markdown version.
  if ((req.headers.accept || '').includes('text/markdown') && url.pathname.endsWith('/') && !url.pathname.includes('.')) {
    return send(res, 307, '', { Location: `${url.pathname}index.md` });
  }

  let file = path.join(root, decodeURIComponent(url.pathname));
  if (!file.startsWith(root)) return send(res, 400, 'Bad request');
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) {
    if (!url.pathname.endsWith('/')) return send(res, 301, '', { Location: url.pathname + '/' + url.search });
    file = path.join(file, 'index.html');
  }
  if (!fs.existsSync(file)) {
    const notFound = path.join(root, '404.html');
    return send(res, 404, fs.existsSync(notFound) ? fs.readFileSync(notFound) : 'Not found', { 'Content-Type': types['.html'] });
  }
  const ext = path.extname(file);
  const stat = fs.statSync(file);
  const type = types[ext] || 'application/octet-stream';
  // Video needs range requests.
  if (ext === '.mp4' && req.headers.range) {
    const [startText, endText] = req.headers.range.replace('bytes=', '').split('-');
    const start = Number(startText);
    const end = endText ? Number(endText) : stat.size - 1;
    res.writeHead(206, { 'Content-Type': type, 'Content-Range': `bytes ${start}-${end}/${stat.size}`, 'Accept-Ranges': 'bytes', 'Content-Length': end - start + 1 });
    fs.createReadStream(file, { start, end }).pipe(res);
    return;
  }
  // Text goes out compressed, as Netlify, Cloudflare Pages and Vercel send it.
  const text = /^(text\/|application\/(json|xml|manifest)|image\/svg)/.test(type);
  const accepts = String(req.headers['accept-encoding'] || '');
  const coding = text ? (accepts.includes('br') ? 'br' : accepts.includes('gzip') ? 'gzip' : null) : null;
  if (coding) {
    res.writeHead(200, { 'Content-Type': type, 'Content-Encoding': coding, Vary: 'Accept-Encoding' });
    if (req.method === 'HEAD') return res.end();
    const squeeze = coding === 'br' ? zlib.createBrotliCompress({ params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 9 } }) : zlib.createGzip({ level: 9 });
    fs.createReadStream(file).pipe(squeeze).pipe(res);
    return;
  }
  res.writeHead(200, { 'Content-Type': type, 'Content-Length': stat.size, 'Accept-Ranges': 'bytes' });
  if (req.method === 'HEAD') return res.end();
  fs.createReadStream(file).pipe(res);
});

server.listen(port, () => console.log(`Serving ${path.relative(process.cwd(), root) || '.'} at http://localhost:${port}`));
