# Design plan

Written before building, from the brand book (v1.0, November 2026), `WEBSITE-BRIEF.md` and the research in `docs/research/`. Each page has one memorable idea, and every idea is built from WhiteHat's own devices: the hat, the AND gate, traces, pads, spec plates, legends and test logs.

## 1. The system in one paragraph

The hat is the output. Everywhere it appears large, it sits low on a black panel with its brim off the right edge, and it is wired: input traces run into the hat's four speed lines, one per input, and an output trace leaves from the crown. When every input is on, the hat is white. When any input is off, it is `grey-600` and the page says which input is missing. Lime marks only live state (an input that is on, Y = 1, the lit truth table row) and the one thing to press. Everything else is black, white and the kit's greys.

## 2. Token layer

All colour lives in `src/styles/tokens.css`. Kit values are copied exactly; the site adds a semantic layer so lime can be swapped or removed in one edit.

| Site token | Black ground | White ground | Lime band | Mono build (`PUBLIC_ACCENT=mono`) |
|---|---|---|---|---|
| `--action` (primary button fill) | lime `#C6F432` | lime, with a 2 px black edge | black | white on black, black on white |
| `--action-hover` | `#A9D61F` | `#A9D61F` | `grey-800` | kit `accent-hover` |
| `--on-action` | black | black | white | kit `on-accent` |
| `--live` (pads and traces that are on) | lime | black | black | white on black |
| `--off` (pads and traces that are off) | `grey-600` | `grey-400` | black | unchanged |
| `--hat-on` / `--hat-off` | white / `grey-600` | n/a | n/a | unchanged |
| `--lit-row` (truth table) | lime fill, black text | lime fill, black text | n/a | black fill, white text |
| `--selection` | lime, black text | lime, black text | black, lime text | white or black |

Kit tokens used as they are: `surface`, `surface-raised`, `surface-sunken`, `ink`, `ink-soft`, `line`, `line-strong`, `trace`, `focus`, `pass`, `fault`, spacing `space-1` to `space-10`, chamfers 8, 16 and 32 px, `stroke-trace` 2 px.

Rules the tokens enforce:

- Lime never reaches text, lines or icons on white: on white, `--live` is black.
- `pass` and `fault` keep their kit colours and always carry their word and icon. No lime beside them.
- No token has transparency, a gradient or a tint.

## 3. Type scale

Archivo Expanded for display and headings, Archivo for reading, B612 for legends and plates, B612 Mono for logs only. Fluid between 390 and 1440 px.

| Style | Phone (390 px) | Desktop (1440 px) | Line height | Weight | Tracking |
|---|---|---|---|---|---|
| display-xl | 52 px (brand book: 48 to 56) | 96 px | 0.98 | 650 | -0.022 em |
| display-l | 40 px (brand book) | 72 px | 1.0 | 650 | -0.022 em |
| heading-1 | 34 px | 48 px | 1.06 | 650 | -0.018 em |
| heading-2 | 28 px | 36 px | 1.12 | 650 | -0.015 em |
| heading-3 | 21 px | 24 px | 1.25 | 600 | -0.008 em |
| lead | 19 px | 21 px | 1.45 | 400 | 0 |
| body | 17 px | 17 px | 1.55 | 400 | 0 |
| small | 14 px | 14 px | 1.5 | 400 | 0 |
| button | 16 px | 16 px | 1.2 | 600 | 0 |
| legend | 13 px | 13 px | 1.4 | 400 | 0 |
| legend-small | 12 px | 12 px | 1.4 | 400 | 0 |
| log | 13 px | 13 px | 1.5 | 400 | 0 |

Measures: body under 75 characters (34 em), lead under 60 (27 em). display-xl once per page.

## 4. Layout

- 12 columns on desktop, 32 px gutters, side margins from 16 px (phone) to 64 px, content up to 1312 px wide and flush left.
- Sections alternate black and white bands. Long reading always sits on white.
- Section spacing from 64 px (phone) to 96 px (desktop).
- One cut corner, top left, 45 degrees: 8 px on buttons and tags, 16 px on plates, 32 px on large images and panels. Form fields, table cells and full-bleed bands stay square.
- No shadows, no radii, no gradients.
- The header is black, sticky, 80 px tall on desktop and 64 px on phones, with the logo 200 px wide on desktop and 180 px on phones.

## 5. Components (built first on `/style-guide/`)

| Component | What it is |
|---|---|
| Header | Logo, Services, Work, How we work, Studio, and the action. The action is outlined while another lime button or the band is on screen, and lime otherwise. On phones a Menu button opens a black panel. Without JavaScript the Menu link jumps to the footer navigation. |
| Big hat | The kit's mark path at 45 to 55% of the panel width, 8.5% of its own width past the right edge, 44 to 64 px above the panel's foot. White or `grey-600`. |
| Gate | Four switches (real buttons with `aria-pressed`), a lime or grey trace from each switch pad into one of the hat's four speed lines, an output trace from the crown to the Y readout, and a live region with the message. |
| Switch | A cut-corner button: input letter, name, the value as a number and a word ("1 on", "0 off"), and a pad. |
| Truth table | B612 table, A, B, C, D, Y and what happens. The row that matches the gate is lit. Each row links to the page that fixes that input. |
| Pinout | The hat with four labelled input pins and one output: the service map. Static, with white pads. |
| Spec plate | Outlined plate with a 16 px cut: sector, inputs, built with, does, result. A row with no fact does not render. |
| Board diagram | A true system diagram for each project, drawn in SVG with 0, 45 and 90 degree traces that end on the plates they connect, and B612 legends, from facts only. |
| Log entry | Date (when known), project, inputs, what was tested, a muted black and white clip with a poster, what it shows, and a pass or fault tag only when a result is known. |
| Step sequence | Numbered square pins joined by one trace, horizontal on desktop and vertical on phones, ending on one pad at the output on How we work. |
| Closing band | The one lime ground: "Tell us what has to work.", one line, and a black "Talk to an engineer" button. Not on contact, capability statement or legal pages. |
| Form field | Square, 48 px tall, B612 label, hint, error with the fault icon and a sentence that says how to fix it. |
| Footer | Logo, tagline, descriptor, social links, the office as a plate, navigation, the legal line (renders when the registered facts exist), and a silkscreen legend with the site revision and build date. |

## 6. Pages, wireframes and the one idea on each

Widths: desktop drawn at 1440 px, phone at 390 px. `▓` is a black band, `░` a white band, `▒` the lime band, `◖` the big hat.

### Home: the working AND gate

Idea: the hero is a working AND gate. Switch any input off and the hat goes dark, the message names the missing input, and the matching truth table row lights below.

```
Desktop
▓ [logo]                      Services  Work  How we work  Studio  [Talk to an engineer]
▓
▓ For when it all                                                Output Y = 1
▓ has to work.                                                   It works, and customers
▓                                                                  are using it.
▓ We design hardware, software, AI and growth                          │ output trace
▓ as one system, so nothing falls between suppliers.              ◖◖◖◖◖◖◖◖◖◖
▓ [Talk to an engineer]  [See the work]                       ◖◖◖◖◖◖◖◖◖◖◖◖◖◖
▓ ┌─A traces rise and run right into the hat's speed lines ──▶ ◖◖◖◖◖◖◖◖◖◖◖◖◖◖◖◖◖
▓ │┌─B ──────────────────────────────────────────────────────▶ ◖◖◖◖◖◖◖◖◖◖◖◖◖◖◖◖◖◖
▓ ││┌─C ─────────────────────────────────────────────────────▶ brim runs off ──────▶
▓ [A Hardware 1][B Software 1][C AI 1][D Growth 1]
▓ An AND gate switches on only when every input is on. Switch one off.
░ Every input has to be true.        A B C D Y  What happens
░ (lead)                             0 1 1 1 0  The board fails in the field.   Hardware
░                                    1 0 1 1 0  The app does not talk...        Software
░                                    1 1 0 1 0  The model works in the lab...   AI
░                                    1 1 1 0 0  It works, and nobody knows...   Growth
░                                    1 1 1 1 1  It works, and customers...  (lit row)
▓ One studio, four inputs.  Four equal rows: letter, name, line, what it includes, evidence
░ Running, not rendered.  Three case rows: photo or diagram, title, one line, spec plate
░                         More from the bench: SceneScribe, ReFlex, Bovine Sense, NERC
▓ Built to leave the lab.  Five pins on one trace, each step and what you get
░ What you get in writing.  (only when the commitments are confirmed)
▒ Tell us what has to work. One sentence is enough. An engineer will reply. [Talk to an engineer]
▓ footer
```

```
Phone
▓ [logo 180 px]                 [Menu]
▓ For when it all has to work.  (52 px)
▓ lead
▓ [Talk to an engineer]
▓ [See the work]
▓ Output Y = 1. It works, and customers are using it.
▓ [A Hardware 1][B Software 1]
▓ [C AI 1]      [D Growth 1]
▓   traces step down at 45 degrees onto the crown
▓        ◖◖◖◖◖◖◖◖
▓     ◖◖◖◖◖◖◖◖◖◖◖◖◖◖ brim off the right edge
░ the rest stacks in the same order
```

### Services index: the pinout

Idea: the service map is the hat's pinout. Four labelled inputs run into the hat, one output leaves it: "Y, the result: a product working in the market". Below it, a table of what fails between each pair of inputs.

```
▓ One studio, four inputs.                 
▓ lead
▓ A Hardware ●───────────────────▶ ◖◖◖◖◖◖◖◖
▓ B Software ●───────────────────▶ ◖◖◖◖◖◖◖◖◖◖◖
▓ C AI       ●───────────────────▶ ◖◖◖◖◖◖◖◖◖◖◖◖◖  ── Y the result
▓ D Growth   ●───────────────────▶ brim ───────▶
░ Four rows, one per input: line, includes, who it is for, evidence, [Hardware]
▓ Where products fail: the gaps between inputs (A and B, B and C...), with examples from our work
▒ band
```

### Hardware, Software, AI, Growth: one switch

Idea: the hero gate has one switch, this page's input. Switch it off and the hat goes dark with the truth table line for that input ("The board fails in the field."). The other three traces stay on.

```
▓ Input A
▓ Machines that survive the real world.                 ◖ hat, four traces, three fixed on
▓ intro                                               [A Hardware 1] the only switch
▓ [Talk to an engineer] [See the work]
░ Who it is for: three rows, each "who, their fear in their words, our answer"
░ What we build: rows with a kit icon, title, one sentence and the project that proves it
▓ Evidence: the projects that use this input, as plates (Growth says plainly there are none yet)
░ How it connects to the other three: three traces from this input to the others, each with a real example
░ What we do not do (claims, once confirmed)
░ Questions buyers ask (native details and summary)
▒ band
```

### Work index: filter by AND

Idea: the four switches return as a filter with AND logic. Switch inputs on and the list keeps only work that used every one of them; the readout says how many and names the gap honestly ("No published project uses D growth yet").

```
▓ Running, not rendered.
▓ lead
▓ [A][B][C][D] switches       Y readout: 7 projects
░ Case studies: three wide rows with photo or diagram and spec plate
░ Prototypes, research and competition: four rows, labelled as what they are
▓ The log: latest clips
▒ band
```

### Case study (and project) pages: the board

Idea: each project is drawn as a board. A true system diagram, in traces and plates, shows how the parts connect, built only from facts on the page. The spec plate sits next to the title, and the clips sit in a log.

```
▓ Work / HARP
▓ HARP, an assistive humanoid robot            ┌ spec plate ─────────┐
▓ one sentence                                 │ Sector  ...         │
▓                                              │ Inputs  A, C        │
▓                                              │ Built with ...      │
▓                                              │ Does    ...         │
▓                                     ◖ hat    └─────────────────────┘
░ Lead photograph (black and white, 32 px cut) and caption legend
░ How it works: numbered steps beside the board diagram
▓ On film: clips from the log, each with what it shows
░ What was tested and how (when known) / What we do not claim
░ Sources
░ Next project
▒ band
```

Print: white ground, no header navigation, no band, plates and diagrams in black, source URLs printed.

### How we work: the sequence

Idea: the five steps are a single trace through five numbered pins that ends on one pad at the output, Y = 1. Each step says what happens and what we need from you; what you receive appears as each commitment is confirmed.

```
▓ Built to leave the lab.  (hat in the hero)
░ ●─ 1 Define what working means      what happens / you receive / we need from you
░ │
░ ●─ 2 Prototype the riskiest part first
░ │
░ ●─ 3 Test it where it will live, and share the log
░ │
░ ●─ 4 Deploy and hand over the files
░ │
░ ●─ 5 Launch, measure and improve
▓ The commitments behind the steps (when confirmed) and the handover checklist
▒ band
```

### Studio: the name, drawn

Idea: the meaning of the name, said plainly beside the big hat: the white hard hat marks the engineer responsible for the job; in computing a white hat uses their skill in good faith. Together, the person accountable, acting straight.

```
▓ What the name means (hat)
░ The three commitments (when confirmed)
░ The office as a plate: country, city, address, email, phone, WhatsApp, hours (rows render when known)
░ People (when supplied)
░ What we do not do
░ How to check us: procurement page, capability statement
▒ band
```

### Contact: one sentence

Idea: the form opens with one large field, "What has to work?", and the hint "One sentence is enough." The four inputs return as switches inside the form, already set if the visitor came from the gate or the input check.

```
▓ Talk to an engineer.
▓ One sentence is enough. An engineer will reply.
░ [What has to work?        ]   Office plate: email, phone, WhatsApp
░ [Your name] [Work email]
░ Which inputs are involved? [A][B][C][D]   What happens next (when confirmed)
░ [Send your brief]
```

No closing band on this page.

### Capability statement: the request

Idea: nothing but the form, and one sentence about what the statement covers. No band.

### Procurement: the record

Idea: one large spec plate of checkable company facts, each with where to check it. Rows render only when the fact exists, so the page never shows a blank.

### Handover checklist: the bill of materials

Idea: a printable checklist grouped by input (A, B, C, D, Y), laid out like a bill of materials, with tick boxes that print empty.

### Weak input check: four questions, one gate

Idea: four plain questions set the four switches. The hat lights only if every answer holds, the page names the weak input, and "Send your brief" carries the answer into the contact form.

### The log: test clips

Idea: a test log, literally. B612 Mono lines for each entry, with the date when known, the input letters, what was tested, and a muted black and white clip.

### 404: Output Y = 0

Idea: the hat, dark. "Output Y = 0." The missing input is the page itself.

### Privacy, terms, accessibility

Long reading on white under a short black hero with the hat. No band.

## 7. Motion

One moment per page, 180 ms state changes, nothing under reduced motion. Since 5 November 2026 the owner has asked for more ("scroll in, fade in, fade out and everything"), which overrides the brief's "avoid fade-and-slide on every section". The moments below stay; the rest is calm and the same everywhere (`src/styles/motion.css`):

- Page heroes rise in on arrival, the hat switches on, and the hero drifts up and fades as the page scrolls on.
- Pages cross-fade into each other.
- Blocks rise into place as they scroll in, a few at a time in reading order, and fade and lift away as they near the header. Only blocks the reader has not reached are hidden, and only with JavaScript.
- Photographs scan in from the left and settle from a slight zoom; large ones drift a little inside their frames. They rest in black and white and show their real colour on hover, on focus, and on phones while they cross the middle of the screen. Clips do the same, and stay in colour while they play.
- Diagrams draw their traces after their plates rise in.
- Lime never fades: lime buttons, switches and the truth table rise without fading. The band's heading and lead are black on lime and fade like other text; its button rises without fading.
- Reduced motion stops all of it; colour still changes, at once.

| Page | The moment |
|---|---|
| Home | The four input signals run along their traces into the hat one after another, then the hat lights and Y = 1 appears. |
| Service pages | The same, once, for the page's own gate. |
| Work index, input check | None on load. Switches change in 180 ms. |
| How we work | The trace through the five steps draws once when it first comes into view. |
| Everything else | None. |

## 8. Accessibility built in

- Switches are buttons with `aria-pressed`; their name is the input ("A Hardware"); the value is shown as a number and a word.
- The output message is a polite live region.
- Every image has alt text that says what is in it; every clip has a text description, because the clips are muted.
- Targets are at least 48 px. Focus is a 2 px ring, inside the fill on cut-corner buttons.
- Without JavaScript: the gate shows its on state and a note, the menu link jumps to the footer, forms post to the server and redirect.

## 9. Review: what a black and lime template would also have

Read against `docs/research/02-category.md` (the Torq and Neoner Framer templates, Anduril, Saronic, Dexory, Modal and the defence sites) before building. Each line marks something in the first draft of this plan that a template would also have, and what replaced it.

| In the first draft | Why it reads as a template | Replaced with |
|---|---|---|
| A lime "status" pill in the header ("Accepting projects") | Fake live status is the most copied template trope; a chip that is always green is a lie | Nothing. The only live states are ones the visitor can change: the gate and the work filter |
| Lime outline on secondary buttons | Lime spread across several controls per screen (Saronic, Dexory) | Secondary buttons are white-outlined; one lime button per viewport, enforced by the header swap and a test |
| Mono capitals for labels and buttons ("TALK TO AN ENGINEER") | Defence and robotics templates use mono capitals; the brand book demands sentence case | Sentence-case Archivo on every button; B612 only for legends, plates and the log |
| Counters in the hero ("7 robots built, 4 inputs") | Corner statistics, and numbers without conditions | No counters. Numbers appear only as measurements with their conditions, from the facts file |
| A dot-matrix or circuit background behind the hero | Decorative circuit patterns are exactly what every "tech" brand does | Empty black. The only lines are the five traces, and each one connects two real things |
| Floating dashboard cards over the hero | A template staple | The gate's switches sit on the panel like parts on a board; no card floats over the hat |
| Lime underline on the active nav item | Lime as decoration | A 2 px white underline |
| A lime-tinted photograph in the work section | Tinted photographs are banned | High-contrast black and white, untinted |
| Fade-in on every section | The brief said avoid it; the owner asked for it on 5 Nov 2026 | Long, soft rises with no bounce, only for what the reader has not reached, never on lime |
| "Mission" in the studio copy | Defence voice | "What the name means": the white hard hat and the person accountable |
| A bento grid of the four services | Identical card grids are banned | Four equal rows with the input letter, a pad and the truth table consequence |
| Lime on the truth table's Y column | Lime on white as text | The one lit row is a lime fill holding black text, as the brief allows |

The cover-the-logo test: with the logo hidden, the hero still shows the white hat wired as a gate, the A B C D inputs, spec plates in B612 and a truth table. No other site in the sample has any of these.

## 10. Changes made while building

| Plan | Built | Why |
|---|---|---|
| Spec plate beside the title in the case study hero | Spec plate beside the lead photograph | In the hero it crowded the hat's crown |
| Traces into the hat at every width | Into the speed lines at 1100 px and up; into the brim from below on narrower screens | Under 1100 px there is no room left of the hat |
| Photos at column width | Capped by source size, tall photos cropped to 4:5 | Several sources are 478 px wide video frames |
| A home page without clips | Two clips from the log inside "Running, not rendered" | The comparison with Oxide, Formic and Delve showed real machines too far down the page |
