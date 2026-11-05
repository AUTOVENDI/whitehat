# WhiteHat Design Studio website: build brief

Build the new website for WhiteHat Design Studio and take it to launch-ready. WhiteHat is an engineering design studio with offices in Pakistan and the UK. It designs hardware, software, AI and growth as one system. The site has to make a founder, CTO or head of operations trust an unfamiliar studio enough to talk to an engineer.

## 1. Your freedom

This brief is the floor, not the ceiling.

- You are not limited to the pages, components, tools or ideas named here. Research widely, follow what you find, and build whatever makes the site better for a buyer. Record the reason in `docs/DECISIONS.md`.
- Go well beyond a good first version. If something is merely fine, redo it. Take as long as the work needs.
- Keep going through every phase without waiting for approval. Make the call, record it, move on.
- Only the brand kit's rules and sections 3 and 4 are fixed. They protect truth and identity. Inside them, take real creative risks.
- Stop and ask only before spending money, deploying publicly or changing DNS. If a fact is missing, keep building and list it (section 3).

Working method:

- Create a short `CLAUDE.md` with the hard limits, the lime rules and the commands, pointing back to this file. Re-read this file at the start of each phase.
- Use subagents for research and review so they do not fill your main context.
- Initialise git and commit at each milestone.
- If a frontend design skill is available in this session, load it before you design.

## 2. Read this first

The brand kit is in this directory, normally `WhiteHat-brand-kit/`. Treat it as read-only: copy what you need into the site and keep the kit out of the deployed output.

1. `README.txt`, then all of `WhiteHat-brand-guidelines.pdf`. The messaging chapter holds approved copy. The website items in the rollout chapter are in scope.
2. `tokens/`: exact colours, type, spacing and chamfers. Use these values, never approximations.
3. `web/index.html`: a working home page starter with the switches. Treat it as the minimum standard, not the design to copy.
4. `logo/svg`, `icons`, `fonts/web`, `app-icons`, `social`, `motion`: use the supplied files.
5. https://www.whitehatdesignstudio.com/ and https://www.whitehatdesignstudio.com/project_details.html: the current site, for facts only. It breaks many of the rules below, so do not copy its wording or look.

If the kit and this brief disagree, this brief wins. The only intended disagreement is lime, in section 4.

## 3. Hard limits

**Logo and hat**

- Use the logo files as supplied. Never recolour, retype or redraw them. Show the logo at least 180 px wide in the site header so DESIGN STUDIO can be read.
- The hat is always white, and `grey-600` when switched off. The big hat appears once per page, low on a black panel, with its brim running off the right edge.

**Truth**

- Invent nothing: no results, clients, quotes, people, part numbers, certifications, logos or statistics. Do not mention headcount.
- No stock photos and no generated images. Use real photographs from the current site where the brand kit allows them, in high-contrast black and white as the imagery chapter describes. Client sites need written permission, so list those. Where no photograph exists, draw a true system diagram from known facts using traces. No empty grey photo slots in production.
- Keep every fact only WhiteHat can supply in one content file. An empty fact means the row or section does not render. Square-bracket placeholders never reach a production build.
- `npm run check:launch` lists every missing fact and fails, so previews can deploy and launch cannot. Expect these to be missing: registered company name, place of registration, number and registered office; office addresses; main email domain; confirmation of the three commitments (named engineers, readable test results, files handed over); measured results; named customer quotes; photographs; engineers' names; growth results.

**Voice**

- Write like the chief engineer on site explaining the job to the person paying for it. Use we and you. Say what it does.
- Sentence case everywhere. No exclamation marks, emoji, em dashes or en dashes.
- Banned: cutting-edge, innovative, next-gen, revolutionary, seamless, world-class, leading, synergy, unlock, empower, transform, zero downtime, flawless, and "solutions" as a noun on its own.
- Numbers carry a unit and a condition. Give durations in calendar days.
- Write WhiteHat Design Studio on first mention and in every page title, then WhiteHat, one word. Never White Hat or Whitehat. Keep "Hardware, software, AI and growth" close to the name wherever a reader has no other context, because "design" can suggest graphic design.
- Actions, word for word: Talk to an engineer. See the work. Send your brief. Read the case study. Request the capability statement.
- Start from the approved copy in the messaging chapter. Write new copy in the same voice.

## 4. Lime: the one change to the brand

The brand book says no accent colour. For this website only, that is overridden: add lime `#C6F432`. The rest of the colour chapter still applies. Black stays `#000000` and white stays `#FFFFFF`. The logo, print, decks and social images stay as supplied.

**The rule: lime means live.** Every lime pixel answers "what is switched on?" or "what should I press?" If it answers neither, it is not lime.

Keep the tokens in one file, so the accent can be changed or removed in one edit. Map the kit's `accent`, `accent-hover` and `on-accent` to them for primary buttons in the site's own token layer.

| Token | Value | Use |
|---|---|---|
| `lime` | `#C6F432` | Fills and live marks |
| `lime-hover` | `#A9D61F` | Hover on lime fills |
| `on-lime` | `#000000` | Text, icons and the inner focus ring on lime |

**Where it goes**

1. **The primary action.** "Talk to an engineer" is a lime fill with a black label and the pin 1 cut. Show at most one lime button in any viewport. For example, the header action stays outlined while any other lime button or band is on screen, and fills lime otherwise.
2. **The AND gate.** An input that is on has a lime pad and a lime trace running to the hat. Off is `grey-600`. The output value Y = 1 can be lime text. Labels stay white. State must also show as words and numbers, never colour alone.
3. **One closing band per page, at most.** A full-width lime ground with black type, holding the final call to action. The button on it is black with a white label. This is the only lime ground on the site, and it is what brings a page near 10%: a 450 px band on a 5,700 px page is about 8%, while buttons alone come to under 1%. Leave it off the contact and legal pages.
4. **Small live details.** The one lit row of the truth table (lime fill, black text) and text selection. Add others only if they pass the rule.

**Where it never goes**

- The logo, the hat, favicons or social images. The hat lights white.
- Headlines, including single accented words. Body text, links, legends or decorative icons.
- Text, lines or icons on white: lime on white is 1.28:1. On white, lime is only a fill holding black text, and controls get a 2 px black outline.
- Test results. Lime on black sits very close to `pass` (1.22:1 between them), so logs and status tags stay `pass` and `fault` with their word and icon, with no lime beside them.
- Gradients, glows, tints, transparency, lime-tinted greys or tinted photographs. It stays flat and hard-edged, like an indicator on a board.

**Share.** About 90% black and white, split roughly evenly, and about 10% lime. Treat 10% as a ceiling, not a quota: never add lime just to reach it. Measure it (section 9).

**Checked contrast.** Lime on black 16.4:1, lime on `grey-900` 13.6:1, `lime-hover` on black 12.3:1, lime against `grey-600` 5.5:1.

**Let the owner compare.** Add a build flag that falls back to the kit's black and white primary states. Put home page screenshots of both versions in the QA report, desktop and phone.

## 5. Research before design

Do this thoroughly and write it to `docs/RESEARCH.md`, with a source link and a "so what for this site" on each finding. Use today's sources rather than memory. The kit's research is a starting point: re-check any figure before relying on it, and do not quote market sizes on the site. Stop when new sources stop changing your decisions.

- **The current site.** Every page: what to keep as fact, what to fix, which URLs need redirects.
- **The category.** Revisit the sites measured in the research chapter, then find at least ten more: the best engineering studios, robotics companies, hardware consultancies and industrial design firms you can find. Screenshot them. Note what they prove and how, what has become a cliché, and what nobody does yet.
- **Lime on black.** Anduril's site (`#DFF140` on black) is in the kit's research, and black with an acid accent is also a common AI-generated template. Study how the combination gets used, then work out how WhiteHat avoids reading as a defence brand or a template.
- **Buyers.** How founders, CTOs, heads of operations and procurement teams shortlist an engineering partner, what they check before a first call, and what makes them trust a studio based in Pakistan and the UK.
- **Search and AI assistants.** Real search terms per service and audience, a keyword-to-page map, and what helps assistants describe the studio correctly. Handle the name collisions listed in the kit.
- **Conversion.** Evidence on B2B contact forms and calls to action.
- **Standards and law.** WCAG 2.2 AA, Core Web Vitals, UK website disclosure rules for companies, UK GDPR and PECR for analytics and cookies. Flag anything that needs specialist review. You are not giving legal advice.
- **Stack.** Compare options against section 8 before you choose.

## 6. What to build, at minimum

Header: logo, four links (Services, Work, How we work, Studio), one action. Always black. Footer: logo, tagline, both offices, and a legal line with the registered details.

| Page | Must do |
|---|---|
| Home | Approved section order and copy. The hero holds the tagline, the big hat and the working AND gate. |
| Services index, Hardware, Software, AI, Growth | Who it is for, what we build, real evidence, how it connects to the other three inputs, what we do not do, and the questions buyers ask. Keep the A, B, C, D labels, and make all four inputs look equal. Growth has no published results yet: describe the work and how it is measured, and claim nothing more. |
| Work index and three case studies | Quality inspection and production monitoring, HARP, Auto Vendi. Real facts, a spec plate (sector, inputs, built with, does, result), and what was tested and how, once known. |
| How we work | The five steps, shown as a real sequence with traces. |
| Studio | What the name means, the three commitments, both offices, named people when supplied, what we do not do. |
| Contact | Talk to an engineer. "One sentence is enough." The form must really send, with validation, errors that say how to fix the problem, spam protection without a captcha, and a fallback without JavaScript. |
| Capability statement | A request form only. |
| Privacy, terms, 404 | Real pages. Flag the legal drafts for review. |

Every commercial audience in the strategy chapter should find its own fear answered within two clicks.

**Go further.** These are starting points, not a limit. Build the ones your research supports, and add your own:

- A weak input check: a few plain questions that show which input puts a buyer's product at risk, then prefill their brief.
- A handover checklist: a printable page on what a client should demand when a supplier finishes.
- A page for procurement teams: checkable company facts, commitments and the NDA process.
- The log: a section for short dated test clips, including failures, ready for the first real one.
- Print styles for case studies, per-page Open Graph images built to the brand rules, and a 404 that reads "Output Y = 0".

## 7. Design direction

Follow the brand book: Archivo Expanded, Archivo, B612 and B612 Mono; one cut corner and no rounded corners; traces at 0, 45 and 90 degrees only; no shadows; flush left; alternating black and white bands with long reading on white; large calm areas; one motion moment per page and 180 ms state changes.

The signature is the AND gate and the hat. Switch one input off and the hat goes dark and the message names what is missing. Make this the best thing on the site. One idea for the page's motion moment: the four inputs come on along their traces, then the hat lights, skipped under reduced motion.

Black with an acid accent is a common template look, so everything else must be unmistakably WhiteHat: the hat, the gate, real boards, spec plates, traces, legends and test logs.

- Take only the colour from the lime reference. Do not take its glow, italic accent word, corner statistics or floating dashboard cards.
- Also avoid: identical card grids and bento boxes, labels above headings, arrows appended to button text, tinted near-black, fade-and-slide on every section, scroll hijacking, custom cursors, particles and decorative circuit patterns.
- The test: cover the logo. Could a buyer still tell whose site this is? If not, keep going.

Before building, write `docs/DESIGN-PLAN.md`: the token layer, the type scale for desktop and phone, ASCII wireframes for each page, and the one memorable idea on each page. Then review it: mark anything that would appear on any black and lime template, and replace it. Build components on an unlinked, noindexed style guide page first, and check them on black, white and lime grounds.

## 8. Engineering

- **Stack.** Default to Astro with plain CSS and the kit's tokens, shipping almost no JavaScript. Choose differently only if research shows a clear gain, and record why.
- **Content.** Typed files or collections, so a non-developer can add a case study, result or quote without touching layout.
- **Hosting.** Deployable to any static host, with the form endpoint as a small serverless function and secrets in environment variables.
- **Accessibility.** WCAG 2.2 AA, 48 px targets, visible focus, a skip link, real buttons with `aria-pressed`, a live region on the output message, full keyboard use and reduced motion respected. Pages still make sense with JavaScript off.
- **Responsive.** 320 px to ultra-wide, using the phone type sizes in the type chapter.
- **SEO.** Unique titles with the full company name, descriptions, canonicals, sitemap, robots, JSON-LD (Organization with legal name once known, Service, case studies, breadcrumbs), and 301 redirects from old URLs including `project_details.html`.
- **Analytics.** Privacy-friendly, with no cookie banner unless the law requires one, and off until the owner supplies an ID. Track Talk to an engineer clicks, briefs sent and gate use.
- **Security.** Security headers, a strict CSP and `/.well-known/security.txt`.
- **Speed.** Self-host the fonts, preload only what the first view needs, and serve modern image formats with explicit dimensions.

## 9. Quality gates

Do not call the work done until all of these pass. Run them, read the results, fix the root cause and run again. `npm run check` runs every automated gate, against the production build.

| Gate | Pass means |
|---|---|
| Build | Clean production build, no console errors. |
| Copy lint | Rendered text has no banned word, em or en dash, exclamation mark, wrong name spelling or bracket placeholder. |
| Lime share | A script counts lime pixels in full-page screenshots at 1440 and 390 px and reports every page. No page is above 10%. |
| Accessibility | axe finds 0 violations on every page. A keyboard test of the gate and the form passes. |
| Behaviour | Playwright covers all 16 switch combinations, the message, reduced motion, JavaScript off, form errors and success, and the header action swap. |
| Lighthouse | Mobile and desktop, on home and one case study: Performance 95 or higher; Accessibility, Best Practices and SEO 100. |
| Layout | No horizontal scroll at 320, 390, 768, 1024, 1440 and 1920 px. |
| Links | No broken internal links or anchors. |
| Visual | Screenshot every page at 390 and 1440 px and look at each one. Fix what looks weak, not only what is broken. |
| Comparison | Put the home page beside the five best sites from your research. Say honestly where ours is weaker, then fix it. |
| Independent review | A fresh subagent checks the finished site against this brief and the brand book and reports real gaps only. Fix them and run the gates again. |

## 10. What to hand back

- The site, running locally with one command, and a README covering how to run, edit and deploy it.
- `docs/RESEARCH.md`, `docs/DESIGN-PLAN.md` and `docs/DECISIONS.md`.
- `docs/QA-REPORT.md` with the evidence: each gate's result, lime share per page, screenshots, and the lime and black and white comparison.
- `LAUNCH-BLOCKERS.md`: every missing fact, confirmation, permission or legal review, with who needs to supply it and where it goes.
- A closing message: what you built, what you added beyond this brief and why, and what blocks launch.
