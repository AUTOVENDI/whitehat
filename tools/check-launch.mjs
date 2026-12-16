// npm run check:launch
// What launch needs, from content/facts.yaml. "Needed" fails the check: without
// it the site would be wrong or a form would go nowhere. "Adds detail" never
// fails it: each item simply appears on the site once it is filled in. The owner
// confirmed every claim, attribution and permission on 6 November 2026, so the
// list is short on purpose. reports/launch.json feeds tools/launch-blockers.mjs.
import fs from 'node:fs';
import { parse } from 'yaml';

const f = parse(fs.readFileSync('content/facts.yaml', 'utf8'));
const empty = (v) => v === null || v === undefined || v === '' || (Array.isArray(v) && v.length === 0);
const needed = [];
const detail = [];
const need = (what) => needed.push(what);
const add = (what, where) => detail.push({ what, where });

// Needed: how people reach WhiteHat.
const o = f.offices[0];
if (!o) need('An office in content/facts.yaml');
else {
  if (empty(o.email)) need('The contact email address');
  if (empty(o.phone)) need('The contact phone number');
  if (empty(o.whatsapp)) need('The WhatsApp number');
}
if (empty(f.forms?.web3formsKey)) need('The Web3Forms access key');

// Anything set back to unconfirmed simply stays off the live site.
const unconfirmed = [...Object.values(f.commitments), ...Object.values(f.claims)].filter((c) => !c.confirmed);
if (unconfirmed.length) add(`${unconfirmed.length} statements switched off, so they stay off the site`, 'commitments, claims');

// Adds detail: one line per kind of thing, not one line per field.
const missing = (test) => Object.entries(f.projects).filter(([, p]) => test(p)).map(([id]) => id);
const offices = ['city', 'address', 'hours'].filter((k) => o && empty(o[k]));
if (offices.length) add(`The office's ${offices.join(', ')}`, 'offices');
if (empty(f.company.legalName)) add('The registered company name and number, if there is one', 'company');
else if (empty(f.company.registration)) add('The incorporation number from the SECP certificate, beside the registered name', 'company');
const pr = f.procurement;
const papers = ['pakistanNTN', 'ePADS', 'pec', 'insurance', 'workingHours'].filter((k) => empty(pr[k]));
if (papers.length || empty(pr.certifications)) add('For procurement teams: NTN, e-PADS, PEC, insurance, certifications, working hours', 'procurement');
if (empty(f.people)) add("Engineers' names and roles", 'people');
else if (f.people.some((p) => empty(p.linkedin) || empty(p.bio))) add("Each engineer's LinkedIn profile, and a line on the work they lead", 'people');
if (empty(f.quotes)) add('Customer quotes', 'quotes');
// Growth work (content/growth/): a service whose folder is not shared yet has
// no files listed, so its section does not show.
const growthDir = 'content/growth';
const unshared = fs.existsSync(growthDir)
  ? fs.readdirSync(growthDir).filter((g) => g.endsWith('.yaml')).map((g) => parse(fs.readFileSync(`${growthDir}/${g}`, 'utf8'))).filter((g) => empty(g.pieces)).map((g) => g.name)
  : [];
if (unshared.length) add(`Growth work: share the folders for ${unshared.join(' and ').toLowerCase()} with anyone who has the link, so their files can be listed`, 'content/growth');
const measured = missing((p) => ('result' in p && empty(p.result)) || ('tested' in p && empty(p.tested)) || ('year' in p && empty(p.year)));
if (measured.length) add(`Year, measured result and what was tested, for ${measured.length} projects`, 'projects');
// Apps in the stores (owner, 17 Nov 2026): the stores never say what an app is
// built with, so the spec plate waits for the owner.
const stackless = missing((x) => 'stack' in x && empty(x.stack));
if (stackless.length) add(`What each of the ${stackless.length} apps in the stores is built with (frameworks, back end, AI service), for its spec plate`, 'projects');
const undated = Object.values(f.log).filter((l) => empty(l.date)).length;
if (undated) add(`Dates and conditions for ${undated} clips in the log`, 'log');
const p = f.projects;
const questions = [
  empty(p.harp?.acronym) && "What HARP stands for (the two old sites disagree)",
  empty(p.harp?.computing) && 'What runs on HARP\'s Raspberry Pi 5, and what on its laptop',
  empty(p.skylock?.computing) && "What computer runs SKYLOCK, what its STM32 does, and whether its MT11 gimbal is your own",
  empty(p['auto-vendi']?.client) && 'Whether Auto Vendi is a client or the robot\'s name',
  empty(p['quality-inspection-platform']?.clientName) && "The quality platform client's name and sector",
  empty(p['tree-planting-robot']?.team) && 'Who built the tree-planting robot',
  empty(p.reflex?.papers) && "The two ICRAI 2024 papers: titles, authors, links",
];
for (const q of questions.filter(Boolean)) add(q, 'projects');
if (empty(f.legal.governingLaw)) add('The law that governs the website terms', 'legal');
if (!f.media.clipCaptions) add('Captions for the clips, so their sound can come back', 'media');
if (!f.media.shotListDone) add("New photographs from the brand book's shot list", 'media');
const other = ['clutch', 'github', 'youtube'].filter((k) => empty(f.profiles[k]));
if (other.length) add('Clutch, GitHub and YouTube profile links', 'profiles');
if (empty(f.analytics?.umamiWebsiteId)) add('Umami website ID, to count visits without cookies (docs/LEADS.md)', 'analytics.umamiWebsiteId');
else if (empty(f.analytics?.region)) add('Umami data region, for the privacy notice', 'analytics.region');
// Search Console and Bing Webmaster Tools verify the site outside the facts
// file (Bing by import from Search Console, 4 Dec 2026), so empty
// verification codes are not a gap (docs/DECISIONS.md).

fs.mkdirSync('reports', { recursive: true });
fs.writeFileSync('reports/launch.json', JSON.stringify({ needed, detail }, null, 2));

if (needed.length) {
  console.log(`Launch check: ${needed.length} missing.`);
  for (const n of needed) console.log(`  - ${n}`);
  process.exit(1);
}
console.log('Launch check: nothing in the facts file holds up launch.');
console.log(`${detail.length} optional details would add to the site when you have them. See LAUNCH-BLOCKERS.md.`);
