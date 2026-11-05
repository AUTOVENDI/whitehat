# Research

Carried out on 5 November 2026 with live sources: the current site and the TechXpert portfolio read with curl and a browser, 76 category sites measured and screenshotted in Chromium (`docs/research/screens/`), and buyer, search, standards, law and stack sources from 2025 and 2026. Three research subagents did the category, buyer and standards work; their full reports follow this summary. Nothing here is quoted on the site: the figures stay internal, and no market size appears anywhere.

## The findings that shaped the site

| Finding | Source | So what for this site |
|---|---|---|
| The current site has two pages, no robots.txt or sitemap, the name spelt "White Hat" in its title, three banned words in its description, a gun photograph under "AI Object Tracking", and privacy and terms links that go nowhere. | [whitehatdesignstudio.com](https://www.whitehatdesignstudio.com/), read 5 Nov 2026 | Every rollout item in the brand book is fixed; old URLs redirect; the gun is gone. |
| The TechXpert engineering portfolio shares HARP, Auto Vendi and SKYLOCK with WhiteHat and adds SceneScribe, ReFlex, Bovine Sense and a NERC tree-planting robot, with real photographs, diagrams and clips. | [techxpert.io/portfolio](https://www.techxpert.io/portfolio) | Eight projects on the site. SKYLOCK was held back at first and leads since the owner asked (5 Nov 2026); the four extra projects are listed for the owner to confirm. |
| The Bovine Sense presentation clip carries a generator's watermark. | Frame inspection of `bovine-sense-demo.mp4` | Excluded; the real tag photograph is used. |
| Nobody in the category lets the visitor operate a model of how the disciplines depend on each other; templates fake live systems without behaviour. | [docs/research/02-category.md](research/02-category.md) | The AND gate is unclaimed ground. It is fully operable, keyboard first, with state in words and numbers. |
| Framer robotics templates now copy the look WhiteHat planned: mono spec readouts, "systems nominal" chips, even a "Talk to an engineer" button. | Torq and Neoner templates, in 02-category | The difference must be true values: a gate that really works, real machines, dated clips, and nothing that pretends to be live. |
| Only 7 of 76 sites use lime, and lime alone does not make a defence look; capitals, mono labels, tinted grounds, vehicle footage and mission copy do. | 02-category, lime section | Sentence-case Archivo on every button, pure black and white grounds, one lime button per viewport, no lime bar at the top, no glow or accent words. |
| Nobody publishes their own test logs, and nobody lists what the client receives at handover. | 02-category, "What nobody does yet" | The log and the printable handover checklist are new ground for the category. |
| Buyers rank their shortlist before first contact, which comes 61% of the way through buying; engineers trust vendor engineers most and prefer email for first contact. | [docs/research/03-buyers-search-conversion.md](research/03-buyers-search-conversion.md) | "Talk to an engineer" stays the main action; email addresses sit beside the form; proof pages carry the weight. |
| Contact forms convert worst of all form types; extra required fields cost completions. | 03, conversion | One step, two required fields, phone optional with its reason, no captcha, a reply promise only once it is kept. |
| Procurement is a decision-maker in about half of purchases; Pakistani tenders screen on ISO 9001, PEC, e-PADS and tax status. | 03, buyers | A procurement facts page whose rows appear only when the facts exist. |
| Re-checked brand kit figures: SurveyMonkey and Reddit confirmed (wording corrected), TrustRadius 74% and 53% confirmed with a narrower 94%, G2 confirmed for software buyers only, Pakistan IT exports confirmed by State Bank data. | 03, section 2 | Used internally only, with their qualifiers. |
| Google says llms.txt and special markup are not needed; assistants describe the studio today from a LinkedIn post about defence work. | 03, AI assistants | No llms.txt; consistent naming and Organization markup; the defence post is listed for the owner. |
| Name collisions beyond the kit's list: a London search agency spelt "Whitehat", WhiteHat Jr, WhiteHat VPN, White Hat Studios. | 03, disambiguation | A visible "not connected" answer on the studio and procurement pages; categories, not company names, in the markup. |
| The UK statistical-purposes exception for analytics has been in force since 5 February 2026, with conditions: clear information and a simple, free way to object. | [docs/research/04-standards-law-stack.md](research/04-standards-law-stack.md) | No cookie banner; cookieless Plausible only when configured; a "Stop counting my visits" control; Global Privacy Control respected. |
| A UK registered company must show its registered name, part of the UK, number and registered office on its website. | 04, disclosure | The footer legal line renders from the facts file and launch fails without it. |
| Astro 7.4's `<Font>` component and its CSP feature work through inline tags and a meta policy, which cannot carry `frame-ancestors`. | 04, stack | Hand-written `@font-face` with computed fallbacks, no inline anything, one strict header CSP. |
| Muted video with a full text description meets WCAG 1.2.1 for video-only media. | 04, WCAG | Sound removed from every clip; each clip has a description that says what happens. |
| Cloudflare's `send_email` binding or Netlify with Resend are the cleanest form backends; Vercel Hobby is non-commercial only. | 04, forms | One endpoint with adapters for all three hosts, chosen by environment variable. |

## Where to read more

1. [The current site and other sources of fact](research/01-current-site.md)
2. [The category, and lime on black](research/02-category.md) (screenshots in `research/screens/`)
3. [Buyers, conversion, search and AI assistants](research/03-buyers-search-conversion.md)
4. [Standards, law and stack](research/04-standards-law-stack.md)

The full text of each follows.
