// The feed: guides and case studies, newest first, so readers and the
// services that watch feeds hear when something is published. Dates come from
// content/page-dates.json, the same dates the pages and the sitemap carry.
import type { APIRoute } from 'astro';
import { allGuides, allWork } from '../lib/content';
import { pageDates } from '../lib/dates';
import { SITE_NAME } from '../lib/site';

const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const rfc822 = (iso: string) => new Date(`${iso.slice(0, 10)}T09:00:00+05:00`).toUTCString();

export const GET: APIRoute = async ({ site }) => {
  const base = site!;
  const [guides, work] = await Promise.all([allGuides(), allWork()]);
  const items = [
    ...guides.map((g) => ({ path: `/guides/${g.id}/`, title: g.data.title, text: g.data.answer, category: 'Guides' })),
    ...work.map((w) => ({ path: `/work/${w.id}/`, title: w.data.title, text: w.data.summary, category: 'Case studies' })),
  ]
    .map((i) => ({ ...i, dates: pageDates(i.path) }))
    .filter((i) => i.dates)
    .sort((a, b) => b.dates!.published.localeCompare(a.dates!.published) || a.title.localeCompare(b.title));

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    '<channel>',
    `<title>${escape(`${SITE_NAME}: guides and case studies`)}</title>`,
    `<link>${new URL('/', base).href}</link>`,
    `<atom:link href="${new URL('/rss.xml', base).href}" rel="self" type="application/rss+xml" />`,
    '<description>Engineering guides and case studies from WhiteHat Design Studio: hardware, software, AI and growth, designed as one system.</description>',
    '<language>en-gb</language>',
    ...items.map((i) =>
      [
        '<item>',
        `<title>${escape(i.title)}</title>`,
        `<link>${new URL(i.path, base).href}</link>`,
        `<guid isPermaLink="true">${new URL(i.path, base).href}</guid>`,
        `<pubDate>${rfc822(i.dates!.published)}</pubDate>`,
        `<category>${i.category}</category>`,
        `<description>${escape(i.text)}</description>`,
        '</item>',
      ].join(''),
    ),
    '</channel>',
    '</rss>',
    '',
  ].join('\n');
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
