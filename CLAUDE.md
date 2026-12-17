# WhiteHat Design Studio website

The full brief is `WEBSITE-BRIEF.md`. Re-read it at the start of each phase. The brand kit in `WhiteHat-brand-kit/` is read-only: copy from it, never edit it, never ship it. Version 2 (owner, 6 Nov 2026) is planned in `docs/V2-PLAN.md` and decided in the first section of `docs/DECISIONS.md`.

## Hard limits (never break)

- Logo: use the supplied SVGs as they are. Never recolour, retype or redraw. Header logo at least 180 px wide. On the white header it is the kit's one-ink logo in black, and the white logo in dark mode and on black (owner, 6 Nov 2026: no black panel in the bar).
- Hat: lit, it takes the ink of its panel, and the panel follows the mode (owner, 6 Nov 2026: no dark card in light mode): black on white in light mode, white on black in dark mode. `grey-600` (#595959) when off. At most one big hat per page, low on its panel, brim off the right edge.
- Truth: invent nothing. No results, clients, quotes, people, part numbers, certifications, logos, statistics or headcount. No stock or generated images. Photos are real. They rest in high-contrast black and white and show their real colour on hover, focus or play (owner, 5 Nov 2026). A photograph always shows whole, at its own shape, never cut off to fit a frame (owner, 6 Nov 2026). Where no photo exists, draw a true system diagram with traces.
- Scenes and the workbench: a screen made up to show what we build says "Sample data" where it is shown. A number the workbench prints is computed from the code it shows, and a bad setting fails. A tool appears in "What we build with" only if a published project used it.
- Growth work (`content/growth/`, `/work/growth/`, owner 12 Nov 2026) is the growth team's portfolio, linked on Google Drive. A file that carries another agency's name (Globital, Midland Digital, BirdDog) says so beside it. A figure is quoted only as its file states it, with the money spent and the period, and only when the file's own figures agree. The ads in the decks are the clients' words: list what a deck holds, never quote it.
- Apps in the stores (owner, 17 Nov 2026): a case study is `kind: app` in `content/work/` with its `store` listings, and smaller live apps are on the register in `content/apps.yaml`. An app is on the site only while its listing answers (`npm run check:stores`), shows the store's own screenshots, and never prints a store figure (downloads, ratings, reviews, revenue). A publisher who is a person is not named. Product websites are sources, not our work. Every app is "designed and built" by us (owner, 17 Nov 2026), and each links its Figma design file, which must stay open to anyone with the link (`npm run check:stores` asks Figma). Frames from a design file (`media-src/design/`, a file's `screens`) show whole under "From the design file", which says their names, photographs and figures are sample data; never a frame with a stranger's face large in it, placeholder text or a spelling slip.
- Every fact only WhiteHat can supply lives in `content/facts.yaml`. An empty fact means the row or section does not render. Square-bracket placeholders never reach a build.
- Voice: chief engineer explaining the job to the person paying. We and you. Sentence case. No exclamation marks, emoji, em dashes or en dashes.
- Banned words: cutting-edge, innovative, next-gen, revolutionary, seamless, world-class, leading, synergy, unlock, empower, transform, zero downtime, flawless, "solutions" as a noun on its own. No weapons language (target, kill, lethal, tactical, battle-tested).
- Name: WhiteHat Design Studio on first mention and in every page title, then WhiteHat. Never White Hat or Whitehat. Keep "Hardware, software, AI and growth" near the name.
- Actions, word for word: Talk to an engineer. See the work. Send your brief. Read the case study. Request the capability statement. WhatsApp an engineer.
- Six practices behind four inputs: Hardware (A), Software and Mobile and web applications (B), AI and AI automations (C), Growth (D). The two new ones make no claim the work does not already show.
- The UK entity and its domain are off the site for now (owner, 6 Nov 2026): WhiteHat is based in Pakistan, and `contact@whitehatdesignstudio.com` is the one email address. The UK may be named as a market, never as the studio's entity, office, address or phone (owner, 16 Dec 2026). Everything the owner could confirm is confirmed; do not bring back permission or review questions.
- Bovine Sense is off the site (owner, 6 Nov 2026). Do not bring it back from the TechXpert portfolio.
- SKYLOCK is the lead case study (owner, 5 Nov 2026), shown as the drone detection and tracking system, from WhiteHat's own tracking recording. The automated gun appears nowhere: no footage, still or poster that shows it, and no weapon specifications. Other defence work stays in the capability statement on request. No emotion recognition or gender classification claims.

## Lime means live

Lime `#C6F432`, hover `#A9D61F`, text on lime `#000000`. Tokens live only in `src/styles/tokens.css`. Every lime pixel answers "what is switched on?" or "what should I press?".

- Yes: the primary "Talk to an engineer" button (one lime button per viewport, so the header action is outlined while another lime button or band is visible), AND gate pads, traces and Y = 1, switches that are on, the line that is running, one closing band per page (not on contact or legal pages), the lit truth table row, text selection.
- No: logo, hat, favicons, social images, headlines, body text, links, legends, decorative icons, test results (pass and fault keep their own colours), gradients, glows, tints or transparency. Never lime text, lines or icons on white: on white, lime is only a fill holding black text, with a 2 px black outline on controls.
- Share: 10% of a page is a ceiling, not a target. `npm run check:lime` measures it.
- `PUBLIC_ACCENT=mono` builds the kit's black and white primary states for comparison.

## Light and dark

White by default whatever the system prefers; dark mode one click away and remembered. Grounds: `white` follows the mode, `black` stays black only for screens: the workbench and the scene stages. Everything else, the hat panel, the footer, the bands and the cards, is `white` and follows the mode (owner, 6 Nov 2026: light mode all light, no dark cards), `paper` stays white (screens in the scenes), `invert` is the opposite (the lens). The theme is set before first paint by `src/scripts/boot.inline.js`, the only inline script, allowed by its hash: `tools/postbuild-headers.mjs` computes it, so edit the script and rebuild.

## Commands

- `npm run dev`: local dev server. After a schema change in `src/content.config.ts`, delete `.astro/data-store.json` and restart it, or it can keep entries parsed with the old schema (docs/DECISIONS.md).
- `npm run build`: production build into `dist/`.
- `npm run preview`: serve `dist/` at http://localhost:4321 as a static host does, compressed, with real 404s, redirects and headers.
- `npm run check`: every automated gate against the production build (copy lint, links, lime share, axe, Playwright, layout, Lighthouse).
- `npm run check:launch`: says what launch still needs, and lists optional details that never block it.
- `npm run check:seo`: the search gate, also inside `npm run check`. `npm run indexnow`: tells Bing and the other IndexNow engines what changed (a GitHub workflow runs it after each deploy).
- `npm run media`: rebuild the black and white photos and clips from `media-src/`.
- `npm run media:growth`: fetch page one of each new growth file from Google Drive into `src/assets/growth/`.
- `npm run media:apps -- <work id> [--ipad] <screenshot numbers>`: fetch an app's store screenshots into `media-src/apps/` and make their masters.
- `npm run check:stores`: ask the App Store and Google Play whether every app on the site is still live (needs the network; run it before a deploy that touches the apps).

## Working rules

- Both forms post to Web3Forms; the site has no server. The access key is public by design and lives in `content/facts.yaml`.
- Record every non-obvious decision in `docs/DECISIONS.md`.
- Search and assistants (`docs/SEO.md`): structured data says only what the page shows, and the gate checks it. Page dates come from git through `content/page-dates.json`, which the build updates: commit it with the change. A guide answers one real question from published work (or from public records, saying so in `basis`), cites primary sources and claims nothing new; a guide that needs a missing fact waits with `requires`. Engineers appear by name and role as the owner gave them: never invent a bio or a byline for one. No page per city or per variant.
- Commit at each milestone.
- Design rules: Archivo Expanded, Archivo, B612, B612 Mono only. One cut corner (top left, 45 degrees), no rounded corners, no shadows. Traces at 0, 45 and 90 degrees only, ending on a pad. Flush left. Alternate grounds rather than stacking cards. Motion (owner, 5 and 6 Nov 2026): heroes rise in, pages cross-fade, content rises in on scroll and fades away near the header, photos scan in, diagrams draw, photos and clips turn to colour on hover, clips play over their photographs on hover, cards invert from their cut corner, the hero's lens inverts what is under the pointer, scenes play their steps, the workbench tours its files. It lives in `src/styles/motion.css`, `src/scripts/motion.ts`, `src/scripts/hero-lens.ts`, `src/scripts/scenes.ts` and `src/scripts/workbench.ts`. 180 ms state changes. Reduced motion stops all of it, "Pause all motion" in the footer stops it for anyone, nothing is hidden without JavaScript, and lime is never faded. Nothing is taller than the screen (owner, 6 Nov 2026): `--fit-h` in `BaseLayout.astro` limits every photograph, clip, diagram and scene, and `tests/fit.spec.ts` measures every page at real sizes, including the owner's 1536 by 730 and a phone, and fails a photograph showing under 98% of itself. Test at those sizes, not only at 1440 by 900.
