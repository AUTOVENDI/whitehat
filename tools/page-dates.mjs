// node tools/page-dates.mjs
// When each page was first published and last changed, from git, written to
// content/page-dates.json. The build reads that file for the dates on the page,
// in the structured data and in the sitemap. Google trusts lastmod only while it
// stays accurate, so a date moves when the words of a page move, not on every
// deploy: a page's date comes from the file that holds its words, never from
// the build clock.
//
// Hosts often clone with a shallow history, which would give every file the
// date of the last commit. So this runs on a real checkout before each local
// build, the result is committed, and a shallow checkout leaves the file alone.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const OUT = 'content/page-dates.json';
const git = (...args) => execFileSync('git', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();

try {
  if (git('rev-parse', '--is-shallow-repository') === 'true') {
    console.log('page-dates: shallow history, keeping the committed dates');
    process.exit(0);
  }
} catch {
  console.log('page-dates: no git history here, keeping the committed dates');
  process.exit(0);
}

// In Pakistan's time zone, so a late commit keeps its date.
const today = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Karachi', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
const day = (iso) => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Karachi', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date(iso));

const dirty = (file) => git('status', '--porcelain', '--', file) !== '';
/** Earliest commit that touched the file, whatever it was called then. */
function firstSeen(file) {
  const all = git('log', '--follow', '--format=%cI', '--', file).split('\n').filter(Boolean);
  return all[all.length - 1] || null;
}
function lastSeen(file) {
  return git('log', '-1', '--format=%cI', '--', file) || null;
}
function dates(file) {
  const first = firstSeen(file);
  const last = lastSeen(file);
  const published = first ? day(first) : today();
  const modified = dirty(file) || !last ? today() : day(last);
  return { published, modified: modified < published ? published : modified };
}

/** The route each .astro page answers on. Dynamic routes come from content. */
function routeOf(file) {
  const rel = path.relative('src/pages', file).split(path.sep).join('/').replace(/\.astro$/, '');
  if (rel.includes('[')) return null;
  const clean = rel.replace(/(^|\/)index$/, '');
  return clean ? `/${clean}/` : '/';
}
function astroPages(d, out = []) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) astroPages(p, out);
    else if (e.name.endsWith('.astro')) out.push(p);
  }
  return out;
}

const pages = {};
for (const file of astroPages('src/pages')) {
  const route = routeOf(file);
  if (route) pages[route] = dates(file);
}
const fromContent = (folder, prefix) => {
  if (!fs.existsSync(folder)) return;
  for (const name of fs.readdirSync(folder)) {
    if (!name.endsWith('.md')) continue;
    pages[`/${prefix}/${name.replace(/\.md$/, '')}/`] = dates(path.join(folder, name));
  }
};
fromContent('content/services', 'services');
fromContent('content/work', 'work');
fromContent('content/guides', 'guides');

// Pages whose words also live in a content folder: a change there changes them.
const alsoFrom = { '/work/growth/': 'content/growth' };
for (const [route, folder] of Object.entries(alsoFrom)) {
  if (!pages[route] || !fs.existsSync(folder)) continue;
  for (const name of fs.readdirSync(folder)) {
    const { modified } = dates(path.join(folder, name));
    if (modified > pages[route].modified) pages[route].modified = modified;
  }
}

// Clips: first published here, with the time, because a video's upload date
// wants one. The file never moves, so neither does the date.
const clips = {};
for (const name of fs.readdirSync('content/log')) {
  if (!name.endsWith('.yaml')) continue;
  const file = path.join('content/log', name);
  clips[name.replace(/\.yaml$/, '')] = firstSeen(file) || `${today()}T12:00:00+05:00`;
}

const sorted = (o) => Object.fromEntries(Object.entries(o).sort(([a], [b]) => a.localeCompare(b)));
const next = JSON.stringify({ pages: sorted(pages), clips: sorted(clips) }, null, 2) + '\n';
const before = fs.existsSync(OUT) ? fs.readFileSync(OUT, 'utf8') : '';
if (next !== before) {
  fs.writeFileSync(OUT, next);
  console.log(`page-dates: wrote ${OUT}, ${Object.keys(pages).length} pages and ${Object.keys(clips).length} clips`);
}
