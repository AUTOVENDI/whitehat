// Collections, sorted and joined with the facts file.
import { getCollection, type CollectionEntry } from 'astro:content';
import { facts, known, projectFacts, reviewMode } from './facts';

export type Work = CollectionEntry<'work'>;
export type Service = CollectionEntry<'services'>;
export type LogClip = CollectionEntry<'log'>;
export type Guide = CollectionEntry<'guides'>;
export type GrowthService = CollectionEntry<'growth'>;
export type GrowthPiece = GrowthService['data']['pieces'][number];
export type ListedApp = CollectionEntry<'apps'>;

export const KIND_LABEL: Record<Work['data']['kind'], string> = {
  'case-study': 'Case study',
  prototype: 'Prototype',
  research: 'Research prototype',
  competition: 'Competition robot',
  app: 'Phone app',
};

/** What a project is, for lists: "Case study, manufacturing". */
export const kindLine = (w: Work) =>
  w.data.kind === 'competition' ? KIND_LABEL[w.data.kind] : `${KIND_LABEL[w.data.kind]}, ${w.data.sector.toLowerCase()}`;

/** Every case study, machines and apps alike: the pages under /work/. */
export async function allWork() {
  return (await getCollection('work')).sort((a, b) => a.data.order - b.data.order);
}
export const isApp = (w: Work) => w.data.kind === 'app';
/** The machines and systems: the work grid, the input filter's first list. */
export async function allProjects() {
  return (await allWork()).filter((w) => !isApp(w));
}
/** Apps live in the stores, each with a case study (owner, 17 Nov 2026). */
export async function allApps() {
  return (await allWork()).filter(isApp);
}
/** Live apps listed on /work/apps/ without a case study of their own. */
export async function allListedApps() {
  return (await getCollection('apps')).sort((a, b) => a.data.order - b.data.order);
}

export interface StoreLink {
  store: 'App Store' | 'Google Play' | 'Web' | 'Figma';
  url: string;
  /** What a design file holds, when an app has more than one. */
  label?: string;
}
export const figmaUrl = (key: string) => `https://www.figma.com/design/${key}`;
/** An app's design files, as links (owner, 17 Nov 2026: "all the apps were
 *  designed by us"). */
export function designLinks(files: { file: string; label?: string }[]): StoreLink[] {
  return files.map((f) => ({ store: 'Figma' as const, url: figmaUrl(f.file), label: f.label }));
}
/** A listing's address. Apple's form without a country sends each visitor to
 *  their own storefront. */
export const appStoreUrl = (id: string) => `https://apps.apple.com/app/id${id}`;
export const playUrl = (pkg: string) => `https://play.google.com/store/apps/details?id=${pkg}`;
export function storeLinks(s: { ios?: string; play?: string; web?: string }): StoreLink[] {
  return [
    ...(s.ios ? [{ store: 'App Store' as const, url: appStoreUrl(s.ios) }] : []),
    ...(s.play ? [{ store: 'Google Play' as const, url: playUrl(s.play) }] : []),
    ...(s.web ? [{ store: 'Web' as const, url: s.web }] : []),
  ];
}
/** "iPhone, iPad and Android". */
export function platforms(s: { ios?: string; play?: string; ipad?: boolean }) {
  const p = [...(s.ios ? ['iPhone'] : []), ...(s.ios && s.ipad ? ['iPad'] : []), ...(s.play ? ['Android'] : [])];
  return p.length > 1 ? `${p.slice(0, -1).join(', ')} and ${p[p.length - 1]}` : p[0];
}
/** "the App Store and Google Play". */
export function storesText(s: { ios?: string; play?: string }) {
  return s.ios && s.play ? 'the App Store and Google Play' : s.ios ? 'the App Store' : 'Google Play';
}
/** 17 November 2026. */
export const dayText = (d: Date) => d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
export async function allServices() {
  return (await getCollection('services')).sort((a, b) => a.data.order - b.data.order);
}
/** Guides that may show. One that names a fact in `requires` stays off the site
 *  until content/facts.yaml has it: see the guide on checking a company, which
 *  a studio should only publish once it passes its own test. */
export async function allGuides() {
  const present = (at: string) => {
    let v: unknown = facts;
    for (const key of at.split('.')) v = (v as Record<string, unknown> | null)?.[key];
    return known(v as string | null);
  };
  return (await getCollection('guides')).filter((g) => !g.data.requires || present(g.data.requires)).sort((a, b) => a.data.order - b.data.order);
}
export async function allLog() {
  return (await getCollection('log')).sort((a, b) => a.data.order - b.data.order);
}
/** Growth work by service, in order. A service with no pieces yet (its files
 *  not shared) is left out, so its section, its tile and its count never show. */
export async function allGrowth() {
  return (await getCollection('growth')).filter((g) => g.data.pieces.length > 0).sort((a, b) => a.data.order - b.data.order);
}
/** How many pieces of growth work are published. */
export const growthCount = (services: GrowthService[]) => services.reduce((n, s) => n + s.data.pieces.length, 0);

/** Facts for a project that render only when known. */
export function workFacts(w: Work) {
  const f = projectFacts(w.data.facts);
  const str = (k: string) => (known(f[k] as string | null) ? String(f[k]) : null);
  return {
    result: str('result'),
    tested: str('tested'),
    year: str('year'),
    client: str('client') ?? str('clientName'),
    acronym: str('acronym'),
    computing: str('computing'),
    // What an app is built with (frameworks, back end), once the owner says.
    stack: str('stack'),
    papers: (Array.isArray(f.papers) ? f.papers : []) as { title: string; authors?: string; url?: string }[],
    // Awards and papers name who did the work, so they wait for attribution.
    recognition: (f.attributionConfirmed === true || reviewMode) && Array.isArray(f.recognition) ? (f.recognition as string[]) : [],
    recognitionUnconfirmed: f.attributionConfirmed !== true,
  };
}

function sentence(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

/** True once any project has a published test record. */
export async function anyTested() {
  return (await allWork()).some((w) => workFacts(w).tested);
}

export function inputsText(inputs: string[]) {
  const names: Record<string, string> = { A: 'A hardware', B: 'B software', C: 'C AI', D: 'D growth' };
  return inputs.map((i) => names[i]).join(', ');
}

/** Spec plate rows for a project: sector, inputs, built with, does, result.
 *  An app adds where it runs, who publishes it and where it is live. */
export function specRows(w: Work) {
  const f = workFacts(w);
  const s = w.data.store;
  return [
    { label: 'Type', value: KIND_LABEL[w.data.kind] },
    // Every app was designed by us as well (owner, 17 Nov 2026).
    { label: w.data.kind === 'app' ? 'Designed and built by' : 'Built by', value: 'WhiteHat Design Studio' },
    { label: 'Sector', value: w.data.sector },
    { label: 'Inputs', value: inputsText(w.data.inputs) },
    { label: 'Built with', value: sentence(w.data.builtWith.join(', ')) },
    { label: 'Stack', value: f.stack },
    { label: 'Computing', value: f.computing },
    { label: 'Runs on', value: s ? platforms(s) : null },
    { label: 'Published by', value: s?.publisher ?? null },
    { label: 'Live on', value: s ? `${sentence(storesText(s))}, checked ${dayText(s.checked)}` : null },
    { label: 'Does', value: w.data.does },
    { label: 'Year', value: f.year },
    { label: 'Result', value: f.result },
  ];
}

export function logFacts(id: string) {
  const l = facts.log[id];
  return {
    date: l && known(l.date) ? (l.date instanceof Date ? l.date.toISOString().slice(0, 10) : String(l.date)) : null,
    conditions: l && known(l.conditions) ? l.conditions : null,
    result: l?.result ?? null,
  };
}

export { reviewMode };
