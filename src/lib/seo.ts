// Structured data. Each page carries one graph, and every node in it has a
// stable @id, so anything reading one page can tell who made it, what it is
// about and how it joins the rest of the site (docs/SEO.md).
//
// Only known facts go in, and only what the page shows: Google asks that
// structured data matches the visible text, and tools/check-seo.mjs fails a
// build where it does not. The legal name, address, people and profiles appear
// once content/facts.yaml has them.
import { basedIn, facts, known } from './facts';
import { FOOTER_GROUPS, SITE_NAME, TAGLINE } from './site';
import type { PageDates } from './dates';

export interface Crumb {
  name: string;
  path: string;
}

type Node = Record<string, unknown>;

/** What the name refers to. Every other description of the studio on the web
 *  should say the same (docs/SEO.md, the words to use everywhere). */
export const ORG_DESCRIPTION = `WhiteHat Design Studio is an engineering design studio based in ${basedIn()}. We design and build hardware, software and AI systems and take them to market with digital marketing, so one accountable team owns the result from circuit board to customer.`;

// The name collides with other companies (brand book, Research). Name
// categories, not companies (docs/research/03, section 5.6).
export const DISAMBIGUATION = `An engineering design studio for hardware, software, AI and growth, based in ${basedIn()}. Not a cybersecurity firm, a training provider, a graphic design agency or a games studio, and not connected to similarly named marketing agencies.`;

// Each topic is one the published work shows, linked to the thing it means, so
// a reader of the graph knows which sense of the word we mean.
const TOPICS: [name: string, wikipedia: string][] = [
  ['Robotics', 'Robotics'],
  ['Embedded systems', 'Embedded_system'],
  ['Firmware', 'Firmware'],
  ['STM32 microcontrollers', 'STM32'],
  ['ESP32 microcontrollers', 'ESP32'],
  ['Printed circuit board design', 'Printed_circuit_board'],
  ['Motor control', 'Motor_control'],
  ['Internet of things', 'Internet_of_things'],
  ['Simultaneous localisation and mapping', 'Simultaneous_localization_and_mapping'],
  ['Computer vision', 'Computer_vision'],
  ['Object detection', 'Object_detection'],
  ['Edge computing', 'Edge_computing'],
  ['Large language models', 'Large_language_model'],
  ['Web applications', 'Web_application'],
  ['Mobile app development', 'Mobile_app_development'],
  ['Business process automation', 'Business_process_automation'],
  ['Search engine optimisation', 'Search_engine_optimization'],
  ['Digital marketing', 'Digital_marketing'],
];

const abs = (site: URL, path: string) => new URL(path, site).href;
const LANG = 'en-GB';

export const orgId = (site: URL) => abs(site, '/#organization');
const websiteId = (site: URL) => abs(site, '/#website');
const logoId = (site: URL) => abs(site, '/#logo');
export const pageId = (site: URL, path: string) => `${abs(site, path)}#webpage`;
export const serviceId = (site: URL, path: string) => `${abs(site, path)}#service`;
export const faqId = (site: URL, path: string) => `${abs(site, path)}#faq`;
export const videoId = (site: URL, clip: string) => `${abs(site, '/log/')}#video-${clip}`;
const breadcrumbId = (site: URL, path: string) => `${abs(site, path)}#breadcrumb`;

/** Engineers named on the site, with their agreement. */
function personNodes() {
  return facts.people
    .filter((p) => p.permission)
    .map((p) => ({
      '@type': 'Person',
      name: p.name,
      jobTitle: p.role,
      ...(known(p.bio) ? { description: p.bio } : {}),
      ...(known(p.linkedin) ? { sameAs: [p.linkedin] } : {}),
    }));
}

export function organizationNode(site: URL): Node {
  const c = facts.company;
  const o = facts.offices[0];
  const sameAs = Object.values(facts.profiles).filter(known);
  const address = {
    '@type': 'PostalAddress',
    addressCountry: 'PK',
    ...(known(o.city) ? { addressLocality: o.city } : {}),
    ...(known(o.address) ? { streetAddress: o.address } : {}),
  };
  const practices = (FOOTER_GROUPS[0].items as readonly { label: string; href: string }[]).filter((i) => i.href !== '/services/');
  const people = personNodes();
  return {
    // A local business needs a street address. Until there is one, Organization.
    '@type': known(o.address) ? ['Organization', 'ProfessionalService'] : 'Organization',
    '@id': orgId(site),
    name: SITE_NAME,
    alternateName: 'WhiteHat',
    ...(known(c.legalName) ? { legalName: c.legalName } : {}),
    url: abs(site, '/'),
    logo: { '@type': 'ImageObject', '@id': logoId(site), url: abs(site, '/android-512.png'), contentUrl: abs(site, '/android-512.png'), width: 512, height: 512, caption: SITE_NAME },
    image: abs(site, '/og/home.png'),
    slogan: TAGLINE,
    description: ORG_DESCRIPTION,
    disambiguatingDescription: DISAMBIGUATION,
    knowsAbout: TOPICS.map(([name, page]) => ({ '@type': 'Thing', name, sameAs: `https://en.wikipedia.org/wiki/${page}` })),
    ...(known(c.registration) ? { identifier: c.registration } : {}),
    ...(known(facts.procurement.pakistanNTN) ? { taxID: facts.procurement.pakistanNTN } : {}),
    email: o.email,
    telephone: o.phone,
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'sales',
        email: o.email,
        telephone: o.phone,
        availableLanguage: ['en'],
        ...(known(o.hours) ? { hoursAvailable: o.hours } : {}),
      },
    ],
    address,
    location: { '@type': 'Place', name: `${SITE_NAME}, ${basedIn()}`, address },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Services',
      itemListElement: practices.map((s) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: s.label, url: abs(site, s.href) },
      })),
    },
    ...(people.length ? { member: people } : {}),
    ...(sameAs.length ? { sameAs } : {}),
  };
}

export function websiteNode(site: URL): Node {
  return {
    '@type': 'WebSite',
    '@id': websiteId(site),
    name: SITE_NAME,
    url: abs(site, '/'),
    description: 'Hardware, software, AI and growth, designed as one system.',
    inLanguage: LANG,
    publisher: { '@id': orgId(site) },
  };
}

export type PageType = 'WebPage' | 'AboutPage' | 'ContactPage' | 'CollectionPage';

export function webPageNode(
  site: URL,
  opts: { path: string; title: string; description: string; type?: PageType; dates?: PageDates; image?: string; crumbs?: boolean; mainEntity?: string },
): Node {
  const { path, title, description, type = 'WebPage', dates, image, crumbs, mainEntity } = opts;
  return {
    '@type': type,
    '@id': pageId(site, path),
    url: abs(site, path),
    name: title,
    description,
    inLanguage: LANG,
    isPartOf: { '@id': websiteId(site) },
    publisher: { '@id': orgId(site) },
    ...(image ? { primaryImageOfPage: { '@type': 'ImageObject', url: image } } : {}),
    ...(dates ? { datePublished: dates.published, dateModified: dates.modified } : {}),
    ...(crumbs ? { breadcrumb: { '@id': breadcrumbId(site, path) } } : {}),
    ...(mainEntity ? { mainEntity: { '@id': mainEntity } } : {}),
  };
}

export function breadcrumbNode(site: URL, path: string, crumbs: Crumb[]): Node {
  return {
    '@type': 'BreadcrumbList',
    '@id': breadcrumbId(site, path),
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: abs(site, c.path),
    })),
  };
}

export function serviceNode(
  site: URL,
  opts: {
    path: string;
    name: string;
    practice: string;
    description: string;
    audiences: string[];
    offers: { name: string; description: string }[];
  },
): Node {
  return {
    '@type': 'Service',
    '@id': serviceId(site, opts.path),
    name: opts.name,
    alternateName: opts.practice,
    serviceType: opts.name,
    description: opts.description,
    url: abs(site, opts.path),
    mainEntityOfPage: { '@id': pageId(site, opts.path) },
    provider: { '@id': orgId(site) },
    audience: opts.audiences.map((audienceType) => ({ '@type': 'BusinessAudience', audienceType })),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: `What we build: ${opts.practice}`,
      itemListElement: opts.offers.map((o) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: o.name, description: o.description } })),
    },
  };
}

/** A case study or a guide: a written account, by us, of something specific. */
export function articleNode(
  site: URL,
  opts: {
    path: string;
    headline: string;
    description: string;
    dates: PageDates;
    images: string[];
    keywords?: string[];
    section: string;
    about?: Node;
    author?: { name: string; role?: string } | null;
    award?: string[];
    video?: string[];
  },
): Node {
  const { path, headline, description, dates, images, keywords, section, about, author, award, video } = opts;
  return {
    '@type': 'Article',
    '@id': `${abs(site, path)}#article`,
    headline,
    description,
    url: abs(site, path),
    mainEntityOfPage: { '@id': pageId(site, path) },
    image: images.map((i) => abs(site, i)),
    datePublished: dates.published,
    dateModified: dates.modified,
    author: author ? { '@type': 'Person', name: author.name, ...(author.role ? { jobTitle: author.role } : {}) } : { '@id': orgId(site) },
    publisher: { '@id': orgId(site) },
    inLanguage: LANG,
    articleSection: section,
    ...(keywords?.length ? { keywords: keywords.join(', ') } : {}),
    ...(about ? { about } : {}),
    ...(award?.length ? { award } : {}),
    ...(video?.length ? { video: video.map((id) => ({ '@id': videoId(site, id) })) } : {}),
  };
}

export function videoNode(site: URL, opts: { id: string; title: string; shows: string; duration: number; poster: string; uploaded: string; src: string }): Node {
  return {
    '@type': 'VideoObject',
    '@id': videoId(site, opts.id),
    name: opts.title,
    description: opts.shows,
    thumbnailUrl: [abs(site, opts.poster)],
    uploadDate: opts.uploaded,
    contentUrl: abs(site, opts.src),
    duration: `PT${opts.duration}S`,
    creator: { '@id': orgId(site) },
    publisher: { '@id': orgId(site) },
  };
}

export function faqNode(site: URL, path: string, items: { q: string; a: string }[]): Node {
  return {
    '@type': 'FAQPage',
    '@id': faqId(site, path),
    url: abs(site, path),
    mainEntity: items.map((i) => ({
      '@type': 'Question',
      name: i.q,
      acceptedAnswer: { '@type': 'Answer', text: i.a },
    })),
  };
}

export function itemListNode(site: URL, path: string, name: string, items: { name: string; path: string; description?: string }[]): Node {
  return {
    '@type': 'ItemList',
    '@id': `${abs(site, path)}#list`,
    name,
    numberOfItems: items.length,
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      url: abs(site, it.path),
      ...(it.description ? { description: it.description } : {}),
    })),
  };
}

export function howToNode(site: URL, path: string, name: string, description: string, steps: { title: string; text: string }[]): Node {
  return {
    '@type': 'HowTo',
    '@id': `${abs(site, path)}#howto`,
    name,
    description,
    step: steps.map((s, i) => ({
      '@type': 'HowToStep',
      position: i + 1,
      name: s.title,
      text: s.text,
      url: `${abs(site, path)}#step-${i + 1}`,
    })),
  };
}

/** Everything goes out as one block, safe inside a script element. */
export function serialiseGraph(nodes: Node[]) {
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': nodes }).replace(/</g, '\\u003c');
}
