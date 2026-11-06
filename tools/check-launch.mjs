// npm run check:launch
// Lists every fact, confirmation, permission and review that must exist
// before launch, from content/facts.yaml and the deployment settings, and
// fails until none remain. Previews can deploy; launch cannot.
import fs from 'node:fs';
import { parse } from 'yaml';

const f = parse(fs.readFileSync('content/facts.yaml', 'utf8'));
const missing = [];
const need = (area, what, where) => missing.push({ area, what, where });
const empty = (v) => v === null || v === undefined || v === '' || (Array.isArray(v) && v.length === 0);

// Company and legal disclosure (UK Companies Act 2006 and the 2015 regulations)
const c = f.company;
if (empty(c.legalName)) need('Company', 'Registered company name (Companies House lists WHITEHAT DESIGN LIMITED, 17358494: confirm or correct)', 'company.legalName');
if (empty(c.registeredIn)) need('Company', 'Place of registration: England and Wales, Scotland or Northern Ireland', 'company.registeredIn');
if (empty(c.companyNumber)) need('Company', 'Company number', 'company.companyNumber');
if (empty(c.registeredOffice)) need('Company', 'Registered office address', 'company.registeredOffice');
if (empty(c.pakistanLegalName)) need('Company', 'The Pakistan entity, if there is one (or write "none")', 'company.pakistanLegalName');
if (empty(f.domains.mainEmailDomain)) need('Company', 'Main email domain (brand book: choose one, redirect the other)', 'domains.mainEmailDomain');
for (const o of f.offices) {
  if (empty(o.address)) need('Offices', `${o.country} office address`, `offices[${o.id}].address`);
  if (empty(o.city)) need('Offices', `${o.country} office city`, `offices[${o.id}].city`);
  if (empty(o.hours)) need('Offices', `${o.country} office hours, with time zone`, `offices[${o.id}].hours`);
}
if (empty(f.profiles.linkedin)) need('Profiles', 'LinkedIn company page (for sameAs and the footer)', 'profiles.linkedin');
if (empty(f.securityContact)) need('Security', 'Address for security reports (security.txt), or confirm the Pakistan services address', 'securityContact');

// Commitments and claims
for (const [id, v] of Object.entries(f.commitments)) {
  const steps = { 'test-results': ' Approved step 3 ("share the log") says the same: change it if this is not true.', 'files-handover': ' Approved step 4 ("hand over the files") says the same: change it if this is not true.' };
  if (!v.confirmed) need('Commitments', `Confirm "${v.title}": ${v.text}${steps[id] ?? ''}`, `commitments.${id}.confirmed`);
}
if (Object.values(f.projects).every((p) => empty(p.tested))) need('Proof', 'At least one published test record. Until then the home and work pages say "clips of them running" instead of the approved "how they were tested"', 'projects.*.tested');
for (const [id, v] of Object.entries(f.claims)) if (!v.confirmed) need('Claims', `Confirm or reword: "${v.text}"`, `claims.${id}.confirmed`);

// Proof
if (empty(f.people)) need('Proof', "Engineers' names, roles and written permission to publish them", 'people');
if (empty(f.quotes)) need('Proof', 'Named customer quotes, with written permission', 'quotes');
if (empty(f.growthResults)) need('Proof', 'Two growth results, with client permission and measurement conditions (brand book, Rollout)', 'growthResults');
for (const [id, p] of Object.entries(f.projects)) {
  for (const key of ['result', 'tested']) if (key in p && empty(p[key])) need('Projects', `${id}: ${key === 'result' ? 'a measured result with unit and condition' : 'what was tested, how and where'}`, `projects.${id}.${key}`);
  if ('year' in p && empty(p.year)) need('Projects', `${id}: the year the work was done`, `projects.${id}.year`);
  if ('attributionConfirmed' in p && !p.attributionConfirmed) need('Projects', `${id}: confirm WhiteHat may present this TechXpert portfolio project as its own work`, `projects.${id}.attributionConfirmed`);
  if ('clientPermission' in p && !p.clientPermission) need('Permissions', `${id}: written client permission to describe the client`, `projects.${id}.clientPermission`);
  if ('recordingPermission' in p && !p.recordingPermission) need('Permissions', `${id}: permission to publish the dashboard recording (it shows a named user)`, `projects.${id}.recordingPermission`);
  if ('acronym' in p && empty(p.acronym)) need('Projects', `${id}: which expansion of HARP is right`, `projects.${id}.acronym`);
  const computing = { harp: 'what runs on the Raspberry Pi 5, and what on the laptop seen on the base in the clips', skylock: 'what computer runs the detector and the console, what the STM32 control hardware does, and whether the gimbal is your own or a bought-in unit (the console calls it MT11)' };
  if ('computing' in p && empty(p.computing)) need('Projects', `${id}: ${computing[id] ?? 'what computer it runs on'}`, `projects.${id}.computing`);
  if ('publishPermission' in p && !p.publishPermission) need('Permissions', `${id}: written agreement from whoever it was built for that it can be shown on the public site (the page does not name them)`, `projects.${id}.publishPermission`);
  if ('exportCleared' in p && !p.exportCleared) need('Legal review', `${id}: an export control adviser confirms the page, the stills and the clip can be published (UK Strategic Export Control Lists)`, `projects.${id}.exportCleared`);
  if ('client' in p && empty(p.client)) need('Projects', `${id}: is Auto Vendi a client, or the robot's name?`, `projects.${id}.client`);
  if ('papers' in p && empty(p.papers)) need('Projects', `${id}: the two ICRAI 2024 papers (title, authors, link)`, `projects.${id}.papers`);
  if ('team' in p && empty(p.team)) need('Projects', `${id}: who built it (WhiteHat team, university team or both)`, `projects.${id}.team`);
}
for (const [id, l] of Object.entries(f.log)) {
  if (empty(l.date)) need('Log', `${id}: the date the clip was recorded`, `log.${id}.date`);
}
if (!f.media.shotListDone) need('Media', 'Photographs from the brand book shot list (12 shots: HARP, Auto Vendi outdoors, boards, the quality platform on the line, engineers at the bench, a failing test, the team in hard hats)', 'media.shotListDone');
if (!f.media.clipCaptions) need('Media', 'Captions or transcripts for every clip, so the sound can be restored', 'media.clipCaptions');
for (const [id, p] of Object.entries(f.permissions)) {
  if (p.people === false) need('Permissions', `${id}: written permission from every person pictured`, `permissions.${id}.people`);
  if (p.place === null) need('Permissions', `${id}: is this a client or third-party site? If so, written permission`, `permissions.${id}.place`);
  if (p.photographer === null || p.photographer === false) need('Permissions', `${id}: the photograph carries another organisation's seal. Written permission from whoever took it, or "own" if your team did`, `permissions.${id}.photographer`);
}

// Procurement
const pr = f.procurement;
if (empty(pr.pakistanNTN)) need('Procurement', 'NTN (Pakistan tax registration), or write "none"', 'procurement.pakistanNTN');
if (empty(pr.workingHours)) need('Procurement', 'Working hours in both time zones', 'procurement.workingHours');
if (empty(pr.insurance)) need('Procurement', 'Insurance held, or write "none"', 'procurement.insurance');

// Legal
if (empty(f.legal.transfers)) need('Legal review', 'How personal data reaches Pakistan lawfully (for example the IDTA)', 'legal.transfers');
if (empty(f.legal.processors)) need('Legal review', 'The email provider and host named in the privacy notice', 'legal.processors');
if (empty(f.legal.governingLaw)) need('Legal review', 'Governing law for the website terms', 'legal.governingLaw');
for (const [id, r] of Object.entries(f.reviews)) if (!r.reviewed) need('Legal review', `Specialist review of the ${id} ${id === 'cookies' ? 'position (PECR statistical exception and the opt-out)' : 'page'}`, `reviews.${id}`);

// Deployment settings (checked when this runs in the host's build)
if (process.env.LAUNCH_ENV === 'production') {
  if (!process.env.BRIEF_TO) need('Deployment', 'BRIEF_TO: where briefs are emailed', 'host environment');
  if (!process.env.BRIEF_FROM) need('Deployment', 'BRIEF_FROM: a verified sender address', 'host environment');
  if (!process.env.RESEND_API_KEY && !process.env.POSTMARK_TOKEN) need('Deployment', 'An email provider key (RESEND_API_KEY or POSTMARK_TOKEN) or a Cloudflare SEND_EMAIL binding', 'host environment');
}

fs.mkdirSync('reports', { recursive: true });
fs.writeFileSync('reports/launch.json', JSON.stringify(missing, null, 2));
if (missing.length) {
  const byArea = missing.reduce((m, x) => ((m[x.area] ||= []).push(x), m), {});
  console.log(`Launch check: ${missing.length} items missing. The site can deploy as a preview; it cannot launch.\n`);
  for (const [area, items] of Object.entries(byArea)) {
    console.log(`${area} (${items.length})`);
    for (const i of items) console.log(`  - ${i.what}\n      content/facts.yaml: ${i.where}`);
  }
  process.exit(1);
}
console.log('Launch check: every fact, confirmation, permission and review is in place.');
