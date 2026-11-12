// Collections, sorted and joined with the facts file.
import { getCollection, type CollectionEntry } from 'astro:content';
import { facts, known, projectFacts, reviewMode } from './facts';

export type Work = CollectionEntry<'work'>;
export type Service = CollectionEntry<'services'>;
export type LogClip = CollectionEntry<'log'>;
export type Guide = CollectionEntry<'guides'>;
export type GrowthService = CollectionEntry<'growth'>;
export type GrowthPiece = GrowthService['data']['pieces'][number];

export const KIND_LABEL: Record<Work['data']['kind'], string> = {
  'case-study': 'Case study',
  prototype: 'Prototype',
  research: 'Research prototype',
  competition: 'Competition robot',
};

/** What a project is, for lists: "Case study, manufacturing". */
export const kindLine = (w: Work) =>
  w.data.kind === 'competition' ? KIND_LABEL[w.data.kind] : `${KIND_LABEL[w.data.kind]}, ${w.data.sector.toLowerCase()}`;

export async function allWork() {
  return (await getCollection('work')).sort((a, b) => a.data.order - b.data.order);
}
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

/** Spec plate rows for a project: sector, inputs, built with, does, result. */
export function specRows(w: Work) {
  const f = workFacts(w);
  return [
    { label: 'Type', value: KIND_LABEL[w.data.kind] },
    { label: 'Built by', value: 'WhiteHat Design Studio' },
    { label: 'Sector', value: w.data.sector },
    { label: 'Inputs', value: inputsText(w.data.inputs) },
    { label: 'Built with', value: sentence(w.data.builtWith.join(', ')) },
    { label: 'Computing', value: f.computing },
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
