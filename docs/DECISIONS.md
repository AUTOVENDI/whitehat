# Decisions

Every choice that was not obvious, with the reason. Newest thinking is folded in; nothing here overrides the brand kit's rules or sections 3 and 4 of the brief.

## Scope and content

| Decision | Why |
|---|---|
| Use every project from whitehatdesignstudio.com and techxpert.io/portfolio except SKYLOCK and the automated gun. | The owner asked for all projects from both sites (5 November 2026). The brand kit's channel rule is fixed: SKYLOCK only in the capability statement on request, the gun nowhere public. The capability statement page says only that it covers "institutional work that is not published on this site". |
| Treat the TechXpert portfolio as the same engineering team's work, but list each extra project for confirmation. | HARP, Auto Vendi and SKYLOCK appear on both sites, so the work is shared. SceneScribe, ReFlex, Bovine Sense and the tree-planting robot appear only on TechXpert's site, so `projects.*.attributionConfirmed` in `content/facts.yaml` must be set before launch. |
| Do not use the six mobile apps or the video testimonials in the local TechXpert project. | They are TechXpert's clients' products and clients speaking about TechXpert. They are not on the /portfolio page the owner named. |
| Exclude the Bovine Sense "product presentation" video. | It carries a generator's sparkle watermark and its cow shots look generated. The brief bans generated images. The ear tag photograph is real and is used. |
| Hold back the quality platform's dashboard recording. | It shows a named admin user and an error toast, and the client has not agreed to be shown. A system diagram drawn from the published description replaces it. The client's sector detail from the recording (stitchers, fault categories) is not published either. |
| Describe the client and dashboard facts only as the old public site did. | "Teams, bag models, shifts and QR codes" were already public. Nothing more is revealed until `clientPermission` is true. |
| Use the brand book's titles, not the old site's. | "Auto Vendi, an autonomous delivery robot", "multi-object tracking", no gender or emotion features on HARP (brand book, Messaging; EU AI Act point). |
| Do not expand the acronym HARP. | The two sites expand it differently ("Humanoid Assistive Robotic Platform" and "Humanoid Autonomous Response Platform"). Listed for the owner. |
| State Auto Vendi's indoor tests as indoor. | The clips show corridors and a lobby; the old site claims rough ground. The page says both, and that no outdoor test is published. |
| SceneScribe: do not say where the models run. | The diagrams show an agentic workflow but not whether the vision-language model runs on the headset or in the cloud. |
| Every sentence about how WhiteHat works is a "claim" in `content/facts.yaml` with draft wording and `confirmed: false`. | The brief forbids inventing; the brand book says to confirm the three commitments before publishing them. Unconfirmed claims do not render on a production build. `npm run build:review` shows them with a "To confirm" mark so the owner can see where each goes. |
| "What we do not do" lists are claims too, except the one the brand book sets as policy (institutional work is not published here). | Admitting limits only builds trust if the limits are true. |
| Growth has no evidence and says so: "Evidence: none published yet". | Brief section 6 and the brand book: describe the work and how it is measured, claim nothing more. The work filter tells the truth too: "No published project uses D growth yet." |
| Remove sound from every clip. | The clips have no captions. Muted video with a full text description meets WCAG 1.2.1; sound returns when captions exist. |
| Crop the SceneScribe demo to a 28 s excerpt (0:58 to 1:26). | The brand book asks for clips of 10 to 30 s, one test per clip. The excerpt is the wearer walking a road at night with the cane. |
| High-contrast black and white for every photograph and clip, made by `npm run media` from the originals. | Brand book, Imagery. A histogram stretch plus contrast, no tint. Originals stay in `media-src/`. |
| Keep the NERC logo visible in the arena photographs. | It is printed on the contest floor, not a watermark, and shows the real context. |
| The quality platform is "B software" only. | That is what the sources describe. The page says it is where the other inputs would plug in, without claiming they did. |
| The kind of each project (case study, prototype, research prototype, competition robot) is a spec plate row, not a label above the heading. | Brand book: no label above every heading. The kind is real information, so it lives in the plate. |
| Durations in calendar days; dates as dates. | Brand book, Voice. The retention claim reads "730 calendar days". |
| "unlock" never appears, even for the robot's compartment. | It is on the brief's banned list. The compartment "opens". |
| The disambiguation answer names WhiteHat Security, Multiverse and WhiteHat Jr, and "marketing agencies with similar names", never the spelling "Whitehat". | Research (03, section 5.6) recommends a visible answer; the brief forbids the spelling "Whitehat" on the page. Structured data names categories, not companies. |
| British English, `lang="en-GB"`. | UK office, and the brand book is written in British English. |

## Design

| Decision | Why |
|---|---|
| The hat is a gate. The four input traces end on the hat's four speed lines. | The kit's mark has exactly four speed lines, with tips at y 104.9, 114.2, 123.3 and 131.6 in its own units, and an open slot between the visor and the brim. Wiring A to D into them keeps the traces in order with no crossings, and makes "the hat is the output" literal. |
| On screens under 1100 px the hat sits above the switch row and each trace rises straight into the brim. | The side route needs the switches left of the hat. Below 1100 px there is no room, so the switch row moves under the brim (aligned to it from 600 px), and the traces read as pins into a package. |
| Traces are routed in the browser from the real geometry, with 45 degree corners. | The hat, the switches and the copy all move with the viewport. Measuring them keeps every trace on its pad and its speed line at every width. The brim underside is found with `isPointInFill` on the kit's own path. |
| The page's one motion moment: the inputs come on one by one along their traces, then the hat lights and the output trace draws. | Brief section 7. CSS holds the "not yet lit" state from first paint using `@media (scripting: enabled)`, so nothing flashes; a 3 s CSS fallback shows the final state if the script never runs; reduced motion skips it. |
| Static input marks (spec plates, pinout pads, input tags, steps) are white on black and black on white. Lime is reserved for state you can change and the action to press. | Lime means live. A pad in a plate is a record, not a live state. |
| On white, "on" pads in the work filter and the form switches are black. | Lime marks on white are forbidden (1.28:1). |
| The truth table lights the row that matches the gate; multi-input states get a sixth, live row. | The brief allows one lit row. Lighting the current state keeps the table and the gate one device. |
| The truth table's rows link to the page for the missing input. | Every commercial audience's fear is a truth table line, so the table routes each audience to its answer in one click (brief section 6, "within two clicks"). |
| Services index hero is the pinout: the gate with each input as a link and a static output, "Y, the result: a product working in the market." | Brand book, Graphic language, Pinout. |
| Service pages: the gate with one switch, this page's input; the other three are links. | Each page shows what fails without its input, in the brand's own device. |
| Work index: the four inputs return as an AND filter. | It reuses the signature as a real tool: switch on A and C to see work that used both. |
| Spec plates moved from the case study hero to beside the lead photograph. | In the hero the plate crowded the hat's crown; the brand book says nothing overlaps the big hat. |
| Photos never display much wider than their source: under 600 px wide sources are capped at 380 px, under 1100 px at 640 px; tall portraits are cropped to 4:5. | Several sources are video frames 478 px wide. Upscaling looks soft and fails Lighthouse's resolution audit; the brand book says crop tight. |
| A second, small hat appears in the weak input check's result panel, uncropped. | It is the output indicator for that tool. The big hat (cropped, brim off the edge) still appears once, in the hero. The style guide shows the hat twice because it is a catalogue. |
| The closing band holds the line "Tell us what has to work." and a black "Talk to an engineer" button, not a form. | One form lives on the contact page, where the research says it should be a single step. The band's job is the final call to action. |
| Header action: outlined by default in the HTML, lime only when the script sees no other lime button or band on screen. | At most one lime button per viewport; without JavaScript the safe state is outlined. On the contact page it stays outlined. |
| The header is sticky, with `scroll-padding-top` equal to its height. | The action swap only means something if the header stays on screen; WCAG 2.4.11 requires focused elements not to hide behind it. |
| Two-layer clip-path for every outlined cut-corner shape (buttons, plates, switches). | A border on a clip-path loses its diagonal; the outer layer is the edge and the inner layer the fill, so the 1 or 2 px edge follows the 45 degree cut. |
| Focus inside the fill on cut-corner buttons, 6 px in. | Brand book, System rules: the cut corner would clip an outside ring. |
| The brand book's phone sizes, with fluid type between 390 and 1440 px. | display-xl 52 px on phones (book: 48 to 56), display-l 40 px. |
| Open Graph images are generated at build in black and white with the kit's own hat placement (600 px wide at x 652, y 206 of 1200 by 630). The home page uses the kit's own og-image unchanged. | Brief: per-page OG images to the brand rules; social images never carry lime. |
| No "label above heading" eyebrows anywhere; the input letter above a service page's title is information, not decoration. | Brand book, Typography rules. |
| Avoided: glow, gradients, italic or coloured accent words, corner statistics, floating cards, bento grids, marquees, fade-and-slide sections, scroll hijacking, custom cursors, particles, decorative circuit patterns, fake status chips. | Brief section 7 and docs/research/02-category.md. |

## Engineering

| Decision | Why |
|---|---|
| Astro 7.4.5, plain CSS, no UI framework. | Research (04): ships no JavaScript by default, typed content collections, image pipeline, static output. Next.js static export fails the no-JS and strict CSP goals; Eleventy would need CSP and fonts by hand. |
| Header-only CSP with `script-src 'self'` and `style-src 'self'`, no Astro `security.csp`. | With `build.inlineStylesheets: 'never'` and `vite.build.assetsInlineLimit: 0` the build has no inline scripts, no inline styles and no style attributes (a test enforces it), so one strict header covers everything, including `frame-ancestors`, which a meta CSP cannot. |
| Fonts self-hosted with hand-written `@font-face` and metric-matched local fallbacks, not the Astro Fonts API. | The `<Font>` component emits an inline `<style>`, which the strict CSP would block. Fallback overrides are computed from the font files' own metrics (capsize). CLS measured at 0. |
| Preload Archivo Expanded, Archivo and B612 Regular. | All three are in the first view on the home page (headline, lead, gate legends). B612 Bold and B612 Mono load on demand. |
| One content file for facts (`content/facts.yaml`), validated with Zod at build; collections for work, services and the log. | Brief section 3 and 8. A square-bracket placeholder anywhere in the facts file stops the build. |
| `dev` and `build:review` show unconfirmed claims marked "To confirm"; `build` (and every preview deploy) does not. | The owner sees every draft in place; nothing unconfirmed can reach a live page. |
| Form endpoint: one web-standard function (`server/brief.mjs`) with adapters for Netlify, Vercel and Cloudflare; Resend, Postmark or a Cloudflare `send_email` binding by environment variable; a local outbox for previews and tests. | Brief section 8: any static host, secrets in the environment. Research (04) recommends Cloudflare `send_email` or Netlify plus Resend; Vercel Hobby is non-commercial only. |
| The browser and the endpoint share one validator (`server/validate.mjs`). | The error messages are identical with or without JavaScript. |
| Spam: honeypot, a JavaScript time trap (2.5 s), a link count, a per-address rate limit and a same-origin check. Spam gets a normal success reply and is dropped; a cross-site post gets a 403. | No captcha (brief). Failing silently on spam gives bots nothing to tune against; failing loudly on origin means a misconfigured preview cannot swallow real briefs. |
| Without JavaScript the form keeps native browser validation; the script adds `novalidate` when it takes over. | People without JavaScript still get instant checks. Server errors return a page that keeps what they typed. |
| Two required fields (what has to work, work email); name, company, phone and inputs optional; phone carries its reason. The button says "Send your brief". | Research (03): contact forms convert worst, fields cost completions, a reason for the phone field helps. The research suggested "Send to an engineer", but the brief fixes the action wording. |
| Analytics: Plausible, loaded by the site script only if `PUBLIC_PLAUSIBLE_DOMAIN` is set, never when the browser sends Global Privacy Control or the visitor turned it off on the privacy page. Events: "Talk to an engineer", "Brief sent", "Capability statement requested", "Gate used". No cookie banner. | Research (04): cookieless analytics fall under the UK statistical-purposes exception in force since 5 February 2026, which still needs clear information and a free way to object. |
| No `llms.txt`. | Research (03): Google says it is not needed and its effect is unproven. The facts are on the pages and in the structured data. |
| `robots.txt` allows all crawlers except the style guide and the API. | Research (03) recommends allowing search and user-fetch crawlers; whether to block AI training crawlers is the owner's decision (listed). |
| Redirects from one list (`tools/redirects.mjs`) into `_redirects` (Netlify, Cloudflare), `vercel.json` and the local server. | Hosts never drift; a test checks the 301s. |
| `security.txt` regenerated at every build with `Expires` 180 days ahead. | RFC 9116 requires Expires under a year. |
| Playwright pinned to 1.63.0. | It matches the Chromium already installed on this machine, so no browser download is needed. |
| TypeScript 6.0.3, not 7. | `@astrojs/check` supports TypeScript 5 and 6 only. |

## Process

| Decision | Why |
|---|---|
| No frontend design skill was loaded. | None was available in this session. The `artifact-design` skill is for claude.ai Artifacts, not a static site. |
| Research and the final review were done by subagents. | Brief section 1. The research agents hit a usage limit part-way and were resumed from where they stopped. |
| The owner confirmed both domains (whitehatdesignstudio.com and whitehatdesign.co.uk) are WhiteHat's. | Recorded in the facts file. The company on Companies House with a matching name is not entered: it is listed for confirmation. |
