// npm run check:links
// Every internal link, image, script, stylesheet, video and anchor in the
// production build must resolve. Redirect targets must exist too.
import fs from 'node:fs';
import path from 'node:path';
import { redirects } from './redirects.mjs';

const dir = path.resolve(process.env.OUT_DIR || 'dist');
const files = [];
const walk = (d) => {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) walk(p);
    else if (e.name.endsWith('.html')) files.push(p);
  }
};
walk(dir);

const ids = new Map();
const pageOf = (file) => '/' + path.relative(dir, file).split(path.sep).join('/').replace(/index\.html$/, '').replace(/\.html$/, '');
for (const f of files) {
  const html = fs.readFileSync(f, 'utf8');
  ids.set(pageOf(f), new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
}

function resolve(target) {
  const clean = decodeURIComponent(target.split('#')[0].split('?')[0]);
  const p = path.join(dir, clean);
  if (fs.existsSync(p) && fs.statSync(p).isFile()) return clean;
  if (fs.existsSync(path.join(p, 'index.html'))) return clean.endsWith('/') ? clean : clean + '/';
  return null;
}

const problems = [];
let checked = 0;
for (const f of files) {
  const html = fs.readFileSync(f, 'utf8');
  const from = pageOf(f);
  const refs = [...html.matchAll(/\s(?:href|src|poster)="([^"]+)"/g)].map((m) => m[1]);
  for (const m of html.matchAll(/\ssrcset="([^"]+)"/g)) for (const part of m[1].split(',')) refs.push(part.trim().split(/\s+/)[0]);
  for (const ref of refs) {
    if (/^(mailto:|tel:|data:|https?:|\/\/)/.test(ref)) continue;
    checked++;
    if (ref.startsWith('#')) {
      const id = ref.slice(1);
      if (id && !ids.get(from)?.has(id)) problems.push(`${from}: anchor ${ref} does not exist on the page`);
      continue;
    }
    const abs = ref.startsWith('/') ? ref : path.posix.join(from.endsWith('/') ? from : path.posix.dirname(from) + '/', ref);
    if (abs.startsWith('/api/')) continue;
    const target = resolve(abs);
    if (!target) {
      problems.push(`${from}: broken link ${ref}`);
      continue;
    }
    const hash = abs.split('#')[1];
    if (hash) {
      const set = ids.get(target.endsWith('/') ? target : target.replace(/[^/]+$/, ''));
      if (!set?.has(hash)) problems.push(`${from}: anchor ${ref} does not exist on ${target}`);
    }
  }
}
for (const r of redirects) {
  if (!resolve(r.to)) problems.push(`redirect ${r.from} -> ${r.to}: target missing`);
}

fs.mkdirSync('reports', { recursive: true });
fs.writeFileSync('reports/links.json', JSON.stringify({ files: files.length, checked, problems }, null, 2));
if (problems.length) {
  console.log(`Links: ${problems.length} problems`);
  problems.forEach((p) => console.log('  ' + p));
  process.exit(1);
}
console.log(`Links: ${checked} internal references in ${files.length} pages, all resolve. ${redirects.length} redirects point at real pages.`);
