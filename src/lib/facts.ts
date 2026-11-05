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
    registeredIn: z.enum(['England and Wales', 'Scotland', 'Northern Ireland']).nullable(),
    companyNumber: text,
    registeredOffice: text,
    vatNumber: text,
    pakistanLegalName: text,
    pakistanRegistration: text,
  }),
  domains: z.object({
    web: z.url(),
    owned: z.array(z.string()),
    mainEmailDomain: text,
  }),
  offices: z.array(
    z.object({
      id: z.enum(['uk', 'pk']),
      country: z.string(),
      city: text,
      address: text,
      email: z.email(),
      phone: z.string(),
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
  legal: z.object({ transfers: text, processors: text, governingLaw: text }),
  profiles: z.object({ linkedin: text, clutch: text, github: text }),
  securityContact: text,
  commitments: z.record(z.string(), confirmable.extend({ title: z.string() })),
  claims: z.record(z.string(), confirmable),
  people: z.array(
    z.object({
      name: z.string(),
      role: z.string(),
      inputs: z.array(z.enum(['A', 'B', 'C', 'D'])).default([]),
      bio: z.string(),
      photo: text.optional(),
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
  reviews: z.record(
    z.string(),
    z.object({ reviewed: z.boolean(), by: text, date: z.union([z.string(), z.date()]).nullable() }),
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

export function office(id: 'uk' | 'pk') {
  const o = facts.offices.find((x) => x.id === id);
  if (!o) throw new Error(`Missing office ${id}`);
  return o;
}

export function projectFacts(id: string): Record<string, unknown> {
  return facts.projects[id] ?? {};
}

/** The registered details line, or null until every part is known. */
export function legalLine(): string | null {
  const c = facts.company;
  if (!known(c.legalName) || !known(c.registeredIn) || !known(c.companyNumber) || !known(c.registeredOffice)) return null;
  return `${c.tradingName} is a trading name of ${c.legalName}, registered in ${c.registeredIn}, company number ${c.companyNumber}. Registered office: ${c.registeredOffice}.`;
}

export function telHref(phone: string) {
  return `tel:${phone.replace(/[^+\d]/g, '')}`;
}
