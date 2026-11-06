// Content collections. Each folder under content/ is one collection; the
// schemas below say what every file must contain, and the build stops with a
// readable error if something is missing or misspelt.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const input = z.enum(['A', 'B', 'C', 'D']);

/** A sentence a buyer reads as fact. `claim` points at a claim in
 *  content/facts.yaml instead, so it only shows once confirmed. */
const answer = z.union([
  z.object({ text: z.string() }),
  z.object({ claim: z.string() }),
]);

const work = defineCollection({
  loader: glob({ pattern: '*.md', base: './content/work' }),
  schema: z.object({
    /** Page title, in sentence case: "HARP, an assistive humanoid robot". */
    title: z.string(),
    /** Short name used in lists: "HARP". */
    name: z.string(),
    /** case-study: client or studio work in depth. The others are labelled as what they are. */
    kind: z.enum(['case-study', 'prototype', 'research', 'competition']),
    order: z.number(),
    /** One sentence: what it does. Used in lists and the meta description. */
    summary: z.string(),
    sector: z.string(),
    inputs: z.array(input).min(1),
    builtWith: z.array(z.string()).min(1),
    /** Spec plate "Does" row: what it does, in a line. */
    does: z.string(),
    /** Key into `projects` in content/facts.yaml. */
    facts: z.string(),
    /** Ids from the old site, kept as anchors on /work/. */
    anchors: z.array(z.string()).default([]),
    /** Photo ids from src/assets/photos, first is the lead image. `screen`
     *  marks a still of a screen recording, shown whole: it does not drift. */
    photos: z
      .array(z.object({ id: z.string(), alt: z.string(), caption: z.string(), screen: z.boolean().optional() }))
      .default([]),
    /** Clip ids from content/log. */
    clips: z.array(z.string()).default([]),
    /** System diagram id (src/diagrams). Drawn from known facts only. */
    diagram: z.string().optional(),
    /** How it works, as short steps that the diagram also shows. */
    how: z.array(z.object({ title: z.string(), text: z.string() })).default([]),
    /** Things a reader might assume that we do not claim. */
    notClaimed: z.array(z.string()).default([]),
    /** Where each fact on the page comes from. A source without a url is
     *  named but not linked (SKYLOCK: the pages it comes from also show the
     *  automated gun, which the site never shows or links to). */
    sources: z.array(z.object({ label: z.string(), url: z.url().optional() })).min(1),
    seo: z.object({ title: z.string(), description: z.string() }),
  }),
});

const services = defineCollection({
  loader: glob({ pattern: '*.md', base: './content/services' }),
  schema: z.object({
    letter: input,
    name: z.string(),
    /** A few words for the header menu. */
    short: z.string(),
    /** The scene that shows what this looks like (src/components/scenes). */
    demo: z.enum(['hardware', 'software', 'apps', 'ai', 'automations', 'growth']),
    order: z.number(),
    /** The approved service line: "Machines that survive the real world." */
    line: z.string(),
    /** The approved list of what it includes. */
    includes: z.string(),
    /** What happens when this input is 0 (truth table line). */
    without: z.string(),
    intro: z.string(),
    audiences: z.array(z.object({ who: z.string(), fear: z.string(), answer: z.string() })).min(1),
    build: z.array(z.object({ title: z.string(), text: z.string() })).min(3),
    /** Work ids that are evidence for this input. */
    evidence: z.array(z.string()).default([]),
    /** What to say when there is no published evidence yet. */
    evidenceNote: z.string().optional(),
    connections: z
      .array(z.object({ to: input, title: z.string(), text: z.string() }))
      .length(3),
    /** Claim ids from content/facts.yaml. */
    limits: z.array(z.string()).default([]),
    faqs: z.array(z.object({ q: z.string(), a: answer })).min(3),
    measured: z.string().optional(),
    seo: z.object({ title: z.string(), description: z.string() }),
  }),
});

const log = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './content/log' }),
  schema: z.object({
    title: z.string(),
    /** Work id */
    project: z.string(),
    inputs: z.array(input).min(1),
    kind: z.enum(['test', 'demonstration']),
    /** What the clip shows, written so someone who cannot watch it knows what happens. */
    shows: z.string(),
    /** What is being tested or demonstrated, in a line. */
    tested: z.string(),
    /** Seconds, as published. */
    duration: z.number(),
    order: z.number(),
    source: z.url(),
  }),
});

export const collections = { work, services, log };
