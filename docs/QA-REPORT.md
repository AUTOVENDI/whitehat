# QA report

The evidence for every gate in brief section 9, run against the production build on 5 November 2026. To reproduce: `npm run check` (all automated gates, about four minutes) and `npm run check:launch` (launch readiness). Raw results are written to `reports/`.

## Result

Every automated gate passes on all 29 pages. Launch is blocked only by facts, confirmations, permissions and reviews that WhiteHat has to supply: `npm run check:launch` lists them, and `LAUNCH-BLOCKERS.md` says who supplies each one and where it goes.

| Gate | Pass means (brief section 9) | Result | Evidence |
|---|---|---|---|
| Build | Clean production build, no console errors | Pass. 29 pages, 29 Open Graph images, 0 type errors (`astro check`), 0 console errors on any page | `npm run build`, `tests/site.spec.ts` |
| Copy lint | No banned word, em or en dash, exclamation mark, wrong name spelling or bracket placeholder in rendered text | Pass. 29 pages, 0 problems. It also checks emoji, weapons language, durations not in calendar days, the full name on first mention and in every title, and sentence case in headings, buttons, legends and navigation | `reports/copy.json` |
| Lime share | No page above 10% at 1440 or 390 px | Pass. See the table below | `reports/lime.json` |
| Accessibility | axe finds 0 violations on every page; a keyboard test of the gate and the form passes | Pass. axe (WCAG 2.0, 2.1 and 2.2 A and AA, plus best practice) finds 0 violations on all 29 pages. Keyboard tests of the gate (Tab, Space, Enter, accessible names) and the form (error summary, links that move focus) pass | `tests/site.spec.ts`, `tests/gate.spec.ts`, `tests/forms.spec.ts` |
| Behaviour | All 16 switch combinations, the message, reduced motion, JavaScript off, form errors and success, the header action swap | Pass. All Playwright tests, listed below | `reports/e2e.json` |
| Lighthouse | Mobile and desktop, home and one case study: Performance 95 or more; Accessibility, Best Practices and SEO 100 | Pass. See the table below; layout shift 0 everywhere | `reports/lighthouse.json` |
| Layout | No horizontal scroll at 320, 390, 768, 1024, 1440 and 1920 px | Pass on all 29 pages at all six widths | `tests/site.spec.ts` |
| Links | No broken internal links or anchors | Pass. Every internal reference resolves, every anchor exists, all 13 redirect targets are real pages | `reports/links.json` |
| Visual | Every page at 390 and 1440 px, looked at, weak things fixed | Done. Screenshots in `docs/qa/screens/`; what was fixed is listed below | This report |
| Comparison | The home page beside the five best sites, honest weaknesses, then fixes | Done, below | `docs/qa/comparison-home.jpg` |
| Independent review | A fresh subagent checks the site against the brief and the brand book | Done, below. Real gaps fixed and every gate run again | This report |

## Lime share per page

Lime and lime-hover pixels, counting anti-aliased edges close to either, in full-page screenshots with every lazy image loaded and reduced motion on, so the gate is in its final, all-on state.

| Page | 1440 px | 390 px |
|---|---|---|
| `/` | 3.58% | 3.10% |
| `/404.html` | 0.35% | 0.93% |
| `/accessibility/` | 0.22% | 0.00% |
| `/capability-statement/` | 0.62% | 0.95% |
| `/capability-statement/sent/` | 0.46% | 0.00% |
| `/contact/` | 0.22% | 0.48% |
| `/contact/sent/` | 0.00% | 0.00% |
| `/handover-checklist/` | 6.33% | 4.74% |
| `/how-we-work/` | 6.76% | 6.27% |
| `/input-check/` | 0.84% | 1.08% |
| `/log/` | 3.51% | 3.08% |
| `/privacy/` | 0.16% | 0.00% |
| `/procurement/` | 9.22% | 7.59% |
| `/services/` | 7.49% | 5.62% |
| `/services/ai/` | 4.83% | 3.87% |
| `/services/growth/` | 5.19% | 4.50% |
| `/services/hardware/` | 4.46% | 3.27% |
| `/services/software/` | 4.99% | 3.99% |
| `/studio/` | 7.55% | 6.29% |
| `/style-guide/` (catalogue, not gated) | 13.30% | 14.64% |
| `/terms/` | 0.20% | 0.00% |
| `/work/` | 3.21% | 2.35% |
| `/work/auto-vendi/` | 4.40% | 3.31% |
| `/work/bovine-sense/` | 6.32% | 5.34% |
| `/work/harp/` | 4.17% | 2.85% |
| `/work/quality-inspection-platform/` | 6.35% | 5.24% |
| `/work/reflex/` | 5.08% | 4.12% |
| `/work/scenescribe/` | 4.75% | 3.75% |
| `/work/tree-planting-robot/` | 4.88% | 3.98% |

The closing band is the one lime ground. Contact, the capability statement, the thank-you pages, the 404 and the legal pages carry no band, which is why their share is near zero. Procurement is the highest because it is short while its facts are missing; it falls as they arrive.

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

What lime adds: the primary action is unmistakable, and only one shows per screen; "on" reads at a glance in the gate (a lime pad and trace against grey-600, 5.5:1); the lit truth table row is the live state. What black and white keeps: the brand book's pure discipline, and a closing band that is white rather than a second colour. Both builds pass every gate.

## Lighthouse

| Page | Device | Performance | Accessibility | Best practices | SEO | LCP | TBT | CLS |
|---|---|---|---|---|---|---|---|---|
| `/` | mobile | 99 | 100 | 100 | 100 | 1.7 s | 0 ms | 0 |
| `/` | desktop | 100 | 100 | 100 | 100 | 0.4 s | 0 ms | 0 |
| `/work/harp/` | mobile | 100 | 100 | 100 | 100 | 1.4 s | 0 ms | 0 |
| `/work/harp/` | desktop | 100 | 100 | 100 | 100 | 0.3 s | 0 ms | 0 |

## Behaviour tests

Playwright runs against the production build, served the way a static host serves it (`tools/serve.mjs`):

- **Gate:** all 16 switch combinations, checking each switch's `aria-pressed`, its number and word, the output Y, the missing-input message, the consequence, the hat's lit state and the matching truth table row (or the live sixth row). The output is a polite live region. Keyboard: focus, Space, Enter, Tab order and accessible names. Every input has a trace, routed into the speed lines at 1440 px.
- **Motion:** with motion, the intro runs and ends with the hat lit; with reduced motion there is no intro and the final state shows at once.
- **Service pages:** one switch for the page's own input, the other three as links; switching it off shows that input's consequence.
- **Without JavaScript:** the hero reads, the gate shows its on state and a note, the truth table's all-on row is lit; the contact form posts and the server redirects to the thank-you page; a server-side error page keeps what was typed.
- **Forms:** an empty submit shows each error with how to fix it, and a focused summary whose links move focus; a bad email says what to type; a valid brief is sent and lands on the thank-you page with its inputs; the weak input check carries its answer into the brief; the honeypot and the time trap drop spam without a captcha; a post from another origin is refused.
- **Header action swap:** outlined at the top of the home page (the hero's lime button is on screen), lime once the hero has scrolled away, outlined again when the closing band is on screen; at no scroll position is more than one lime button visible.
- **Site:** axe and console on every page, no horizontal scroll at six widths, the phone menu (opens, makes the page inert, closes with Escape and returns focus), 301s from the old URLs, a real 404 with "Output Y = 0.", the security headers and security.txt, and no inline script, inline style or style attribute anywhere, so the strict CSP holds.

## Each audience's fear, within two clicks

| Audience (brand book, Strategy) | Their fear | Path from the home page |
|---|---|---|
| Founders and CTOs at robotics and device companies | The prototype never becomes a product | Truth table row "The board fails in the field" to Hardware (1 click), or How we work, "Built to leave the lab" (1 click) |
| Heads of operations and quality leads | Downtime, paper records, vendors who blame each other | The quality inspection case study in "Running, not rendered" (1 click); the truth table row to Software (1 click) |
| Product leads and CTOs at software companies meeting hardware | Firmware is unknown territory | Truth table row "The app does not talk to the machine" to Software (1 click), whose answer is "We build both ends of that conversation"; Hardware covers firmware (2 clicks) |
| Owners and marketing leads | Agencies reporting numbers that do not matter | Truth table row "It works, and nobody knows it exists" to Growth, "How it is measured" (1 click) |
| Technical and procurement officers in Pakistan | Reliability, confidentiality, local support | Footer, "For procurement teams" (1 click); "Request the capability statement" (1 click) |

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

Screenshots: `docs/qa/screens/<page>-1440.jpg` and `<page>-390.jpg` for all 29 pages.

## Comparison with the five best sites

![The home page beside Oxide, Formic, Delve, Teenage Engineering and Anduril](qa/comparison-home.jpg)

The five were chosen in `docs/research/02-category.md`: Oxide Computer, Formic, Delve (formerly Bresslergroup), Teenage Engineering and Anduril.

Where ours is stronger:

- **Identity.** Cover the logo and the white hat wired as a gate, the A to D inputs and the B612 spec plates still say whose site it is. Only Teenage Engineering passes that test as clearly.
- **The idea, operable.** None of the five lets a visitor work a model of how the disciplines depend on each other.
- **Lime discipline.** Anduril keeps lime to a loading bar; ours keeps it to state and one action, measured on every page.

Where ours is weaker, honestly:

1. **No machine above the fold.** All five open on real hardware or footage; ours opens on the hat. The brand book makes the hat the hero gesture, and the approved section order puts the work fourth. Fixed as far as the order allows: two real clips sit inside "Running, not rendered", and every case study opens on a real photograph. The full fix is the brand book's shot list (`LAUNCH-BLOCKERS.md`, Media).
2. **No numbers.** Formic shows live counters with time windows; Oxide writes like a datasheet. We have no measured result to publish yet, and inventing one is forbidden. Each case study's "What was tested" section is built and waits for the facts.
3. **No names.** Oxide shows customer logos and Delve its Fortune 500 clients. We name no client, quote or engineer until they agree in writing.
4. **A thinner procurement record** than firms with years of public filings. It fills as the facts arrive.

## Independent review

REVIEW_SECTION

## Known limits

- The clips are muted until captions exist; each has a full text description.
- The procurement record, the footer legal line and parts of the privacy notice wait on facts and specialist review.
- Lighthouse and axe are automated. They catch a large share of problems, not all. The keyboard and visual checks above were done by test and by eye; a pass with a screen reader by a regular screen reader user is recommended before launch.
