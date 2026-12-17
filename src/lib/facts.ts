// Loads content/facts.yaml, the one file of facts only WhiteHat can supply.
// A null fact means "not known yet": the row or section that needs it does not
// render. Claims render only once confirmed, except in a review build, where
// they show with a "To confirm" mark.
import fs from 'node:fs';
import path from 'node:path';
import { parse } from 'yaml';
import { z } from 'astro/zod';

const text = z.string().min(1).nullable();
const confirmable = z.object({ text: z.string(), confirmed: z.boolean() });

const schema = z.object({
  company: z.object({
    tradingName: z.string(),
    legalName: text,
    registration: text,
  }),
  domains: z.object({
    web: z.url(),
    owned: z.array(z.string()),
  }),
  offices: z.array(
    z.object({
      id: z.string(),
      country: z.string(),
      city: text,
      address: text,
      email: z.email(),
      phone: z.string(),
      whatsapp: z.string(),
      hours: text,
    }),
  ),
  procurement: z.object({
    pakistanNTN: text,
    ePADS: text,
    pec: text,
    certifications: z.array(z.object({ name: z.string(), issuer: z.string(), number: z.string() })),
    insurance: text,
    workingHours: text,
  }),
  legal: z.object({ processors: text, governingLaw: text }),
  profiles: z.object({ linkedin: text, instagram: text, facebook: text, clutch: text, github: text, youtube: text }),
  search: z.object({ googleVerification: text, bingVerification: text, indexNowKey: z.string().min(8) }),
  forms: z.object({ web3formsKey: z.string().min(1) }),
  analytics: z.object({ umamiWebsiteId: z.uuid().nullable(), region: text }),
  securityContact: text,
  commitments: z.record(z.string(), confirmable.extend({ title: z.string() })),
  claims: z.record(z.string(), confirmable),
  people: z.array(
    z.object({
      name: z.string(),
      role: z.string(),
      inputs: z.array(z.enum(['A', 'B', 'C', 'D'])).default([]),
      bio: text.optional(),
      photo: text.optional(),
      linkedin: text.optional(),
      permission: z.boolean(),
    }),
  ),
  quotes: z.array(
    z.object({
      text: z.string(),
      name: z.string(),
      role: z.string(),
      company: z.string(),
      country: z.string(),
      project: z.string().optional(),
      date: z.union([z.string(), z.date()]).optional(),
      permission: z.boolean(),
    }),
  ),
  projects: z.record(z.string(), z.record(z.string(), z.unknown())),
  log: z.record(
    z.string(),
    z.object({
      date: z.union([z.string(), z.date()]).nullable(),
      conditions: text,
      result: z.enum(['pass', 'fault']).nullable(),
    }),
  ),
  media: z.object({ shotListDone: z.boolean(), clipCaptions: z.boolean() }),
  permissions: z.record(
    z.string(),
    z.object({
      people: z.union([z.boolean(), z.literal('none')]),
      place: z.union([z.boolean(), z.literal('none')]).nullable(),
      photographer: z.union([z.boolean(), z.literal('own')]).nullable().optional(),
    }),
  ),
  growthResults: z.array(
    z.object({
      client: z.string(),
      what: z.string(),
      result: z.string(),
      period: z.string(),
      permission: z.boolean(),
    }),
  ),
});

export type Facts = z.infer<typeof schema>;

const file = path.resolve(process.cwd(), 'content/facts.yaml');
const data = parse(fs.readFileSync(file, 'utf8'));

/** Square-bracket placeholders must never reach a build. */
function findPlaceholders(value: unknown, at: string, found: string[]) {
  if (typeof value === 'string') {
    if (/\[[^\]]+\]/.test(value)) found.push(`${at}: ${value}`);
  } else if (Array.isArray(value)) {
    value.forEach((v, i) => findPlaceholders(v, `${at}[${i}]`, found));
  } else if (value && typeof value === 'object') {
    for (const [k, v] of Object.entries(value)) findPlaceholders(v, at ? `${at}.${k}` : k, found);
  }
}
const placeholders: string[] = [];
findPlaceholders(data, '', placeholders);
if (placeholders.length) {
  throw new Error(
    `content/facts.yaml contains square-bracket placeholders. Use null for a fact that is not known yet.\n${placeholders.join('\n')}`,
  );
}
export const facts: Facts = schema.parse(data);

/** Review builds show unconfirmed claims, marked "To confirm". */
export const reviewMode = import.meta.env.PUBLIC_REVIEW === '1' || import.meta.env.DEV === true;

/** True when a value is known. */
export function known<T>(value: T | null | undefined | ''): value is T {
  return value !== null && value !== undefined && value !== '';
}

export interface Shown {
  text: string;
  title?: string;
  /** Shown only because this is a review build. */
  unconfirmed: boolean;
}

/** A claim, if it may be shown. */
export function claim(id: string): Shown | null {
  const c = facts.claims[id];
  if (!c) throw new Error(`Unknown claim "${id}" in content/facts.yaml`);
  if (c.confirmed) return { text: c.text, unconfirmed: false };
  return reviewMode ? { text: c.text, unconfirmed: true } : null;
}

/** A commitment, if it may be shown. */
export function commitment(id: string): Shown | null {
  const c = facts.commitments[id];
  if (!c) throw new Error(`Unknown commitment "${id}" in content/facts.yaml`);
  if (c.confirmed) return { text: c.text, title: c.title, unconfirmed: false };
  return reviewMode ? { text: c.text, title: c.title, unconfirmed: true } : null;
}

export function commitments(): Shown[] {
  return Object.keys(facts.commitments)
    .map((id) => commitment(id))
    .filter((c): c is Shown => c !== null);
}

/** The one office on the site: the UK entity is off it for now (owner, 6 Nov 2026). */
export function office() {
  const o = facts.offices[0];
  if (!o) throw new Error('No office in content/facts.yaml');
  return o;
}

/** Where the studio is, as the site says it: the city and the country once
 *  the city is known, the country alone until then. */
export function basedIn() {
  const o = office();
  return known(o.city) ? `${o.city}, ${o.country}` : o.country;
}

/** A WhatsApp chat with the studio, with the first line already typed. */
/** The WhatsApp number as digits, for a wa.me link. */
export const whatsappNumber = () => office().whatsapp.replace(/\D/g, '');

export function whatsappHref() {
  const text = 'Hello WhiteHat Design Studio, I would like to talk to an engineer about my project.';
  return `https://wa.me/${whatsappNumber()}?text=${encodeURIComponent(text)}`;
}

/** Social profiles that are filled in, for the footer. */
export function socialProfiles() {
  const p = facts.profiles;
  return [
    { label: 'LinkedIn', href: p.linkedin },
    { label: 'Instagram', href: p.instagram },
    { label: 'Facebook', href: p.facebook },
    { label: 'YouTube', href: p.youtube },
    { label: 'GitHub', href: p.github },
    { label: 'Clutch', href: p.clutch },
  ].filter((x): x is { label: string; href: string } => known(x.href));
}

export function projectFacts(id: string): Record<string, unknown> {
  return facts.projects[id] ?? {};
}

/** Clients' own words that may be shown: only with written permission, never
 *  in review builds without it. With a project id, only that project's. */
export function quotes(project?: string) {
  return facts.quotes.filter((q) => q.permission === true && (project === undefined || q.project === project));
}

/** The registered details line, or null until the registered name is known. */
export function legalLine(): string | null {
  const c = facts.company;
  if (!known(c.legalName)) return null;
  return `${c.tradingName} is a trading name of ${c.legalName}${known(c.registration) ? `, registration ${c.registration}` : ''}.`;
}

export function telHref(phone: string) {
  return `tel:${phone.replace(/[^+\d]/g, '')}`;
}
