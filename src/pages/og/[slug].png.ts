// Per-page Open Graph images, 1200 x 630, built at build time to the brand
// rules: black ground, the supplied logo top left, the big hat low on the
// right with its brim running off the edge (the kit's own placement), the
// page title in Archivo Expanded, no lime (social images stay black and
// white). The home page uses the kit's own og-image unchanged.
import type { APIRoute, GetStaticPaths } from 'astro';
import fs from 'node:fs';
import path from 'node:path';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { allGuides, allServices, allWork } from '../../lib/content';
import { HAT_PATH } from '../../lib/hat';

const root = process.cwd();
const font = (f: string) => fs.readFileSync(path.join(root, 'src/assets/og-fonts', f));
const fonts = [
  { name: 'Archivo Expanded', data: font('ArchivoExpanded-SemiBold.ttf'), weight: 600 as const, style: 'normal' as const },
  { name: 'Archivo', data: font('Archivo-Regular.ttf'), weight: 400 as const, style: 'normal' as const },
  { name: 'B612', data: font('B612-Regular.ttf'), weight: 400 as const, style: 'normal' as const },
];
const logo = `data:image/svg+xml;base64,${fs.readFileSync(path.join(root, 'src/assets/brand/whitehat-logo-on-black.svg')).toString('base64')}`;
const hat = `data:image/svg+xml;base64,${Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 308.47 192.13"><path fill="#FFFFFF" d="${HAT_PATH}"/></svg>`).toString('base64')}`;
const hatDark = `data:image/svg+xml;base64,${Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 308.47 192.13"><path fill="#595959" d="${HAT_PATH}"/></svg>`).toString('base64')}`;

interface Card {
  slug: string;
  title: string;
  legend: string;
  dark?: boolean;
}

export const getStaticPaths = (async () => {
  const services = await allServices();
  const work = await allWork();
  const guides = await allGuides();
  const cards: Card[] = [
    { slug: 'services', title: 'One studio, four inputs.', legend: 'Hardware, software, AI and growth' },
    ...services.map((s) => ({ slug: `services-${s.id}`, title: `${s.data.name}. ${s.data.line}`, legend: `Input ${s.data.letter}, ${s.data.name.toLowerCase() === 'ai' ? 'AI' : s.data.name.toLowerCase()}` })),
    { slug: 'work', title: 'Running, not rendered.', legend: 'Engineering case studies' },
    { slug: 'work-growth', title: 'Growth work.', legend: 'Social media ads, SEO and ad copy' },
    { slug: 'work-apps', title: 'Apps in the stores.', legend: 'Phone apps on the App Store and Google Play' },
    ...work.map((w) => ({ slug: `work-${w.id}`, title: w.data.title, legend: `Inputs: ${w.data.inputs.join(', ')}. ${w.data.sector}` })),
    { slug: 'guides', title: 'Engineering guides.', legend: 'Straight answers, with their sources' },
    ...guides.map((g) => ({ slug: `guides-${g.id}`, title: g.data.title, legend: g.data.inputs.length ? `Guide. Inputs: ${g.data.inputs.join(', ')}` : 'Guide' })),
    { slug: 'pakistan', title: 'Robotics and AI, built in Pakistan.', legend: 'Engineering in Pakistan' },
    { slug: 'how-we-work', title: 'Built to leave the lab.', legend: 'How we work' },
    { slug: 'studio', title: 'The person accountable, acting straight.', legend: 'The studio' },
    { slug: 'contact', title: 'Talk to an engineer.', legend: 'One sentence is enough' },
    { slug: 'capability-statement', title: 'Request the capability statement.', legend: 'For institutional teams' },
    { slug: 'procurement', title: 'For procurement teams.', legend: 'Checkable company facts' },
    { slug: 'handover-checklist', title: 'What to ask for at handover.', legend: 'A checklist for any supplier' },
    { slug: 'brief-template', title: 'What to put in a brief.', legend: 'A template for any engineering brief' },
    { slug: 'input-check', title: 'Which input puts your product at risk?', legend: 'Four plain questions' },
    { slug: 'log', title: 'The log.', legend: 'Test clips from the bench and the field' },
    { slug: 'privacy', title: 'Privacy notice', legend: 'No cookies' },
    { slug: 'terms', title: 'Website terms', legend: 'WhiteHat Design Studio' },
    { slug: 'accessibility', title: 'Accessibility statement', legend: 'WCAG 2.2 AA' },
    { slug: 'contact-sent', title: 'Your brief is with an engineer.', legend: 'Talk to an engineer' },
    { slug: 'capability-statement-sent', title: 'Your request is in.', legend: 'Capability statement' },
    { slug: '404', title: 'Output Y = 0.', legend: 'Page not found', dark: true },
    { slug: 'style-guide', title: 'Style guide', legend: 'Components on black, white and lime' },
  ];
  return cards.map((card) => ({ params: { slug: card.slug }, props: { card } }));
}) satisfies GetStaticPaths;

const el = (type: string, style: Record<string, unknown>, children?: unknown, extra: Record<string, unknown> = {}) => ({
  type,
  props: { style, children, ...extra },
});

export const GET: APIRoute = async ({ props }) => {
  const card = (props as { card: Card }).card;
  const size = card.title.length > 48 ? 54 : card.title.length > 30 ? 62 : 72;
  const tree = el(
    'div',
    { width: 1200, height: 630, display: 'flex', position: 'relative', background: '#000000', color: '#FFFFFF' },
    [
      el('img', { position: 'absolute', left: 60, top: 50, width: 326, height: 84 }, undefined, { src: logo, width: 326, height: 84 }),
      el('img', { position: 'absolute', left: 652, top: 206, width: 600, height: 374 }, undefined, { src: card.dark ? hatDark : hat, width: 600, height: 374 }),
      el(
        'div',
        { position: 'absolute', left: 60, top: 230, width: 600, display: 'flex', fontFamily: 'Archivo Expanded', fontWeight: 600, fontSize: size, lineHeight: 1.04, letterSpacing: '-0.02em' },
        card.title,
      ),
      el('div', { position: 'absolute', left: 60, bottom: 54, display: 'flex', fontFamily: 'B612', fontSize: 22, color: '#BFBFBF' }, card.legend),
    ],
  );
  const svg = await satori(tree as never, { width: 1200, height: 630, fonts });
  const png = new Resvg(svg, { fitTo: { mode: 'width', value: 1200 } }).render().asPng();
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
