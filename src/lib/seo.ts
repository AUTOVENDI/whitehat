// JSON-LD. Only known facts go in: legalName, address and sameAs appear once
// content/facts.yaml has them.
import { facts, known } from './facts';
import { SITE_NAME, TAGLINE } from './site';

export interface Crumb {
  name: string;
  path: string;
}

const ORG_DESCRIPTION =
  'WhiteHat Design Studio is an engineering design studio with offices in Pakistan and the United Kingdom. We design and build hardware, software and AI systems and take them to market with digital marketing, so one accountable team owns the result from circuit board to customer.';

// The name collides with other companies (brand book, Research). Say plainly which one this is.
const DISAMBIGUATION =
  'An engineering design studio for hardware, software, AI and growth, with offices in Pakistan and the United Kingdom. Not WhiteHat Security, WhiteHat Engineering, White Hat Works, White-Hat or the UK apprenticeship provider formerly called WhiteHat, now Multiverse.';

export function orgId(site: URL) {
  return new URL('/#organization', site).href;
}

export function organizationLd(site: URL) {
  const c = facts.company;
  const sameAs = Object.values(facts.profiles).filter(known);
  const contactPoint = facts.offices.map((o) => ({
    '@type': 'ContactPoint',
    contactType: 'sales',
    email: o.email,
    telephone: o.phone,
    availableLanguage: ['en'],
  }));
  const location = facts.offices.map((o) => ({
    '@type': 'Place',
    name: `${SITE_NAME}, ${o.country}`,
    address: {
      '@type': 'PostalAddress',
      addressCountry: o.id === 'uk' ? 'GB' : 'PK',
      ...(known(o.city) ? { addressLocality: o.city } : {}),
      ...(known(o.address) ? { streetAddress: o.address } : {}),
    },
  }));
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': orgId(site),
    name: SITE_NAME,
    alternateName: 'WhiteHat',
    ...(known(c.legalName) ? { legalName: c.legalName } : {}),
    url: new URL('/', site).href,
    logo: new URL('/android-512.png', site).href,
    image: new URL('/og/home.png', site).href,
    slogan: TAGLINE,
    description: ORG_DESCRIPTION,
    disambiguatingDescription: DISAMBIGUATION,
    knowsAbout: [
      'Robotics',
      'Embedded systems',
      'STM32',
      'ESP32',
      'Motor control',
      'Internet of things',
      'Mechanical design',
      'Web applications',
      'Android applications',
      'Dashboards',
      'Workflow automation',
      'Computer vision',
      'Object detection and tracking',
      'Edge AI',
      'Language models',
      'Search engine optimisation',
      'Digital marketing',
    ],
    ...(known(c.companyNumber) ? { identifier: { '@type': 'PropertyValue', propertyID: 'Companies House', value: c.companyNumber } } : {}),
    ...(known(c.vatNumber) ? { vatID: c.vatNumber } : {}),
    email: facts.offices[1].email,
    telephone: facts.offices[0].phone,
    contactPoint,
    location,
    ...(sameAs.length ? { sameAs } : {}),
  };
}

export function websiteLd(site: URL) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': new URL('/#website', site).href,
    name: SITE_NAME,
    url: new URL('/', site).href,
    inLanguage: 'en-GB',
    publisher: { '@id': orgId(site) },
  };
}

export function breadcrumbLd(site: URL, crumbs: Crumb[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: new URL(c.path, site).href,
    })),
  };
}

export function serviceLd(site: URL, opts: { name: string; description: string; path: string; serviceType: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: opts.name,
    serviceType: opts.serviceType,
    description: opts.description,
    url: new URL(opts.path, site).href,
    provider: { '@id': orgId(site) },
  };
}

export function caseStudyLd(site: URL, opts: { name: string; description: string; path: string; keywords: string[]; image?: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: opts.name,
    headline: opts.name,
    description: opts.description,
    url: new URL(opts.path, site).href,
    creator: { '@id': orgId(site) },
    publisher: { '@id': orgId(site) },
    keywords: opts.keywords.join(', '),
    inLanguage: 'en-GB',
    ...(opts.image ? { image: new URL(opts.image, site).href } : {}),
  };
}

export function faqLd(items: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((i) => ({
      '@type': 'Question',
      name: i.q,
      acceptedAnswer: { '@type': 'Answer', text: i.a },
    })),
  };
}
