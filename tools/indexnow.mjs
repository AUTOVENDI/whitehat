// npm run indexnow            pages changed in the last 3 calendar days
// npm run indexnow -- --all   every page
//
// Tells the search engines that use IndexNow (Bing, Yandex, Seznam, Naver and
// others, which share each submission) which pages changed, so they fetch them
// again within minutes instead of whenever they next pass. Reads the live
// sitemap, so it only ever reports what is really published, and checks the key
// file is live first. Runs after each production deploy from
// .github/workflows/indexnow.yml. No dependencies, so the workflow needs no
// install step.
import fs from 'node:fs';

const facts = fs.readFileSync('content/facts.yaml', 'utf8');
const key = facts.match(/^\s*indexNowKey:\s*(\S+)/m)?.[1];
const site = (process.env.SITE_URL || facts.match(/^\s*web:\s*(\S+)/m)?.[1] || '').replace(/\/$/, '');
if (!key || !site) throw new Error('indexnow: no key or site in content/facts.yaml');

const all = process.argv.includes('--all');
const days = Number(process.env.INDEXNOW_DAYS || 3);
const agent = { 'User-Agent': 'WhiteHat-Design-Studio-IndexNow/1.0' };

const keyFile = await fetch(`${site}/${key}.txt`, { headers: agent });
if (!keyFile.ok || (await keyFile.text()).trim() !== key) {
  console.error(`indexnow: ${site}/${key}.txt is not live yet, so engines would reject the submission`);
  process.exit(1);
}

const sitemap = await fetch(`${site}/sitemap-0.xml`, { headers: agent });
if (!sitemap.ok) throw new Error(`indexnow: sitemap answered ${sitemap.status}`);
const xml = await sitemap.text();
const entries = [...xml.matchAll(/<url>\s*<loc>([^<]+)<\/loc>(?:\s*<lastmod>([^<]+)<\/lastmod>)?/g)].map((m) => ({ loc: m[1], lastmod: m[2] }));
const since = Date.now() - days * 24 * 3600 * 1000;
const urls = entries.filter((e) => all || (e.lastmod && Date.parse(e.lastmod) >= since)).map((e) => e.loc);

if (!urls.length) {
  console.log(`indexnow: no page changed in the last ${days} calendar days`);
  process.exit(0);
}

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { ...agent, 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: new URL(site).host, key, keyLocation: `${site}/${key}.txt`, urlList: urls }),
});
// 200: accepted. 202: accepted, key check pending.
console.log(`indexnow: ${res.status} for ${urls.length} pages${all ? ' (all)' : ''}`);
for (const u of urls) console.log(`  ${u}`);
if (![200, 202].includes(res.status)) {
  console.error(await res.text());
  process.exit(1);
}
