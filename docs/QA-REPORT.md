# QA report

The evidence for every gate in brief section 9, run against the production build on 6 November 2026, after version 2. To reproduce: `npm run check` (all automated gates, eight to thirteen minutes) and `npm run check:launch` (launch readiness). Raw results are written to `reports/`.

## Design screens from Figma, 18 November 2026

Every app now says "designed and built" and links its Figma file, and nine case studies show 20 frames from their design files (Prymo Sports and Seek added after the owner asked) under "From the design file" (`docs/DECISIONS.md`). Every gate in `npm run check` passed on the production build: build and types, copy lint on all 54 pages, links, the search gate, lime share, 461 of 461 browser tests in 8.0 minutes and Lighthouse. `tests/apps.spec.ts` now checks that each design screen is on its page with the sample data note and the file's link, and that each was saved from its own file. `npm run check:stores` passed the same day: every listing and all 16 design files answer.

Checked by hand: each frame against the file it came from, the section at 1536 by 730 and on a 390 px phone.

Found and fixed on the way: Belius' booking frame, drawn to scroll, is 0.33 wide to 1 tall and stood 731 px on a 730 px screen; the Photo component gained a long shape. An alt text quoted the story's "Hi!", which the copy lint refuses; it now describes the line instead.

## Apps in the stores, 17 November 2026

Ten app case studies, the apps page `/work/apps/` with a register of six more, and the apps wired into the work index, the Work menu, the footer, the home page, three practices, the Pakistan page and search (`docs/DECISIONS.md`): 54 pages, 50 indexable. Every store listing was checked live the same day (`npm run check:stores`: 21 listings and one web app answer).

| Gate | Result |
|---|---|
| Build and types | Pass. 0 errors, 0 warnings. |
| Copy lint | Pass on all 54 pages. |
| Links | Pass. 12,258 internal references resolve; all 13 redirect targets are real pages. |
| Search | Pass. 50 indexable pages, deepest 2 clicks from home, 230 images and 23 videos in the sitemap, 26 feed items. Each app's graph describes a `MobileApplication` with the same store links the page shows. |
| Lime share | Pass. The new pages run from 3.95% (Prymo Sports) to 4.47% (ELS) at 1440 px, and 2.95% (the apps page) to 3.96% at 390 px. |
| Accessibility, behaviour and layout | Pass. 461 of 461 browser tests, in 9.6 minutes. New in `tests/apps.spec.ts`: every listing on the apps page and on each case study links the store id in its file, the spec plate says where it runs and when it was checked, every screen in the file is on its page, the graph matches, no app page prints a store figure, the machines' grid and the menu are as they were, and the home page and the apps practice show the apps. |
| Lighthouse | Pass. Performance 100 for home and AI automations on phone and desktop, and for the work index and HARP on desktop; 96 for the work index and HARP on a phone (the work index measured 100 on the run before). Accessibility, best practices and SEO 100 on all eight. |

Checked by hand: each app's description against its App Store and Google Play listing, each screenshot's alt text against the screen at full size (U-Grade's small print reads "This is an AI-generated condition estimate, not an official grade from PSA or any third-party grading company"), the ten case studies, the apps page and the Work menu at 1536 by 730, and the apps page and two case studies on a 390 px phone.

Found and fixed on the way:

- A phone's screen is 0.46 as wide as it is tall, narrower than the slimmest photograph shape (0.56), so it would have stood taller than the screen. Photographs gained a phone shape.
- Astro's picture drops an empty `alt` (the growth work hit this too), so each app tile's picture carries its caption, after the words in reading order.
- The Work menu said 16 phone apps; one of the 16 is a web app.
- On a 1280 by 600 laptop Arezio's long title and store links pushed its screen 5 px below the fold. An app's screen now sits at the top of its hero.
- On a 320 px phone the apps page scrolled 23 px sideways: "Published by" and a long company name could not sit side by side beside a screen. On a phone each label now sits over its value.
- "ELS" made two links 43 px wide, the jump link and the row's heading. Both now keep 48 px.
- The work index's longer lead pushed the first project 16 px below a phone's first screen. The lead is back to its old length.
- The dark mode accessibility test ran six pages through axe in 60 s alongside three other workers, ran out of time and then hung in teardown for 83 minutes, which made that run 1.7 hours. It passes in 20 s on its own and now has 150 s.
- Headings with an app's name in the possessive ("Arezio's") failed the sentence case lint, and U-Grade's page said "centering". Both fixed.

## Growth work and the quality platform recording, 12 November 2026

The growth team's portfolio went in as `/work/growth/` (89 files from four of the six folders the owner sent; the other two are private) and the owner's screen recording of the quality platform went onto its case study, the log and the guide on moving inspection off paper (`docs/DECISIONS.md`): 43 pages, 39 indexable. Every gate in `npm run check` passed: types, copy lint on all 43 pages, 8,792 internal links, the search gate (145 images and 23 videos in the sitemap), lime share (the growth work page is 1.96% at 1440 px and 1.27% at 390 px), 388 of 388 browser tests, including the new `tests/growth.spec.ts` and the fit tests at 1536 by 730 and on phones, and Lighthouse 95 to 100 for performance and 100 for accessibility, best practices and SEO.

Checked by hand: every quoted result against its file (20 of the 21 ad one-pagers add up; the one that does not is listed without figures), every agency name the files carry (12 Globital case studies, 2 decks under Midland Digital's name, 1 under BirdDog's), each file's platform and place as the file states them, and the new page at 1536 by 730, on a phone and in dark mode.

Found and fixed on the way:

- The copy lint read `document.body.innerText`, which leaves out text the browser skips (`content-visibility: auto`) until it nears the screen. It now lays everything out first, so copy far down a long page is checked too. All 43 pages pass with it, including the home page's workbench and scenes, which had been read only in part.
- "each leading to a free consultation" tripped the banned word "leading". The search gate found it in the Markdown twin, which is how the gap above came to light.
- The new sections had `content-visibility: auto`, which also made axe measure their links as too small to tap. Removed: the page lays out fast enough without it.
- The "Open the folder" links were 45 px tall. They are now plain links inside their sentence, which WCAG 2.5.8 exempts.
- Astro drops an empty `alt`, which the search gate rightly reads as missing, so each first page says whose file it is.
- The new page's title and two descriptions ran over their limits.

## The owner's facts, 7 November 2026

Islamabad, the registered name and four engineers went in (`docs/DECISIONS.md`), which also published the guide on checking a company in Pakistan: 42 pages, 38 indexable. Every gate in `npm run check` passed: types, copy lint, links, the search gate, lime share, 375 of 375 browser tests (fit at 1536 by 730 and on phones, axe, behaviour), and Lighthouse 96 to 100 for performance and 100 for accessibility, best practices and SEO. The new guide's short answer is on the first screen at both sizes, the studio's engineers fit from 320 px up, and no page scrolls sideways. The favicon link was added after that run; the build, copy lint, links, the search gate and the 234 tests in `tests/seo.spec.ts` and `tests/site.spec.ts` passed again with it.

## Search and assistants, 7 November 2026

The owner asked for the best search and AI assistant visibility the site can have (`docs/SEO.md`, `docs/DECISIONS.md`). Every gate was run again on the 41 pages that resulted.

| Gate | Result |
|---|---|
| Search (`npm run check:seo`, new) | Pass. 37 indexable pages, each with a unique title and description, one h1, a canonical, full preview rules, cards, a dated structured data graph that resolves and matches the page, and a Markdown twin. Deepest page 2 clicks from home, none linked only from navigation. Sitemap with 52 images and 20 videos, robots.txt naming 20 crawlers, llms.txt, llms-full.txt, a feed of 15 items and the IndexNow key. On the build that was live that morning, the same gate found 362 problems. |
| Copy lint | Pass on all 41 pages, and on llms.txt, llms-full.txt, the feed and every Markdown page, which the search gate checks with the same word list. |
| Links | Pass. 6,750 internal references resolve, and all 13 redirect targets are real pages. |
| Lime share | Pass. No page above 10%; the highest is the style guide at 7.11%. The new pages add no lime beyond one closing band. |
| Accessibility, behaviour and layout | Pass. The full Playwright suite, now 370 tests, including axe on every page, 48 px targets, no sideways scroll at six widths and nothing taller than the screen at ten sizes. `tests/seo.spec.ts` adds that every guide's short answer is on the first screen at 1536 by 730 and on a phone, that the graph parses in the page, that a client asking for Markdown gets it, and that the machine files carry `noindex`. |
| Lighthouse | Pass. Home, AI automations, the work index and HARP: Performance 96 to 100 on mobile and 100 on desktop; Accessibility, Best Practices and SEO 100. |
| Lighthouse agentic browsing (13.6, measured, not a gate) | 100 on the home page, a guide and the contact page: the accessibility tree agents read, llms.txt, layout shift, and WebMCP form coverage and schema validity on the contact page. |

Found and fixed on the way: comparison tables with an empty corner cell (axe), links under 48 px in the new side columns, a sticky side column taller than a laptop's screen, a studio plate 85 px too wide on a 320 px phone, a home page lead that pushed the hero's buttons into its wiring at 1536 by 730 (the approved lead is back, and the studio's name leads the next section instead), and a scene that a press made in the first moment of its reveal could miss (the test now waits for the reveal to settle, as a reader does).

## Result

Every automated gate passes on all 31 pages. The mailbox exists and the site deploys to Vercel from GitHub (owner, 6 November 2026). Launch needs one thing outside the code: a test brief from a normal browser. `LAUNCH-BLOCKERS.md` lists them, with the optional details that would add to the site.

| Gate | Pass means (brief section 9) | Result | Evidence |
|---|---|---|---|
| Build | Clean production build, no console errors | Pass. 31 pages, 31 Open Graph images, 0 type errors (`astro check`), 0 console errors on any page | `npm run build`, `tests/site.spec.ts` |
| Copy lint | No banned word, em or en dash, exclamation mark, wrong name spelling or bracket placeholder in rendered text | Pass. 31 pages, 0 problems. It also checks emoji, weapons language, durations not in calendar days, the full name on first mention and in every title, titles of at most 70 characters and descriptions of at most 170, and sentence case in headings, buttons, legends and navigation | `reports/copy.json` |
| Lime share | No page above 10% at 1440 or 390 px | Pass. See the table below | `reports/lime.json` |
| Accessibility | axe finds 0 violations on every page; a keyboard test of the gate and the form passes | Pass. axe (WCAG 2.0, 2.1 and 2.2 A and AA, plus best practice) finds 0 violations on all 31 pages at 1440 and 390 px, and on six pages in dark mode. Every standalone target is at least 48 px and uncovered. Keyboard tests of the gate (Tab, Space, Enter, accessible names) and the form (error summary, links that move focus) pass | `tests/site.spec.ts`, `tests/gate.spec.ts`, `tests/forms.spec.ts` |
| Behaviour | All 16 switch combinations, the message, reduced motion, JavaScript off, form errors and success, the header action swap | Pass. All 314 Playwright tests, listed below | `reports/e2e.json` |
| Lighthouse | Mobile and desktop, home, a service page, the work index and one case study: Performance 95 or more; Accessibility, Best Practices and SEO 100 | Pass. See the table below; layout shift 0.004 at most | `reports/lighthouse.json` |
| Layout | No horizontal scroll at 320, 390, 768, 1024, 1440 and 1920 px | Pass on all 31 pages at all six widths. Nothing is taller than the screen on any page at ten sizes, from 360 by 640 to 2560 by 1300, including the owner's 1536 by 730. The big hat's rules also hold on every page at seven widths up to 2560 px | `tests/site.spec.ts` |
| Links | No broken internal links or anchors | Pass. Every one of 4,817 internal references resolves, every anchor exists, all 13 redirect targets are real pages | `reports/links.json` |
| Visual | Every page at 390 and 1440 px, looked at, weak things fixed | Done. Screenshots in `docs/qa/screens/`; what was fixed is listed below | This report |
| Comparison | The home page beside the five best sites, honest weaknesses, then fixes | Done, below | `docs/qa/comparison-home.jpg` |
| Independent review | A fresh subagent checks the site against the brief and the brand book | Done, below. Three reviews found 33 gaps between them; each was checked, then fixed or recorded as accepted, and every gate run again | This report |

## Version 2

The owner asked for the site to be "improved greatly" on 6 November 2026: the light theme, the hover menus, the code editor and the cursor tracking hero from the Beart & Gibson site, two new services shown running, and more besides; then for the black logo on the white header and the lens across the whole hero. `docs/DECISIONS.md` records each choice. What the tests check, in `tests/v2.spec.ts`:

- **Light and dark:** white by default even when the system prefers dark; the switch changes the mode, says what it will do next, sets the browser's theme colour and is remembered across pages; a dark page is dark before its stylesheets arrive; the hat panel follows the mode (white with a black hat in light mode), the workbench stays black and the screens in the scenes stay white; axe finds nothing on six pages in dark mode.
- **The logo:** the kit's one-ink logo in black on the white bar, at least 180 px wide, and the white logo in dark mode; no black tab; it fits at 360 px with the controls.
- **Menus:** open on hover with previews that change with the row, all six practices listed; the caret opens them from the keyboard and Escape returns focus; moving to the next menu swaps them; without JavaScript hover still opens them.
- **The lens:** it follows the pointer over the page and over the panel, where it shows the panel the other way round with its hat; leaving the hero closes it; the switches and links under it keep working and the copy follows them; it takes no focus and adds no heading or hat; it never shows with reduced motion; on a touch screen its walk runs without an error.
- **Scenes:** on every service page the scene says it is sample data (the AI one says it is SKYLOCK's real recording), plays when it comes on screen, and stops on any step pressed, with Play to carry on; "Pause all motion" leaves it on its finished state; without JavaScript it shows the finished state and its steps as words; the AI scene's clip loads only when it is on screen.
- **Workbench:** opening, tabs and closing; the motor loop is simulated, and a derivative gain of 0.05 overshoots past 10%, fails, raises a problem and changes the number in the code, while 0.80 passes; the phone and the dashboard read one record; the automation waits for a person, sending back sends nothing, approving sends; the report recomputes from its rows; Y goes to 1 only when all four inputs pass and falls when one fails; the code shown is the code that runs; with motion, the tour runs, and the tracker beats its raw detections; touching the window stops the tour.
- **Search:** Ctrl K and the slash key open it, a search finds the right page and Enter goes there, arrows and Escape work, it opens from the phone menu, and a question it cannot answer opens WhatsApp with the question typed (stubbed: no test talks to WhatsApp); its index covers every practice and project and never mentions what stays off the site.
- **The rest:** all six practices have a page, a footer link, a phone menu link and a sitemap entry; a service page's action ticks its own practice in the form; a project's clip plays over its photograph on hover and only then; the work filter still keeps only what used every input.
- **From circuit board to customer:** the stack builds as its words pass and each input lights as the stack reaches it; without JavaScript all seven layers show; with reduced motion it stays beside the words on a wide screen and only loses its movement.
- **Phones:** in a scene the moment that matters stays in view, so the phone's button is clear of the dashboard and the sign-off clears it too. The touch walk of the lens throws no errors.
- **What the site says about itself:** the privacy notice matches what the browser really stores (the two choices, and no cookies), and search sends nothing anywhere. Printing keeps the words and drops the moving parts.
- **Truth:** every sentence version 2 added was read against the project files. That found ten places that said more than the sources: a "Where we did it" link that named SKYLOCK's STM32, three more that claimed what their project does not show, the quality platform listed as AI evidence, "Android, as with Auto Vendi's app", phone apps carried "onto the floor", a made-up 0.97 detection score in the small demos, HARP's model "on its Raspberry Pi 5", and "we took" an award when the team is not recorded. Each is corrected and most now have a test. The reasons are in `docs/DECISIONS.md`.
- **The screen, 6 November 2026:** the owner's window is 1536 by 730, with 649 px under the header, and the earlier gates checked desktop layouts at 1440 by 900 or taller. Measured at eleven sizes, 41 kinds of thing did not fit: every case study's lead photograph (HARP 1746 px tall, SceneScribe 2318), every service scene (820), the workbench (742), the larger diagrams (766), the portrait clips (605) and the home hero's switches, cut in half by the fold. A case study now opens on one screen with the words beside the machine, photographs keep their shape, the home hero and all its parts fit at every size tested from 1280 by 600 to 2560 by 1300, the tabs run across a stage with its steps beside it, and `tests/fit.spec.ts` holds all of it at ten sizes. The stacked phone workbench and a scene on a phone held sideways are the two allowed past the screen: see Known limits.
- **The wiring labels:** the lens's labels ran behind the action buttons. They now stand on the panel, and a test holds them clear of the buttons, the lead, the headline and each other at seven sizes. The longest readout message stays inside the hero with three inputs off at four short sizes.
- **Reduced motion:** the rule behind it used a transition of 0.01 ms, which made every change land a frame late, and that was failing two tests about one run in twelve. It now sets transitions to none. Repeated 30 times each under the same load, neither failure came back.
- **Bovine Sense:** off the site at the owner's request, from the page, the photograph, the diagram, the facts, the copy and the build. Its URL answers 404 and the grids close without a gap.
- **Light mode, all light (owner, 6 November 2026):** the hat panel, the footer, every black band and every black card follow the mode, and a lit hat takes the ink of its panel, black in light mode. Only screens stay black: the workbench and the scene stages. Tests hold the panel and the hat to the mode on every page, and axe finds no contrast problem in either mode.
- **The Work menu:** its previews show each photograph whole on a dark mat; cropped to the frame, HARP showed only its middle.
- **Whole photographs (owner, 6 November 2026):** every photograph on every page shows whole. Work cards had cut each one to 16:10, leaving 47% of HARP and 35% of SceneScribe, and galleries cut tall ones to 4:5. Cards now take the photograph's own shape and share a height along each row, or lie down beside their words on smaller screens. A test measures every photograph on every page at six sizes, from 1536 by 730 to 360 by 640, and fails anything showing under 98%. The photograph drift, which cut about 4% off each side at rest, is gone. Only the hover zoom, at 4.5%, trims the edges, and only while the pointer stays.
- **The code editor on a phone (owner, 6 November 2026):** one screen, one pane at a time, with switches for the code, the preview and the terminal. It was 926 px tall on an 844 px phone and is now 680 px. The code wraps, a file opens on its code, a run walks through it and then shows the result, and the file row follows the tour. Tablets show the code and the preview side by side. Tests cover the panes, the wrap, a run from start to finish, and the stacked fallback without JavaScript.
- **The rest of the phone version:** the contact form and the first project start on the first screen, the email stays on one line, spec plates give their values the width, and the tools list runs in two columns. Eight pages, one of each kind, were read by eye at 390 by 844 on contact sheets; the fit and photograph tests cover the rest.
- **Found on the way:** the lit step on the home page was black on black, from moving that band to white in light mode. Axe skips `aria-hidden` text, so it passed. A test holds it now. A scan of all such text on every page, in both modes, at laptop and phone sizes, then a look under the lens, found nothing else. The terminal had lost its padding to the global list reset, on every screen size, and has it back.
- **The row of numbers (owner, 7 November 2026):** off the home page, which now goes from the hero straight to the idea. The hero and the idea share one ground, so the join was looked at in both modes at 1536 by 730, and in light mode on a phone. Each fact stays with its work: the award on the tree-planting robot's case study, the ICRAI papers on Reflex's, and the reply time in the home page's questions and on the contact page.
- **Live, 6 November 2026:** the site deploys to Vercel from github.com/AUTOVENDI/whitehat. `vercel.json` had fallen behind the build and would have blocked the theme script there; a test now holds the two together.
- **Real Edge, 6 November 2026, against the local build:** the AI scene's clip plays when it comes on screen, a project card's clip and SKYLOCK's on the home page play on hover, and the card's stops on leaving. The lens holds 60 frames a second on an Intel Iris Xe (worst frame 17 ms, the same as an idle page). On software rendering, with no GPU, it runs at 30.

## Lime share per page

Lime and lime-hover pixels, counting anti-aliased edges close to either, in full-page screenshots with every lazy image loaded and reduced motion on, so the gate is in its final, all-on state.

| Page | 1440 px | 390 px |
|---|---|---|
| `/` | 2.26% | 2.85% |
| `/404.html` | 0.31% | 0.67% |
| `/accessibility/` | 0.16% | 0.00% |
| `/capability-statement/` | 0.54% | 0.85% |
| `/capability-statement/sent/` | 0.35% | 0.00% |
| `/contact/` | 0.19% | 0.37% |
| `/contact/sent/` | 0.00% | 0.00% |
| `/handover-checklist/` | 5.56% | 5.36% |
| `/how-we-work/` | 5.90% | 5.93% |
| `/input-check/` | 0.76% | 1.03% |
| `/log/` | 3.03% | 3.34% |
| `/privacy/` | 0.13% | 0.00% |
| `/procurement/` | 7.06% | 7.01% |
| `/services/` | 4.98% | 4.43% |
| `/services/ai-automations/` | 3.81% | 3.76% |
| `/services/ai/` | 3.56% | 3.37% |
| `/services/growth/` | 4.42% | 4.48% |
| `/services/hardware/` | 3.58% | 3.13% |
| `/services/mobile-and-web-apps/` | 3.89% | 3.94% |
| `/services/software/` | 3.67% | 3.54% |
| `/studio/` | 6.06% | 5.78% |
| `/style-guide/` | 7.11% | 5.68% |
| `/terms/` | 0.18% | 0.00% |
| `/work/` | 4.58% | 4.14% |
| `/work/auto-vendi/` | 4.41% | 3.71% |
| `/work/harp/` | 4.27% | 3.18% |
| `/work/quality-inspection-platform/` | 6.42% | 6.19% |
| `/work/reflex/` | 4.86% | 4.70% |
| `/work/scenescribe/` | 4.87% | 4.55% |
| `/work/skylock/` | 4.77% | 4.77% |
| `/work/tree-planting-robot/` | 4.90% | 4.52% |

The closing band is the one lime ground. Contact, the capability statement, the thank-you pages, the 404 and the legal pages carry no band, which is why their share is near zero. The highest is `/style-guide/` at 7.11% (1440 px). Across every page and both widths, weighted by page length, 7.8% of the pixels are black, 81.2% white and 3.8% lime; the rest are greys and photographs. In light mode only screens stay black: the workbench and the scene stages.

## Lime and the black and white build

`npm run build:mono` (`PUBLIC_ACCENT=mono`) maps every live and action token back to the kit's own black and white primary states. Nothing else changes, so the owner can compare like for like.

| | Lime build | Black and white build |
|---|---|---|
| Desktop, first view | ![Lime build, desktop](qa/accent-lime-desktop.png) | ![Black and white build, desktop](qa/accent-mono-desktop.png) |
| Desktop, truth table | ![Lime build, truth table](qa/accent-lime-desktop-table.png) | ![Black and white build, truth table](qa/accent-mono-desktop-table.png) |
| Desktop, closing band | ![Lime build, band](qa/accent-lime-desktop-band.png) | ![Black and white build, band](qa/accent-mono-desktop-band.png) |
| Phone, first view | ![Lime build, phone](qa/accent-lime-phone.png) | ![Black and white build, phone](qa/accent-mono-phone.png) |
| Phone, truth table | ![Lime build, phone table](qa/accent-lime-phone-table.png) | ![Black and white build, phone table](qa/accent-mono-phone-table.png) |
| Phone, closing band | ![Lime build, phone band](qa/accent-lime-phone-band.png) | ![Black and white build, phone band](qa/accent-mono-phone-band.png) |

What lime adds: the primary action is unmistakable, and only one shows per screen; "on" reads at a glance in the gate (a lime pad and trace against grey-600, 5.5:1); the lit truth table row is the live state. What black and white keeps: the brand book's pure discipline, and a closing band that is white rather than a second colour. Both builds pass every gate. The lime gate run against the black and white build (`OUT_DIR=dist-mono node tools/check-lime.mjs`) measures 0.00% lime on every page at both widths (`reports/lime-dist-mono.json`).

## What waits for confirmation

Nothing. The owner confirmed every commitment, claim, attribution and permission on 6 November 2026, and they all show in the production build. A test checks a sample of them on the live pages.

## Lighthouse

| Page | Device | Performance | Accessibility | Best practices | SEO | LCP | TBT | CLS |
|---|---|---|---|---|---|---|---|---|
| `/` | mobile | 100 | 100 | 100 | 100 | 1.4 s | 0 ms | 0 |
| `/` | desktop | 100 | 100 | 100 | 100 | 0.4 s | 0 ms | 0.004 |
| `/services/ai-automations/` | mobile | 100 | 100 | 100 | 100 | 1.2 s | 0 ms | 0 |
| `/services/ai-automations/` | desktop | 100 | 100 | 100 | 100 | 0.3 s | 0 ms | 0.004 |
| `/work/` | mobile | 96 | 100 | 100 | 100 | 2.7 s | 100 ms | 0 |
| `/work/` | desktop | 100 | 100 | 100 | 100 | 0.3 s | 0 ms | 0.004 |
| `/work/harp/` | mobile | 96 | 100 | 100 | 100 | 2.8 s | 0 ms | 0 |
| `/work/harp/` | desktop | 100 | 100 | 100 | 100 | 0.6 s | 0 ms | 0.004 |

Best of three runs per page and device, as Lighthouse recommends, against the build served compressed, as every host in the README serves it.

## Behaviour tests

Playwright runs against the production build, served the way a static host serves it (`tools/serve.mjs`):

- **Gate:** all 16 switch combinations, checking each switch's `aria-pressed`, its number and word, the output Y, the missing-input message, the consequence, the hat's lit state and the matching truth table row (or the live sixth row). The output is a polite live region. Keyboard: focus, Space, Enter, Tab order and accessible names. Every input has a trace, routed into the speed lines at 1440 px.
- **Motion:** with motion, the gate's intro runs and ends with the hat lit; with reduced motion there is no intro and the final state shows at once. On How we work the trace through the steps draws once when it comes into view; under reduced motion it is simply there. On a case study only blocks below the fold wait at arrival, none that is on screen, and every one arrives as the page is scrolled; diagrams draw their traces as they arrive. With JavaScript off, and with reduced motion on four pages, nothing waits at all.
- **Lime is never seen through:** on six pages (home, studio, work, SKYLOCK, a service page and the 404), at 1440 and 390 px, on arrival and at every 350 px of scroll, the opacity of every lime element on screen, multiplied up through all its ancestors, is 1.
- **Focus and print, with motion allowed:** keyboard focus on a link far below the fold shows it at full opacity at once. Printed straight after arrival, without scrolling, every block is opaque and no picture is clipped; real PDFs of SKYLOCK, HARP, the work index and the home page carry the same images as with reduced motion, at both widths.
- **Colour:** photographs and clips rest in black and white and show their colour on hover; a work row colours its photograph from anywhere on the row; on a touch screen a photograph shows its colour while it crosses the middle of the screen and goes back to black and white when it leaves.
- **Brand rules, measured on every page:** at 320, 390, 768, 1024, 1440, 1920 and 2560 px, never more than one big hat (working pages leave it out below 1100 px), low on its panel, which follows the mode, lit in the panel's ink, its brim off the right edge, spanning at least a third of the panel, with no text or control on it. At 1440 and 390 px, scrolled through in 300 px steps, never more than one lime button on screen, and the header action never lime beside the lime band. At 390 px, every standalone target at least 48 px and not covered by anything else.
- **Service pages:** one switch for the page's own input, the other three as links; switching it off shows that input's consequence.
- **Without JavaScript:** the hero reads, the gate shows its on state and a note, the truth table's all-on row is lit; both forms post straight to Web3Forms with the access key and an absolute address to return to, and land on their thank-you page.
- **WhatsApp and contact:** the WhatsApp action opens a chat with +92 311 2721007 from the header, the closing band, the contact hero and the phone menu; the header keeps it at every width from 360 px; the footer carries the email, the phone and the LinkedIn, Instagram and Facebook links, which also reach the structured data. The copy lint fails on any UK reference on any page.
- **Forms:** an empty submit shows each error with how to fix it, and a focused summary whose links move focus; a bad email says what to type; a valid brief goes to Web3Forms with the access key, its subject, the inputs ticked and no honeypot, and lands on the thank-you page; the capability statement goes with its own subject; when Web3Forms refuses, or the connection fails, or too many forms have been sent, the text stays in the form and the reader gets the email address; the weak input check carries its answer into the brief. Web3Forms is stubbed in these tests, so the suite sends no email.
- **Header action swap:** outlined at the top of the home page (the hero's lime button is on screen), lime once the hero has scrolled away, outlined again when the closing band is on screen; at no scroll position is more than one lime button visible.
- **Site:** axe at 1440 and 390 px and the console on every page, no horizontal scroll at six widths, the phone menu (opens, makes the page inert, closes with Escape and returns focus), 301s from the old URLs, a real 404 with "Output Y = 0.", the security headers and security.txt, and no inline script, inline style or style attribute anywhere, so the strict CSP holds.

## Each audience's fear, within two clicks

| Audience (brand book, Strategy) | Their fear | Path from the home page |
|---|---|---|
| Founders and CTOs at robotics and device companies | The prototype never becomes a product | Truth table row "The board fails in the field" to Hardware (1 click), or How we work, "Built to leave the lab" (1 click) |
| Heads of operations and quality leads | Downtime, paper records, vendors who blame each other | The truth table row "The app does not talk to the machine" to Software (1 click), which names their fear and answers with the approved lead, "Connect the line, the data and the people running it", then what the quality platform does; the quality inspection case study in "Running, not rendered" (1 click) |
| Product leads and CTOs at software companies meeting hardware | Firmware is unknown territory | Truth table row "The app does not talk to the machine" to Software (1 click), whose answer is "We build both ends of that conversation"; Hardware covers firmware (2 clicks) |
| Owners and marketing leads | Agencies reporting numbers that do not matter | Truth table row "It works, and nobody knows it exists" to Growth, "How it is measured" (1 click) |
| Technical and procurement officers in Pakistan | Reliability, confidentiality, local support | Footer, "For procurement teams" (1 click), with the company record, the office and a band that opens on the approved lead, "Local engineering for systems that cannot fail."; footer, "Capability statement" (1 click) |

## Visual review

Every page was screenshotted at 1440 and 390 px and looked at. What looked weak, and what changed:

| Seen | Fixed |
|---|---|
| The big hat was missing on the home page at 1440 px: the hat's styles never reached the hat component | The styles reach it; the hat sits low right with its brim off the edge on every page |
| At 1100 px the switch row ran into the brim, so the traces could not reach the speed lines | The switch row stops short of the hat; at narrower widths it moves under the brim |
| At 1024 and 768 px one trace stopped in empty space | The switch row aligns under the brim, so every trace lands on the hat |
| The readout's output trace cut through its own text | The readout's pad sits straight above the crown |
| On case studies the spec plate crowded the hat's crown | The plate moved beside the lead photograph |
| 478 px video frames displayed at nearly 1,000 px tall | Photos cap at their source size; tall ones crop to 4:5; clips cap at 340 px wide |
| Commas in evidence lists started new lines on phones | Commas follow the name |
| The home page showed no machine footage | Two clips from the log inside "Running, not rendered" |
| Pass and fault tags and an error sat on lime in the style guide (axe flagged the contrast) | The lime ground shows only what can appear on lime |
| The 404 page was missed by every gate (it builds as `404.html`) | Every gate now includes it |
| The step sequence was five round pads on one trace, and every diagram wire had a pad at each end, so the pad had become decoration (brand book: a pad marks where a trace lands, at most three in a view) | Steps are numbered square pins on one trace that ends on a single pad at the output; diagram wires end on the plates they connect |
| How we work's trace ran on past its output pad | It ends on the pad |
| The home hat stopped growing at 880 px, so on a 2560 px screen it spanned under a third of the panel | It grows with the screen |
| Breadcrumb links reached 48 px only by running under the separator, so part of each link was covered | The separator sits inside the link, and the target test now fails any target that something else covers |
| Clip descriptions, case study photos and diagrams were checked against each other and the sources, page by page | Copy corrected where it said more than the sources (see the first review, item 4) |
| SKYLOCK's footage, frame by frame: the portfolio's exhibition film, v1 clip and posters show the automated gun, its fire specifications and other organisations' logos | Not used. The case study is built from WhiteHat's own tracking recording, which shows only the console and the camera gimbal |
| A person in uniform walks through the camera view in the tracking recording | The clip starts after it, at 0:26 |
| With motion on, SKYLOCK's lead photograph never arrived: Chrome's IntersectionObserver counts a block's own clip-path, so a block clipped to nothing is never on screen | The scan clips the picture inside the block; a test scrolls the page and requires every waiting block to arrive |
| During the scan the grey loading ground showed beside the picture | It waits until the scan has passed |
| SKYLOCK's one extra photograph sat in a third of the gallery row | A single extra photograph gets 760 px, or 480 px when it is portrait |
| Heroes holding lime (home, studio, work's filter, the 404) faded it as they rose in and as they scrolled away | They rise and drift without fading; the lime test above covers it |
| An arrow added to "Read the case study" on hover | Removed: the brief's avoid list rules out arrows on actions, and the owner did not ask for them |
| Lighthouse on the first motion build: home mobile 93 (Total Blocking Time 270 ms), HARP mobile 93 (LCP 3.2 s, the header logo, because the fading heading did not count) | The fade away moved from a main-thread custom-property animation to observers and composited transitions; the setup reads no layout and waits for idle; the hero heading and lead rise without fading. Home mobile 98 and HARP 100 after |

Screenshots: `docs/qa/screens/<page>-1440.jpg` and `<page>-390.jpg` for all 31 pages.

## Comparison with the five best sites

![The home page beside Oxide, Formic, Delve, Teenage Engineering and Anduril](qa/comparison-home.jpg)

The five were chosen in `docs/research/02-category.md`: Oxide Computer, Formic, Delve (formerly Bresslergroup), Teenage Engineering and Anduril.

Where ours is stronger:

- **Identity.** Cover the logo and the white hat wired as a gate, the A to D inputs and the B612 spec plates still say whose site it is. Only Teenage Engineering passes that test as clearly.
- **The idea, operable.** None of the five lets a visitor work a model of how the disciplines depend on each other.
- **Lime discipline.** Anduril keeps lime to a loading bar; ours keeps it to state and one action, measured on every page.

Where ours is weaker, honestly:

1. **No machine above the fold.** All five open on real hardware or footage; ours opens on the hat. The brand book makes the hat the hero gesture, and the approved section order puts the work fourth. Fixed as far as the order allows: two real clips sit inside "Running, not rendered", and every case study opens on a real photograph. The full fix is the brand book's shot list (`LAUNCH-BLOCKERS.md`, Media).
2. **No numbers.** Formic shows live counters with time windows; Oxide writes like a datasheet. We have no measured result to publish yet, and inventing one is forbidden. Each case study shows "What was tested" and its result as soon as the record is filled in.
3. **No names.** Oxide shows customer logos and Delve its Fortune 500 clients. We name no client, quote or engineer until they agree in writing.
4. **A thinner procurement record** than firms with years of public filings. It fills as the facts arrive.

## Independent review

Fresh subagents that built none of the site checked it against the brief and the brand book, with instructions to report real gaps only.

### First review

It covered the home page, How we work, the services pages, the work index, two case studies, Studio, Procurement, Contact, the capability statement, the input check, the log, the 404 and the style guide, mostly at 1440 px. I stopped it early so the fixes could start; what it did not reach went to the second review. It found nothing serious in the logo and hat, the voice, lime placement in general, the gate's keyboard use and live region, the contact form's errors and sending, the 404, or defence content, and no template look. Its findings, and what changed:

| # | Found | Fixed |
|---|---|---|
| 1 | The unconfirmed commitments were published anyway, in other words: step lines on Home and How we work ("you see the log", "the files go to you"), the hardware intro and FAQ, an AI audience answer | Step lines say what the step is and promise nothing; a promise appears only through its commitment or claim, once confirmed. Service copy says what the sources show. Steps 3 and 4 keep their approved titles, and the launch check tells the owner to change them if those two commitments are not true |
| 2 | ReFlex's ICRAI 2024 papers and COMPECC award, and the tree-planting robot's award, were stated in page copy while the facts file marked attribution unconfirmed | Moved into `content/facts.yaml` as `recognition`, shown only once that project's attribution is confirmed |
| 3 | Home and Work promised "how they were tested" while every case study said its record was not published | "What was tested" appears only when a record exists. Until then the ledes say "clips of them running", and the launch check asks for the first record |
| 4 | Copy beyond the sources: AI on "a camera on a line" and "production lines"; a Software answer saying the quality platform talks to machines; Bovine Sense marked as software; Auto Vendi's lid "lifts"; HARP "builds its own map" | AI names what HARP and ReFlex run; the answer uses Auto Vendi's app; Bovine Sense is input A only; the lid opens; HARP drives on a predefined map |
| 5 | Meta descriptions promised what the pages do not show: registration and certifications on Procurement, processors and retention on Privacy | Descriptions say only what renders |
| 6 | The manufacturers' fear, downtime, and their approved lead were missing | Both on Software, followed at once by what the quality platform does |
| 7 | On the input check an outlined "Send your brief" submitted empty answers, because `.btn` overrode `[hidden]` | One path: the lime button that carries the answers. `[hidden]` now always wins, site-wide. Without JavaScript a note and a plain link |
| 8 | The big hat spanned 27% of the short heroes at 1440 px, under the brand book's third | At least 34% at every width, measured by a test from 320 to 2560 px |
| 9 | The services pinout cannot be switched, yet its pads, traces and Y = 1 were lime | White |
| 10 | The handover checklist was centred | Flush left |
| 11 | Targets under 48 px at 390 px: input names, the truth table's "AI", gap links, evidence links, the logo links | All at least 48 px, measured on every page |
| 12 | Smaller: a pad on both ends of every diagram wire; plates capitalising mid-line; the log numbered #001 to #007 with no dates; clips of 93, 38, 37 and 33 s against the brand book's 10 to 30; the Studio question box without its cut corner; the no-JavaScript error page linking to a blank form; the style guide at 16% lime | Wires end on the plates they connect; plates in sentence case; the numbers removed; three clips trimmed to 30 s, the full delivery kept with a recorded reason; the box is a plate; the error page is the form again, filled in; the style guide at 7.4% and gated like every page |

Every gate ran again after these fixes, with new tests for the hat, the one lime button and the 48 px targets on every page.

### Second review

It covered what the first did not reach: phone views past the first screen, the other service pages and case studies, the legal pages, a keyboard walk and a real send of both forms, every page without JavaScript, print, the Open Graph images, the clips, the icons, the headers, redirects and structured data, and the black and white build. It found 11 gaps. Each was checked against the code, the sources and the media before anything changed.

| # | Found | Fixed |
|---|---|---|
| 1 | Real briefs were thrown away while the page said they were sent: one with four links, and one sent within 2.5 s of the page opening, which is easy from a prefilled form | Only the hidden honeypot field drops a message. A fast send or many links still arrives, marked "Possible spam" in the subject. A flood from one address gets a 429 that says to wait or email. A test covers each case |
| 2 | Auto Vendi's copy said the lid opens when the delivery arrives, but the clip shows the app releasing the lock and a hand lifting the lid. The corridor clip claimed the robot drove "under its own control", which the clip cannot show: the person beside it holds a phone | The app releases the lock and the person lifts the lid, on every page and in the diagram. The corridor entry says "navigating", and the facts file asks how it was driven |
| 3 | The four NERC photographs carry a round seal in the same corner of every frame, an overlay from whoever took them. The decisions log had called it lettering on the arena | Decision corrected; the photographer's written permission is a launch blocker |
| 4 | HARP was "all on a Raspberry Pi 5" in its plate and diagram, while the page's own clips show a laptop on the base | "Built around a Raspberry Pi 5"; the diagram's core is the onboard computing; the facts file asks what runs where |
| 5 | Smaller claims beyond the sources: ReFlex's Pi "in the hand", an audit log "of every change", Bovine Sense's monitoring stated as built | Each says what its source says: no location for the Pi, "audit logs", and Bovine Sense "is designed to" |
| 6 | The accessibility statement claimed axe at six widths and with JavaScript off | axe now runs on every page at 1440 and 390 px, and the statement says exactly what is tested. axe cannot run in a page with JavaScript switched off |
| 7 | Printed pages had no visible logo: the footer printed the white logo onto white paper | Print carries the logo on its black panel at the top, checked by rendering the printed PDF of a case study and the checklist |
| 8 | The privacy notice did not mention the address the form endpoint keeps for its rate limit, which was never cleared, and described an analytics switch the build does not have | The notice says what is kept, for how long and where; old addresses are now cleared; the switch sentence appears only with analytics on |
| 9 | Structured data said "not a search marketing agency" while Growth sells search | "Not connected to similarly named marketing agencies" |
| 10 | The form's fold-out sections gave no visual cue | The FAQ's plus mark, turning as it opens |
| 11 | A line could start with a comma in the home page's evidence lists | Each comma stays with its name |

It could not check the live source sites (it had no external access, so it used `docs/research/01-current-site.md`), render printed pages as images (done since, as above), watch every clip end to end (it checked all seven poster frames and both Auto Vendi clips), or use a screen reader, and it tested hosting redirects and email only through the local server, the config files and the outbox. Every gate ran again after these fixes.

### Third review

A third fresh subagent reviewed SKYLOCK, the colour on hover and the motion, with print, keyboard, footage and performance checks of its own. It found ten things. Each was checked; its print, on-screen, focus and lime scripts were then run again on the fixed build.

| # | Found | Done |
|---|---|---|
| 1 | Printing straight after loading dropped every photograph that had not scrolled in, and its caption | Everything that hides or moves is for screens only, and `beforeprint` settles the page. Real PDFs went from 0 images to the same count as with reduced motion. Tested |
| 2 | SKYLOCK's source links led to pages that show the gun, and one would redirect back here after launch | The sources are named, not linked |
| 3 | Guesses stated as fact: what the STM32 does, that the gimbal turns to the prediction, that the gimbal is WhiteHat's own hardware, and a tripod in alt text that is not in the frame | Reworded to what the sources and the screen show, the diagram redrawn, and the launch check asks the owner |
| 4 | Focused links could be invisible (WCAG 2.4.7), in a block still waiting or one faded near the header | Focus now shows what it lands on, at once. Tested |
| 5 | Blocks in the bottom 8% of the screen were painted, then vanished until the next scroll, including the "Case studies" heading on /work/ | Only blocks wholly below the screen wait. The test's cut-off had the same mistake and moved with it |
| 6 | "Total targets" in the console's bottom bar, on the still, the clip and the poster | Cropped above the bar |
| 7 | The lime swatches faded on the style guide | They stay put |
| 8 | Comments and docs out of step: a lime band wipe that no longer existed, a wrong token name, "nothing is upscaled" | Corrected |
| 9 | Durations over 180 ms, and the drift cut the SKYLOCK name off its own still | The durations are recorded as the hover animation and arrival the owner asked for, not control state changes. Stills of screens no longer drift |
| 10 | /work/ on phones scored 94 with a layout shift of 0.137, on a page the gate never measured, from the filter appearing late. Colour photographs are 13% heavier as AVIF, and the motion CSS fails the unused CSS audit | The filter keeps its place and /work/ joined the gate. The other two are accepted as the cost of the colour and the motion |

It confirmed that anchor links land with their heading visible, resizing hides nothing, the phone menu works, nothing is hidden with JavaScript off or with reduced motion, colour works on hover, on a work row, on focus, on touch and while playing (in Edge), the motion causes no layout shift, the gate's intro and the how-we-work trace are untouched, and the CSP holds. No gun, person or other organisation's logo appears in the SKYLOCK media, checked at ten frames a second across the cut. It could not test the back and forward cache: headless Chromium reloaded the page instead of restoring it, and the reload was fine.

## Known limits

- The clips are muted until captions exist; each has a full text description.
- The hero and photograph drift use CSS scroll-driven animations, which Chrome, Edge and Safari 26 have and Firefox does not yet; Firefox shows everything else, the reveal, the fade away and the colour on hover included.
- The test browser cannot play H.264, so clip playback is not in the test suite. It was checked in Microsoft Edge on 6 November 2026 (see Version 2), and "a clip stays in colour while it plays, and returns to black and white when paused" was checked there once.
- The page's black and white is a CSS filter over the colour photograph. A browser with CSS turned off shows colour.
- No machine has sent a real form: Cloudflare in front of Web3Forms stops automated browsers, so the suite stubs it. A probe with no access key confirmed that Web3Forms allows browser requests from any origin. Send one real brief from a normal browser, and with and without JavaScript after deploying; the return to the thank-you page after a plain form only works on the live domain.
- The procurement record and the footer legal line fill in as facts arrive. Nobody outside has reviewed the legal pages or the export question: the owner accepted them as they stand.
- Lighthouse and axe are automated. They catch a large share of problems, not all. The keyboard and visual checks above were done by test and by eye; a pass with a screen reader by a regular screen reader user is recommended before launch.
- The gates test the production build, not a dev server. On 6 November 2026 a long-running dev server held content parsed with an old schema while every gate passed. The repair and the reason are in `docs/DECISIONS.md`.
- A scene on a phone held sideways keeps its 640 px minimum, past the screen's height, so its small print stays readable.
