// npm run check:stores
// Every app the site calls live, asked again (owner, 17 Nov 2026: the apps
// "live across the stores"). Each case study's App Store and Google Play
// listings (content/work, `store`) and each app on the register
// (content/apps.yaml) must still answer. An App Store id is looked up in
// Apple's public lookup across a few storefronts; a Google Play package must
// open its listing; a web app must answer; and every design file the pages
// link must still open in Figma for anyone with the link.
//
// A listing that has gone fails the check: take that store off the app's file
// (or the app off the site), then update `checked`. When everything passes it
// prints today's date, for each `checked` the pages should show.
//
// It needs the network, so it is not part of `npm run check`. Run it before a
// deploy that touches the apps, and now and then.
import fs from 'node:fs';
import path from 'node:path';
import { parse } from 'yaml';

const root = path.resolve(import.meta.dirname, '..');
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0 Safari/537.36';
const get = async (url) => {
  for (let i = 0; i < 3; i++) {
    try {
      const res = await fetch(url, { headers: { 'user-agent': UA, 'accept-language': 'en-GB,en;q=0.9' }, redirect: 'follow', signal: AbortSignal.timeout(30_000) });
      return { status: res.status, text: await res.text() };
    } catch (e) {
      if (i === 2) return { status: 0, text: String(e) };
      await new Promise((r) => setTimeout(r, 1500));
    }
  }
};

const STOREFRONTS = ['us', 'gb', 'pk', 'ch', 'de', 'fr', 'au', 'ca', 'ae', 'mx', 'za', 'in'];
async function appStore(id) {
  for (const country of STOREFRONTS) {
    const r = await get(`https://itunes.apple.com/lookup?id=${id}&country=${country}&entity=software`);
    try {
      const app = JSON.parse(r.text).results?.[0];
      if (app) return { ok: true, note: `${app.trackName}, by ${app.sellerName}, version ${app.version} of ${app.currentVersionReleaseDate.slice(0, 10)}` };
    } catch {}
  }
  return { ok: false, note: `in none of ${STOREFRONTS.length} storefronts` };
}
async function play(pkg) {
  for (const gl of ['us', 'gb', 'pk', 'ch', 'de', 'au']) {
    const r = await get(`https://play.google.com/store/apps/details?id=${encodeURIComponent(pkg)}&hl=en&gl=${gl}`);
    if (r.status === 200) {
      const name = r.text.match(/<meta property="og:title" content="([^"]+)"/)?.[1]?.replace(/ - Apps on Google Play$/, '').replace(/&amp;/g, '&');
      const updated = r.text.match(/Updated on<\/div><div[^>]*>([^<]+)<\/div>/)?.[1];
      return { ok: true, note: `${name ?? pkg}${updated ? `, updated ${updated}` : ''}` };
    }
    if (r.status !== 404) return { ok: false, note: `HTTP ${r.status}` };
  }
  return { ok: false, note: 'no listing in any country tried' };
}
async function web(url) {
  const r = await get(url);
  return { ok: r.status >= 200 && r.status < 400, note: `HTTP ${r.status}` };
}
// A design file the page links must open for anyone: Figma's oEmbed answers
// only for a file shared with anyone who has the link.
async function figma(key) {
  const r = await get(`https://www.figma.com/api/oembed?url=${encodeURIComponent(`https://www.figma.com/design/${key}`)}`);
  try {
    if (r.status === 200) return { ok: true, note: `"${JSON.parse(r.text).title}", open to view` };
  } catch {}
  return { ok: false, note: `HTTP ${r.status}: no longer open to anyone with the link` };
}

const apps = [];
for (const f of fs.readdirSync(path.join(root, 'content/work')).filter((x) => x.endsWith('.md'))) {
  const data = parse(fs.readFileSync(path.join(root, 'content/work', f), 'utf8').split(/^---$/m)[1]);
  if (data.store) apps.push({ where: `content/work/${f}`, name: data.name, ...data.store, design: (data.design ?? []).map((d) => d.file) });
}
for (const a of parse(fs.readFileSync(path.join(root, 'content/apps.yaml'), 'utf8')) ?? []) {
  apps.push({ where: 'content/apps.yaml', ...a, design: a.design ? [a.design] : [] });
}

let failed = 0;
for (const a of apps) {
  const checks = [
    ...(a.ios ? [['App Store', appStore(a.ios)]] : []),
    ...(a.play ? [['Google Play', play(a.play)]] : []),
    ...(a.web ? [['Web', web(a.web)]] : []),
    ...a.design.map((key) => ['Figma', figma(key)]),
  ];
  for (const [store, pending] of checks) {
    const r = await pending;
    if (!r.ok) failed++;
    console.log(`${r.ok ? 'live' : 'GONE'}  ${a.name}, ${store}: ${r.note}${r.ok ? '' : ` (${a.where})`}`);
  }
}
const today = new Date().toISOString().slice(0, 10);
console.log(failed ? `\n${failed} listing${failed === 1 ? '' : 's'} gone. Take each off its file before the next deploy.` : `\nEvery listing answers. Set checked: ${today} where the pages should say so.`);
if (failed) process.exitCode = 1;
