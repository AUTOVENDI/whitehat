// What the command palette searches, written once at build time: every page,
// service, project, clip, tool and question. Actions are added by the script.
import type { APIRoute } from 'astro';
import { allGrowth, allGuides, allListedApps, allLog, allServices, allWork, KIND_LABEL } from '../lib/content';
import { claim, commitment } from '../lib/facts';
import { STUDIO_NAV } from '../lib/site';
import { TOOLS } from '../lib/tools';

export interface SearchItem {
  group: 'Services' | 'Work' | 'Guides' | 'Pages' | 'The log' | 'Tools' | 'Questions';
  title: string;
  text: string;
  href: string;
  keys?: string;
}

export const GET: APIRoute = async () => {
  const [services, work, log, guides, growth, listedApps] = await Promise.all([allServices(), allWork(), allLog(), allGuides(), allGrowth(), allListedApps()]);
  const items: SearchItem[] = [];
  const and = (names: string[]) => (names.length > 1 ? `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}` : names[0]);

  for (const s of services) {
    items.push({
      group: 'Services',
      title: s.data.name,
      text: s.data.line,
      href: `/services/${s.id}/`,
      keys: `${s.data.includes} ${s.data.short} ${s.data.build.map((b) => b.title).join(' ')}`,
    });
    for (const f of s.data.faqs) {
      const a = 'text' in f.a ? f.a.text : (f.a.claim === 'files-handover' ? commitment(f.a.claim) : claim(f.a.claim))?.text;
      if (a) items.push({ group: 'Questions', title: f.q, text: a, href: `/services/${s.id}/#faq-title`, keys: s.data.name });
    }
  }
  for (const w of work) {
    items.push({
      group: 'Work',
      title: w.data.name,
      text: w.data.does,
      href: `/work/${w.id}/`,
      keys: `${KIND_LABEL[w.data.kind]} ${w.data.sector} ${w.data.builtWith.join(' ')} ${w.data.title}${w.data.store ? ' app store google play ios android iphone mobile app' : ''}`,
    });
  }
  // Live apps without a case study, by name, so a search for one finds it.
  for (const a of listedApps) {
    items.push({ group: 'Work', title: a.data.name, text: a.data.what, href: `/work/apps/#${a.id}`, keys: `app ${a.data.sector} ${a.data.web ? 'web app' : a.data.ios ? 'app store iphone' : 'google play android'}` });
  }
  // Growth work: each service, and each file by its client or sector, so a
  // search for "dentist" or "real estate" finds the piece.
  // Lower-case the first letter of a plain word, never of an acronym (SEO).
  const lc = (t: string) => (/^[A-Z][a-z]/.test(t) ? t.charAt(0).toLowerCase() + t.slice(1) : t);
  for (const s of growth) {
    items.push({ group: 'Work', title: `Growth work: ${lc(s.data.name)}`, text: s.data.line, href: `/work/growth/#${s.id}`, keys: `growth marketing ${s.data.files}` });
    for (const p of s.data.pieces) {
      items.push({ group: 'Work', title: p.name, text: p.result ?? p.what ?? p.kind, href: `/work/growth/#${p.id}`, keys: `${s.data.name} ${p.kind} ${p.credit ?? ''}` });
    }
  }
  for (const g of guides) {
    items.push({ group: 'Guides', title: g.data.title, text: g.data.answer, href: `/guides/${g.id}/`, keys: `${g.data.name} ${g.data.seo.description}` });
    for (const f of g.data.faqs) items.push({ group: 'Questions', title: f.q, text: f.a, href: `/guides/${g.id}/#faq-title`, keys: g.data.name });
  }
  for (const w of work) {
    for (const q of w.data.questions) items.push({ group: 'Questions', title: q.q, text: q.a, href: `/work/${w.id}/#questions-title`, keys: w.data.name });
  }
  for (const c of log) {
    items.push({ group: 'The log', title: c.data.title, text: c.data.shows, href: `/log/#${c.id}`, keys: c.data.tested });
  }
  for (const group of TOOLS) {
    for (const t of group.tools) {
      const names = t.work.map((id) => work.find((w) => w.id === id)?.data.name).filter((n): n is string => Boolean(n));
      items.push({ group: 'Tools', title: t.name, text: `Used on ${and(names)}.`, href: names.length > 3 ? '/work/apps/' : `/work/${t.work[0]}/`, keys: group.title });
    }
  }
  for (const p of STUDIO_NAV) {
    items.push({ group: 'Pages', title: p.label, text: p.text, href: p.href });
  }
  items.push(
    { group: 'Pages', title: 'All services', text: 'Six practices behind four inputs.', href: '/services/' },
    { group: 'Pages', title: 'All the work', text: 'Every project, with an input filter.', href: '/work/' },
    { group: 'Pages', title: 'Apps in the stores', text: 'Phone apps we designed and built, live on the App Store and Google Play, each with its store link.', href: '/work/apps/', keys: 'mobile app development ios android iphone portfolio app store google play' },
    { group: 'Pages', title: 'Growth work', text: 'Social media ads, SEO, ad copy and social media management, each with its file.', href: '/work/growth/', keys: 'portfolio marketing digital marketing case studies' },
    { group: 'Pages', title: 'The workbench', text: 'A code editor you can run, on the home page.', href: '/#workbench', keys: 'ide vs code editor code run simulation' },
    { group: 'Pages', title: 'Privacy notice', text: 'What we collect and why.', href: '/privacy/' },
    { group: 'Pages', title: 'Website terms', text: 'The terms for using this site.', href: '/terms/' },
    { group: 'Pages', title: 'Accessibility statement', text: 'How this site is built to be used.', href: '/accessibility/' },
  );

  return new Response(JSON.stringify(items), { headers: { 'Content-Type': 'application/json' } });
};
