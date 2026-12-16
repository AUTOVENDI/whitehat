# WhiteHat Design Studio website

The website for WhiteHat Design Studio: hardware, software, AI and growth, designed as one system. Static pages built with Astro, plain CSS and small scripts, with no framework and no server.

What a visitor finds: a white site with dark mode, header menus that open on hover with live previews, a hero whose cursor inverts everything under it, six service pages that each show one job running, a code editor whose motor and tracker really run in the browser, search on Ctrl K, and real photographs and clips of real machines.

The brief is `WEBSITE-BRIEF.md`; the short rules are in `CLAUDE.md`. The brand kit in `WhiteHat-brand-kit/` is read-only and never shipped.

## Run it

Node 22.23.4 or later (24 is fine).

```sh
npm install
npm run dev
```

`npm run dev` serves the site at http://localhost:4321.

To see the production build exactly as a static host serves it, with real 404s, the redirects and the security headers:

```sh
npm run build
npm run preview
```

The forms post to Web3Forms from anywhere, so a brief sent from here arrives as a real email.

## Edit the content

Nothing in this list needs a developer.

| To change | Edit |
|---|---|
| Company facts, offices, commitments, claims, people, quotes, results, test log dates, permissions | `content/facts.yaml` |
| A project or case study | `content/work/<name>.md` |
| A service page | `content/services/<name>.md` |
| A test clip in the log | `content/log/<name>.yaml` |
| The email address, phone, WhatsApp number or social links | `content/facts.yaml` |
| What a service page's scene shows | `src/components/scenes/` (one file per practice; the steps are the words under it) |
| The code in the workbench | `src/lib/workbench.ts`. Keep the gains in `motor_control.c` and the matrices in `track.py` the same as `src/scripts/workbench.ts`, which runs them; a test checks. |
| The tools in "What we build with" | `src/lib/tools.ts`. Only tools a published project used, each linked to it. |

### Fill in a fact

Every fact only WhiteHat can supply is in `content/facts.yaml`, with a comment saying what goes there. A fact left as `null` simply does not appear: no blank, no placeholder. Never type square brackets; the build refuses them.

### Confirm a claim

Sentences about how WhiteHat works (the three commitments, "What we do not do", the NDA answer and so on) are in `content/facts.yaml` under `commitments` and `claims`, each with draft wording and `confirmed: false`. Read it, change it until it is true, then set `confirmed: true`. It appears on the next build.

### Add a result or a quote

- A measured result: `projects.<name>.result` in `content/facts.yaml`, with its unit and the condition it was measured in ("212 ms, measured on the bench at 24 V").
- What was tested: `projects.<name>.tested`.
- A quote: add an entry under `quotes` with the person's name, role, company, country and `permission: true` once you hold it in writing.

### Add a case study

Copy `content/work/harp.md` to a new file, change every field, and add its photographs (below). The build tells you if a field is missing or wrong. Add a system diagram in `src/diagrams/index.ts` if there is no photograph, drawn only from facts.

### Add an app

Apps live in the stores are on `/work/apps/`. Only an app whose listing answers today goes on the site.

1. Copy `content/work/prymo-sports.md` to `content/work/<id>.md`. Put its App Store id (the number after `id` in its address) and its Google Play package (after `?id=`) under `store`, the company that publishes it if it is a company, and today's date as `checked`. Write what it does from its listing, in our words, with no download counts, ratings or reviews. Put the key of its Figma design file (the part after `figma.com/design/`) under `design`; the file must be shared with anyone who has the link.
2. Look at its store screenshots and choose a few, by their place in the listing. Run `npm run media:apps -- <id> 2 3 4 5` (add `--ipad` for its iPad screens). They land in `media-src/apps/` as `<id>-2` and so on: list those ids under `photos`, the first as the lead, each with alt text and a caption.
3. For "From the design file", open the Figma file in a browser, zoom until one frame fills most of the window's height, and save that part of the screen as `media-src/design/<id>-design-<n>.png`, cropped to the frame. Add a line for it in `tools/media.config.json` with the file's address as `origin`, run `npm run media`, and list it under that file's `screens` in the app's `design`, with alt text and a caption. Choose frames the store's screenshots do not already show, with no stranger's face large in them and no placeholder text.
4. Add `<id>: { stack: null, year: null, result: null, tested: null }` under `projects` in `content/facts.yaml`, and the id to the `evidence` of the practice it shows.
5. A smaller app goes on the register instead: one entry in `content/apps.yaml`.
6. Run `npm run check:stores` before each deploy that touches the apps. When a listing has gone, take that store off the app's file, or the app off the site.

### Add a guide

Copy `content/guides/stm32-vs-esp32.md`. A guide answers one question buyers really search for, from work on this site: the short answer first, then the working, the questions people ask next and the sources. It claims nothing the case studies do not already say. A guide whose answer comes from public records rather than our work, like `verify-a-company-in-pakistan.md`, names no work, practice or input and says where its answer comes from in `basis`. Run `npm run build`; it dates the page from git, and `npm run check:seo` tells you if anything is missing. `docs/SEO.md` has the rules and the keyword map.

### Add growth work

Growth work is on `/work/growth/`, one section per service. Each service is a file in `content/growth/`, and each file of work is one entry in it: its name, where it ran, the result as the file states it (with the money spent and the period, and only if the file's own figures agree), whose name it carries if another agency's, and its Google Drive link. The file must be shared with anyone who has the link.

1. Add the entry. A slide deck or a spreadsheet gets `page: false` and is listed in words; anything else shows its first page.
2. Run `npm run media:growth`. It fetches the first page of every new file from Google Drive into `src/assets/growth/`.
3. A service with no entries does not show. The marketing plans and the proposals and funnels folders wait there until they are shared.

### Add photographs or clips

1. Put the original in `media-src/photos/` (or `media-src/video/`).
2. Add a line for it in `tools/media.config.json`.
3. Run `npm run media`. It makes the high-contrast black and white master the brand book asks for (used for search results and sharing) and a colour master; the page shows the colour one through a black and white filter until someone points at it. A still can come straight from a clip: give it `frameOf` with the clip, the second and the crop. Clips need ffmpeg: set `FFMPEG_PATH` or have `ffmpeg` on your PATH. The original clips are too large for git; on a new machine, `node tools/fetch-media.mjs` downloads them from the addresses in that file.
4. Name the photo by its id in the content file, with alt text that says what is in it.

Only real photographs of real work, with written permission from every person and client site in them. No stock photos and no generated images.

### Motion

Pages cross-fade, heroes rise in, blocks rise into place as they scroll in and fade away near the header, photographs scan in and turn to colour on hover, clips play over their photographs on hover, diagrams draw their traces, cards invert from their cut corner. It is all in `src/styles/motion.css` (timings are tokens in `src/styles/tokens.css`) and `src/scripts/motion.ts`; the hero's lens is `src/scripts/hero-lens.ts`, the scenes `src/scripts/scenes.ts`, the workbench `src/scripts/workbench.ts`. To keep any block still, give it `data-no-reveal`. Reduced motion stops all of it, the footer's "Pause all motion" stops it for anyone, and without JavaScript nothing is hidden.

### Light and dark

The site is white by default. The light switch in the header (and in the phone menu, and in search) turns it dark and remembers. Grounds are tokens in `src/styles/tokens.css`: `white` follows the mode, `black` stays black only for screens (the workbench, the scene stages); the hat panel, the footer, the bands and the cards follow the mode, `paper` stays white (the screens in the scenes), `invert` is the opposite of the mode (the hero's lens). The theme is set before first paint by `src/scripts/boot.inline.js`, the one inline script, allowed by its hash in the security headers.

## Check it

The first time on a new machine, install the browser the checks use:

```sh
npx playwright install chromium
```

Then:

```sh
npm run check
```

Runs every automated gate against the production build:

| Gate | Command on its own |
|---|---|
| Build and types | `npm run build`, `npm run typecheck` |
| Copy lint: banned words, dashes, exclamation marks, name spelling, placeholders, sentence case | `npm run check:copy` |
| Internal links and anchors | `npm run check:links` |
| Search: titles, descriptions, one h1, canonicals, structured data that matches the page, dates, sitemap, robots.txt, llms.txt, the Markdown pages, the feed, the link graph | `npm run check:seo` |
| Lime share under 10% on every page, at 1440 and 390 px | `npm run check:lime` |
| axe on every page in both modes, the gate (all 16 combinations), keyboard, reduced motion, no JavaScript, forms, header action swap, one lime button per screen, the big hat's rules, 48 px targets, layout at six widths, redirects, CSP and its one hash, the scroll motion, colour on hover and on touch screens, the menus, the lens, the scenes, the workbench (a bad gain fails, the tracker beats its raw detections, Y only goes to 1 when all four pass), search | `npm run check:e2e` |
| Lighthouse, mobile and desktop | `npm run check:lighthouse` |

Results are written to `reports/`. Launch readiness is separate:

```sh
npm run check:launch
```

It says what launch still needs and fails if something essential is gone, such as the contact details or the form key. Optional details never fail it. `node tools/launch-blockers.mjs` turns the result into `LAUNCH-BLOCKERS.md`.

Other tools: `npm run shots` (screenshots of every page), `npm run build:mono` (the black and white comparison build, into `dist-mono/`), `npm run build:review` (a production build that shows unconfirmed claims, into `dist-review/`).

## Deploy

The output in `dist/` is fully static and runs on any host. Both forms post straight to Web3Forms, so there is no server to run and no secret to set. Deploying publicly and changing DNS are decisions for the owner: see `LAUNCH-BLOCKERS.md`.

Optional setting: `SITE_URL` sets the canonical address if it is not https://www.whitehatdesignstudio.com. `.env.example` lists it. Counting visits is switched on by the Umami website ID in `content/facts.yaml` (`analytics`), and counts only on that address: the page posts to `/u/send.json`, which `vercel.json` passes to Umami Cloud, so only Vercel counts.

- **Netlify.** Connect the repository. `netlify.toml` sets the build and the publish folder. Headers and redirects come from `dist/_headers` and `dist/_redirects`.
- **Cloudflare Pages.** Build command `npm run build`, output `dist`.
- **Vercel.** Reads `vercel.json` (regenerate it with `node tools/write-vercel.mjs` after changing redirects, headers or the counting rewrite). The Hobby plan is for non-commercial use only.
- **Anything else.** Serve `dist/` with `dist/404.html` for unknown paths, copy the redirects from `tools/redirects.mjs` as 301s, and send the headers from `dist/_headers`.

After deploying, send one real brief with and without JavaScript. For search, follow "What only you can do" in `docs/SEO.md`: Search Console, Bing Webmaster Tools and the redirect setting. Each production deploy on Vercel then tells Bing what changed, through `.github/workflows/indexnow.yml`. The return to the thank-you page after a plain form only works on the live domain.

## How it is put together

| Folder | What it holds |
|---|---|
| `content/` | Everything a non-developer edits |
| `src/pages/` | One file per page or page template |
| `src/components/` | The hero gate, big hat, spec plate, board diagram, clip, forms, the workbench, search, and the scenes in `scenes/` |
| `src/styles/tokens.css` | Every colour token and the four grounds. Lime lives only here. |
| `src/scripts/` | The gate, the lens, the scenes, the workbench, search, the theme, the form, the header and analytics |
| `src/diagrams/` | The system diagrams, drawn from facts |
| `tools/` | Build steps, media pipeline and quality gates |
| `tests/` | Playwright tests |
| `docs/` | Research, design plan, decisions, the QA report and `SEO.md`, the search and assistants playbook |

The design rules, the lime rule and the commands are summarised in `CLAUDE.md`.
