// Content collections. Each folder under content/ is one collection; the
// schemas below say what every file must contain, and the build stops with a
// readable error if something is missing or misspelt.
import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

const input = z.enum(['A', 'B', 'C', 'D']);

/** An App Store id, the number in apps.apple.com/.../id<number>. */
const appStoreId = z.string().regex(/^\d+$/);
/** A Google Play package, as in play.google.com/store/apps/details?id=<package>. */
const playPackage = z.string().regex(/^[A-Za-z0-9_.]+$/);
/** A Figma file key, as in figma.com/design/<key>. The file must be open to
 *  anyone with the link: `npm run check:stores` asks Figma. */
const figmaKey = z.string().regex(/^[A-Za-z0-9]{16,}$/);

/** Where an app is live (owner, 17 Nov 2026: "especially the ones live across
 *  the stores"). Only a listing that answers today goes here: `npm run
 *  check:stores` checks every one, and `checked` is the day it last passed. */
const store = z
  .object({
    ios: appStoreId.optional(),
    play: playPackage.optional(),
    /** Runs on iPad too, as its App Store listing says. */
    ipad: z.boolean().default(false),
    /** Who publishes it, as the store names them, when that is a company. A
     *  person's name stays off the page. */
    publisher: z.string().optional(),
    /** The product's own website. A source, not a claim that we built it. */
    site: z.url().optional(),
    checked: z.coerce.date(),
  })
  .refine((s) => s.ios || s.play, 'an app needs a live listing on at least one store');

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
    /** The name inside a sentence, where it differs: "the quality inspection platform". */
    ask: z.string().optional(),
    /** case-study: client or studio work in depth. The others are labelled as
     *  what they are. app: a phone app live in the stores, with its `store`. */
    kind: z.enum(['case-study', 'prototype', 'research', 'competition', 'app']),
    /** An app's live store listings. Required for kind app, and only for it. */
    store: store.optional(),
    /** The app's design files in Figma (owner, 17 Nov 2026: "all the apps were
     *  designed by us"), linked from the page. `label` says what each holds
     *  when there is more than one. `screens` are frames from the file, saved
     *  whole as they are drawn there (media-src/design, ids as for photos),
     *  shown under "From the design file". */
    design: z
      .array(
        z.object({
          file: figmaKey,
          label: z.string().optional(),
          screens: z.array(z.object({ id: z.string(), alt: z.string(), caption: z.string() })).default([]),
        }),
      )
      .default([]),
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
    /** Questions a reader or an assistant asks about this project, each answered
     *  from what the page already says. */
    questions: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    /** Where each fact on the page comes from. A source without a url is
     *  named but not linked (SKYLOCK: the pages it comes from also show the
     *  automated gun, which the site never shows or links to). */
    sources: z.array(z.object({ label: z.string(), url: z.url().optional() })).min(1),
    seo: z.object({ title: z.string(), description: z.string() }),
  }).refine((w) => (w.kind === 'app') === Boolean(w.store), {
    message: 'an app needs its store listings, and only an app has them',
    path: ['store'],
  }),
});

/** Live apps we built that have no case study of their own, listed on
 *  /work/apps/ with their store link. Like an app's case study, an entry stays
 *  only while its listing answers (`npm run check:stores`). */
const apps = defineCollection({
  loader: file('content/apps.yaml'),
  schema: z
    .object({
      name: z.string(),
      order: z.number(),
      sector: z.string(),
      /** What it does, in a sentence. */
      what: z.string(),
      ios: appStoreId.optional(),
      play: playPackage.optional(),
      /** A web app's address. */
      web: z.url().optional(),
      /** Its design file in Figma. */
      design: figmaKey.optional(),
      checked: z.coerce.date(),
    })
    .refine((a) => a.ios || a.play || a.web, 'an app needs a live listing or address'),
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
    /** Where the clip was first published. A recording the owner supplied
     *  directly, never published before, has none. */
    source: z.url().optional(),
  }),
});

/** A guide answers one question a buyer really asks, from work we have done.
 *  Not a blog: each one exists because a search or an assistant needs the answer,
 *  and it says which project the answer came from. A guide whose answer comes
 *  from public records instead, such as checking a supplier, has no work, no
 *  practices and no inputs, and says where its answer comes from in `basis`. */
const guides = defineCollection({
  loader: glob({ pattern: '*.md', base: './content/guides' }),
  schema: z.object({
    /** The page's h1, usually the question itself. */
    title: z.string(),
    /** A few words for lists. */
    name: z.string(),
    order: z.number(),
    /** The answer in two or three sentences. It opens the page. */
    answer: z.string(),
    inputs: z.array(input).default([]),
    /** Service ids this guide supports. */
    services: z.array(z.string()).default([]),
    /** Where the answer comes from, in a sentence, when it is not our work. */
    basis: z.string().optional(),
    /** Pages on this site the reader needs next, shown beside the answer. */
    pages: z.array(z.object({ path: z.string().startsWith('/'), label: z.string(), line: z.string() })).default([]),
    /** Work ids the answer draws on. */
    work: z.array(z.string()).default([]),
    /** A photograph from that work, shown whole. */
    photo: z.object({ id: z.string(), alt: z.string(), caption: z.string() }).optional(),
    /** A system diagram (src/diagrams), where one explains the answer. */
    diagram: z.string().optional(),
    /** A clip from the log. */
    clip: z.string().optional(),
    /** Name of an engineer in content/facts.yaml who wrote it. Without one, the
     *  studio is the author. */
    author: z.string().optional(),
    /** A fact from content/facts.yaml this guide needs, such as
     *  company.legalName. Until it is filled in, the guide stays off the site. */
    requires: z.string().optional(),
    faqs: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    /** Where its facts come from. */
    sources: z.array(z.object({ label: z.string(), url: z.url() })).min(1),
    seo: z.object({ title: z.string(), description: z.string() }),
  }),
});

/** Growth work: the growth team's portfolio, one file per service, each piece
 *  a file shared on Google Drive (owner, 12 Nov 2026). A result is quoted as its
 *  file states it, with its period and its spend, and only when the file's own
 *  figures agree with each other. `credit` names another agency the file
 *  carries, in its own words. A service with no pieces does not render. */
const growth = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './content/growth' }),
  schema: z.object({
    name: z.string(),
    order: z.number(),
    /** What the service is, in a sentence. */
    line: z.string(),
    /** What the files in this section hold, in a sentence. */
    files: z.string(),
    /** The shared folder with every file, once anyone with the link can open it. */
    folder: z.url().optional(),
    pieces: z
      .array(
        z.object({
          /** Its anchor on /work/growth/, and its page image in src/assets/growth. */
          id: z.string().regex(/^[a-z0-9-]+$/),
          /** The client or the sector, as the file names it. */
          name: z.string(),
          /** Where it ran and for what: "Facebook and Instagram ads, South Africa". */
          kind: z.string(),
          /** What the file holds, when the section line does not say enough. */
          what: z.string().optional(),
          /** The result as the file states it, with its period and its spend. */
          result: z.string().optional(),
          /** Another agency's name the file carries: "A Globital case study". */
          credit: z.string().optional(),
          /** The file, shared on Google Drive. */
          file: z.url(),
          /** "PDF, 1 page". */
          format: z.string(),
          /** Page one is shown as a picture (tools/growth-media.mjs). A slide deck
           *  or a spreadsheet, whose first page says nothing, is listed instead. */
          page: z.boolean().default(true),
          /** A keyword sheet's busiest keywords, as the file lists them. */
          keywords: z.array(z.object({ keyword: z.string(), searches: z.number() })).optional(),
        }),
      )
      .default([]),
  }),
});

export const collections = { work, apps, services, log, guides, growth };
