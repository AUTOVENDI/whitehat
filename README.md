# WhiteHat Design Studio website

The website for WhiteHat Design Studio: hardware, software, AI and growth, designed as one system. Static pages built with Astro and plain CSS, a small form function, and almost no JavaScript.

The brief is `WEBSITE-BRIEF.md`; the short rules are in `CLAUDE.md`. The brand kit in `WhiteHat-brand-kit/` is read-only and never shipped.

## Run it

Node 22.23.4 or later (24 is fine).

```sh
npm install
npm run dev
```

`npm run dev` serves the site at http://localhost:4321 and shows every unconfirmed claim marked "To confirm", so you can see where each one goes. A production build does not show them.

To see the production build exactly as a static host serves it, with real 404s, the redirects, the security headers and a working form:

```sh
npm run build
npm run preview
```

In preview, briefs are written to `.outbox/` instead of being emailed.

## Edit the content

Nothing in this list needs a developer.

| To change | Edit |
|---|---|
| Company facts, offices, commitments, claims, people, quotes, results, test log dates, permissions | `content/facts.yaml` |
| A project or case study | `content/work/<name>.md` |
| A service page | `content/services/<name>.md` |
| A test clip in the log | `content/log/<name>.yaml` |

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

### Add photographs or clips

1. Put the original in `media-src/photos/` (or `media-src/video/`).
2. Add a line for it in `tools/media.config.json`.
3. Run `npm run media`. It makes the high-contrast black and white master the brand book asks for (used for search results and sharing) and a colour master; the page shows the colour one through a black and white filter until someone points at it. A still can come straight from a clip: give it `frameOf` with the clip, the second and the crop. Clips need ffmpeg: set `FFMPEG_PATH` or have `ffmpeg` on your PATH. The original clips are too large for git; on a new machine, `node tools/fetch-media.mjs` downloads them from the addresses in that file.
4. Name the photo by its id in the content file, with alt text that says what is in it.

Only real photographs of real work, with written permission from every person and client site in them. No stock photos and no generated images.

### Motion

Pages cross-fade, heroes rise in, blocks rise into place as they scroll in and fade away near the header, photographs scan in and turn to colour on hover, diagrams draw their traces. It is all in `src/styles/motion.css` (timings are tokens in `src/styles/tokens.css`) and `src/scripts/motion.ts`. To keep any block still, give it `data-no-reveal`. Reduced motion stops all of it, and without JavaScript nothing is hidden.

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
| Lime share under 10% on every page, at 1440 and 390 px | `npm run check:lime` |
| axe on every page, the gate (all 16 combinations), keyboard, reduced motion, no JavaScript, forms, header action swap, one lime button per screen, the big hat's rules, 48 px targets, layout at six widths, redirects, CSP, the scroll motion (only unseen blocks wait, all arrive, nothing hidden without JavaScript or with reduced motion, lime never faded), colour on hover and on touch screens | `npm run check:e2e` |
| Lighthouse, mobile and desktop | `npm run check:lighthouse` |

Results are written to `reports/`. Launch readiness is separate:

```sh
npm run check:launch
```

It lists every missing fact, confirmation, permission and review, and fails until none remain. `node tools/launch-blockers.mjs` turns that list into `LAUNCH-BLOCKERS.md`.

Other tools: `npm run shots` (screenshots of every page), `npm run build:mono` (the black and white comparison build, into `dist-mono/`), `npm run build:review` (a production build that shows unconfirmed claims, into `dist-review/`).

## Deploy

The output in `dist/` is static and runs on any host. The form needs one small function at `/api/brief`. Deploying publicly and changing DNS are decisions for the owner: see `LAUNCH-BLOCKERS.md`.

Settings for every host:

| Variable | Needed for |
|---|---|
| `BRIEF_TO` | Where briefs are emailed, comma separated |
| `BRIEF_FROM` | The sender, on a domain your email provider has verified |
| `RESEND_API_KEY` or `POSTMARK_TOKEN` | Sending the email (or a Cloudflare `SEND_EMAIL` binding) |
| `PUBLIC_PLAUSIBLE_DOMAIN` | Optional: turns on cookieless analytics |
| `SITE_URL` | Optional: if the canonical address is not https://www.whitehatdesignstudio.com |

Secrets go in the host's environment settings, never in git. `.env.example` lists them.

- **Netlify.** Connect the repository. `netlify.toml` sets the build, the publish folder and the function in `netlify/functions/`. Headers and redirects come from `dist/_headers` and `dist/_redirects`.
- **Cloudflare Pages.** Build command `npm run build`, output `dist`. The function is `functions/api/brief.js`. Add a `send_email` binding named `SEND_EMAIL` to send to a verified address without an email provider.
- **Vercel.** Reads `vercel.json` (regenerate it with `node tools/write-vercel.mjs` after changing redirects or headers) and the function in `api/`. The Hobby plan is for non-commercial use only.
- **Anything else.** Serve `dist/` with `dist/404.html` for unknown paths, copy the redirects from `tools/redirects.mjs` as 301s, send the headers from `dist/_headers`, and run `server/brief.mjs` as the `/api/brief` handler.

After deploying, send one real brief with and without JavaScript, and submit `/sitemap-index.xml` to Search Console.

## How it is put together

| Folder | What it holds |
|---|---|
| `content/` | Everything a non-developer edits |
| `src/pages/` | One file per page or page template |
| `src/components/` | The hero gate, big hat, spec plate, board diagram, clip, forms and the rest |
| `src/styles/tokens.css` | Every colour token. Lime lives only here. |
| `src/scripts/` | The gate, the form, the header action, analytics |
| `src/diagrams/` | The system diagrams, drawn from facts |
| `server/` | The form endpoint and its validator, shared by every host |
| `tools/` | Build steps, media pipeline and quality gates |
| `tests/` | Playwright tests |
| `docs/` | Research, design plan, decisions and the QA report |

The design rules, the lime rule and the commands are summarised in `CLAUDE.md`.
