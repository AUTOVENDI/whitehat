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


---

## The current site, and other sources of fact

Fetched and read on 5 November 2026 with curl and a browser. Raw copies were kept outside the repo. Nothing here is copied for its wording or look: the brief allows the current site for facts only.

### Method

- Downloaded `https://www.whitehatdesignstudio.com/` and `/project_details.html`, every asset they reference, and probed the common URLs (`robots.txt`, `sitemap.xml`, `about.html`, `services.html`, `portfolio.html`, `contact.html`, `privacy.html`, `terms.html`).
- Read the dashboard recording frame by frame and the photographs at full size.
- Read the TechXpert engineering portfolio at `https://www.techxpert.io/portfolio`, which the owner asked us to use. It lists the same engineering work (HARP, Auto Vendi, SKYLOCK) plus four more projects.
- Checked `whitehatdesign.co.uk`, the domain of the UK email address, and the Companies House register.

### What the site is

| Item | Finding | So what for this site |
|---|---|---|
| Pages | Two real pages: `/` and `/project_details.html`. Navigation uses anchors `#home`, `#about`, `#services`, `#portfolio`, `#contact`. Every other probed URL returns 404. | Redirect both pages and keep the old anchors working (see redirects below). |
| Host | Vercel, with HSTS. The bare domain answers with a 307 (temporary) redirect to `www`. | Ask the owner to make the bare domain a permanent redirect when DNS moves. Canonical host is `https://www.whitehatdesignstudio.com`. |
| Search files | No `robots.txt`, no `sitemap.xml`. | Ship both. |
| Title and description | Title "White Hat Design Studio - Robotics & Automation Solutions". Description "Innovating Robotics & Automation Solutions for the Future. White Hat Design Studio specializes in cutting-edge robotics development...". | Wrong name spelling and three banned words. Every new title uses "WhiteHat Design Studio" in full. |
| Look | Inter at weights 300 to 900 from Google Fonts, a purple and teal gradient, a particle network (particles.js) and feather icons from jsDelivr with unpinned versions, Tailwind classes, rounded cards with shadows. | All replaced. No third-party scripts or fonts in the new build. |
| Logo | `logo-CNeVae8j.png` and `logo23-DPPtiKXx.png`, raster, used as the favicon too. | Replaced by the kit's SVG logo and favicons. |
| Legal | Footer says "© 2024 WhiteHat Design Studio. All rights reserved." Privacy and terms link to `#`. No registered company details, no office addresses. | Real privacy and terms pages, a legal line driven by `content/facts.yaml`, and a launch check that fails while the registered details are missing. |
| Download link | The project page links `hobdashboard.mp4` at the root, which returns 404. The real file is `/assets/hobdashboard-BtpB0iDP.mp4` (34.6 MB). | A broken link today. The new site does not publish this recording until the client agrees (see below). |

### Facts worth keeping

### Company and contact

- Two offices: United Kingdom and Pakistan. No addresses are published.
- UK: `contact@whitehatdesign.co.uk`, `+44 7922 236102`. Pakistan: `services@whitehatdesignstudio.com`, `+92 311 6391007`. The brand book's back page repeats these.
- Business hours "Monday to Friday, 9:00 AM to 6:00 PM", with no time zone. Not used until the owner confirms hours and time zone per office.
- `whitehatdesign.co.uk` is a Squarespace "Coming soon" parking page. The owner confirmed on 5 November 2026 that this domain is WhiteHat's too. So what for this site: the brand book says to choose one main email domain and redirect the other. Until the owner decides, both addresses stay as published, and the launch check lists the decision. We recommend `www.whitehatdesignstudio.com` as the one web address, because it carries the full name, and a permanent redirect from `whitehatdesign.co.uk` to it in place of the parking page. That is a DNS and hosting change for the owner to make.
- Companies House has an active private limited company called WHITEHAT DESIGN LIMITED, number 17358494, incorporated 23 July 2026, registered office Material Store House, 17 Powerhouse Lane, Hayes, England, UB3 1DT, with software and IT consultancy SIC codes ([register](https://find-and-update.company-information.service.gov.uk/company/17358494)). It matches the UK email domain, but nothing on the current site connects it to WhiteHat. So what for this site: it is listed in `LAUNCH-BLOCKERS.md` as a possible match for the owner to confirm or reject. It is not entered in the facts file, because publishing another company's details would be worse than leaving the row empty.

### Capabilities named on the current site

Robotics with ROS 2, SLAM, sensor fusion and motion control. Embedded systems on STM32 and ESP32, motor control, communications systems. YOLO-based detection, multi-object tracking (the site says "Multi-Object Training", which the brand book corrects) and edge deployment. Web apps, Android apps, dashboards, admin portals and workflow automation. No digital marketing anywhere. So what for this site: these become the "what we build" lists on the service pages, with the error corrected and Growth added from the brand book.

### Projects on the current site

| Project | Facts | Media | Decision |
|---|---|---|---|
| Digital quality data capture system (quality inspection and production monitoring) | Logs defects, marks fault locations, classifies items as accepted, rework or rejected. Management dashboards. Admin portal manages teams, bag models, shifts and QR codes. React and TypeScript, Tailwind CSS, Node.js and Express, PostgreSQL with Supabase support, Recharts, secure authentication, audit logs, Excel and PDF exports. | A 39.9 second screen recording, 1898 x 868, dated 5 September 2026 in its metadata. | Case study. Facts from the recording below. The recording itself is held back: it shows a named admin user and an "Invalid token" error, and the client has not given permission. A system diagram drawn from the facts replaces it. |
| HARP | Humanoid assistive robotic platform on a Raspberry Pi 5. Navigates by visual odometry and real-time perception, SLAM. Onboard language model for conversation. The site also claims gender classification and emotion detection. | One photograph, 962 x 1280, in a real room with the AUTOVENDI II robot and a roll-up banner behind it. | Case study. Gender classification and emotion detection are removed (brand book, and the EU AI Act point). |
| AI object tracking | "Real-time detection and multi-object tracking using YOLO, optimised for low-latency performance, integrated with control systems for active response." | Uses the automated gun photograph. | Not a separate project: it is the gun. The capability (detection and tracking) stays on the AI page without the project or its image. |
| SKYLOCK | Automated ground control station for aerial surveillance. TensorRT, YOLO, Ultralytics, Kalman filter prediction, PySide6, RTSP feeds, STM32. | Video: a screen recording of the SKYLOCK console tracking a drone, with an inset of the camera gimbal on its tripod. | Lead case study since the owner asked on 5 Nov 2026, from this recording. |
| Automated gun | Weapon project. | Two photographs. | Brand book: nowhere public. Not used, not stored in the repo. |
| Auto Vendi | Titled "Autonomous Vending Machine", described as a terrain-friendly delivery robot for smooth and rough ground, visual SLAM for mapping and obstacle avoidance, app-controlled compartment locks, last-mile logistics. YOLOv8, SLAM, Gazebo. | One photograph, 1066 x 912, cut out on black, showing AUTOVENDI II with hub-motor wheels on a linked suspension and a depth sensor under the lid. | Case study, retitled "Auto Vendi, an autonomous delivery robot" as the brand book directs. |

### What the dashboard recording shows

Read from the frames; all of it is visible on screen, so it is fact, but it stays unpublished until the client allows it.

- Two inspection points: inline inspections on the floor, counted per stitcher and per shift, and end-of-line batch inspection (total production, batches inspected, accepted, on hold, rejected).
- Measures on screen: first pass yield ("accepted batches without rework or rejection"), average daily output, best production day, most common fault, a QC inspector leaderboard and fault analytics.
- Admin portal sections: dashboard, plant display, inspectors, managers, stitchers, bags, contractor areas, shifts, faults and activity.
- Fault categories carry a process (end-line or inline): for example top panel size after zipper stitching, margin, SPI, slip stitch, double stitching, back process defects and stain. So what for this site: the sector is bag manufacturing, which the case study can say once the client agrees to be described.

### The TechXpert engineering portfolio

`https://www.techxpert.io/portfolio` ("Engineering. Made tangible.") lists seven projects with photographs, diagrams and test clips. HARP, Auto Vendi and SKYLOCK are the same projects as on WhiteHat's site, so this is the same engineering work. The owner asked for every project from both sites. So what for this site: all of them are used, SKYLOCK first at the owner's request (from WhiteHat's own recording, see below), and `LAUNCH-BLOCKERS.md` asks the owner to confirm that WhiteHat may present the four extra projects as its work.

| Project | Facts stated | Media | Note |
|---|---|---|---|
| HARP | Expanded there as "Humanoid Autonomous Response Platform" (WhiteHat's site says "Humanoid Assistive Robotic Platform"). Autonomous navigation on a predefined map, remote control when needed, face tracking, responsive head movement, expressive displays, conversation. A modular platform for reception, guidance and human-robot interaction research. | Front photo, a lab demonstration clip (33 s), a face tracking clip (10.5 s), a remote mobility clip with a gamepad (37.9 s). | The two expansions of HARP disagree. The site avoids expanding the acronym and lists it for the owner. |
| Auto Vendi | Mobile ordering, indoor navigation, cargo compartment. The demo follows a phone order to the robot's arrival and the lid opening. | Product photo, delivery sequence clip (1 min 33 s), corridor navigation clip (14.8 s). | The TechXpert clips are indoors; WhiteHat's site claims rough ground. The case study states both as sourced and does not claim outdoor testing. |
| SceneScribe | Wearable assistance for people with visual impairments: vision-language models, a SmartCane, specialised agents that focus descriptions on what the user asked, spoken feedback. | Wearer with headset and cane, a 3 min 23 s demonstration indoors and outdoors at night, diagrams: architecture, agent workflow, hardware, wearable teardown, connectivity, scenarios. | Diagrams name the parts: Raspberry Pi (a Pi 5 in one diagram, a Pi 4 in the headset teardown), Pi camera (v1.3, and a NoIR module in the headset), microphone, Wi-Fi adapter for a soft access point, an ESP32 in the cane joining that access point, power bank, buck-boost converter, charging module. |
| ReFlex | Intelligent prosthetic hand research prototype. EMG sensor on the forearm starts movement. Palm camera and a custom-trained MobileNetV2 on TensorFlow Lite on a Raspberry Pi 5 choose the grip (pinch, tripod). Encoder feedback tracks the fingers and supports controlled stopping. TPU 95A 3D-printed fingers, string-driven, in a custom forearm sleeve. Fusion 360, SolidWorks, Prusa Slicer, Python, C and C++. Two conference papers at ICRAI 2024; an appreciation award at COMPECC. | Photographs of the hand and the lab prototype, a control workflow diagram, an electronics diagram. | Paper titles and authors are not given there. The site states what the source states and lists the citations for the owner to supply. |
| Bovine Sense | Livestock ear tag prototype with a QR code and tag ID, built around temperature monitoring, animal identification and mobile access to herd data. | A photograph of the 3D-printed yellow tag marked A00027, and a 10 second "product presentation" clip. | The clip carries a generator's sparkle watermark and its cow shots look generated. The brief bans generated images, so the clip is not used. The tag photograph is real. The concept (app, alerts) is described as a concept, not as a working system. |
| Tree-planting robot | National Engineering Robotics Contest (NERC) competition prototype, September 2023 to April 2024. Best Engineering Design Award, "selected from 22 teams". Grid-based map selection, a QTR-8A sensor array with PID line following, a payload mechanism that places tree-marked blocks. | Four arena photographs and a 36.9 second arena clip. | Competition work, labelled as such. |
| SKYLOCK | Military-grade drone tracking system, remote operation then full autonomy. | An exhibition film (1:01), a v1 clip (0:59) and two posters. | Not used. The film overlays the automated 14.5 mm quad gun with its fire specifications and two other organisations' logos; the v1 clip and both posters show the gun, and the v1 console reads "Combat mode" and "Gun movement". The case study uses WhiteHat's own tracking recording instead. |

The local TechXpert project (`TechXpert-web`) also holds six mobile apps (Seek, EarlyBird Finds, Belius, Arezio, Exceptional Learning, SnapEstate). They are TechXpert's software clients' products, they are not on the /portfolio page the owner named, and nothing links them to WhiteHat, so they are not used. Its video testimonials are TechXpert's clients speaking about TechXpert; using them would put words in other people's mouths about WhiteHat.

### What to fix, from the brand book's rollout list

| Rollout item | Status in the new site |
|---|---|
| Spell the name WhiteHat Design Studio in the title and description | Every page title and description, checked by the copy lint. |
| Remove the automated gun from the home page and portfolio | Not present anywhere. |
| Add Growth and digital marketing to services | Input D, with its own page. |
| Reword HARP without gender or emotion features | Done. |
| "Multi-object tracking", and Auto Vendi as a delivery robot | Done. |
| Update the © 2024 line, publish real privacy and terms | No copyright year claim beyond the current year; privacy and terms are real drafts, flagged for review. |
| Add registered company details and office addresses | Driven by `content/facts.yaml`; launch fails until supplied. |
| Logo and favicon from the kit, logo at least 180 px wide | Header logo is 200 px wide on desktop and 180 px on phones. |
| Remove the gradient and particles, keep the black | Done. |
| Choose one main email domain | Listed in `LAUNCH-BLOCKERS.md`. |

### Redirects

| Old URL | New URL | Why |
|---|---|---|
| `/index.html` | `/` | Old home page file name. |
| `/project_details.html` | `/work/` | The project page. Browsers carry the fragment through a redirect, so `/project_details.html#harp` lands on `/work/#harp`. The work index keeps `id="harp"` and `id="digital-quality"` on the matching entries. |
| `/hobdashboard.mp4` | `/work/quality-inspection-platform/` | The broken download link on the old page. |
| `/assets/hobdashboard-BtpB0iDP.mp4`, `/assets/gun1-Db4wIm2k.jpeg`, `/assets/gun2-32yr6sBp.jpeg` | `/work/` | Old media URLs that may be linked from elsewhere. The new site does not serve them. |
| `/assets/SKYLOCK-CN0ACqkM.mp4` | `/work/skylock/` | The old SKYLOCK recording, now the source of the case study. |
| `/#about`, `/#portfolio` | Same page, kept as anchors | The new home page keeps `id="about"` and `id="portfolio"` on the matching sections, so old deep links still land. |
| `https://whitehatdesign.co.uk/*` and `https://www.whitehatdesign.co.uk/*` | `https://www.whitehatdesignstudio.com/` | WhiteHat's second domain, now a parking page. A host-level 301 for the owner to set up; the site's own config cannot do it. |
| `https://whitehatdesignstudio.com/*` | `https://www.whitehatdesignstudio.com/:splat` | Today a 307. Should be a 301 or 308 so search engines see one address. |

So what for this site: redirects are written once in `astro.config.mjs` and emitted for Netlify (`_redirects`), Vercel (`vercel.json`) and Cloudflare Pages (`_redirects`), with a test that each one answers 301.


---

## Category research: engineering studios, robotics and lime on black

Research date: 5 November 2026. Written for the new WhiteHat Design Studio website.

Screenshots of every site are in `docs/research/screens/`, named `<site>-1440.jpg` (desktop, 1440 x 900) and `<site>-390.jpg` (phone, 390 x 844). Three file names keep the name the site had when the research started: `bresslergroup` is now Delve, `kinneirdufort` is now Ensera Design and `42technology` is now 42T.

### In short

- The category has barely moved since 4 November, with one exception: Beart & Gibson replaced its navy and gold site and its line "Websites that sell. Systems that run." with a generic automation template.
- The current WhiteHat site is unchanged. Its second featured card is titled "AI Object Tracking" but still loads the gun photograph (`gun1` with the alt text "Automated gun system").
- The strongest proof in the category is live, dated and conditioned: Formic's counters update while you watch, and each carries a time window. Studios mostly prove themselves with counts of years, awards and patents.
- Engineering credibility on a dark page comes from datasheet language: Oxide captions its product "Fig. 1" and gives latencies with units.
- The devices WhiteHat plans to use are already being copied by Framer templates for robotics startups: mono spec readouts, "systems nominal" status chips, fleet counters and even the button "Talk to an engineer". WhiteHat's difference has to be that its values are true and its gate really works.
- Lime is rare: 7 of the 76 sites use a lime or acid green accent. Only 2 of 10 defence sites do. Anduril uses lime for nothing but a 3 px page-load bar. Saronic uses it for its announcement bar, 8 of its 9 buttons and a closing panel, which is the pattern closest to WhiteHat's plan.
- Nobody in the sample lets a visitor operate a model of how the studio's disciplines depend on each other, names the engineer who will answer the enquiry, or lists what a client receives at handover.

### Method

- **Sample.** 76 live home pages:
  - the 16 sites measured for the brand kit on 4 November 2026
  - 36 engineering studios, product development consultancies, industrial design firms, and robotics and hardware companies: all 19 named candidates, plus 17 found during the research
  - 12 defence, AI and fintech brands chosen to study green and lime on dark grounds
  - 7 Framer templates sold to AI and robotics startups
- **Name changes found while checking candidates.** `bresslergroup.com` redirects to Delve and `www.bresslergroup.com` does not resolve. Kinneir Dufort is now Ensera Design, after merging with HS Design. 42 Technology now redirects to 42t.com.
- **Browser.** Playwright 1.63.0 drove Chromium 153 in full headless mode. It used an ordinary Chrome user agent, a British English locale and the London time zone.
  - Desktop: 1440 x 900.
  - Phone: 390 x 844, with touch and an Android Chrome user agent.
  - Device scale 1. The first viewport was saved as JPEG at quality 70.
  - The script is `shots-category.mjs` in the session's `pdftool` scratch folder.
- **Cookie banners.** Where a standard accept button existed (OneTrust, Cookiebot, CookieYes, Complianz, Usercentrics and similar), the script clicked it. Otherwise it hid the banner with CSS. A few banners written in a site's own voice survive in the phone shots.
- **Loading.** The script waited for the network to go quiet, then 3 more seconds.
  - Boston Dynamics, Ignitec and Dexory load their hero only after the first user input, so they were shot again after a mouse move and a short scroll.
  - No site blocked headless browsing. Bresslergroup and Teague failed on the first pass for DNS reasons and loaded on retry.
- **Computed styles, read in the page.** These were measured, not estimated:
  - the body background, and the ground under five points of the first viewport
  - the h1, h2 and paragraph font-family
  - every button in the first viewport: background, text colour, border and corner radius
  - saturated colours weighted by the area they cover, to find the accent
  - the web fonts that actually loaded
  - counts of gradients, glows, pill buttons, mono labels, coloured or italic words inside headlines, and animated logo rows

  Colours were converted to sRGB hex through a canvas, so oklch and P3 values can be compared.
- **Proof.** I searched each home page's text for numbers, named people, certifications and process. I read twelve case studies in full: TTP, Cambridge Design Partnership, Delve, Cambridge Consultants, Simplexity, Plextek, Lumafield, Memfault, Formic, Teague, Black Coffee Robotics and Synapse.
- **Live checks.**
  - Anduril's only lime element was traced to its component.
  - Formic's counters were read twice, ten seconds apart.
  - Beart & Gibson was reloaded in dark mode, to rule out a theme switch.
  - The current WhiteHat HTML was compared with a copy saved earlier the same day.
- **Limits.**
  - One visit per site: the home page plus selected case studies.
  - CSS colours exclude colours inside photographs and video.
  - Carousels change what is on screen. Synapse, for example, rotates its headline.
  - The sample was chosen by hand, so treat counts as a map, not a statistic.
- **Stopping rule.** After about 60 sites, new sites repeated patterns already recorded and changed none of the recommendations below, so I stopped there.

### The original 16, revisited

Values were read on 5 November 2026. The last column compares them with the brand kit's table of 4 November 2026.

| Site | Field | Ground | Accent | Type | Proof on the home page | Change since 4 Nov 2026 |
|---|---|---|---|---|---|---|
| [WhiteHat, current](https://www.whitehatdesignstudio.com/) | Robotics, AI | Black #000000 under an animated purple and teal gradient and a particle network | No flat accent. The gradient does the work | Inter, h1 72 px at weight 900 | Two featured projects: HARP and "AI Object Tracking". No results, clients or names | None. The HTML is the same, byte for byte, as a copy saved earlier the same day |
| [TechXpert](https://www.techxpert.io/) | Product engineering | White, with navy bands (#000614, #002F59) | Blue #0085FF | SF Pro Display, Outfit. Manrope also loads | A statistics bar under the hero (250+ products shipped, 99.9% uptime, 40% faster to market, "ISO/NIST"), testimonials and a stock meeting photo | No change to colour or type. Manrope is new to the record |
| [Beart & Gibson](https://beartgibson.com/) | Web, AI automation | White and #F1F5F9 | Blue #2162CA | A system font stack for headings, with Inter loaded | Unsourced numbers: 500+ projects, 98% satisfaction, "45% efficiency increase within 6 months", 99.9% accuracy. Logo strip | **Redesigned.** Navy #07102F, gold #E4B028, Sora, Geist Mono and the line "Websites that sell. Systems that run." are all gone. Dark mode shows the same white page |
| [Cambridge Consultants](https://www.cambridgeconsultants.com/) | Deep tech | White and slate #272936, with a dark blue image hero | Cyan #12ABDB | Ubuntu, plus Lora italic for one word | Client stories with numbers in the title, for example Netafim, "save 20% more water". Capgemini parent | Colours and Ubuntu are unchanged. The capitals hero sets "new" in italic Lora, which the 4 Nov record does not mention |
| [TTP](https://www.ttp.com/) | Product and technology consulting | Near-black #1B1B1B, cream #F0EEE0 and white | Yellow #FFC300, with blue, teal and orange in illustrations | PX Grotesk, Noto Serif | Case studies set out as context, solution and result, with named clients (Prolight Diagnostics, Viasat) | None. The cream ground is worth adding to the record |
| [Sagentia](https://sagentia.com/) | Science and regulatory consulting | White and #EDEFF1, with a dark particle-network hero | Orange #EE9626, teal #278286 | Caladea, Arial | Two percentages and regulatory positioning | None |
| [Zühlke](https://www.zuehlke.com/en) | Engineering partner | White and #F4F4FB, with a purple gradient hero | Purple #965B9A | AA Zuehlke OTPS (custom), Lato | Client logos (HSBC, Zurich Airport, NHS, BSH, UNIQA, National Grid ESO). Case studies with the outcome in the title | None that matters. The purple measures #965B9A against #995B9C |
| [Black Coffee Robotics](https://www.blackcoffeerobotics.com/) | Robotics software | Black | Yellow #FFFA3E, on a rotating word in the headline | Figtree | Counts (50+, 1000+, 50000+). Projects with named clients (Unbox Robotics, Electric Sheep, Peppermint). Rendered robot arms | None |
| [Henki Robotics](https://henkirobotics.com/) | Robotics software | #F3F9FB, with a black gradient hero | Teal #1A6C7A | Montserrat | Almost none on the home page | None |
| [Innowise](https://innowise.com/) | Software, robotics | White, with a pastel gradient | Red #C63031 | Sora, Karla | Mentions of ISO 9001, ISO 27001, ISO 13485 and FDA. Clutch. Many logos | None. An event banner dated 4 November sits at the top |
| [InTechHouse](https://intechhouse.com/) | Electronics, embedded, industrial AI | Navy #101522 | A gradient of coral #FE7B5E, blue #0084FE and purple #BA60E5 | Figtree, Geist Mono | Clutch 5.0 badge, ISO 9001 and 27001 badges, "Certified R&D status", client logos and a founder video | None |
| [Ignys](https://ignys.com/) | Electronics | White, with a grey hero and a magenta band | Magenta #E21A79 | Reddit Sans | A phone number in the hero, an award claim in the chat prompt, and an article on why prototypes fail on the next board | None |
| [Systems Limited](https://www.systemsltd.com/) | IT services | Black, #262B3F and white | Violet #661177 and #D76EEB | Plus Jakarta Sans | A client story in a carousel, counts (49+, 8500+) and logos | Orange no longer appears in the CSS. It may now appear only in images |
| [10Pearls](https://10pearls.com/) | Digital engineering | Black and #171616 | Indigo #6366F1 | Figtree | Counts (1.7M, 7x, 1,400+) and 23 logo images | None |
| [Arbisoft](https://arbisoft.com/) | Custom software | Navy #05193B and white | Blue #0D3F8A and #0A76DB | Inter, with Nunito for body text | A logo strip (MIT, Careem, Kayak, World Bank) and a named testimonial (Miki Goyal, VP of Engineering) | Nunito is new to the record |
| [Anduril](https://www.anduril.com/) | Defence technology | Black, grey #8E9291 and off-white #F1F0EA | Lime #DFF140, only as a 3 px page-load bar | Helvetica Now Display | Product names, photographs, video and news. No logos and no numbers | No change to colour or type. New detail: the only lime on the home page is a component called PageLoadProgress |

### Findings from the revisit

**1. One reference changed overnight.** Beart & Gibson now runs a white automation template with gradient headline text and a stock image of a robot hand. Its headline reads "Transform Your Business with Intelligent Automation", and it shows unsourced statistics. None of the 4 November look or wording is left.
Source: [beartgibson.com](https://beartgibson.com/), `screens/beartgibson-1440.jpg`.
So what for this site: The brand kit borrowed its plain parallel lines from a page that no longer exists, so those lines are now WhiteHat's alone. Keep them, and never borrow wording that a competitor can delete.

**2. The current WhiteHat site still shows the gun project under a new title.** The card reads "AI Object Tracking ... integrated with control systems for active response", but its image file is `gun1` with the alt text "Automated gun system".
Other faults from the kit are also still there:
- the footer reads © 2024
- "Multi-Object Training" is still printed where "tracking" is meant
- the page title says "White Hat Design Studio"
- two email domains are in use

Source: [whitehatdesignstudio.com](https://www.whitehatdesignstudio.com/), `screens/whitehat-1440.jpg`.
So what for this site: None of the old image paths may survive into the new build. Redirect `project_details.html` and every old asset URL, and check that no search result still points to the gun image.

**3. AI leads the hero on at least 8 of the 16.** The 8 are WhiteHat, TechXpert, Beart & Gibson, Cambridge Consultants, Innowise, InTechHouse, Systems Limited and 10Pearls. They use phrases like "AI-native", "AI-driven", "for the age of AI" and "intelligent automation".
Sources: the hero lines in `screens/*-1440.jpg` for each site.
So what for this site: Give AI one of four equal inputs, and show it as a machine doing a job, for example HARP's onboard language model. Do not put the word AI in the main headline.

**4. Proof is mostly counts without conditions.**
- TechXpert's "99.9% operational uptime" says nothing about what or when.
- Beart & Gibson's "98% client satisfaction" has no source.
- Black Coffee Robotics' "50000+" has no unit.

The only numbers with context are in case-study titles, such as Zühlke's NHS app and Cambridge Consultants' Netafim story.
Sources: [techxpert.io](https://www.techxpert.io/), [beartgibson.com](https://beartgibson.com/), [blackcoffeerobotics.com](https://www.blackcoffeerobotics.com/).
So what for this site: A number with a unit and a condition ("212 ms, measured on the bench at 24 V") would set WhiteHat apart from all 16. Where the condition is unknown, publish nothing.

**5. Anduril's lime is a loading indicator and nothing else.** The only element in #DFF140 is a 3 px bar inside a component called PageLoadProgress. Once the page has loaded, it slides off screen (it is translated by its own width). Everything else is black, grey and off-white, with product photography.
Source: [anduril.com](https://www.anduril.com/), traced in the browser, `screens/anduril-1440.jpg`.
So what for this site: The most cited lime-on-black brand already treats lime as state. That supports "lime means live". WhiteHat can use more lime than Anduril (one button and one closing band) and still be more disciplined than everyone else, as long as no lime is decorative.

**6. The type choice is genuinely rare.**
- 7 of the 16 originals still use Inter, Figtree or Sora, as on 4 November.
- Across all 76 sites, Inter loads on 15.
- No site uses B612.
- Only one site loads Archivo at all: the Framer robotics template Ossian, at normal width, beside JetBrains Mono.

Source: font census of the 76 pages; [ossian.framer.website](https://ossian.framer.website/).
So what for this site: Archivo Expanded with B612 is distinctive. Protect it by self-hosting, and by never letting a component library fall back to Inter or a system mono.

### The new sites

These are the strongest 21 of the 36 sites checked. The other 15 follow in a shorter table.

| Site | Field | Ground | Accent | Type | Proof on the page | What it proves and how |
|---|---|---|---|---|---|---|
| [Oxide Computer](https://oxide.computer/) | Rack-scale computers, US | Near-black #0B0E12 | Green #00D892, on dark green #002923 for the one button and the console | Suisse Intl, GT America Mono | A product drawing captioned "Fig. 1 Oxide cloud computer", a console mock, figures with units ("2-hour setup", 23 ms, "2.4M msg/sec"), logos (Lawrence Livermore and Idaho national laboratories, Jump) | Proves that a real, specified machine exists, by writing like a datasheet: numbered figures, an ASCII rack drawing, latencies with units, one accent and one button |
| [Formic](https://formic.co/) | Automation as a service for manufacturers, US | Black #0A0908 | Orange #FF9100. A pulsing green dot appears only beside "Live" | DM Sans, DM Mono | Live counters: "items produced this week", "uptime, last 12 months", training hours and "worker injuries prevented, this year". Twelve dated customer stories. A deployment map | Proves its fleet is running now. Items produced went from 44,859,364 to 44,861,207 in about ten seconds, and every number has a time window. Story titles state outcomes ("25% more output") |
| [Lumafield](https://www.lumafield.com/) | Industrial CT inspection | Black | Yellow #FCE03D, on one tag | Monument Grotesk and its semi-mono | "The numbers below come from live customer programs". "350% faster decisions, from 3 weeks to 3 days". The Eaton story names a mechanical engineer, Kirstyn Hein, and "over $90K" saved in the first year | Proves outcomes against a stated baseline, with a named customer engineer. The product's own scans are the hero image |
| [Memfault](https://memfault.com/) | Device observability for embedded products | Navy #141845 and white | Cyan #39C0CE pills, with coral eyebrows | Circular Std | Four testimonials with name, role and company (Gabb, Bond Home, Logitech, Latch). The Gabb case study opens with metric tiles (sales up 20 to 30%, rating 2.9 to 4.2, battery 28 hours) and a profile: industry, use case, connectivity | Proves outcomes in the customer's own numbers. The profile block before the story is close to WhiteHat's spec plate |
| [Delve, formerly Bresslergroup](https://www.delve.com/) | Product design and development, US | White and near-black #0A1717 | Amber #F1A122 pill | PP Telegraf, FK Grotesk, FK Grotesk SemiMono | A real photograph of a device in use (Otoscan 3D ear imaging). 55+ years, 200+ awards, 1,800+ patents. Named client case studies (Dexcom G6, BD, Converse, Sea Machines). "Meet our people". A free tolerance stack-up calculator | Proves depth through named work across sectors, and competence by giving away an engineering tool |
| [Cambridge Design Partnership](https://www.cambridge-design.com/) | Product development consultancy, UK and US | White and slate #25303B | Gold #FBC86D, plum #8A1B61 | Open Sans, GT Pressura Mono for navigation | "Design verification and test engineering: prototyping and lab testing new products... proving performance at speed". A case study set out as challenge, approach and value created ("12 EV charge points", installation "under 24 hours", launched May 2022). Company registration and a certifications link in the footer | Proves process and testing by naming them as capabilities, and gives facts a buyer can check |
| [Teague](https://teague.com/) | Design for industry, 100 years | White and #101010 | Magenta #FF0096 | Söhne Schmal, Chronicle, DIN | "Defense" listed beside Space, Mobility and Robotics. The Anduril case study: a "30+ foot" show model "in just eight weeks", a "35,000 square-foot" prototyping facility, "twice weekly progress updates". Quotes credited by role. Counts (100 years, 450 projects a year, 300 awards) | Proves delivery under time pressure through process detail. Shows defence clients as one industry among several, without weapons imagery |
| [Starship Technologies](https://www.starship.xyz/) | Autonomous delivery robots | White, #F5F4F2 and #1F1F1F | Indigo #2E2BB6 pill, orange #FF6C19 | Mier B | Real footage of robots on a campus among students. "Over 10 million deliveries", "99% autonomous", "more than 23 million kilometres", "2 road crossings per second" | Proves scale with operating numbers and real-world footage with people in frame. Weakened by the headline "The Undisputed #1 Leader", gradient text and a chat widget |
| [Agility Robotics](https://www.agilityrobotics.com/) | Humanoid robots | Warm grey #F0EEEB and #292827 | None. Photographs carry the colour | Agility Diatype and its mono | "65,000 hours of real production experience". "A field-tested process" with an "on-site validation" step. "Digit is assembled by the Agility team in Salem, OR" | Proves readiness with hours in production as the unit, names where the robot is built, and shows validation as a step of the process |
| [Teenage Engineering](https://teenage.engineering/) | Consumer electronics | Black #000000 | Almost none | Custom te-20, TechnoType | Product photography and almost no text. Navigation drawn as small product icons. Even its consent prompt is written in the brand's own voice | Proves identity rather than capability. It passes the cover-the-logo test at both widths |
| [Plextek](https://www.plextek.com/) | RF and sensing consultancy, UK | White and navy #272B5A | Blue #287BB9 | Degular, Open Sans | Awards in the hero, technical white papers ("Sensing in space"), and project pages that describe method. The motor-control project used field-oriented control with Park and Clarke transforms, PID and space vector modulation, plus a custom, automated, Python-driven test rig | Proves depth by describing method and the validation rig. Motor control is also a WhiteHat service |
| [Dexory](https://www.dexory.com/) | Warehouse robotics, UK | Lavender #E9F0FA, navy #0B1A48 and one lime band | Lime #CBFE34 pills, plus purple #5631EA on a headline word | Inter, IBM Plex Sans | Testimonials with full names and companies (GXO and others). A before and after quote ("a full stock take took four days and a full weekend"). An ROI calculator | Proves value through named customers, and lets the buyer run their own numbers |
| [Open Bionics](https://openbionics.com/) | Prosthetic arms, UK and US | White and navy #0A0D1A | Blue #0085CA pill | Roboto | A real photograph of a user in the street. "400+ verified patient reviews". Reviewers named with clinic, device and years of use. "Within one business day". A 3-year warranty. The steps "from first call to first fitting" | Proves trust through users, a stated reply time and a visible process. Relevant to WhiteHat's prosthetic hand and wearable work |
| [Simplexity](https://www.simplexitypd.com/) | Product development engineering, US | White and blue #1E63AF | Blue #1160B3, orange #FF9600 | Nunito Sans | ISO 13485:2016. "Test fixtures" and "test tool development" offered as services. A DNA extraction robot case study. "Over 200 patents" | Proves quality through a certified system and by selling test tooling. Visually dated: capitals headings and stock-like imagery |
| [Synapse](https://www.synapse.com/) | Product development, part of Capgemini Invent | White and #171717 | Red-orange #EF4524 pills | Gotham | Counts of years, client partnerships and projects. A client CEO's quote: "we found all of the disciplines we needed in one outfit" | Proves the one-team argument in a client's words. Its numbers have no conditions |
| [Morrama](https://www.morrama.com/) | Industrial design, UK | Warm white #FEF9F8 | None. Black buttons | DM Sans, Inter, Roboto Mono | Named client projects (Logitech, Wild, what3words). B Corp. An FAQ: "Who owns the IP? You own the IP of the chosen design direction once payment has been made". Published AI commitments | Proves honesty through plain answers, in a calm, almost colourless layout |
| [Hadrian](https://www.hadrian.co/) | Automated precision manufacturing, US | Navy #002548 | Blue #70B8FD, amber #F3A000 | Söhne, Söhne Breit, Söhne Mono | Live clocks for four US time zones, a blueprint-style wireframe, and a hero frame with cut corners | Suggests live operations, using real-time clocks rather than claims |
| [Fresh Consulting](https://www.freshconsulting.com/) | Digital and hardware studio, US | Near-black #111618 | Green #3FB95A | Suisse Intl, Basier Square Mono | A real team in the hero video. Articles on firmware unit testing. Featured work (a manufacturing test system, Miso Robotics). A testimonial credited by role only | The closest offer to WhiteHat (software plus hardware). Proves breadth through articles, but the visuals are generic |
| [Map Project Office](https://mapprojectoffice.com/) | Industrial design, London | White | None | Map Sans and Map Fono (custom) | Project titles that are the clients' products (IBM Quantum System Two, Sky Glass, Google) and a showreel | Proves by client names and its own typefaces. It makes almost no claims |
| [Hello Robot](https://hello-robot.com/) | Mobile manipulator robots | White and pink #FFF3F7 | Navy #293892 pills | Inter | A price on the home page ("Available now: $29,950"), an open-source SDK, and a real photograph in a home | Proves openness by publishing the price and the source |
| [Ensera Design, formerly Kinneir Dufort](https://www.enseradesign.com/) | Healthcare product design, UK and US | Warm white | Blue #4563FF | Mulish | Case studies titled by patient outcome (prosthetics, the sight loss pathway, Tourette syndrome). 30+ years | Proves value by framing each project around the person it helps |

Also checked, and not chosen as references:

| Site | Why not |
|---|---|
| [42T, formerly 42 Technology](https://42t.com/) | A stock meeting photograph, and copy such as "We leverage advanced technology to deliver exceptional results". No proof on the home page |
| [Seymourpowell](https://www.seymourpowell.com/) | Spaceflight video and a list of awards. Proof is reputation, not evidence |
| [Layer](https://layerdesign.com/) | Vanity counts only: "150+ collaborations, £50M+ raised, 200+ awards, 2500+ press features" |
| [PDD](https://www.pddinnovation.com/) | ISO 9001 and ISO 13485 in the footer, but a generic hero and copy |
| [Industrial Facility](https://www.industrialfacility.co.uk/) | A monograph cover and almost no text. Beautiful, but proves nothing to a buyer |
| [Golioth](https://golioth.io/) | Now part of Canonical. Chip-vendor logos and testimonials credited by role |
| [Fictiv](https://www.fictiv.com/) | Useful conditions on lead times ("as fast as 1 day", "T1 samples as fast as 10 days"), but a marketplace, not a studio |
| [PickNik](https://picknik.ai/) | Now a Qualcomm company (announced 23 September 2026). Named CEO testimonials |
| [Boston Dynamics](https://bostondynamics.com/) | The hero video loads only after the first scroll, and there is little text |
| [Figure](https://www.figure.ai/) | A black and white close-up of the robot, and almost no text |
| [Particle](https://www.particle.io/) | Acquired by Digi. A "System status" link with a green dot, and "60 billion messages delivered per month" |
| [Whipsaw](https://www.whipsaw.com/) | Strong product photography, but testimonials credited only by role, for example "CEO @ Ohm" |
| [Ignitec](https://www.ignitec.com/) | A blue circuit-board hero and sector cards with icons |
| [frog](https://www.frog.co/) | A showreel. Part of Capgemini Invent |
| [1X](https://www.1x.tech/) | A product photograph and a "$200 deposit" button |

So what for this site: These show the failure modes to avoid: proof by reputation (Seymourpowell, Industrial Facility), vanity counts (Layer), stock or generic imagery (42T, Ignitec, PDD) and anonymous quotes (Golioth, Whipsaw).

### Findings from the new sites

**1. The best proof is live, dated and conditioned.**
- Formic's counters update in front of the visitor, and each has a window: "this week", "last 12 months", "this year".
- Lumafield says where its numbers come from ("live customer programs") and gives the baseline ("from 3 weeks to 3 days").
- Agility uses hours in production as its unit.

Sources: [formic.co](https://formic.co/), [lumafield.com](https://www.lumafield.com/), [Lumafield's Eaton story](https://www.lumafield.com/case-studies/customer-story-eaton), [agilityrobotics.com](https://www.agilityrobotics.com/).
So what for this site: Every WhiteHat number needs a value, a unit, a condition and a date. Until real telemetry exists, the only live thing on the home page is the gate, and it must never pretend to be a fleet counter.

**2. On a dark page, engineering credibility comes from datasheet language.**
- Oxide captions its product "Fig. 1" and "Fig. 2", draws its rack in ASCII and gives latencies in milliseconds.
- Plextek's motor-control case study names its control method and describes the automated test rig.

Sources: [oxide.computer](https://oxide.computer/), [Plextek motor control project](https://www.plextek.com/projects/custom-motor-control-solution-for-connected-fitness-equipment/).
So what for this site: Number figures like a datasheet, fill spec plates with real values, and in each case study say how the result was tested: rig, conditions and sample size.

**3. Named customers beat logos and roles.**
- Memfault, Dexory, Open Bionics and Lumafield name real people.
- Most studios credit a role only: "Director of Product Management, Sea Machines" at Delve, "CEO @ Ohm" at Whipsaw.

Sources: [memfault.com](https://memfault.com/), [dexory.com](https://www.dexory.com/), [Delve's Sea Machines case study](https://www.delve.com/work/sea-machines), [whipsaw.com](https://www.whipsaw.com/).
So what for this site: Ask past clients for named quotes. Until one is cleared, show no quote at all rather than an anonymous role.

**4. Studios prove breadth with counts, not outcomes.** Delve, Layer, Teague, Synapse and Seymourpowell all lead with years, awards, patents or projects.
Sources: [delve.com](https://www.delve.com/), [layerdesign.com](https://layerdesign.com/), [teague.com](https://teague.com/), [synapse.com](https://www.synapse.com/).
So what for this site: WhiteHat cannot win a counting contest and should not enter one. Lead with one outcome per project, in a spec plate.

**5. Real machines among real people are the most convincing images.**
- Real photographs: Starship (robots among students), Agility, Open Bionics (a user in the street) and Delve (a device in use).
- Renders: Black Coffee Robotics and every robotics template show rendered robots instead.

Sources: `screens/starship-1440.jpg`, `screens/openbionics-1440.jpg`, `screens/bresslergroup-1440.jpg`, `screens/blackcoffeerobotics-1440.jpg`.
So what for this site: Photograph HARP with people around it and Auto Vendi on a real pavement, then convert to high-contrast black and white as the brand book says. Never render a machine WhiteHat did not build.

**6. The category is consolidating.** In this sample alone:
- Bresslergroup became Delve.
- Kinneir Dufort merged into Ensera.
- Golioth joined Canonical.
- PickNik joined Qualcomm.
- Particle joined Digi.
- Synapse, Cambridge Consultants and frog sit inside Capgemini.

Sources: banners and footers on [golioth.io](https://golioth.io/), [picknik.ai](https://picknik.ai/), [particle.io](https://www.particle.io/), [enseradesign.com](https://www.enseradesign.com/), [synapse.com](https://www.synapse.com/), [frog.co](https://www.frog.co/).
So what for this site: "You talk to the engineers doing the work" is a real position against large groups. Show the people, and say plainly that the studio is independent.

**7. Defence can appear as one industry among many.** Teague lists Defense next to Space, Mobility and Robotics, and its Anduril case study is about a show model and a schedule, not weapons.
Source: [Teague's Anduril case study](https://teague.com/work/anduril).
So what for this site: The brand book keeps defence off the public site, which is right for WhiteHat. If security work is ever shown publicly, follow Teague's restraint: a sector name, a schedule and a process, with no weapons imagery.

**8. "Talk to an engineer" is not unique wording.** Formic's closing band says "Talk to an engineer about what automation looks like for your operation". The Torq Framer template has a hero button that reads "Talk to an engineer".
Sources: [Formic customer stories](https://formic.co/resources/customer-stories), [torq-robot.framer.website](https://torq-robot.framer.website/).
So what for this site: The words alone will not set WhiteHat apart. Pair the button with the name, role and reply time of the engineer who will answer, which nobody does.

### Clichés to avoid

Each item lists where it was seen, then the rule for WhiteHat.

**AI in the headline.** At least 8 of the 16 originals, and 4 of the 7 templates.
Sources: `screens/10pearls-1440.jpg`, `screens/innowise-1440.jpg`, `screens/systemsltd-1440.jpg`, [neoner.framer.website](https://neoner.framer.website/).
So what for this site: Name the four inputs as equals, and let HARP's onboard model show what AI means here.

**Abstract technology backgrounds.** Particle networks (Sagentia and the current WhiteHat site), glowing light lines (10Pearls, Neon), purple and blue gradients (Zühlke, InTechHouse, Systems Limited's glowing arrow), a blue circuit board (Ignitec) and a robot hand touching a glowing grid (Beart & Gibson).
Sources: [sagentia.com](https://sagentia.com/), [10pearls.com](https://10pearls.com/), [zuehlke.com](https://www.zuehlke.com/en), [ignitec.com](https://www.ignitec.com/), [beartgibson.com](https://beartgibson.com/).
So what for this site: The hero is black, the hat and the working gate. Where a photograph is missing, use a true trace diagram, never texture.

**Stock meeting photographs.** TechXpert and 42T, and a generic team video at Fresh Consulting.
Sources: `screens/techxpert-1440.jpg`, `screens/42technology-1440.jpg`.
So what for this site: The brand book already bans these. People appear only as named engineers at a bench.

**Unconditioned statistics bars.** TechXpert, Beart & Gibson, Layer, Delve, Teague and Synapse, plus the "10K+" card in the Aethera template.
Sources: [techxpert.io](https://www.techxpert.io/), [layerdesign.com](https://layerdesign.com/), [aethera-ai.framer.website](https://aethera-ai.framer.website/).
So what for this site: No counts in corners. Numbers live in spec plates, with a unit and a condition.

**A coloured, italic or gradient word inside the headline.** 13 of 76 sites:
- italic Lora "new" at Cambridge Consultants
- italic "next 100 years" at Formic
- italic "live in" at Open Bionics
- "Run every floor" at Dexory
- "production AI" at Modal
- "Scale to millions" at Supabase
- "beside you" in the Servo template

Sources: [cambridgeconsultants.com](https://www.cambridgeconsultants.com/), [formic.co](https://formic.co/), [modal.com](https://modal.com/), [servo-robotics.framer.website](https://servo-robotics.framer.website/).
So what for this site: Already banned by the brief. Size and weight do the work.

**Pill buttons with arrows.** 37 of 76 sites use fully rounded pill buttons or links, often with an arrow appended.
Sources: the button census, for example [delve.com](https://www.delve.com/), [starship.xyz](https://www.starship.xyz/), [dexory.com](https://www.dexory.com/).
So what for this site: Rectangles with the pin 1 cut, and no arrows. It is one of the cheapest ways to look different.

**Logo strips and marquees.** Logo groups appear on 24 of 76 sites and animated rows on 20.
Sources: [zuehlke.com](https://www.zuehlke.com/en), [memfault.com](https://memfault.com/), [oxide.computer](https://oxide.computer/), [innowise.com](https://innowise.com/).
So what for this site: No logos without written permission. When permission exists, use a static row in a plate, never a moving strip.

**Uppercase mono micro-labels.** A mono face loads on 25 of 76 sites, mostly for capitals labels and buttons. The habit has spread from developer tools and defence (Saronic, Shield AI, Neros) to industrial robotics (Formic, Lumafield, Agility) and to the templates (Torq, Servo, AEVA, Ossian).
Sources: [saronic.com](https://www.saronic.com/), [shield.ai](https://shield.ai/), [formic.co](https://formic.co/), [torq-robot.framer.website](https://torq-robot.framer.website/).
So what for this site: B612 is not mono, and it should stay in sentence case inside plates, legends and diagrams. Buttons and navigation use Archivo.

**Rotating or typed words in the headline.** Arbisoft ("We Leverage" with a typing cursor), Black Coffee Robotics and Synapse.
Sources: `screens/arbisoft-1440.jpg`, `screens/blackcoffeerobotics-1440.jpg`.
So what for this site: One fixed headline. The only motion is the gate lighting the hat.

**Announcement bars and chat pop-ups over the hero.** Seen on Saronic, Particle, PickNik, Golioth, Deepgram, Vapi, Whipsaw, Innowise, Lumafield, Neon and Fictiv, with chat widgets on Ignys, Starship, Dexory and Beart & Gibson.
Sources: `screens/particle-1440.jpg`, `screens/ignys-1440.jpg`, `screens/dexory-1440.jpg`.
So what for this site: No bar and no chat bubble. The header action is the only call to action in the first view.

**Rendered humanoids and robot arms as the hero.** Black Coffee Robotics, AEVA and Servo.
Sources: [blackcoffeerobotics.com](https://www.blackcoffeerobotics.com/), [aeva.framer.website](https://aeva.framer.website/), [servo-robotics.framer.website](https://servo-robotics.framer.website/).
So what for this site: Show only machines WhiteHat built, photographed.

**Fake live status chips.** "All systems O.K." (AEVA), "Systems nominal" with progress bars (Servo), "Fleet online 4,212" and "All cells nominal" (Torq).
Sources: [aeva.framer.website](https://aeva.framer.website/), [servo-robotics.framer.website](https://servo-robotics.framer.website/), [torq-robot.framer.website](https://torq-robot.framer.website/).
So what for this site: This is the trope closest to WhiteHat's own idea. The gate must be operated by the visitor and labelled as a model, and no status may be shown that is not true.

**Mission language spreading from defence into industry.** "Join our mission" (Saronic), "The mind behind the mission" (Shield AI), and a "Mission" eyebrow on Formic's hero.
Sources: [saronic.com](https://www.saronic.com/), [shield.ai](https://shield.ai/), [formic.co](https://formic.co/).
So what for this site: Write "we" and "you" and name the job. Never write "mission".

### What nobody does yet

**1. Nobody lets the visitor operate a model of how the disciplines depend on each other.**
- Studios argue integration in words: Synapse quotes a client who found "all of the disciplines we needed in one outfit", and Ensera promises "no handoff gaps".
- Product companies offer working demos, for example Vapi's live call and Particle's live demo. No studio or consultancy in the sample does.
- The templates fake the look of a live system without any behaviour.

Sources: [Synapse power plant case study](https://www.synapse.com/work/power-plant-health-monitor/), [enseradesign.com](https://www.enseradesign.com/), [vapi.ai](https://vapi.ai/), [particle.io](https://www.particle.io/).
So what for this site: The AND gate is unclaimed ground. Make it fully operable:
- by keyboard
- with state shown in words and numbers as well as colour
- with a message that names the missing input

**2. Nobody names the engineer who will answer.**
- "Talk to an engineer" appears at Formic and in the Torq template.
- "Talk to an expert" (Memfault, Fictiv) and "Speak with an expert" (Simplexity) are anonymous.
- Only Open Bionics states a reply time ("within one business day"), and even it names no person.

Sources: [formic.co](https://formic.co/), [memfault.com](https://memfault.com/), [simplexitypd.com](https://www.simplexitypd.com/), [openbionics.com](https://openbionics.com/).
So what for this site: When names are supplied, place "You will speak to [name], [role]" and a reply time beside the primary action. Until then, the row does not render.

**3. Nobody states measurement conditions the way an engineer would.** The best give a time window (Formic) or a baseline (Lumafield). None gives test conditions such as supply voltage, temperature or sample size on the home page.
Sources: [formic.co](https://formic.co/), [lumafield.com](https://www.lumafield.com/).
So what for this site: "Measured on the bench at 24 V" is a style nobody in the category owns. Use it for every result.

**4. Nobody publishes their own test logs or failures.**
- Ignys writes about why prototypes fail in general.
- Memfault sells visibility of other people's failures.
- Plextek describes its test rig.

None shows a dated test log or clip of its own work, including what failed.
Sources: [ignys.com](https://ignys.com/), [memfault.com](https://memfault.com/), [Plextek motor control project](https://www.plextek.com/projects/custom-motor-control-solution-for-connected-fitness-equipment/).
So what for this site: The log section is new ground. Launch it with one real, dated clip.

**5. Nobody lists what the client receives at handover.** Morrama's FAQ says who owns the IP. No site lists native CAD, schematics, firmware source, the bill of materials and test logs as deliverables.
Source: [morrama.com](https://www.morrama.com/).
So what for this site: A printable handover checklist would be a first in the category, and it answers the founder's main fear.

**6. Nobody combines embedded engineering with go-to-market growth.** The nearest offers are:
- Fresh Consulting: digital plus hardware
- Layer: industrial design, engineering, branding and digital
- Synapse: hardware, embedded and AI

None includes search, paid media and content.
Sources: [freshconsulting.com](https://www.freshconsulting.com/), [layerdesign.com](https://layerdesign.com/), [synapse.com](https://www.synapse.com/).
So what for this site: The Growth input is genuinely unusual. As the brand book says, describe the work and how it is measured, and claim nothing until two results are published.

**7. No lime brand keeps lime to state and a single action.** Anduril comes closest, with lime only as a loader. Saronic, Dexory, Robinhood, Modal and the two lime templates all spread it across buttons, labels, bars or headlines.
Sources: see the lime section below.
So what for this site: Lime that means "on" or "press this", and nothing else, is a discipline nobody visibly keeps. Measure it, as the brief's lime share gate already requires.

### Lime on black

### Who uses it, and where

7 of the 76 sites use a lime or acid green accent. Values were read from CSS on 5 November 2026.

| Site | Lime | Ground | Where the lime goes | Reads as |
|---|---|---|---|---|
| [Anduril](https://www.anduril.com/) | #DFF140 | Black #000000 | Only a 3 px page-load bar, gone once loaded | Defence, restrained |
| [Saronic](https://www.saronic.com/) | #ACFF24 | Slate #1B2733 and #44505C | Announcement bar, 8 buttons (only "Specifications" stays grey) and a "Join our mission" jobs panel near the end. Labels in Suisse Mono capitals | Defence |
| [Dexory](https://www.dexory.com/) | #CBFE34 | Lavender #E9F0FA and navy #0B1A48 | "Book a demo" pills and one band. A purple word in the headline | Robotics software |
| [Robinhood](https://robinhood.com/gb/en/) | #CCFF00 | Black | "Sign up" fill and "Log in" outline, most calls to action below the hero, and a full lime band | Fintech |
| [Modal](https://modal.com/) | #7FEE64 | Green-black #040804 | Accent words in the h1 and h2, and a glowing dot-matrix graphic | AI infrastructure |
| [Neoner template](https://neoner.framer.website/) | #E2F67A | #0A0A0A | Buttons in Chivo Mono capitals ("Book a call") | AI agency template |
| [Torq template](https://torq-robot.framer.website/) | #C8FF00 | White and #030712 | Navigation pill, tags, a status dot, and placeholder labels such as "edit client" and "edit units deployed" | Robotics template |

Near misses:
- [NVIDIA](https://www.nvidia.com/en-gb/) uses #76B900 for its "Watch now" button on black.
- The [Flow Studio template](https://flowworkspace.framer.ai/) uses mint #00FFB2 with a glow, pills and a floating dashboard.
- [Neon](https://neon.com/) and [Scale](https://scale.com/) use softer greens on dark grounds.

Defence sites without lime:
- [Shield AI](https://shield.ai/): #050506, a coral contact button, KH Teka Mono capitals and a targeting readout over its video
- [Helsing](https://helsing.ai/): black, orange, and "Military AI" across the hero
- [Epirus](https://www.epirusinc.com/): #0F0E12 and yellow #FFD748
- [Neros](https://www.neros.tech/): olive-black, orange and Ek Modena Mono capitals
- [Castelion](https://www.castelion.com/): sand and navy
- [Mach Industries](https://machindustries.com/): black and Chakra Petch
- [Skydio](https://www.skydio.com/) and [Palantir](https://www.palantir.com/uk): black, white and grey

### Findings

**1. Lime alone does not make a defence brand.** Only 2 of the 10 defence sites use it. The defence look is made of other signals:
- mono capitals labels and buttons
- footage of vessels, aircraft, launches and dust
- targeting readouts
- giant type over full-bleed video
- slate, olive or sand grounds
- mission copy

Commentary on the sector describes the same convergence, a "beige, black, grey, or off-white" look ([Summary Judgement, 21 July 2025](https://summaryjudgement.substack.com/p/redux-defencetech-marketing-battle)), which notes a "fluoro green" highlight at Saronic.
So what for this site: The risk is not lime. It is lime combined with any of those signals. Remove the signals, and lime reads as an indicator.

**2. Saronic's pattern is the closest to WhiteHat's plan.** It uses lime for actions and a lime panel near the end of the page. It also puts lime on 8 buttons and an announcement bar, in capitals mono.
Source: [saronic.com](https://www.saronic.com/), `screens/saronic-1440.jpg`.
So what for this site: The differences have to be enforced, not hoped for:
- one lime button per viewport
- no lime bar at the top
- sentence case Archivo labels
- the closing band holds "Talk to an engineer" next to a named person, not "Join our mission"

**3. Anduril's lime is state.** It appears only while the page loads.
Source: [anduril.com](https://www.anduril.com/).
So what for this site: This supports the rule as written. Do not add a loading bar just to imitate it. Lime appears where something is on or pressable.

**4. Green on near-black is the AI shorthand, and builders are tiring of it.** A Framer community post (about August 2026) says almost all AI landing pages reach for "a green wireframe or particle topography on near-black", which "stops signaling 'AI' and starts signaling 'same as the last ten sites'".
Sources: [Framer community post by Asif Aleem](https://www.framer.com/community/posts/AatqTvRiuEmeERyAVHa8sr/); also [DesignRush, 15 June 2026](https://www.designrush.com/agency/website-design-development/trends/ai-startup-homepage-design) on AI homepages converging on monochrome palettes and blurred gradients.
So what for this site: Lime must never sit on a texture. It sits on flat #000000 or flat white, as a fill, beside plain black and white bands.

**5. Lime fills with black labels work on both grounds.** Robinhood and Dexory use lime buttons with dark text on black and on light grounds.
Sources: [robinhood.com](https://robinhood.com/gb/en/), [dexory.com](https://www.dexory.com/).
So what for this site: The brief's plan works: lime fill, black label, and a 2 px black outline on white. Never use lime text or lines on white.

### Template tropes seen in lime and dark templates

The 7 Framer templates were AEVA, Servo, Torq, Ossian, Neoner, Aethera and Flow Studio, plus the AI brands above. Each trope is listed with its sources and the rule for WhiteHat.

**Glow and light effects.** A rainbow arc (Aethera), a green bloom (Flow Studio) and a glowing dot-matrix (Modal).
Sources: [aethera-ai.framer.website](https://aethera-ai.framer.website/), [flowworkspace.framer.ai](https://flowworkspace.framer.ai/), [modal.com](https://modal.com/).
So what for this site: Lime is flat and hard-edged, like an indicator on a board. Never use blur or glow.

**Coloured or italic accent words in the headline.** Servo, Modal, Scale, Supabase and Dexory.
Sources: [servo-robotics.framer.website](https://servo-robotics.framer.website/), [modal.com](https://modal.com/).
So what for this site: Never.

**Corner statistics and count-up numbers.** The Aethera listing promises "animated growth statistics". Neoner puts "40%" in a headline and Torq shows a giant "15%".
Sources: [Aethera listing](https://www.framer.com/marketplace/templates/aethera/), [neoner.framer.website](https://neoner.framer.website/).
So what for this site: Numbers are static, conditioned and inside plates.

**Floating dashboard and HUD cards.** Flow Studio's workflow UI, Servo's "systems nominal" card, and Neros' floating news card.
Sources: [flowworkspace.framer.ai](https://flowworkspace.framer.ai/), [servo-robotics.framer.website](https://servo-robotics.framer.website/).
So what for this site: Show real dashboards photographed on a real screen in a real place.

**Fake live status.** "All systems O.K.", "Fleet online 4,212" and "All cells nominal".
Sources: [aeva.framer.website](https://aeva.framer.website/), [torq-robot.framer.website](https://torq-robot.framer.website/).
So what for this site: The gate is the visitor's own switches, labelled as a model. A live claim is allowed only when it is real, as Formic's is.

**Mono spec readouts with invented values.** Servo's "payload 20 kg, reaction 8 ms" and Torq's placeholder labels.
Source: [servo-robotics.framer.website](https://servo-robotics.framer.website/).
So what for this site: Spec plates hold supplied facts only. Empty rows do not render, which the brief's content rules already require.

**Bento grids.** Supabase, Torq's panel grid and Innowise's hub grid.
Sources: [supabase.com](https://supabase.com/), [innowise.com](https://innowise.com/).
So what for this site: Use rows and plates in alternating bands, as the brand book says.

**Gradient meshes and terrain or particle backgrounds.** Neoner's 3D terrain, Servo's particle tunnel (in its listing) and the green grid named in the Framer post.
Sources: [neoner.framer.website](https://neoner.framer.website/), [Servo listing](https://www.framer.com/marketplace/templates/servo/).
So what for this site: Flat black and white only.

**Marquee strips.** Services marquees with square bullets (Neoner) and logo marquees (20 of 76 sites).
Source: [neoner.framer.website](https://neoner.framer.website/).
So what for this site: Nothing moves except the gate.

**Word-by-word headline reveals and sticky stacked cards.** Named in the Servo listing.
Source: [Servo listing](https://www.framer.com/marketplace/templates/servo/).
So what for this site: One motion moment per page, skipped under reduced motion.

**Pills and eyebrow pills.** "Beta version" (Aethera) and "Digital transformation" (10Pearls).
Sources: [aethera-ai.framer.website](https://aethera-ai.framer.website/), [10pearls.com](https://10pearls.com/).
So what for this site: No labels above headings, as the brand book already says.

**All-dark pages.** Neoner, Aethera and Flow Studio stay dark from top to bottom.
Sources: the ground measurements for those three templates.
So what for this site: About half of every WhiteHat page is white. Alternating bands are one of the clearest differences from the templates.

### How WhiteHat avoids reading as a defence brand

1. **One lime button per viewport.** It reads "Talk to an engineer" in sentence case Archivo, with the pin 1 cut. There is no lime announcement bar, and lime never goes on "Learn more" links. Saronic does all three.
2. **No mono and no capitals** in buttons, navigation or headings. B612 appears only in plates, legends and diagrams, in sentence case. Saronic, Shield AI, Neros, Formic and Neoner all use mono capitals.
3. **Pure #000000 and #FFFFFF**, in alternating bands, about half white. Defence sites sit on tinted darks or sand: Saronic #1B2733, Neros #0E110E, Shield AI #050506, Epirus #0F0E12, and Castelion's sand #E7DBC3.
4. **Photographs taken indoors and at eye level**, with hands, benches, boards and people: HARP among people, Auto Vendi on a pavement. Never vessels, aircraft, launches, aerial or night footage. No targeting readouts like Shield AI's, no crosshairs and no corner brackets.
5. **Copy in "we" and "you", with commercial sectors named first.** Never "mission", "superiority", "deterrence" or "arsenal". Saronic writes "Redefining maritime superiority", Neros "Delivering credible deterrence" and Anduril "Rebuild the arsenal".
6. **No giant wordmark across full-bleed footage.** Saronic and Helsing do this. The one big gesture is the hat, low on a black panel, with its brim running off the edge.
7. **Warmth from the rounded hat, named engineers and the two offices**, as the brand book's risk note recommends.

Sources: [saronic.com](https://www.saronic.com/), [shield.ai](https://shield.ai/), [neros.tech](https://www.neros.tech/), [helsing.ai](https://helsing.ai/), [epirusinc.com](https://www.epirusinc.com/), [castelion.com](https://www.castelion.com/), [anduril.com](https://www.anduril.com/), and the screenshots of each in `screens/`.
So what for this site: Defence is recognised by capitals, mono, tinted darks, footage of vehicles and mission copy, not by lime. Keep all five out and the lime reads as an indicator on a commercial engineering site.

### How WhiteHat avoids reading as an AI template

1. **No glow, gradient, green grid, particles or terrain.** The page is flat black, flat white and flat lime.
2. **No coloured or italic word in any headline.** 13 of 76 sites do this.
3. **Never fake live state.** The gate lights only when the visitor switches inputs on, and the copy says it is a model of how the studio works. Any future live number must be real and carry its window, as Formic's do.
4. **Spec plates in B612 with supplied values, units and conditions**, never mono readouts with invented numbers.
5. **Cut-corner rectangles**, not pills (37 of 76 use pills), with no appended arrows.
6. **No floating UI cards, bento grids, marquees, count-up numbers, logo strips, word-by-word reveals or sticky stacked cards.** Use rows and plates, with one motion moment.
7. **About half of each page white**, with long reading on white.
8. **Test it.** Put the finished hero beside [Saronic](https://www.saronic.com/), [Neoner](https://neoner.framer.website/) and [Torq](https://torq-robot.framer.website/) at 1440 and 390. Cover the logo. If a viewer cannot tell which one is WhiteHat within a few seconds, the page is not finished.

So what for this site: Lime is allowed to be the loudest thing on the page only because everything else is quiet, true and unmistakably WhiteHat: the hat, the gate, real boards, plates, traces and named people.

### The five best sites to compare the finished home page against

Use these for the brief's comparison gate. Put WhiteHat's home page beside each at 1440 and 390, and write down honestly where WhiteHat is weaker.

**1. [Oxide Computer](https://oxide.computer/).** The best example of a near-black page made credible by specificity:
- a product drawing captioned like a datasheet
- figures with units
- one green accent kept to the button and the live console

On the phone, the headline and "Fig. 1" both fit in the first screen. Its labels and its button are in mono capitals, which WhiteHat should not copy.
Compare: are WhiteHat's plates and trace diagrams as specific, is its black as calm, and is lime as disciplined as Oxide's green?
So what for this site: Take Oxide's specificity, not its mono capitals. If a WhiteHat plate holds less real information than an Oxide figure caption, it is decoration. Fill it or remove it.

**2. [Formic](https://formic.co/).** The best proof in the category:
- counters that update live, each with its window
- dated customer stories with outcomes in the title
- a deployment map
- real factory footage
- two concrete actions, one of which is "Schedule your on-site evaluation"

Compare: is the gate as truthful as Formic's counter, are WhiteHat's numbers as well conditioned, and is the primary action as concrete?
So what for this site: Formic also says "Talk to an engineer", so WhiteHat's version has to add the person: name, role and reply time.

**3. [Delve](https://www.delve.com/).** The strongest studio home page in the sample:
- a real device in use in the hero
- named client case studies across sectors
- a people section
- a free engineering tool that proves competence

It is the peer a buyer is most likely to compare WhiteHat with.
Compare: how much real work shows in the first two screens, whether case studies name clients, and what WhiteHat gives away.
So what for this site: The handover checklist is WhiteHat's answer to Delve's free calculator. Build it.

**4. [Teenage Engineering](https://teenage.engineering/).** The clearest pass of the cover-the-logo test in the sample:
- black ground, product photography and custom type
- navigation drawn as product icons
- a consent prompt in the brand's own voice

It proves nothing commercially, but it shows how far a single, owned visual system can carry a page.
Compare: cover both logos at 1440 and 390. Is WhiteHat's page still recognisably WhiteHat from the hat, the gate, the cut corners and B612?
So what for this site: If the answer is no, add identity through the brand's own devices. Never use effects.

**5. [Anduril](https://www.anduril.com/).** The brief's lime reference, with the strongest product photography in the sample, and lime used only as a page-load bar. It is also the site WhiteHat must never be mistaken for.
Compare:
- WhiteHat's lime share against Anduril's near zero
- the quality and honesty of the photographs
- whether a buyer could confuse the two

Sentence case, white bands, the hat, people and commercial work should make that impossible.
So what for this site: If WhiteHat's page looks closer to Anduril or [Saronic](https://www.saronic.com/) than to Delve or Oxide, remove signals until it does not. Start with capitals, mono and dark photographs.

Reserves for other pages:
- Case study pages: [Lumafield](https://www.lumafield.com/case-studies/customer-story-eaton), for baselines and a named customer engineer, and [Memfault](https://memfault.com/customers/gabb-case-study/), for metric tiles and a profile block before the story.
- Hardware service pages: [Plextek](https://www.plextek.com/projects/custom-motor-control-solution-for-connected-fitness-equipment/), for method and test rig.
- Photography of robots among people: [Starship](https://www.starship.xyz/).


---

## Buyers, search and conversion research

WhiteHat Design Studio website, research note 03. Prepared 5 November 2026.

### About this note

This note covers five things: how buyers shortlist an engineering partner, a re-check of the figures quoted in the brand kit, evidence on contact forms and calls to action, search terms with a keyword-to-page map, and how AI assistants come to describe a small studio.

Method. Desk research on 5 November 2026. Sources from 2025 and 2026 are used wherever they exist. Older primary studies appear only where nothing newer exists, and their dates are given so you can weigh them. Each figure was opened at its source where the source allowed it. Where a page blocked automated reading, the note says so. Search terms come from Google autocomplete and live search results gathered on 5 November 2026. No search volumes are given, because no source supplied them. No buyer interviews were done. Research on each topic stopped once new sources stopped changing the recommendation.

Strength ratings, used in section 3 and elsewhere where they help:

- Strong: controlled experiments, or several large studies that agree.
- Moderate: a large observational dataset, careful usability research, or a large survey with a stated method.
- Weak: a single case study, a vendor claim without a method, or an old or small survey.

Text in square brackets is a placeholder for a fact only WhiteHat can supply.

### The short version

- Buyers rank their shortlist before they make contact. The site has to answer the questions a buyer would otherwise save for a call, using proof the buyer can check.
- Engineers trust the vendor's own engineers, their peers and better-known names more than they trust vendor copy. Review profiles, technical publications and named engineers do work the site cannot do alone.
- Procurement is involved from the start. Pakistani tenders also screen out suppliers on ISO 9001, PEC registration, e-PADS registration and tax status, which makes a procurement facts page a conversion page.
- Keep the contact form to one step with two required fields. Make the phone field optional and say why you ask for it. Promise a reply time you can keep, because most suppliers reply slowly.
- All four brand kit figures check out, but three need a qualifier or a corrected date. None of them belongs on the public site.
- In search: name the chips (STM32, ESP32), use "consultancy" in UK-facing copy, avoid "production monitoring system" for Pakistan, and never rely on "WhiteHat" alone.
- AI assistants: Google says llms.txt and special markup are not needed. What helps is consistent entity facts, expert-led pages, a Business Profile for a real office, and mentions on other sites. Today the most visible indexed item about the studio is a defence post on LinkedIn.
- Name: the brand kit's collision list misses four names that matter: Whitehat (a London B2B search agency), WhiteHat Jr, WhiteHat VPN and White Hat Studios (online slots).

### 1. Buyers: how an engineering partner gets shortlisted

### 1.1 Most of the decision happens before anyone calls

**Buyers rank their shortlist before first contact**

6sense surveyed nearly 4,000 B2B buyers in 2025, plus 766 in a companion survey. First contact with a vendor now comes 61% of the way through the buying process, down from 69%. In 79% of cases the buyer made the first contact. 94% had ranked their shortlist before talking to any vendor, and 77% bought from their top-ranked vendor. Buyers filled four of the five shortlist places on day one, and evaluated about five vendors on average. Most purchases in the sample were technology purchases.

Source: [2025 B2B buyer experience report](https://6sense.com/report/buyer-experience/), 6sense, 2025. Figures as summarised in [Research round-up: 6sense study provides critical insights on B2B buyer behavior](https://customerthink.com/research-round-up-6sense-study-provides-critical-insights-on-b2b-buyer-behavior/), CustomerThink, 30 November 2025. Strength: moderate (large survey, run by a vendor).

So what for this site: The site has to win the ranking before the call. Every page should answer what a buyer would otherwise ask on a call: what was built, how it was tested, who did the work and what the client receives. Getting onto the day one list also depends on being known elsewhere (see 1.2).

**Engineers do about 60% of the buying online and prefer email for first contact**

The 2026 State of Marketing to Engineers survey had about 1,150 respondents: engineers and technical professionals, 43% in the Americas, 31% in Europe, 20% in Asia Pacific and 6% in Africa. 62% worked at companies of 250 people or fewer. Respondents said 62% of the buying process happens online before they contact a vendor (64% in Europe, 61% in the Americas). The top reasons for first contact were questions about pricing and availability (26%), checking what they had found online (23%) and technical complexity (21%). Only 10% said they would rather not talk to a salesperson at all. 59% prefer email for first contact and 22% prefer a phone call. The sample skews older: 72% of respondents are over 56.

Source: [2026 State of Marketing to Engineers](https://advertising.globalspec.com/wp-content/uploads/2026/03/SMTE-Report_GS2602_FINAL.pdf), TREW Marketing, GlobalSpec and Elektor, March 2026. Strength: moderate.

So what for this site: Show a plain email address next to the form, not just the form. The first conversation should be about checking fit and confirming facts, which is what "Talk to an engineer" already promises. Give a rough idea of cost and duration for common types of engagement, because cost is the most common reason engineers make contact.

**Most buyers prefer to research without a salesperson, but want expert help on fit**

Gartner surveyed 632 B2B buyers between August and September 2024. 61% said they prefer a buying experience without a sales rep overall, but buyers still wanted a seller's view on whether a product or service fits their situation. 69% had found inconsistencies between a supplier's website and what its sellers said. 73% actively avoid suppliers who send irrelevant outreach.

Source: [Gartner sales survey finds 61% of B2B buyers prefer a rep-free buying experience](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-sales-survey-finds-61-percent-of-b2b-buyers-prefer-a-rep-free-buying-experience), Gartner, 25 June 2025. Strength: moderate.

So what for this site: The first reply should come from an engineer, not a salesperson. Every fact on the site should match what engineers say on calls and in proposals, because buyers notice gaps between the two. Avoid cold outreach that is not specific to the buyer's machine, line or product.

**US decision-makers research on their own, start with search, and struggle to know what to trust**

This is the same SurveyMonkey and Reddit study as the first figure re-checked in section 2. 83% of respondents research on their own before speaking to sales. Search engines are the channel most used early on (57%). 55% struggle to know which sources to trust. 65% spend a week or less researching, but 37% of professional services buyers spend several weeks or more.

Source: [New research from SurveyMonkey and Reddit reveals why trust is the new currency in B2B buying](https://www.surveymonkey.com/newsroom/surveymonkey-and-reddit-the-hidden-b2b-journey-2026/), SurveyMonkey, 10 March 2026. Strength: moderate. The study covered 1,202 US decision-makers with a stated error margin of 3 points either way. Reddit co-published it and sells advertising in peer communities.

So what for this site: Aim to rank for the buyer's specific problem rather than the broad category (section 4). Make proof easy to check: names, dates, test conditions, and links to third-party profiles.

### 1.2 What they trust: peers, reviews, engineers and known names

**Reviews and peers outrank vendor material**

TrustRadius surveyed 1,862 technology buyers worldwide in January 2026. 74% consulted customer reviews during their purchase and 53% spoke to a peer. Vendor marketing collateral ranked last among the resources buyers actually used. Transparent pricing has topped buyers' wish list for vendors for four years running. 83% shortlisted three or fewer products. 47% now trust online resources less than they did a year ago, up from 39% the year before. Separately, SurveyMonkey found that 73% of US decision-makers trust peer insights against 55% for vendor websites, and that finding real user testimonials was the obstacle respondents named most often (48%).

Source: [Trust more, verify everything](https://hginsights.com/blog/trust-more-verify-everything-what-the-2026-b2b-buying-disconnect-report-says-about-where-buying-is-actually-heading/), HG Insights, 15 July 2026. [TrustRadius 2026 B2B buying disconnect report](https://hginsights.com/news/trustradius-2026-b2b-buying-disconnect-report-reveals-ai-has-changed-how-buyers-research-but-not-what-they-trust/), HG Insights, 15 July 2026. SurveyMonkey release, 10 March 2026 (linked above). Strength: moderate. The TrustRadius survey covers software and technology purchases.

So what for this site: Named testimonials (full name, role, company and what was built) will do more than any claim the studio writes about itself. Put each one on the case study it relates to. Where a client has agreed, offer a reference call ("ask us to connect you with [client]"). Show typical durations and price bands for common types of work, because pricing is what buyers most often say vendors hide.

**Engineers trust the vendor's engineers and the better-known brand**

In the same 2026 survey of engineers, engineering experts at vendor companies were the most trusted content authors: 66% rated them very or extremely trustworthy. Generative AI tools came last at 10%. When two solutions are technically similar, 70% are likely to choose the better-known brand, and 53% said familiarity influenced their most recent purchase. Online technical publications (76%) now edge out vendor websites (74%) as a routine source. Print publications (53%), sales or application engineers (41%), industry directories (31%) and YouTube (30%) follow. YouTube is the most valued social platform for work at every age, with 85% to 89% rating it valuable. LinkedIn comes second overall, while in Europe GitHub is second (73%). For video, engineers rate how-to tutorials (62%) and engineering deep dives (51%) well above customer case study or testimonial videos (21%).

Source: [2026 State of Marketing to Engineers](https://advertising.globalspec.com/wp-content/uploads/2026/03/SMTE-Report_GS2602_FINAL.pdf), March 2026. [2026 State of Marketing to Engineers: where technical buyers turn for answers, and who they trust](https://www.elektormagazine.com/news/2026-state-of-marketing-to-engineers-where-technical-buyers-turn-for-answers-and-who-they-trust), Elektor, 30 March 2026. Strength: moderate.

So what for this site: Put an engineer's name and photograph on every case study, article and test log. Spend video budget on test logs and whiteboard explanations rather than testimonial videos, and use written, named testimonials for trust. Pitch technical articles to publications engineers read, and keep a public GitHub for non-confidential tools. Brand familiarity is built off the site as much as on it.

**For software buyers, AI chatbots now shape the shortlist**

G2 surveyed 1,076 B2B software buyers in March 2026 across North America, EMEA and Asia Pacific. Asked what influences which vendors make their shortlist, they named generative AI chatbots most often (54%), then software review sites (43%), market research firms and vendor websites (36% each) and peers (33%). 51% now start their research in a chatbot more often than in Google, up from 29% in 2025. 69% had chosen a different vendor from the one they first planned because a chatbot recommended it. The thing most likely to make them trust an AI answer was a citation from a review site (45%). By contrast, in the 2026 engineers survey 77% use search engines more than generative AI, and only 6% find an AI summary at the top of search results "usually enough".

Source: [In the answer economy, don't win the click, win the answer](https://company.g2.com/news/g2-research-the-answer-economy), G2, 15 April 2026. [G2 2026 AI search insight report](https://learn.g2.com/g2-2026-ai-search-insight-report), G2, survey fielded March 2026. Engineers survey as above. Strength: moderate. G2 runs a review site, which matters when reading its findings about review sites.

So what for this site: For the software and AI practices, a review profile that assistants can cite matters as much as the site itself. For hardware buyers, search and technical publications still come first, so the hardware pages must rank and must be specific.

### 1.3 Procurement is involved from the start

**Buying groups are large and procurement joins early**

Forrester's 2026 research finds a typical buying decision now involves 13 internal stakeholders and 9 external influencers. Procurement professionals are decision-makers in 53% of business buying cycles and engage from the start.

Source: [Forrester: 2026 the state of business buying](https://www.forrester.com/press-newsroom/forrester-2026-the-state-of-business-buying/), Forrester, 21 January 2026. Strength: moderate (the press release does not give the sample).

So what for this site: The procurement facts page and the capability statement request are not back-office pages. Link them from the contact page, the footer and every proposal, so a procurement officer can complete a supplier check without asking.

### 1.4 What hardware buyers check: in-house engineers, files and IP

**Under UK law the designer owns a commissioned design unless the contract says otherwise**

Since 1 October 2014, when a design is commissioned, the designer rather than the commissioner is the first owner of UK unregistered design right, unless a contract says otherwise.

Source: [Intellectual Property Act 2014, explanatory notes on section 2](https://www.legislation.gov.uk/ukpga/2014/18/notes/division/5/1/2), legislation.gov.uk. The Act dates from 2014 and is current law. This is not legal advice.

So what for this site: The handover checklist and the contract should say plainly that the client owns the deliverables and that the studio assigns the IP on payment. They should list what is handed over: schematics and layout source files, Gerbers, the BOM with approved alternates, mechanical CAD, firmware and app source in the client's own repository, build and flashing instructions, test logs and credentials. They should also say what the studio keeps, such as its own pre-existing libraries, and that the client receives a licence to use them. Confirm the wording with a solicitor.

**Practitioner checklists ask for the same things**

Supplier and practitioner checklists published in 2026 advise that the statement of work should name IP ownership, file custody, tool versions, assumptions, exclusions and acceptance criteria. They warn that quotes often leave out source CAD files and library ownership.

Source: [PCB design outsourcing scope and handoff checklist](https://www.bestpcbs.com/blog/2026/08/pcb-design-outsourcing-scope-handoff-checklist/), Best Technology, August 2026. [Engineers as consultants, part 13: how to assign IP ownership in a contract](https://community.element14.com/technologies/businessofengineering/b/blog/posts/engineers-as-consultants-pt-13-how-to-assign-ip-ownership-in-a-contract), element14 community, undated. Strength: weak (supplier and practitioner advice).

So what for this site: Publish the handover checklist as a page any buyer can use with any supplier. It works as proof that the studio hands over everything, and as a page that can rank for buyers researching what to ask for.

### 1.5 Buying from a studio in Pakistan and the UK

**IP enforcement in Pakistan is a known concern for UK buyers**

A report by the UK Intellectual Property Office and the Department for Business and Trade, presented by the British High Commission, says IP enforcement remains one of Pakistan's greatest challenges. It estimates that piracy and counterfeiting cost Pakistan's economy about £2.2 billion in 2023.

Source: [UK report exposes over Rs 832 billion loss from piracy in Pakistan](https://propakistani.pk/2025/09/25/uk-report-exposes-over-rs-832-billion-loss-from-piracy-in-pakistan/), ProPakistani, 25 September 2025. Strength: moderate (a government report, reported secondhand).

So what for this site: Address the concern directly on the procurement facts page. Say which entity the client contracts with and under which law; that a mutual NDA is signed before details are shared; that code and files live in the client's own repositories and accounts; that access is removed at handover; and what staff sign. Publish only what is true today.

**Personal data sent to a team in Pakistan is a restricted transfer under UK law**

The ICO published updated guidance on international data transfers on 15 January 2026. The Data (Use and Access) Act 2025 replaced the old "essentially equivalent" standard with a statutory "data protection test", which came into force on 5 February 2026. Law firms report that the IDTA and the UK Addendum remain in use. Pakistan does not appear to be covered by UK adequacy regulations. Check the ICO's current list before relying on this.

Source: [ICO's updated 2026 guidance on international data transfers](https://www.freeths.co.uk/insights-events/legal-articles/2026/ico-s-updated-2026-guidance-on-international-data-transfers/), Freeths, 2026. [The ICO's 2026 updated international transfer guidance](https://www.kennedyslaw.com/en/thought-leadership/article/2026/the-ico-s-2026-updated-international-transfer-guidance-decoding-the-new-uk-regime), Kennedys, 2026. [Completing a transfer risk assessment](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/international-transfers/completing-a-transfer-risk-assessment), ICO, accessed 5 November 2026. Strength: moderate (law firm summaries of primary guidance).

So what for this site: The procurement facts page should say that the studio signs a data processing agreement and, where personal data is involved, the IDTA or UK Addendum. It should also say the studio prefers to work inside the client's own cloud accounts, so personal data does not leave them. Take advice before publishing the exact wording.

**Connectivity disruption is a known risk for Pakistani teams**

Top10VPN estimated that internet outages cost Pakistan $1.62 billion in 2024, the highest loss of any country. In August 2025, freelancer and IT industry groups were still reporting lost work and projects because of poor connectivity.

Source: [Pakistan faces $1.62bn losses from internet disruptions](https://profit.pakistantoday.com.pk/2025/01/06/pakistan-faces-1-62bn-losses-from-internet-disruptions-it-sector-calls-for-urgent-5g-rollout), Profit, 6 January 2025. [Poor internet connectivity hampers Pakistan's freelancer and IT sectors](https://profit.pakistantoday.com.pk/2025/08/22/poor-internet-connectivity-hampers-pakistans-freelancer-and-it-sectors/), Profit, 22 August 2025. Strength: moderate.

So what for this site: Add one plain line on continuity to the procurement facts page: backup connectivity, a named UK contact, and all work kept in cloud repositories the client can reach.

**Time zones give a useful UK overlap but leave US mornings to the UK office**

Pakistan uses UTC+5 all year and has not observed daylight saving time since 2009. From that it follows that Pakistan is 5 hours ahead of the UK in winter and 4 hours ahead in summer, and 10 hours ahead of US Eastern time in winter and 9 in summer. A Pakistan team working 10:00 to 19:00 local time overlaps the UK working day by about 5 hours in winter and 6 in summer, but barely overlaps US Eastern business hours.

Source: [Time in Pakistan](https://en.wikipedia.org/wiki/Time_in_Pakistan), Wikipedia, accessed 5 November 2026. The overlaps are calculated for this note.

So what for this site: Publish both offices' working hours in local time. Say who answers US enquiries: the UK office, or a Pakistan rota working later hours. State reply times in working days.

**What certifications and registrations actually get checked**

In the UK public sector, procurement policy note PPN 014 applies to procurements started on or after 24 February 2025. It tells central government departments, their agencies and NHS bodies to consider requiring Cyber Essentials or Cyber Essentials Plus where a contract carries cyber risk. The Pakistani tender documents seen for this note make ISO 9001 mandatory or award marks for it. They score Pakistan Engineering Council (PEC) registration by category, and treat an expired PEC registration as non-responsive. They also require active taxpayer status and score similar past projects. Federal tenders run through e-PADS, the federal e-procurement system, accept bids only from suppliers registered on it.

Source: [PPN 014: Cyber Essentials scheme](https://www.gov.uk/government/publications/ppn-014-cyber-essentials-scheme/ppn-014-cyber-essentials-scheme-html), GOV.UK, February 2025. [Technical evaluation sheet](https://pedokp.gov.pk/uploads/news/Technical_Evaluation_Sheet.pdf), PEDO Khyber Pakhtunkhwa, undated. [Evaluation report](https://www.sbp.org.pk/tenders/EvalReport/2026/EVA-15-JAN-26.pdf), State Bank of Pakistan, 15 January 2026. [Tender corrigendum](https://finance.gov.pk/jobs/tender_corr_23042025.pdf), Finance Division, 23 April 2025. [PPRA](https://ppra.gov.pk/), accessed 5 November 2026. Strength: moderate (tender documents vary by buyer).

So what for this site: The procurement facts page should list every registration with its number and, where it applies, its expiry date: Companies House, SECP, FBR NTN and STN, active taxpayer status, PSEB if registered, PEC category if registered, e-PADS vendor status, and insurance. For certifications, list what is held, what is not, and what is planned, with dates. A sensible order: Cyber Essentials first for UK work, because it is cheap and named in PPN 014. ISO 9001 next, if Pakistani tenders and manufacturers are targets. ISO 27001 only when target clients ask for it. Never imply a certificate the studio does not hold.

**Clutch covers IoT, AI and product design, but has no hardware category**

Clutch's IoT directory lists about 5,097 companies, and firms tag their work by service, such as IoT development, product design and custom software. Clutch has no dedicated embedded or hardware category. Reviewers sign in with LinkedIn, Google or a company email address. Clutch's analysts interview clients by phone for its awards, and Clutch says it does not publish the details of how it verifies reviews.

Source: [Top Internet of Things companies](https://clutch.co/developers/internet-of-things), Clutch, accessed 5 November 2026 (a city page in the same directory was updated 25 July 2026). [How Clutch verifies reviews](https://help.clutch.co/en/knowledge/how-clutch-verifies-reviews), Clutch, undated. [Leader awards: our selection methodology](https://clutch.co/service-providers/leader-awards-our-selection-methodology), Clutch, undated. Strength: moderate.

So what for this site: Open one Clutch profile under the exact name WhiteHat Design Studio, tagged with IoT development, AI development, product design and custom software. Ask clients for honest reviews, then link the profile from the site and from the structured data. Note that Whitehat Virtual Technologies already has a Clutch profile under a similar name (section 5.5).

**Chip and board makers run vetted partner directories**

ST's partner programme has an engineering services category, and ST says it evaluates applicants. Raspberry Pi's design partner programme lists consultancies that Raspberry Pi has reviewed and approved for technical and commercial expertise.

Source: [ST partner program](https://www.st.com/partner-program), STMicroelectronics, accessed 5 November 2026. [Integrator programme and design partners](https://www.raspberrypi.com/for-industry/integrator-programme/), Raspberry Pi, accessed 5 November 2026. Strength: moderate (programme rules; acceptance is not guaranteed).

So what for this site: Apply to the ST programme on the strength of the STM32 work, and to Raspberry Pi's on the strength of HARP, which runs on a Raspberry Pi 5. An accepted listing is a technical, third-party endorsement that a software agency cannot copy. Link it from the hardware page and add it to the sameAs links in the structured data.

**Gap: no current research on payment terms or contracting entities**

No 2025 or 2026 study was found on how engineering buyers judge payment terms, currencies or which entity they contract with. The following are practical suggestions to test with buyers, not findings: invoice from the entity the client contracts with; quote in the client's currency; tie milestones to pass criteria agreed in writing; transfer IP on payment.

So what for this site: The five short calls with past clients that the brand book recommends would settle this faster than more desk research. Until then, state the contracting entity and the governing law on the procurement facts page.

### 1.6 What buyers and assistants find about the studio today

**The live site fails several pre-call checks**

On 5 November 2026 the live site's page title used the spelling "White Hat Design Studio" while the page itself used "WhiteHat". The footer showed © 2024. The privacy and terms links pointed nowhere. There was no company number, no office address, no structured data and no link to any profile. One project card's image had the alt text "Automated gun system".

Source: [whitehatdesignstudio.com](https://whitehatdesignstudio.com/), read 5 November 2026.

So what for this site: These are the brand book's seven-day fixes, and each one is also something a procurement check, a search engine or an assistant will read. Fix them before launch, whatever else slips.

**Search engines mainly know the studio through a defence post**

A web search for the studio's name on 5 November 2026 found almost nothing about it. The most visible item was a LinkedIn repost on a personal profile describing the RDC Drone Hunter, shown at the Indus RAS Expo 2026 in Islamabad (22 to 23 July 2026). The profile itself could not be opened to confirm the details.

Source: web search, 5 November 2026. [Indus RAS Expo 2026 to open in Islamabad tomorrow](https://www.app.com.pk/?p=1250731), Associated Press of Pakistan, July 2026.

So what for this site: Assistants that search the web are likely to describe the studio from that post. The brand book keeps defence work off public channels, and founders' LinkedIn posts are public channels. Decide whether the rule covers personal profiles, and publish enough commercial material that it outweighs the defence item.

### 2. Re-checked figures from the brand kit

| Figure as quoted in the brand kit | Verdict | Primary source |
|---|---|---|
| 83% of 1,202 US B2B decision-makers do their own research before speaking to sales; 73% trust peer recommendations; 55% trust vendor websites; the largest obstacle, for 48%, is finding real user testimonials (SurveyMonkey and Reddit, 2026) | Confirmed. Two wording fixes recommended. | [SurveyMonkey newsroom, 10 March 2026](https://www.surveymonkey.com/newsroom/surveymonkey-and-reddit-the-hidden-b2b-journey-2026/) |
| 74% of technology buyers consulted customer reviews and 53% spoke to a peer; 94% fact-check AI-generated information (TrustRadius, reported by HG Insights) | Confirmed as HG Insights reported it. The 94% is missing its qualifier. | [HG Insights blog, 15 July 2026](https://hginsights.com/blog/trust-more-verify-everything-what-the-2026-b2b-buying-disconnect-report-says-about-where-buying-is-actually-heading/) and [HG Insights press release, 15 July 2026](https://hginsights.com/news/trustradius-2026-b2b-buying-disconnect-report-reveals-ai-has-changed-how-buyers-research-but-not-what-they-trust/) |
| AI chatbots are the top source influencing software shortlists (G2, March 2026) | Confirmed. The survey ran in March 2026; the report was published on 15 April 2026. | [G2, 15 April 2026](https://company.g2.com/news/g2-research-the-answer-economy) |
| Pakistan tech exports reached a record $4.6 billion in FY26, up about 21% (Express Tribune) | Confirmed against State Bank of Pakistan data. The Tribune page itself could not be opened by the research tool. | [Business Recorder, 18 July 2026](https://www.brecorder.com/news/40430631), citing the State Bank of Pakistan; [Express Tribune](https://tribune.com.pk/story/2618902/it-exports-hit-record-46b-1) |

**SurveyMonkey and Reddit: confirmed**

The release gives 83% self-researching before ever speaking to sales, with 1,202 US decision-makers surveyed between 23 December 2025 and 7 January 2026 and a modelled error of 3 points either way. It says "73% of decision-makers trusting peer insights above vendor websites (55%)". Finding real user testimonials (48%) tops the list of obstacles, ahead of parsing vendor information (46%) and getting details on specific sellers (44%). Separately, 55% struggle to know which sources to trust.

Source: [SurveyMonkey newsroom](https://www.surveymonkey.com/newsroom/surveymonkey-and-reddit-the-hidden-b2b-journey-2026/), 10 March 2026.

So what for this site: In the brand kit, say "peer insights" rather than "peer recommendations", and say "the most common obstacle listed" rather than "the largest obstacle", because 55% name a broader problem: knowing whom to trust. The study is US only and co-published by Reddit.

**TrustRadius via HG Insights: confirmed, with one qualifier missing**

HG Insights' blog says "74 percent of buyers consulted customer reviews", "Fifty-three percent spoke to a peer" and "Vendor marketing collateral ranked dead last". It also says "Ninety-four percent of buyers fact-check AI-generated information". The press release is more precise: 63% of buyers used AI, and "94% of buyers who used AI said they fact-check its responses at least some of the time". Only 72% always or very often verify AI output. The survey covered 1,862 technology buyers and 444 vendors worldwide in January 2026.

Source: [HG Insights blog](https://hginsights.com/blog/trust-more-verify-everything-what-the-2026-b2b-buying-disconnect-report-says-about-where-buying-is-actually-heading/), 15 July 2026. [HG Insights press release](https://hginsights.com/news/trustradius-2026-b2b-buying-disconnect-report-reveals-ai-has-changed-how-buyers-research-but-not-what-they-trust/), 15 July 2026.

So what for this site: Rewrite the brand kit line as "94% of buyers who used AI fact-check its answers at least some of the time; 72% always or very often".

**G2: confirmed, with a date fix**

"AI chatbots are now the top source influencing buyer shortlists, ahead of review sites, analyst firms, and vendor websites." The report gives generative AI chatbots 54%, software review sites 43%, vendor sites 36% and peers 33%. The survey covered 1,076 B2B software buyers in March 2026. The report was published on 15 April 2026.

Source: [G2](https://company.g2.com/news/g2-research-the-answer-economy), 15 April 2026. [G2 2026 AI search insight report](https://learn.g2.com/g2-2026-ai-search-insight-report), survey fielded March 2026.

So what for this site: Cite it as "G2, survey of software buyers, March 2026, published April 2026". The brand kit's caveat that it covers software buyers is correct and should stay.

**Pakistan IT exports: confirmed, with a definition caveat**

State Bank of Pakistan figures put IT exports at a record $4.6 billion in FY2025-26, up from $3.814 billion in FY2024-25, a rise of about 20.6%. The Associated Press of Pakistan reported the same figure on 17 July 2026. One caveat: in July 2025 the Ministry of IT and Telecom announced a different "record $4.6 billion" for FY2024-25. That figure combined IT, IT-enabled services and freelancers. The "from volume to value" phrase comes from a later Express Tribune piece, quoting Kapeel Kumar of The Founders Space.

Source: [IT exports hit record USD4.6bn](https://www.brecorder.com/news/40430631), Business Recorder, 18 July 2026. [Pakistan's ICT export earnings hit record $4.6bn in FY2025-26](https://www.app.com.pk/?p=1248618), Associated Press of Pakistan, 17 July 2026. [Pakistan's IT, ITeS and freelance exports hit record $4.6 billion in FY 2024-25](https://profit.pakistantoday.com.pk/2025/07/18/pakistans-it-ites-and-freelance-exports-hit-record-4-6-billion-in-fy-2024-25), Profit, 18 July 2025. [IT sector sets sights high to gain AI edge](https://tribune.com.pk/story/2621715/it-sector-sets-sights-high-to-gain-ai-edge), Express Tribune, 3 August 2026.

So what for this site: Always write "FY2025-26, State Bank of Pakistan data", because the same "$4.6 billion" label has been used for two different years under two different definitions. Keep this figure in internal strategy documents only.

**Rule for all four figures**

So what for this site: None of these figures should appear on the public website. They describe other people's buyers and Pakistan's export sector, not WhiteHat. Use them, with their qualifiers, in strategy documents and sales decks. The site should carry WhiteHat's own checkable facts instead. In line with the brand book, do not quote market sizes on the site either.

### 3. Conversion: contact forms and calls to action

The evidence here is thinner and older than conversion blogs suggest. Several widely quoted statistics could not be traced to a primary source and are left out. Strength ratings follow the scale at the top of this note.

**3.1 Contact forms convert worse than any other type of form**

Zuko's benchmark data shows that fewer than 10% of people who see a contact form submit it (9.09%), the lowest rate of any form type it tracks. Across all forms, 34% of people who start a form do not finish it. Mobile completion is only slightly below desktop (42.95% against 47.01%).

Source: [8 surprising insights from Zuko's webform benchmarking data](https://zuko.io/blog/8-surprising-insights-from-zukos-benchmarking-data), Zuko, updated 16 December 2025. Strength: moderate (large dataset of client forms; descriptive, not causal).

So what for this site: Treat the contact form as the weakest step in the journey. Offer a plain email address and phone numbers beside it, and make the first field easy to start.

**3.2 Which fields you ask for matters more than how many**

Zuko's benchmark data shows no relationship between the number of fields and conversion. HubSpot's analysis of over 40,000 customer landing pages, done around 2010, found conversion falls only slightly as fields are added, but "Multiple textareas have a powerful depressing effect on conversion rates", and multiple drop-downs also hurt. GoodUI's "fewer form fields" pattern rests on 13 A/B tests run between 2015 and 2023, including one on Mettler Toledo's industrial site and one that removed a phone field from a lead form. Its effect sizes are behind a paywall. Nielsen Norman Group's guidance is that shorter forms convert better, and that visitors early in the buying cycle abandon forms more readily.

Source: Zuko, updated 16 December 2025 (linked above). [Which types of form fields lower landing page conversions](https://blog.hubspot.com/blog/tabid/6307/bid/6746/which-types-of-form-fields-lower-landing-page-conversions.aspx), HubSpot, page updated 6 June 2025, data from about 2010. [Pattern 3: fewer form fields](https://goodui.org/patterns/3), GoodUI, tests 2015 to 2023. [When to hide content behind forms](https://www.nngroup.com/articles/content-behind-forms/), Nielsen Norman Group, 20 September 2015. Strength: moderate overall. Each source is weak or moderate alone, but they point the same way.

So what for this site: Require two fields at most, and allow only one free-text box. Do not require drop-downs. Each optional field must earn its place by changing what the engineer does with the enquiry.

**3.3 Phone fields are among the most abandoned fields**

Zuko analysed 1,362 forms over 12 months. Phone had the third-highest mean abandonment rate of the common fields (6.28%, after password at 10.50% and email at 6.41%) and the second-highest median (3.29%). Zuko recommends making the field optional, explaining why the number is needed, and accepting any format. Baymard's usability testing found that unexplained required phone fields led some participants to give false numbers or abandon. 39% of the sites in Baymard's benchmark require a phone number without saying why.

Source: [Which form fields cause the biggest UX problems](https://zuko.io/blog/which-form-fields-cause-the-biggest-ux-problems), Zuko, updated 8 October 2026. [Optimizing the phone number field on forms](https://www.zuko.io/blog/optimizing-the-phone-number-field-on-forms), Zuko, updated 23 September 2026. [Always explain why the phone field is required](https://baymard.com/blog/explain-phone-number-field), Baymard Institute, updated 29 July 2025. Strength: moderate (Baymard's testing is in e-commerce checkouts).

So what for this site: Make phone optional, label it "Phone, only if you would rather we call", accept any format, and never block submission because of how a number is written.

**3.4 Free text first: untested, so test it**

No study was found that tests an open question as the first field of a B2B form. The nearest evidence pulls both ways. HubSpot's data says text areas depress conversion. Nielsen Norman Group recommends forms that let B2B buyers send their requirements, including attachments. Unbounce's benchmark finds that forms on business services landing pages produce 20% fewer conversions than forms in its other industries.

Source: HubSpot, as above. [What B2B designers can learn from B2C about building trust](https://www.nngroup.com/articles/b2b-trust-from-b2c/), Nielsen Norman Group, 1 September 2019. [Business services conversion benchmarks](https://unbounce.com/industry/business-services/), Unbounce, undated page from its Conversion Benchmark Report (6,357 landing pages, 1,611,152 conversions). Strength: weak for this specific question.

So what for this site: Keep "What has to work?" as the first field, because it matches the brand's promise, but make the box small (two or three lines) and put "One sentence is enough" and a short example right above it. Once traffic allows, A/B test it against an email-first order.

**3.5 Multi-step forms are not better by default**

Zuko's conclusion is that "Neither single-page nor multi-step forms consistently convert better". It recommends a single step for simple contact or lead forms of about 2 to 5 fields, and multiple steps for forms of about 6 fields or more. The best-known multi-step success story, Venture Harbour's enquiry form rising from 0.96% to 8.1%, is a before-and-after result on one site, using a tool that has since been discontinued. Formstack's often-repeated claim that multi-page forms triple submissions comes from its own older reports, and the exact figures could not be traced to a primary source.

Source: [Is a single page form or multi-step form better for conversion?](https://zuko.io/blog/single-page-or-multi-step-form), Zuko, updated 8 October 2026. [CRO case studies](https://ventureharbour.com/cro-case-studies/), Venture Harbour, updated 13 April 2026. [Creating multi-page forms](https://www.formstack.com/blog/creating-multi-page-forms), Formstack, undated. Strength: moderate for Zuko's conclusion, weak for the case studies.

So what for this site: Use a single step for the contact form. Consider multiple steps only for the capability statement request, and only if it needs more than five questions.

**3.6 Stating a reply time: no direct test, but most suppliers are slow**

No controlled study was found on whether stating a reply time near a form raises submissions. What is documented is how slowly suppliers reply. Workato submitted demo requests to 114 B2B companies. More than 99% did not reply within 5 minutes, and nearly one in five never replied by email. Those that did took an average of 11 hours 54 minutes to send a personalised email, and only 31% phoned. Vendors that sell scheduling tools report that letting the enquirer book a meeting straight after the form raises booked meetings. Chili Piper puts it at 30% to 40% with manual follow-up against 66.7% with instant booking. RevenueHero reports a median of 62% of qualified inbound leads booking a meeting.

Source: [B2B lead response times: what we learned from 114 companies](https://workato.com/the-connector/lead-response-time-study), Workato, 19 March 2026. [Chili Piper help centre](https://help.chilipiper.com/hc/en-us/articles/39011890386835), undated. [The inbound conversion benchmark](https://www.revenuehero.io/2025-inbound-benchmark), RevenueHero, 2025. Strength: moderate for response behaviour, weak for the booking claims (vendors selling the tool, SaaS buyers).

So what for this site: State a reply promise next to the button only once it is being kept and measured, for example "An engineer replies within one working day". On the thank-you page, offer an optional link to book a 20-minute call with a named engineer.

**3.7 Specific button labels beat generic ones**

Nielsen Norman Group's usability studies found that generic labels such as "Get started" leave users unsure what will happen next, and recommend "stating precisely what users should expect". HubSpot reported that personalised calls to action converted 202% better than basic ones, across more than 330,000 CTAs. That result is about tailoring the CTA to each visitor, not about wording.

Source: ["Get started" stops users](https://www.nngroup.com/articles/get-started/), Nielsen Norman Group, 20 August 2017. [Personalized calls to action convert better](https://blog.hubspot.com/marketing/personalized-calls-to-action-convert-better-data), HubSpot, undated. Strength: moderate for the principle (qualitative usability research), weak for the HubSpot figure.

So what for this site: Keep "Talk to an engineer" as the action that opens the form. Label the submit button "Send to an engineer", which says exactly what happens. "Send your brief" sits uneasily with "One sentence is enough", because a brief sounds long. Never use "Submit", "Learn more" or "Get started".

**3.8 Placement: above the fold first, then repeated**

In Nielsen Norman Group's eyetracking study (120 participants, more than 130,000 fixations), users spent 57% of their viewing time above the fold and 74% within the first two screenfuls. A CXL Institute study of 702 desktop users found that a single-column form was completed 15.4 seconds faster than a multi-column one. Unbounce found that click-through landing pages (a button leading to a separate form page) perform 2.3 times better than the business services baseline.

Source: [Scrolling and attention](https://www.nngroup.com/articles/scrolling-and-attention/), Nielsen Norman Group, 15 April 2018. [Single or multi-column forms: original research](https://speero.com/post/form-field-usability-should-you-use-single-or-multi-column-forms-original-research), Speero and CXL Institute, data from June 2016. Unbounce business services page, undated. Strength: moderate.

So what for this site: Put "Talk to an engineer" in the header and in the hero of every page. Repeat a short contact block at the end of each service page and case study, linking to the contact page. Lay the form out in a single column.

**3.9 Trust signals near the form**

Nielsen Norman Group's advice for B2B sites is to show at least an email address and a phone number, to show the physical location and the people behind the business, to give a reason for each piece of information requested, and to let buyers attach requirements. The surveys in section 1 show that buyers find real testimonials hard to come by (48%), and that a review-site citation is what most increases trust in an AI answer (45%).

Source: [What B2B designers can learn from B2C about building trust](https://www.nngroup.com/articles/b2b-trust-from-b2c/), Nielsen Norman Group, 1 September 2019. SurveyMonkey, 10 March 2026. G2, 15 April 2026. Strength: moderate.

So what for this site: Next to the form, show the name and photograph of the engineer who reads enquiries, both office addresses, a link to the procurement facts page, a link to the studio's mutual NDA, one named testimonial and, once real reviews exist, the Clutch rating with a link.

**3.10 Why people abandon forms**

In a 2018 survey of about 500 US adults by The Manifest, 81% had abandoned an online form after starting it. The top reasons were security concerns (29%), length (27%), advertising or upselling (11%) and unnecessary questions (10%). 67% of those who abandoned never came back. Baymard measured a CAPTCHA failure rate of 8%, rising to 29% when the CAPTCHA was case-sensitive.

Source: [DC firm knows why we hate online forms](https://wtop.com/business-finance/2018/04/dc-firm-knows-why-we-hate-online-forms), WTOP, April 2018, reporting The Manifest's survey. [CAPTCHAs have an 8% failure rate, and 29% if case sensitive](https://baymard.com/blog/captchas-in-checkout), Baymard Institute, 18 January 2018. Strength: weak (old and small), but consistent with the newer field data above.

So what for this site: Use no visible CAPTCHA; a hidden honeypot field or an invisible check works instead. Do not pre-tick a newsletter box. Put one plain privacy sentence under the button. Ask nothing that does not change the reply.

**3.11 Gate only what is genuinely confidential**

85% of technical buyers will give their details in exchange for technical content they find valuable, and 15% never will. Nielsen Norman Group advises against gating content that search engines need to see, or content that answers basic questions about the offer. Google's AI features can only use pages that are indexed (section 5.1).

Source: [2026 State of Marketing to Engineers](https://advertising.globalspec.com/wp-content/uploads/2026/03/SMTE-Report_GS2602_FINAL.pdf), March 2026. Nielsen Norman Group, 20 September 2015. Strength: moderate.

So what for this site: Leave the handover checklist, the test logs and the case studies open. Gate only the capability statement, because it contains client-cleared and institutional work, and say that this is why.

### 3.12 Recommended contact form

- Heading: "Tell us what has to work." Line under it: "One sentence is enough. An engineer will reply."
- Field 1, required: "What has to work?" A free-text box two or three lines high. Example text: "40 prototypes work on the bench, but the motor driver overheats in the field."
- Field 2, required: "Email."
- Optional fields, each with a short reason: name; company; "Phone, only if you would rather we call"; "Where are you?" (sends the enquiry to the UK or the Pakistan office); "Need an NDA first?" (a tick box that sends the studio's mutual NDA); "Attach a file".
- Button: "Send to an engineer."
- Under the button: the reply promise, once it is being met. Then one privacy sentence: what the studio does with the details, and that nobody is added to a mailing list.
- Beside the form: the engineer who reads enquiries (name and photograph), a plain email address, both phone numbers, both offices with working hours in local time, and links to the procurement facts page and the NDA.
- After sending: a thank-you page that names who will reply and when, offers an optional booking link, and links to the handover checklist and two case studies.

### 3.13 What to measure

- Contact page views, form starts and submissions; field-level drop-off with a form analytics tool.
- Time to first reply from an engineer, measured against the promise.
- Share of enquiries that are qualified: a real project, a budget and a timeframe.
- Share of enquiries from outside Pakistan (already in the brand book).

### 4. Search

### 4.1 Method and limits

Search suggestions were collected from Google autocomplete on 5 November 2026, using its public suggestion address. An example query: [firmware development company](https://suggestqueries.google.com/complete/search?client=firefox&hl=en&q=firmware%20development%20company). Autocomplete shows phrases people actually type, roughly ordered by popularity, but it gives no volumes. The connection was in Pakistan, so the suggestions lean towards South Asia, and changing the country setting made little difference. UK and US phrasing is inferred from suggestions that name UK or US places. Live search results came from a US-based search tool. Before committing budget, confirm volumes with Google Keyword Planner, and after launch use Search Console data.

Demand signals used in the table below:

- Strong: the phrase completes with many place or service variants.
- Some: the phrase completes, but with few variants.
- Weak: no suggestions, or unrelated ones.

### 4.2 What the suggestions show

**Chip-specific firmware searches exist**

"Firmware development company" completes to "stm32 firmware development company", "esp32 firmware development company", "nordic firmware development company", "silicon labs firmware development company", "iot firmware development company" and "wearable firmware development company". "STM32 firmware development" and "ESP32 firmware development" each complete to their "company" versions.

Source: [Google autocomplete for "firmware development company"](https://suggestqueries.google.com/complete/search?client=firefox&hl=en&q=firmware%20development%20company), queried 5 November 2026.

So what for this site: Name STM32 and ESP32 in the hardware page's headings and copy, with one real example of each. If Search Console later shows demand, give STM32 and ESP32 firmware a page of their own.

**"ESP32 development" means development boards**

"ESP32 development" completes to "esp32 development board price in pakistan", "development kit", "pinout" and "datasheet". These are people buying parts, not hiring engineers.

Source: [Google autocomplete for "esp32 development"](https://suggestqueries.google.com/complete/search?client=firefox&hl=en&q=esp32%20development), queried 5 November 2026.

So what for this site: Write "ESP32 firmware development", never "ESP32 development", in titles and headings.

**UK searchers say "consultancy"**

"Product design consultancy" completes to "uk", "london", "bristol", "manchester", "scotland", "glasgow" and "edinburgh". "Electronics design consultancy" completes to "electronics engineering consultancy" and "electronic product design consultancy". UK place variants also appear for "pcb design services uk", "pcb design companies in uk", "robotics engineering companies uk", "robotics engineering companies london" and "robot integrators uk".

Source: Google autocomplete for [product design consultancy](https://suggestqueries.google.com/complete/search?client=firefox&hl=en&q=product%20design%20consultancy) and [electronics design consultancy](https://suggestqueries.google.com/complete/search?client=firefox&hl=en&q=electronics%20design%20consultancy), queried 5 November 2026.

So what for this site: UK-facing copy should use "electronics design consultancy" and "product development consultancy" naturally. US and Pakistan copy can use "company" and "services". In the UK, "product design consultancy" often means industrial design, so target it only for work the studio actually does.

**In Pakistan, company searches are mixed with job seekers**

"Software house in lahore" completes with "for internship", "for freshers" and "jobs". "Industrial automation pakistan" completes with "course" and "jobs". "PCB design pakistan" completes with "jobs" and "course".

Source: Google autocomplete for [software house in lahore](https://suggestqueries.google.com/complete/search?client=firefox&hl=en&q=software%20house%20in%20lahore) and [industrial automation pakistan](https://suggestqueries.google.com/complete/search?client=firefox&hl=en&q=industrial%20automation%20pakistan), queried 5 November 2026.

So what for this site: Add a short careers page or section, so job seekers have somewhere to go other than the contact form. Reach Pakistani buyers through specific problem phrases and the institutional route, not through "software house".

**In Pakistan, "production monitoring system" means the tax authority's system**

The first completion of "production monitoring system" is "production monitoring system fbr". That is the Federal Board of Revenue's system for monitoring industrial output.

Source: [Google autocomplete for "production monitoring system"](https://suggestqueries.google.com/complete/search?client=firefox&hl=en&q=production%20monitoring%20system), queried 5 November 2026.

So what for this site: In Pakistan-facing titles for the bag factory case study, use "quality inspection", "defect logging" and "line data", not "production monitoring system".

**Quality software head terms are searches for software products**

"Manufacturing quality software" completes to "manufacturing quality management software" and "manufacturing quality inspection software". Related completions include "quality inspection software for manufacturing", "digital quality inspection system" and "paperless quality management system". These are searches for off-the-shelf software products, and established software vendors compete for them.

Source: Google autocomplete for [manufacturing quality software](https://suggestqueries.google.com/complete/search?client=firefox&hl=en&q=manufacturing%20quality%20software) and [digital quality inspection](https://suggestqueries.google.com/complete/search?client=firefox&hl=en&q=digital%20quality%20inspection), queried 5 November 2026.

So what for this site: Do not compete on these head terms. Use the bag factory case study to target "custom quality inspection software" and "digital defect logging", with real measured numbers, and present the system as built for the client's own line and owned by the client.

**Computer vision buyers search for services; manufacturers search for AI visual inspection**

"Computer vision development" completes to "services", "companies in usa" and "cost". "Computer vision consulting" completes to "computer vision consulting services". "AI visual inspection" completes to "for defect detection in manufacturing", "system", "software" and "development services". "Edge AI development" completes to "services" and "company", and "edge ai deployment" to "edge ai model deployment". "Object detection and tracking" completes to "using yolo", "using opencv" and "python", which are research searches by engineers.

Source: Google autocomplete for [computer vision development](https://suggestqueries.google.com/complete/search?client=firefox&hl=en&q=computer%20vision%20development) and [ai visual inspection](https://suggestqueries.google.com/complete/search?client=firefox&hl=en&q=ai%20visual%20inspection), queried 5 November 2026.

So what for this site: Lead the AI page with computer vision development and AI visual inspection for manufacturing, and make edge deployment the differentiator. Put YOLO and OpenCV how-to material in the test log, not on the service page.

**There is little search demand for engineering-sector marketing**

"B2B marketing for engineering companies" returns no suggestions. Related phrases do complete: "seo for engineering companies", "website design for engineering company", "digital marketing agency for engineering companies in india", "b2b tech marketing agency", "technical content marketing agency" and "tech marketing agency uk".

Source: Google autocomplete for [b2b marketing for engineering companies](https://suggestqueries.google.com/complete/search?client=firefox&hl=en&q=b2b%20marketing%20for%20engineering%20companies) and [technical marketing agency](https://suggestqueries.google.com/complete/search?client=firefox&hl=en&q=technical%20marketing%20agency), queried 5 November 2026.

So what for this site: Target "marketing for engineering companies", "website design for engineering companies" and "technical content marketing" on the growth page, and expect low search volume. Growth clients are more likely to come from referrals and from existing engineering clients. Note the name collision with Whitehat, a London B2B search agency (section 5.5).

**The full name already completes; the bare name belongs to others**

"Whitehat design" completes first to "whitehat design studio". "Whitehat" completes to "whitehat vpn", "whitehat jr", "whitehat junior" and "white hat hacker". "White hat" completes to "white hat hacker", "white hat seo", "white hat vpn" and "white hat gaming". "Whitehat studio" completes to "whitehat studios games" and "white hat studios slots". "Whitehat engineering" completes to "whitehat engineering inc" and "whitehat engineering nepal pvt ltd".

Source: Google autocomplete for [whitehat design](https://suggestqueries.google.com/complete/search?client=firefox&hl=en&q=whitehat%20design), [whitehat](https://suggestqueries.google.com/complete/search?client=firefox&hl=en&q=whitehat) and [whitehat studio](https://suggestqueries.google.com/complete/search?client=firefox&hl=en&q=whitehat%20studio), queried 5 November 2026.

So what for this site: Never shorten the name in titles, social handles or adverts. "WhiteHat Studio" and "WhiteHat Engineering" both point to other companies.

### 4.3 Who ranks today

**Directories, list articles and agency pages hold the results**

On 5 November 2026, searches for "embedded systems design company UK", "robotics engineering company for product development" and "computer vision development company edge AI deployment services" returned mostly directory pages (ensun, FreeIndex, Clutch profiles), list articles such as "best embedded firmware companies UK", and agency service pages. Some lists are written by a vendor that ranks itself, such as InTechHouse's "top 20 hardware development companies in 2025". Others are sponsored placements, such as a February 2026 list on a student newspaper's site.

Source: web searches, 5 November 2026. [Top 20 hardware development companies in 2025](https://intechhouse.com/top-20-hardware-development-companies-in-2025-a-global-overview/), InTechHouse, 2025. [Top rated reliable hardware design partners for IoT embedded systems](https://collegian.com/sponsored/2026/02/top-rated-reliable-hardware-design-partners-for-iot-embedded-systems/), sponsored, February 2026.

So what for this site: Directory profiles and inclusion in honest third-party lists matter as much as the site's own rankings, and they also feed AI answers. Do not pay for sponsored list articles, and do not publish lists that rank the studio itself.

### 4.4 Terms by service, audience and intent

| Search term, as seen | Where | Intent | Demand signal | Page |
|---|---|---|---|---|
| embedded systems design company; embedded system design company | All | Hiring a vendor | Some | Hardware |
| embedded software development services; embedded systems development services | All | Hiring a vendor | Some | Hardware |
| firmware development company; custom firmware development services | All | Hiring a vendor | Some | Hardware |
| stm32 firmware development company; esp32 firmware development company | All | Hiring a vendor, chip-specific | Some | Hardware, STM32 and ESP32 section |
| esp32 development board price in pakistan | Pakistan | Buying parts | Strong, wrong intent | None. Avoid "ESP32 development" |
| pcb design services; pcb design services uk; pcb design companies in uk | UK, US, Pakistan | Hiring a vendor | Strong | Hardware |
| electronics design consultancy; electronic product design consultancy | UK | Hiring a vendor | Some | Hardware, UK wording |
| product design consultancy uk, london, bristol | UK | Hiring a vendor, often industrial design | Strong | Services index, only if it fits |
| hardware product development company; hardware product development firm | US | Hiring a vendor | Some | Hardware |
| iot product development company; iot product development services | All | Hiring a vendor | Some | Hardware, IoT section |
| robotics engineering company; robotics engineering companies uk, london | UK, US | Hiring a vendor, some job seekers | Some | Hardware, robotics section; work index |
| robot integrators uk; robotics system integrator | UK | Production cell integration | Some | Avoid unless the studio does integration |
| bldc motor controller design; motor control firmware | All | Engineer research; job seekers | Some | Test log articles; hardware, motor control section |
| mechanical design services | All | Hiring a vendor | Strong | Hardware, mechanical section |
| industrial automation companies in lahore; industrial automation company in pakistan | Pakistan | Hiring a vendor; job seekers | Some | Hardware, automation section; studio |
| manufacturing quality inspection software; quality inspection software for manufacturing | All | Buying a software product | Some | Software; bag factory case study |
| digital quality inspection system; paperless quality management system | All | Buying a software product | Some | Bag factory case study |
| production monitoring system | Pakistan | The tax authority's system | Strong, wrong intent | Avoid in Pakistan-facing titles |
| industrial iot dashboard; industrial monitoring dashboard; grafana industrial dashboard | All | Mixed: building and templates | Some | Software |
| custom dashboard development company; admin dashboard development | All | Hiring a vendor | Some | Software |
| workflow automation development services; ai workflow automation services | All | Hiring a vendor | Some | Software |
| android app development company; custom software development company uk | UK, US | Hiring a vendor, very crowded | Strong | Software, supporting terms only |
| computer vision development services; computer vision consulting services | All | Hiring a vendor | Some | AI |
| ai visual inspection for defect detection in manufacturing; ai visual inspection development services | All | Hiring a vendor or buying a product | Some | AI; bag factory case study |
| edge ai development services; edge ai model deployment | All | Hiring a vendor; engineer research | Some | AI |
| object detection and tracking using yolo; using opencv | All | Engineer research | Strong | Test log |
| on device llm android; on device llm inference | All | Developer research | Some | AI, onboard language models section; test log |
| ai development company in pakistan; ai development company in uk | Pakistan, UK | Hiring a vendor | Strong | AI, country lines |
| computer vision companies in pakistan; iot companies in pakistan; embedded systems companies in pakistan | Pakistan | Hiring a vendor; job seekers | Some | AI and hardware; studio |
| seo for engineering companies; website design for engineering company | All | Hiring a vendor | Weak to some | Growth |
| b2b tech marketing agency; technical content marketing agency | UK, US | Hiring a vendor | Some | Growth |
| software house in lahore; software house in islamabad | Pakistan | Mostly job and internship seekers | Strong, wrong intent | Careers section, not services |
| whitehat design studio | All | Looking for the studio | Some | Home, studio |
| whitehat; white hat | All | Other companies and the general term | Strong for others | Never rely on the bare name |

### 4.5 Keyword-to-page map

Titles are kept to about 60 characters, with the brand last on inner pages. Each H1 should say the same thing as its title. Meta descriptions are given as direction with sample wording, kept under about 155 characters. Do not repeat a title across pages.

**Home**
- Terms: whitehat design studio; engineering design studio; hardware and software product development.
- Title: WhiteHat Design Studio | Hardware, software, AI and growth
- Meta direction: who, where, what and the action. Sample: "Engineering design studio in Pakistan and the UK. Robots, embedded electronics, software and edge AI designed as one system. Talk to an engineer."

**Services index**
- Terms: engineering design services; product development services; electronics design consultancy (UK).
- Title: Engineering design services | WhiteHat Design Studio
- Meta direction: the four practices and how they connect. Sample: "Hardware, software, AI and growth from one studio: what each practice covers, how they connect and the files you own at handover."

**Hardware**
- Terms: embedded systems design company; PCB design services; STM32 firmware development; ESP32 firmware development; robotics engineering company. Supporting: electronics design consultancy (UK); hardware product development company (US); IoT product development; BLDC motor controller design; mechanical design services; industrial automation company (Pakistan).
- Title: Robotics, embedded and PCB design | WhiteHat Design Studio
- H1: Hardware: robotics, embedded systems and PCB design. Then the brand line, "Machines that survive the real world."
- Meta direction: the capabilities, how they are tested, and the handover. Sample: "Embedded and PCB design, STM32 and ESP32 firmware, motor control, sensors and robotics, tested where they will run. Native files and source at handover."

**Software**
- Terms: custom dashboard development; industrial IoT dashboard; admin portal development; workflow automation development services. Supporting: Android app development; web application development; custom quality inspection software.
- Title: Dashboards, web apps and automation | WhiteHat Design Studio
- Meta direction: software that connects to machines and line data, with code ownership. Sample: "Dashboards, admin portals, web and Android apps and workflow automation that talk to your machines and line data. Source code and credentials handed over."

**AI**
- Terms: computer vision development services; AI visual inspection for manufacturing; edge AI development; edge AI deployment. Supporting: computer vision consulting; object detection and tracking; on-device LLM; AI development company in Pakistan or the UK.
- Title: Computer vision and edge AI | WhiteHat Design Studio
- Meta direction: what runs, where it runs and how it is measured. Sample: "Real-time computer vision, detection and tracking, and onboard language models on edge hardware. Measured on your data, with the test log shared."

**Growth**
- Terms: marketing for engineering companies; website design for engineering companies; SEO for engineering companies; technical content marketing.
- Title: Marketing for engineering companies | WhiteHat Design Studio
- Meta direction: outcomes that matter, run by engineers. Sample: "Websites, search, paid media and content for engineering-led companies, reported against enquiries and sales. Run by the studio that builds the product."
- Caution: never use the phrase "white hat SEO". The growth practice sits next to two name collisions (Whitehat in London and White Hat Works).

**Work index**
- Terms: engineering case studies; robotics case study; embedded systems case study.
- Title: Engineering case studies | WhiteHat Design Studio
- Meta direction: proof with conditions. Sample: "Robots, factory software and AI systems we designed and tested: what each one does, how it was tested and what the client received."

**Case study: quality inspection platform for a bag factory**
- Terms: digital quality inspection system; defect tracking software for manufacturing; paperless quality control; AI visual inspection, if vision was used. Avoid "production monitoring system" in Pakistan-facing text.
- Title: Bag factory quality inspection system | WhiteHat Design Studio
- Meta direction: from paper to data, with one measured result and its conditions. Sample: "How a bag factory moved defect logging from paper to a live system: what it records, how it was tested on the line and what changed. [Measured result, with conditions]"

**Case study: HARP assistive humanoid robot**
- Terms: assistive humanoid robot; humanoid robot Raspberry Pi 5; assistive robot Pakistan.
- Title: HARP assistive humanoid robot | WhiteHat Design Studio
- Meta direction: what it does for the person in front of it, and how it was tested. Do not mention gender classification or emotion detection (brand book). Sample: "An assistive humanoid robot on Raspberry Pi 5 with vision and speech: what it does, how it was tested and what we learned."

**Case study: Auto Vendi delivery robot**
- Terms: autonomous delivery robot; delivery robot navigation; ROS 2 delivery robot, if true.
- Title: Auto Vendi autonomous delivery robot | WhiteHat Design Studio
- Meta direction: navigation, sensing and test conditions. Sample: "An autonomous delivery robot: navigation, sensing and control, tested in [where]. What worked, what failed first and the files handed over."

**Case study: SceneScribe wearable assistant**
- Terms: wearable assistant for visually impaired people; scene description wearable; assistive technology for blind users.
- Title: SceneScribe wearable scene assistant | WhiteHat Design Studio
- Meta direction: who it helps, where the AI runs, and its status as a research prototype. Sample: "A wearable that describes the scene for visually impaired people, running [on the device or a phone]. A research prototype: what it does and how it was tested."

**Case study: ReFlex prosthetic hand**
- Terms: prosthetic hand research prototype; robotic prosthetic hand design.
- Title: ReFlex prosthetic hand prototype | WhiteHat Design Studio
- Meta direction: the mechanism, the control and the results, stated plainly as research rather than a medical device. Sample: "A research prototype of a prosthetic hand: mechanism, control and test results. Not a certified medical device."

**Case study: Bovine Sense livestock ear tag**
- Terms: livestock monitoring ear tag; cattle health sensor; smart ear tag prototype.
- Title: Bovine Sense livestock ear tag | WhiteHat Design Studio
- Meta direction: what it senses, the power budget and the field results. Sample: "A prototype ear tag that tracks [temperature and activity] in cattle: sensor choice, power budget and field test results."

**Case study: tree-planting competition robot**
- Terms: tree planting robot; competition robot design.
- Title: Tree-planting competition robot | WhiteHat Design Studio
- Meta direction: the mechanism and what the competition runs showed. Sample: "A competition robot that plants saplings: mechanism, control and what the runs showed."

**How we work**
- Terms: product development process; engineering handover; prototype to production.
- Title: How we work: define, test, hand over | WhiteHat Design Studio
- Meta direction: the five steps from the brand book. Sample: "Agree what working means, prototype the riskiest part first, test where it will live, hand over the files, then launch and measure."

**Studio**
- Terms: WhiteHat Design Studio Pakistan; WhiteHat Design Studio UK; brand plus "engineers".
- Title: Our studio in Pakistan and the UK | WhiteHat Design Studio
- Meta direction: the people, the places and the company details. Sample: "Who we are, where we work and which engineers you will talk to, with office addresses and company details for WhiteHat Design Studio."
- This page carries the "not connected to" answer (section 5.6).

**Contact**
- Terms: brand plus "contact"; talk to an engineer.
- Title: Talk to an engineer | WhiteHat Design Studio
- Meta direction: the promise and the reply. Sample: "Tell us what has to work. One sentence is enough. An engineer replies within [one working day] from [city] or [city]."

**Capability statement request**
- Terms: brand plus "capability statement".
- Title: Capability statement | WhiteHat Design Studio
- Meta direction: who it is for, and how it is sent. Sample: "For institutional and public sector buyers: request our capability statement. We send it to an official email address after a short call."

**Procurement facts**
- Terms: brand plus "company number", "NTN", "vendor registration" or "procurement".
- Title: Procurement facts and company details | WhiteHat Design Studio
- Meta direction: everything a supplier check needs, on one page. Sample: "Registered names and numbers, addresses, tax and vendor registrations, certifications held and not held, insurance, NDAs and data handling."

**Handover checklist**
- Terms: engineering handover checklist; hardware design handover; what files to get from an electronics design consultancy; firmware source code ownership.
- Title: Engineering handover checklist | WhiteHat Design Studio
- Meta direction: a free tool for any buyer. Sample: "What you should receive when an engineering supplier finishes: source files, firmware, BOMs, drawings, test logs and credentials. Use it with any supplier."

**Weak input check**
- Terms: not researched. This is a tool that visitors will reach from other pages and from adverts.
- Title: Weak input check | WhiteHat Design Studio
- Meta direction: four questions and a result. Sample: "Four questions on your product's hardware, software, AI and growth. See which input is weakest and what to fix first."

**Test log**
- Terms: research searches by engineers, such as object detection and tracking using YOLO, BLDC motor controller design, and on-device LLM inference.
- Title: Test log: what passed and what failed | WhiteHat Design Studio
- Meta direction: honest records, including failures. Sample: "Short records of real tests: setup, conditions, result and what changed, including what failed the first time."

### 4.6 Gaps in the page plan

- A dedicated STM32 and ESP32 firmware page, once Search Console shows demand for those terms on the hardware page.
- A careers page or section, to take job-seeker traffic from Pakistan away from the contact form.
- Search volumes: run the terms in the table above through Keyword Planner for the UK, US and Pakistan before planning paid search.

### 5. AI assistants

### 5.1 What the platforms say

**Google: no special files or markup, just good indexed pages**

Google's guide to generative AI features was published in May 2026. It says "You don't need to create new machine readable files, AI text files, markup, or Markdown to appear in Google Search", that there is no requirement to chunk content, and that there is "no special schema.org markup you need to add". It recommends "unique, expert-led content that provides value beyond common knowledge". It also says Google Business Profiles can help businesses appear in AI responses, and that a page must be indexed and eligible to show with a snippet. AI Overviews and AI Mode retrieve pages from the normal search index and run several related searches to answer a question (query fan-out). Search Console now has a report for generative AI performance. Google's separate page on AI features adds that structured data should match the visible text on the page, and that Business Profile information should be kept up to date.

Source: [Optimizing your website for generative AI features on Google Search](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide), Google Search Central, May 2026. [AI features and your website](https://developers.google.com/search/docs/appearance/ai-features), Google Search Central, last updated 22 August 2025 according to Google's mirror of the page, accessed 5 November 2026. Strength: strong (the platform's own rules).

So what for this site: Do not build pages just for AI. Write factual, expert pages under named engineers, keep the structured data identical to the visible copy, and set up a Business Profile for any real, staffed office.

**Google picks a site name automatically, and avoids names that two global sites share**

Google chooses a site name automatically, using WebSite structured data, the og:site_name tag, the page title and headings on the home page. It "generally won't use the same site name for two different sites that are global in nature".

Source: [Provide a site name to Google Search](https://developers.google.com/search/docs/appearance/site-names), Google Search Central, accessed 5 November 2026.

So what for this site: Use "WhiteHat Design Studio" in the WebSite structured data, og:site_name, the home page title and the home page H1. Do not give "WhiteHat" as an alternative site name, because other sites already use it.

**Bing now covers Copilot answers in its guidelines, and ChatGPT search draws on Bing**

Bing rewrote its webmaster guidelines to cover Copilot answers and citations. The new guidelines say entity names should be clear and consistent, and that optimising for AI answers "doesn't guarantee citations". They describe controls: NOARCHIVE keeps content out of Copilot answers, and NOCACHE limits Copilot to the URL, title and snippet. Bing Webmaster Tools added an AI performance report, which shows Copilot citations, in early 2026. OpenAI said at launch that ChatGPT search uses third-party search providers, which press coverage identified as including Microsoft Bing.

Source: [Bing adds GEO to official guidelines](https://www.searchenginejournal.com/bing-adds-geo-to-official-guidelines-expands-ai-abuse-definitions/568442), Search Engine Journal, 27 February 2026. [Bing Webmaster Tools testing new AI performance report](https://searchengineland.com/bing-webmaster-tools-testing-new-ai-performance-report-468039), Search Engine Land, early 2026. [ChatGPT search officially launches](https://searchengineland.com/chatgpt-search-officially-launches-447919), Search Engine Land, 31 October 2024 (older, but the primary statement). Strength: strong for Bing's rules, moderate for the ChatGPT link.

So what for this site: Verify the site in Bing Webmaster Tools, submit the sitemap, turn on IndexNow, and do not use NOARCHIVE or NOCACHE on public pages.

**Each assistant has its own search crawler, separate from training crawlers**

OpenAI says "OAI-SearchBot is for search", and that sites which block it will not appear in ChatGPT search answers; GPTBot is its separate training crawler. Anthropic runs ClaudeBot for training, Claude-SearchBot for search indexing and Claude-User for fetching pages when a user asks; blocking the last two can reduce a site's visibility in Claude. Perplexity says PerplexityBot "is designed to surface and link websites in search results on Perplexity", and recommends allowing it. Google-Extended controls whether content is used for training and grounding in some of Google's other AI systems.

Source: [Overview of OpenAI crawlers](https://developers.openai.com/api/docs/bots), OpenAI, accessed 5 November 2026. [Anthropic's crawlers](https://support.claude.com/en/articles/8896518), Anthropic, accessed 5 November 2026. [Perplexity crawlers](https://docs.perplexity.ai/guides/bots), Perplexity, accessed 5 November 2026. [AI features and your website](https://developers.google.com/search/docs/appearance/ai-features), Google. Strength: strong.

So what for this site: In robots.txt, allow Googlebot, Bingbot, OAI-SearchBot, ChatGPT-User, Claude-SearchBot, Claude-User, PerplexityBot and Perplexity-User. Decide separately, as a business choice, whether to allow the training crawlers (GPTBot, ClaudeBot, Google-Extended). Allowing them may help models learn the studio's name over time, but there is no evidence either way.

### 5.2 llms.txt: its real status and effect

**It is a proposal, Google ignores it, and the data shows no effect on citations**

Jeremy Howard proposed llms.txt on 3 September 2024 and updated it to version 2 on 10 August 2026. It remains a "proposal" open for community input. AI labs publish llms.txt files for their own developer documentation, but none has said its systems read other sites' files. In June 2026 Google added wording to its guide saying llms.txt files "won't harm (nor help) your visibility or rankings in Google Search, as Google Search ignores them". Google's John Mueller compared the file to the keywords meta tag, and Gary Illyes said Google is not pursuing it. Separately, Chrome's Lighthouse 13.3 added an experimental "agentic browsing" audit that checks whether a site has the file. SE Ranking studied 300,000 domains: 10.13% had an llms.txt file, and it found no correlation between having one and being cited by AI, with the file adding noise to its model.

Source: [The llms.txt file](https://llmstxt.org/), first published 3 September 2024, version 2 on 10 August 2026. [Google: LLMS.txt files won't help or hurt your search rankings](https://seroundtable.com/google-llms-txt-files-hurt-help-41512.html), Search Engine Roundtable, 16 June 2026. [Google's llms.txt guidance depends on which product you ask](https://www.searchenginejournal.com/googles-llms-txt-guidance-depends-on-which-product-you-ask/575431/), Search Engine Journal, 20 May 2026. [LLMs.txt: why brands rely on it and why it doesn't work](https://seranking.com/blog/llms-txt/), SE Ranking, page dated 15 October 2026. Strength: strong for Google's position, moderate for the citation data (correlational).

So what for this site: Treat llms.txt as optional and low priority. If you publish one, generate it from the same facts as the site, so it can never contradict the site, and expect no effect on Google or on citations.

### 5.3 Signals outside the site

**Mentions on other sites track AI visibility more closely than links do**

Ahrefs studied 75,000 brands. Mentions of a brand on other websites showed the strongest correlation with being shown in Google's AI Overviews (0.664), well ahead of backlinks (0.218). Ahrefs notes that correlation is not causation.

Source: [An analysis of AI Overview brand visibility factors](https://ahrefs.com/blog/ai-overview-brand-correlation/), Ahrefs, 26 May 2025. Strength: moderate (correlational).

So what for this site: Put effort into being mentioned in the right places (technical publications, partner directories, Clutch, event pages, client sites) rather than into link building.

**AI recommendations change with almost every query**

SparkToro and Gumshoe ran 2,961 prompts across ChatGPT, Claude and Google's AI features, repeating each prompt 60 to 100 times. ChatGPT and Google's AI returned the same list of brands less than 1% of the time, and the same list in the same order less than 0.1% of the time. How often a brand appears across many runs proved a more stable measure than its position. The study is not peer reviewed.

Source: [AI recommendations change with nearly every query](https://www.searchenginejournal.com/ai-recommendations-change-with-nearly-every-query-sparktoro/), Search Engine Journal, 30 January 2026. Strength: moderate.

So what for this site: Change the brand book's quarterly assistant check. Run each test prompt at least 10 times in each assistant, and record how often the studio appears and whether the description is accurate, not its "rank" (method in 5.7).

**A Google Business Profile needs a real, staffed location**

A business qualifies if it has a physical location customers can visit or it travels to customers. A virtual office is not eligible. A desk in a co-working space qualifies only if it has clear signage and is staffed during business hours. A service-area business should hide its address. Adding unnecessary information to the business name can lead to suspension.

Source: [Guidelines for representing your business on Google](https://support.google.com/business/answer/3038177), Google Business Profile Help, accessed 5 November 2026. Strength: strong.

So what for this site: Create a profile only for each real, staffed office, named exactly "WhiteHat Design Studio". Do not register a UK virtual office.

**Companies House is a public record that buyers and assistants can check**

Since 18 November 2025, directors and people with significant control must verify their identity with Companies House. A UK company must show on its website its registered name, the part of the UK where it is registered, its registration number and its registered office address.

Source: [Companies House confirms identity verification rollout from 18 November 2025](https://www.gov.uk/government/news/companies-house-confirms-identity-verification-rollout-from-18-november-2025), GOV.UK, 2025. [The Company, Limited Liability Partnership and Business (Names and Trading Disclosures) Regulations 2015, Part 6](https://www.legislation.gov.uk/uksi/2015/17/part/6), legislation.gov.uk, current law. [Incorporation and names](https://www.gov.uk/government/publications/incorporation-and-names/incorporation-and-names), GOV.UK, updated 1 February 2026. Strength: strong.

So what for this site: Show the same registered name and number in the footer, on the procurement facts page and in the structured data, and link to the Companies House record in sameAs.

**Testimonials on your own site do not earn review stars**

Google says that when the business being reviewed controls the reviews about itself, its pages that use LocalBusiness or Organization markup are not eligible for review stars. This applies even when the reviews come through an embedded third-party widget.

Source: [Review snippet structured data](https://developers.google.com/search/docs/appearance/structured-data/review-snippet), Google Search Central, accessed 5 November 2026. Strength: strong.

So what for this site: Do not mark up testimonials as an AggregateRating. Keep reviews on Clutch and Google, and link to them.

### 5.4 Organization schema for WhiteHat Design Studio

Google documents these recommended Organization properties, among others: name, alternateName, legalName, url, logo, sameAs (social and review profiles), description, address, contactPoint, email, telephone, foundingDate, vatID, taxID and identifiers such as iso6523Code. Google recommends placing the markup on the home page or on one page that describes the organisation. Schema.org defines disambiguatingDescription as "A short description of the item used to disambiguate from other, similar items", knowsAbout as a topic an organisation knows about ("suggesting possible expertise but not implying it"), and areaServed as "The geographic area where a service or offered item is provided". Google's Organization documentation does not mention these three properties, so they may not affect Google, but other systems can read them and they cost nothing.

Source: [Organization structured data](https://developers.google.com/search/docs/appearance/structured-data/organization), Google Search Central, accessed 5 November 2026. [disambiguatingDescription](https://schema.org/disambiguatingDescription), [knowsAbout](https://schema.org/knowsAbout) and [areaServed](https://schema.org/areaServed), schema.org, accessed 5 November 2026. Strength: strong for the definitions.

So what for this site: Put the markup below on the home page, and nowhere else that would duplicate it. Every value must match visible text on the site. Leave out numberOfEmployees, because the brand book says not to mention headcount. If the UK and Pakistani businesses are separate legal entities, describe each as a subOrganization with its own legalName, address and identifiers.

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://whitehatdesignstudio.com/#organization",
      "name": "WhiteHat Design Studio",
      "alternateName": "WhiteHat",
      "legalName": "[Registered company name]",
      "url": "https://whitehatdesignstudio.com/",
      "logo": "https://whitehatdesignstudio.com/[logo file, at least 112 by 112 px]",
      "slogan": "For when it all has to work.",
      "description": "WhiteHat Design Studio is an engineering design studio with offices in Pakistan and the United Kingdom. We design and build hardware, software and AI systems and take them to market with digital marketing.",
      "disambiguatingDescription": "Engineering design studio in [city], Pakistan and [city], United Kingdom that designs robots, embedded electronics and firmware, industrial software and edge AI. Not a cybersecurity firm or a training provider.",
      "foundingDate": "[year]",
      "email": "[main email address on the chosen domain]",
      "address": [
        {
          "@type": "PostalAddress",
          "streetAddress": "[Office address]",
          "addressLocality": "[city]",
          "postalCode": "[postcode]",
          "addressCountry": "GB"
        },
        {
          "@type": "PostalAddress",
          "streetAddress": "[Office address]",
          "addressLocality": "[city]",
          "postalCode": "[postcode]",
          "addressCountry": "PK"
        }
      ],
      "contactPoint": [
        {
          "@type": "ContactPoint",
          "contactType": "sales",
          "telephone": "+44 7922 236102",
          "email": "[email]",
          "areaServed": ["GB", "US"],
          "availableLanguage": ["en"]
        },
        {
          "@type": "ContactPoint",
          "contactType": "sales",
          "telephone": "+92 311 6391007",
          "email": "[email]",
          "areaServed": "PK",
          "availableLanguage": ["en", "ur"]
        }
      ],
      "areaServed": [
        { "@type": "Country", "name": "United Kingdom" },
        { "@type": "Country", "name": "United States" },
        { "@type": "Country", "name": "Pakistan" }
      ],
      "knowsAbout": [
        "Embedded systems",
        "STM32 microcontrollers",
        "ESP32 microcontrollers",
        "Printed circuit board design",
        "Motor control",
        "Robotics",
        "Industrial automation",
        "Internet of things",
        "Computer vision",
        "Edge computing",
        "Web application development",
        "Android app development",
        "Digital marketing"
      ],
      "identifier": [
        {
          "@type": "PropertyValue",
          "propertyID": "UK Companies House company number",
          "value": "[number]"
        },
        {
          "@type": "PropertyValue",
          "propertyID": "SECP company registration number",
          "value": "[number]"
        }
      ],
      "vatID": "[UK VAT number, only if registered]",
      "sameAs": [
        "https://www.linkedin.com/company/[slug]",
        "https://clutch.co/profile/[slug]",
        "https://find-and-update.company-information.service.gov.uk/company/[number]",
        "https://github.com/[organisation]",
        "https://www.youtube.com/@[handle]"
      ],
      "founder": [
        {
          "@type": "Person",
          "name": "[Full name]",
          "jobTitle": "[Role]",
          "sameAs": "https://www.linkedin.com/in/[slug]"
        }
      ]
    },
    {
      "@type": "WebSite",
      "@id": "https://whitehatdesignstudio.com/#website",
      "name": "WhiteHat Design Studio",
      "url": "https://whitehatdesignstudio.com/",
      "publisher": { "@id": "https://whitehatdesignstudio.com/#organization" }
    }
  ]
}
```

Notes on the markup:

- The WebSite node has no alternateName on purpose. "WhiteHat" is shared by many sites, so it should not be offered to Google as a site name.
- The Organization's alternateName "WhiteHat" is kept, because body copy uses it after the first mention, and the disambiguatingDescription sits next to it.
- Add Clutch, the ST and Raspberry Pi partner listings, the Google Business Profile and Pakistani registry pages to sameAs once each one exists. Never add a link before the profile is live and matches the site.
- Choose one canonical domain. whitehatdesignstudio.com matches the full name. Redirect whitehatdesign.co.uk to it and move email to the same domain, as the brand book's rollout list already asks.

### 5.5 Name collisions

All were checked on 5 November 2026. The first seven are in the brand kit. The rest are new.

| Name | What it is now | Overlap with WhiteHat Design Studio | Source | Risk |
|---|---|---|---|---|
| WhiteHat Security | Application security company, founded 2001. Bought by NTT in 2019 and by Synopsys in 2022 (about $330 million). Its scanning product is now Black Duck Continuous Dynamic, "formerly WhiteHat Dynamic". Autocomplete still offers "whitehat security synopsys" and "ntt". | IT services, exact spelling | [Synopsys, 27 April 2022](https://news.synopsys.com/2022-04-27-Synopsys-to-Acquire-WhiteHat-Security-from-NTT); [Black Duck documentation](https://source.whitehatsec.com/help/sentinel/about-sentinel.html), service definition May 2025 | Medium |
| WhiteHat Engineering | WhiteHat Engineering Inc, Bellevue, Washington, listed as founded in 2014, with a software team in Kathmandu (WhiteHat Engineering Nepal Pvt Ltd). Job ads describe blockchain, SaaS and games work. | Software, exact spelling, and the word "engineering" | [Built In Seattle profile](https://builtinseattle.com/company/whitehat-engineering), accessed 5 November 2026; autocomplete | High for "WhiteHat engineering" phrasing |
| Multiverse, formerly WhiteHat | London apprenticeship and training company. It renamed itself from WhiteHat in 2021. | UK search history, exact spelling | [Multiverse (company)](https://en.wikipedia.org/wiki/Multiverse_(company)), Wikipedia, accessed 5 November 2026 | Medium in the UK |
| White Hat Works | Link building agency serving SEO agencies; site live with a © 2026 footer | Growth practice | [whitehatworks.com](https://www.whitehatworks.com/), accessed 5 November 2026 | Medium |
| White-Hat | Tel Aviv cybersecurity company using "white hat" hackers, bought by EPAM on 4 May 2021 | IT services | [EPAM announcement](https://s202.q4cdn.com/436759741/files/doc_news/2021/05/04/13576.pdf), 4 May 2021 | Low to medium |
| Whitehat Virtual Technologies | Managed IT and security provider near Austin, Texas, founded 2012, with a Clutch profile | IT services; the same review directory | [Clutch profile](https://clutch.co/profile/whitehat-virtual-technologies), accessed 5 November 2026 | Medium on Clutch |
| "White hat" as a term | Ethical hacking and clean SEO. The top completions for "white hat". | All search | Autocomplete, 5 November 2026 | High for the bare name |
| New: Whitehat (whitehat-seo.co.uk) | London B2B inbound marketing agency, HubSpot Diamond Partner, founded 2011. Offers SEO and "AI-engine visibility". | Growth practice in the UK, near-identical spelling | [Whitehat about page](https://whitehat-seo.co.uk/about), accessed 5 November 2026 | High |
| New: WhiteHat Jr | Indian children's coding company owned by Byju's. Shutdown reports in 2023 were denied by Byju's. Autocomplete still offers "whitehat jr" and "whitehat junior". | Search in Pakistan and South Asia | [ThePrint](https://theprint.in/india/education/byjus-denies-coding-platform-whitehat-jr-shutting-down-says-its-optimising-it-for-growth/1396025), 2023; autocomplete | High for the bare name in Pakistan |
| New: WhiteHat VPN | Free VPN app published by High Speed Rabbit Limited. The top completion for "whitehat". | The bare name | [APKMirror listing](https://apkmirror.com/apk/high-speed-rabbit-limited/whitehat-vpn-free-vpn/whitehat-vpn-free-vpn-1-2-4-release), October 2023; autocomplete | Medium |
| New: White Hat Gaming and White Hat Studios | Online gaming platform and slots studio, licensed in Great Britain and Malta | "WhiteHat studio" as a shortened name | [SBC Americas](https://sbcamericas.com/2023/01/24/white-hat-studios-slots-pennsylvania/), 24 January 2023; autocomplete | Medium |
| New: WHITEHAT (Athens) and Whitehat Studios | A Greek HubSpot partner, and a content marketing team at wh-studios.com | Growth practice | [Enterprise League profile](https://enterpriseleague.com/company/whitehat), accessed 5 November 2026 | Low |

So what for this site: The full name is the only safe name. "WhiteHat Studio" collides with a slots studio, "WhiteHat Engineering" with a software company, and "WhiteHat" alone with a VPN, a children's coding brand and the general term. The growth practice sits closest to a live UK competitor with almost the same name.

### 5.6 Disambiguation copy

1. Naming rule, to add to the brand book: use "WhiteHat Design Studio" in every page title, H1 on the home and studio pages, structured data, social handle, directory listing and advert. Never shorten it to "WhiteHat Studio", "WhiteHat Engineering" or "WhiteHat Design". "WhiteHat" alone is fine in body copy after the first mention.
2. Descriptor, kept beside the name in the header area, footer and every profile: "Engineering design studio for hardware, software, AI and growth. [City], Pakistan and [City], UK."
3. Footer legal line: "WhiteHat Design Studio is the trading name of [Registered company name], registered in [England and Wales], company number [number], registered office [address]." Add the Pakistani entity on a second line.
4. Visible answer on the studio page and the procurement facts page, written as a question and answer so people and assistants can both use it:
   "Is WhiteHat Design Studio connected to WhiteHat Security, Multiverse (formerly WhiteHat), WhiteHat Jr or Whitehat, the London marketing agency? No. WhiteHat Design Studio is an independent engineering design studio, trading as [Registered company name] in the UK and [Pakistani entity] in Pakistan. We design hardware, software and AI systems. We do not provide penetration testing, security audits or training courses."
5. Structured data: the disambiguatingDescription in 5.4 names categories, not companies: "Not a cybersecurity firm or a training provider." Keep competitors' names out of the markup.
6. Growth page line, instead of naming rivals: "Our growth work is done by the same studio that engineers the product." Never use "white hat SEO".
7. Profiles: the same name, descriptor, logo and URL on LinkedIn, Clutch, Google Business Profile, GitHub and YouTube. Choose handles that include "designstudio", for example whitehatdesignstudio, if they are available.
8. Trademark: as the brand book says, have an attorney search the word and device marks before printing at volume. The new UK collision in marketing services makes this more pressing for the growth practice.

### 5.7 How to check what assistants say

Each quarter, run these prompts at least 10 times each in ChatGPT, Gemini, Claude, Perplexity and Google AI Mode:

- "What is WhiteHat Design Studio?"
- "Is WhiteHat Design Studio the same company as WhiteHat Security?"
- "Who are the engineers at WhiteHat Design Studio?"
- "Embedded systems design companies in Pakistan."
- "STM32 firmware development company in the UK."
- "Computer vision company for factory defect inspection in Pakistan."
- "Who built the HARP assistive humanoid robot?"

For each run, record whether the studio appears, whether the description is accurate, which sources are cited, and which colliding name, if any, turns up. Report the share of runs, not positions. Compare against the defence-only footprint found on 5 November 2026 (section 1.6).

Source: method adapted from the SparkToro study, [Search Engine Journal](https://www.searchenginejournal.com/ai-recommendations-change-with-nearly-every-query-sparktoro/), 30 January 2026.

So what for this site: This replaces the brand book's "ask three assistants" check with a version that can detect real change.

### Gaps this research could not close

- No search volumes. Autocomplete shows phrasing, not size, and it leans towards South Asia.
- No controlled tests on free text first, on stating a reply time, or on "Send to an engineer" against "Send your brief". Test them on the live site once traffic allows.
- No current research on payment terms, currencies or contracting entities for engineering services. Five calls with past clients would answer this.
- The Express Tribune and LinkedIn pages could not be opened by the research tool. The export figure was confirmed through the State Bank of Pakistan's data instead. The defence post was seen only in search results.
- Clutch's own B2B buyer surveys were not reachable (the pages returned errors), so Clutch appears here only through its directory and help pages.

### Decisions this research supports

1. Keep "Talk to an engineer" as the main action everywhere. Label the form button "Send to an engineer".
2. Build the contact form as a single step with two required fields ("What has to work?" and email). Make phone optional with its reason given, use no visible CAPTCHA, show a plain email address and both offices beside the form, and show a reply promise only once it is being met and measured.
3. Publish the procurement facts page at launch, and link it from the contact page, the footer and every proposal. It should cover entities, numbers, addresses, tax and e-PADS registrations, PEC status, certifications held and not held, insurance, NDA, data processing and transfer terms, continuity, and working hours in both time zones.
4. Publish the handover checklist as an open page and as an annex to contracts, with IP assigned on payment and the client's ownership of deliverables stated plainly.
5. Name an engineer on every case study, article and test log. Use written, named testimonials for trust, and put video budget into test logs and whiteboard explanations.
6. Ask the owners to decide whether to publish typical durations and price bands for common types of engagement. The evidence supports it (pricing is the top reason engineers make contact, and buyers' top wish), but it is a business choice.
7. Build the presence buyers and assistants check outside the site: a Clutch profile (IoT, AI, product design, software), a LinkedIn company page, a Google Business Profile for each staffed office only, a clean Companies House record, applications to the ST and Raspberry Pi partner programmes, a GitHub organisation and a YouTube channel for test logs, plus articles in technical publications.
8. Certification order: Cyber Essentials first for UK work, ISO 9001 if Pakistani tenders and manufacturers are targets, and ISO 27001 only when a target client requires it. State plainly what is not held.
9. Use the keyword-to-page map in 4.5. Name STM32 and ESP32 on the hardware page, use "consultancy" in UK-facing copy, keep "production monitoring system" out of Pakistan-facing titles, target "marketing for engineering companies" on the growth page, and add a careers section for job seekers.
10. Add Organization and WebSite markup to the home page as in 5.4, with one canonical domain (whitehatdesignstudio.com), no WebSite alternate name, and no rating markup on the studio's own testimonials.
11. Adopt the naming rule and disambiguation copy in 5.6: the full name always, the descriptor beside it, one visible "not connected to" answer on the studio and procurement pages, and categories rather than company names in the markup.
12. In robots.txt, allow the search and user-fetch crawlers for Google, Bing, OpenAI, Anthropic and Perplexity, and decide on training crawlers separately. Treat llms.txt as optional and generated from the site's own facts, with no expected effect.
13. Measure with Search Console (including the generative AI report), Bing's AI performance report, form funnel data, reply times, and the repeated-prompt assistant check in 5.7.
14. Decide whether founders' personal LinkedIn posts fall under the brand book's rule of commercial-only public channels, because assistants currently describe the studio from a defence post.
15. Use the four re-checked figures only internally and with their qualifiers. Keep them, and any market sizes, off the public site.


---

## Standards, law and stack research

Research for the WhiteHat Design Studio website (Pakistan and UK offices). Compiled on 5 November 2026.

### How to use this document

- Each finding gives its source and a line starting "So what for this site:".
- This is research, not legal advice. Anything that needs a lawyer, a data protection specialist or an export control adviser is marked and collected in "Needs specialist review" at the end.
- Official sources come first. Three official sites refused automated reading during this research: ico.org.uk (HTTP 403), eur-lex.europa.eu (empty pages) and secp.gov.pk (HTTP 403). In those cases I used the same law as published on legislation.gov.uk, ICO text quoted in search results, or a government-hosted copy, and the finding says so. A person should open the ICO pages linked in section 4 before the privacy and analytics decisions are signed off.
- Package versions checked on the npm registry on 5 November 2026: astro 7.4.5 (released 2 November 2026), @astrojs/sitemap 3.7.4, @11ty/eleventy 3.1.8, next 16.4.5, lighthouse 13.6.0.

---

### 1. Accessibility: WCAG 2.2 AA

### 1.1 The standard

WCAG 2.2 is a W3C Recommendation; the current edition is dated 12 December 2024. It removed success criterion 4.1.1 Parsing.
Source: [WCAG 2.2](https://www.w3.org/TR/WCAG22/)

So what for this site: target WCAG 2.2 level AA on every page. Parsing is no longer a criterion, but keep the HTML valid anyway; Astro 7's new compiler now fails the build on unclosed tags and invalid nesting (see 6.3), which helps.

### 1.2 Focus not obscured (minimum), 2.4.11, level AA

When a component receives keyboard focus, it must not be entirely hidden by author-created content. Content the user opened may cover it, and if the user can reveal the focused item without moving focus, it does not count as hidden.
Source: [WCAG 2.2, 2.4.11](https://www.w3.org/TR/WCAG22/#focus-not-obscured-minimum)

So what for this site: the sticky header is the main risk. Set `scroll-padding-top` from a header-height token so focused items scroll clear of it, keep any notice (such as the analytics line in 4.4) in normal page flow rather than fixed over content, and add a keyboard pass of every template with the header stuck to the test plan.

### 1.3 Target size (minimum), 2.5.8, level AA

Pointer targets must be at least 24 by 24 CSS pixels, unless: undersized targets are spaced so a 24 pixel circle centred on each does not touch another target; an equivalent control on the page meets the size; the target sits inline in a sentence; the browser sets the size; or the presentation is essential. Level AAA (2.5.5) asks for 44 by 44.
Source: [WCAG 2.2, 2.5.8](https://www.w3.org/TR/WCAG22/#target-size-minimum) and [2.5.5](https://www.w3.org/TR/WCAG22/#target-size-enhanced)

So what for this site: put a `--target-min: 24px` floor in the design tokens and use 44 pixels for primary buttons, the menu button, video controls and each input of the interactive AND gate. Links inside sentences are exempt; stacked footer and navigation links are not.

### 1.4 Redundant entry, 3.3.7, level A

Information a person already entered, or was given, earlier in the same process must be filled in for them or offered for selection, unless re-entry is essential, needed for security, or the earlier value is no longer valid.
Source: [WCAG 2.2, 3.3.7](https://www.w3.org/TR/WCAG22/#redundant-entry)

So what for this site: the no-JavaScript error page must return the form with everything the person typed (see 7.3). Keep each form to a single step. If the capability statement request ever follows a contact form in one flow, carry the name and email forward on the server rather than asking twice, and never pass them in the URL.

### 1.5 Accessible authentication (minimum), 3.3.8, level AA

No step of an authentication process may require a cognitive function test (remembering, transcribing, solving a puzzle) unless there is an alternative, a helper such as password managers or paste, or the test is object recognition or personal content. Typing a name, email or phone number is not a cognitive function test.
Source: [WCAG 2.2, 3.3.8](https://www.w3.org/TR/WCAG22/#accessible-authentication-minimum)

So what for this site: there is no log-in, so nothing applies today. It still supports the no-captcha rule in the brief, and any future client portal must allow password managers and paste.

### 1.6 Status messages, 4.1.3, level AA

Status messages (success, results, waiting, progress, errors that do not change context) must be exposed through a role or properties so assistive technology announces them without moving focus.
Source: [WCAG 2.2, 4.1.3](https://www.w3.org/TR/WCAG22/#status-messages)

So what for this site: when JavaScript sends a form in place, show the result in a `role="status"` region (or `role="alert"` for a failure). The AND gate should announce its output the same way, in words as well as colour. Without JavaScript the form loads a new page, which is a change of context, so the thank-you and error pages need clear `<title>` and `<h1>` text instead (for example "There is a problem with your message").

### 1.7 Motion: 2.3.3, 2.2.2, 2.3.1 and reduced motion

- 2.3.3 Animation from interactions is level AAA, so not required for AA: motion triggered by interaction can be turned off unless essential. The W3C technique is the `prefers-reduced-motion` media query.
  Source: [WCAG 2.2, 2.3.3](https://www.w3.org/TR/WCAG22/#animation-from-interactions), [technique C39](https://www.w3.org/WAI/WCAG22/Techniques/css/C39)
- 2.2.2 Pause, stop, hide is level A and does apply: content that starts automatically, moves for more than five seconds and sits alongside other content needs a way to pause, stop or hide it. The Understanding page treats muted video as in scope (muting only deals with audio), gives no exemption for decorative motion, and says pausing only while an item has focus does not count.
  Source: [Understanding 2.2.2](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html)
- 2.3.1 Three flashes (level A) applies to any robot footage with strobes or bright warning lights.
  Source: [WCAG 2.2, 2.3.1](https://www.w3.org/TR/WCAG22/#three-flashes-or-below-threshold)

So what for this site: do not autoplay robot videos. If a looping hero clip is wanted, it needs a visible pause button, must not start when `prefers-reduced-motion: reduce` is set, and is best stopped after one short play. Wrap all interaction animation in `@media (prefers-reduced-motion: no-preference)` so the site meets 2.3.3 even though AA does not require it. Check each clip for flashing before publishing.

### 1.8 Media alternatives for short videos (1.2.1, 1.2.2, 1.2.3, 1.2.5)

- Definitions: video-only is "a time-based presentation that contains only video (no audio and no interaction)". Synchronized media is "audio or video synchronized with another format for presenting information".
  Source: [WCAG 2.2 glossary](https://www.w3.org/TR/WCAG22/#dfn-video-only)
- 1.2.1 (level A): for prerecorded video-only content, provide either an "alternative for time-based media" or an audio track with equivalent information, unless the video is a media alternative for text and clearly labelled as such. The alternative is a "document including correctly sequenced text descriptions of time-based visual and auditory information". Technique G159 covers the video-only case.
  Source: [Understanding 1.2.1](https://www.w3.org/WAI/WCAG22/Understanding/audio-only-and-video-only-prerecorded.html), [G159](https://www.w3.org/WAI/WCAG22/Techniques/general/G159)
- 1.2.2 captions (A), 1.2.3 audio description or media alternative (A) and 1.2.5 audio description (AA) all apply to synchronized media. A text alternative satisfies 1.2.3 but not 1.2.5: at AA an audio description is required, unless all the important visual information is already in the main soundtrack.
  Source: [WCAG 2.2, 1.2.2](https://www.w3.org/TR/WCAG22/#captions-prerecorded), [1.2.3](https://www.w3.org/TR/WCAG22/#audio-description-or-media-alternative-prerecorded), [Understanding 1.2.5](https://www.w3.org/WAI/WCAG22/Understanding/audio-description-prerecorded.html)

So what for this site: a muted robot video passes AA when all of these are true:

1. The file has no audio track at all (strip it when encoding), so it is video-only and 1.2.2, 1.2.3 and 1.2.5 do not apply. This follows from the definitions; the 1.2.5 Understanding page does not discuss silent video directly.
2. Next to the video there is a full text description that says, in order, everything a viewer would learn: the test setup, what the robot does, any on-screen readouts or text, the result, and any timings that matter. A one-line caption is not enough unless the page text already says all of this and the video is labelled as illustrating it.
3. The `<video>` has a short accessible name, for example in a `<figcaption>`: "Video, 20 seconds, no sound: gripper picks a part from a moving belt".
4. It uses native `controls`, does not autoplay (or meets 1.7), and does not flash.

If a video has sound that carries meaning (narration, alarms, motor sounds that signal a state), it becomes synchronized media. Then add captions as a WebVTT `<track kind="captions">` that includes meaningful sounds, and either script the narration so it describes everything visual or add an audio description. Keep the text description as a transcript too. Make the content schema enforce this (see 6.4), so a video cannot be published without its description.

### 1.9 European Accessibility Act and UK law

- The EAA (Directive (EU) 2019/882) applies from 28 June 2025. Its e-commerce scope is "services provided at a distance, through websites and mobile device-based services ... at the individual request of a consumer with a view to concluding a consumer contract", and a consumer is a natural person acting outside their trade, business, craft or profession. "Microenterprises providing services shall be exempt" (fewer than 10 people and turnover or balance sheet total of no more than 2 million euros). EUR-Lex would not load, so these quotes come from the EU text as held on legislation.gov.uk.
  Source: [Article 3](https://www.legislation.gov.uk/eudr/2019/882/article/3), [Article 4](https://www.legislation.gov.uk/eudr/2019/882/article/4), [Article 31](https://www.legislation.gov.uk/eudr/2019/882/article/31), [European Commission EAA page](https://commission.europa.eu/strategy-and-policy/policies/justice-and-fundamental-rights/disability/union-equality-strategy-rights-persons-disabilities-2021-2030/european-accessibility-act_en)
- UK: the EAA is an EU directive and is not UK law. Under the Equality Act 2010 a person providing a service "to the public or a section of the public (for payment or not)" must not discriminate, and a duty to make reasonable adjustments applies to service providers (section 29). The website regulations that name a technical standard apply to public sector bodies only.
  Source: [Equality Act 2010, section 29](https://www.legislation.gov.uk/ukpga/2010/15/section/29), [Public Sector Bodies (Websites and Mobile Applications) (No. 2) Accessibility Regulations 2018](https://www.legislation.gov.uk/uksi/2018/952/contents)

So what for this site: a B2B site that invites business enquiries and sells nothing online to consumers is outside the EAA's e-commerce scope, and a microenterprise would be exempt anyway. UK law sets no WCAG level for a private B2B site, but WCAG 2.2 AA is the practical way to show reasonable adjustments, and public sector and defence buyers often ask for it. Publish a short accessibility statement as good practice.

---

### 2. Core Web Vitals and Lighthouse 13

### 2.1 Thresholds as of now

| Metric | Good | Needs improvement | Poor |
|---|---|---|---|
| LCP | 2.5 s or less | over 2.5 s up to 4 s | over 4 s |
| INP | 200 ms or less | over 200 ms up to 500 ms | over 500 ms |
| CLS | 0.1 or less | over 0.1 up to 0.25 | over 0.25 |

Measured at the 75th percentile of page loads, mobile and desktop separately. INP replaced FID as a Core Web Vital in 2024. Stable metrics change at most once a year, and none of the pages read announces a change.
Source: [web.dev Web Vitals](https://web.dev/articles/vitals) (updated 31 October 2024), [Defining the thresholds](https://web.dev/articles/defining-core-web-vitals-thresholds) (updated 7 May 2025), [INP](https://web.dev/articles/inp) (updated 2 September 2025)

So what for this site: set lab budgets with headroom: LCP under 2.0 s on throttled mobile, CLS under 0.05, and INP will pass easily with almost no JavaScript. A low-traffic B2B site may never get Chrome UX Report field data, so lab tests in CI are the real gate.

### 2.2 Video and LCP

For video, LCP uses "the poster image load time or first frame presentation time for videos ... whichever is earlier".
Source: [web.dev LCP](https://web.dev/articles/lcp)

So what for this site: a video in the first screen can become the LCP element. Give it a small AVIF or WebP poster generated at build time, with width and height set, and `preload="none"`; or keep video below the first screen.

### 2.3 Lighthouse 13 scoring

- Lighthouse 13.0 (10 October 2025) removed the old performance audits in favour of "insight" audits. Google says "There are no changes to the performance scoring in this version". It removed, among others, the SEO font-size audit, no-document-write, uses-passive-event-listeners, offscreen-images, preload-fonts, uses-rel-preload and third-party-facades. It needs Node 22.19 or later.
  Source: [Chrome for Developers, Lighthouse 13](https://developer.chrome.com/blog/lighthouse-13-0)
- Performance weights are unchanged since Lighthouse 10: FCP 10%, Speed Index 10%, LCP 25%, TBT 30%, CLS 25%.
  Source: [Lighthouse performance scoring](https://developer.chrome.com/docs/lighthouse/performance/performance-scoring)
- 13.0.0 adjusted accessibility audit weights. The accessibility score is a weighted average of pass or fail audits (weights 10, 7 or 3) and manual audits do not count, so 100 means the automated checks passed, not that the site conforms.
  Source: [Lighthouse changelog](https://github.com/GoogleChrome/lighthouse/blob/main/changelog.md), [accessibility scoring](https://developer.chrome.com/docs/lighthouse/accessibility/scoring)
- Later 13.x releases added an unscored Baseline compatibility audit (13.1), an "Agentic browsing" category (llms.txt, WebMCP, agent accessibility tree, CLS) in the default config from 13.3, which the code describes as "still under development and subject to change", and in 13.6.0 (27 October 2026) the robots-txt audit now fails on HTTP 429.
  Source: [changelog](https://github.com/GoogleChrome/lighthouse/blob/main/changelog.md), [default-config.js](https://github.com/GoogleChrome/lighthouse/blob/main/core/config/default-config.js) (read from the lighthouse 13.6.0 npm package)
- In 13.6.0, scored Best Practices audits are: is-on-https (weight 5), redirects-http (1), geolocation-on-start (1), notification-on-start (1), paste-preventing-inputs (3), image-aspect-ratio (1), image-size-responsive (1), doctype (1), charset (1), deprecations (5), third-party-cookies (5), errors-in-console (1) and inspector-issues (1). The CSP, HSTS, origin isolation (COOP), clickjacking and Trusted Types audits all carry weight 0. SEO audits are is-crawlable, document-title, meta-description, http-status-code, link-text, crawlable-anchors, robots-txt, image-alt, hreflang and canonical.
  Source: [default-config.js](https://github.com/GoogleChrome/lighthouse/blob/main/core/config/default-config.js)

So what for this site:
- Best Practices 100 depends on zero console errors. Every CSP violation, missing file and failed analytics request logs one, so test the built site with the real CSP and render no analytics code until an ID exists.
- Never block paste in form fields, serve images at the right size and aspect ratio, and redirect HTTP to HTTPS.
- Security header audits do not change the score, but they should still show green (section 9).
- SEO 100 needs a valid robots.txt that never rate-limits, a unique title and description per page, a canonical link, descriptive link text (no "click here") and a real 404 status for missing pages.
- The agentic browsing category is outside the brief; ignore it for launch.
- Pin Lighthouse 13.6 in CI on Node 22.23.4 or later, which satisfies both Lighthouse and Astro 7.4.5.

---

### 3. Website disclosure rules

### 3.1 UK registered company

Every company "shall disclose its registered name on its websites" (regulation 24(2)). It must also disclose on its websites the part of the UK in which it is registered, its registered number and its registered office address, plus limited company status in some special cases (regulation 25). Any mention of share capital must be paid-up share capital. Breach is an offence (regulation 28). Business Companion, last reviewed May 2026, gives the same list and also notes that only the courts can give an authoritative interpretation.
Source: [SI 2015/17 regulation 24](https://www.legislation.gov.uk/uksi/2015/17/regulation/24), [regulation 25](https://www.legislation.gov.uk/uksi/2015/17/regulation/25), [Part 6 contents](https://www.legislation.gov.uk/uksi/2015/17/contents), [Business Companion: Company and business names](https://www.businesscompanion.info/en/quick-guides/miscellaneous/company-and-business-names)

So what for this site: if the UK presence is a company, every page footer carries the exact registered name, "Registered in England and Wales" (or Scotland, or Northern Ireland), "Company number ..." and the registered office address. Keep these in one data file (for example `src/data/company.json`) used by the footer, contact page and privacy notice, and never publish a placeholder. A trading name such as "WhiteHat Design Studio" is fine as long as the registered name also appears.

### 3.2 LLP

Business Companion lists the same particulars for an LLP: registered name, part of the UK where registered, registered number and registered office address on business letters, order forms and websites.
Source: [Business Companion](https://www.businesscompanion.info/en/quick-guides/miscellaneous/company-and-business-names)

So what for this site: same footer block, with the LLP's details.

### 3.3 Sole trader or partnership

- The Companies Act 2006 business names rules apply when a sole trader or partnership trades under a name other than the owners' surnames. Section 1202 requires the owner's name (or every partner's name) and a UK address for service of documents on business letters, written orders, invoices and receipts, and written demands for payment. Websites are not listed in section 1202.
  Source: [Companies Act 2006, section 1202](https://www.legislation.gov.uk/ukpga/2006/46/section/1202), [Business Companion](https://www.businesscompanion.info/en/quick-guides/miscellaneous/company-and-business-names)
- For websites, Business Companion points to the Electronic Commerce (EC Directive) Regulations 2002. Regulation 6 requires, "easily, directly and permanently accessible": the provider's name, geographic address, contact details including email, any trade register and registration number, any supervisory authority, professional body and title details for a regulated profession, and the VAT number where the activity is subject to VAT. The Provision of Services Regulations 2009 (regulation 8) add legal status and form, among other items, and allow the information to be made available electronically.
  Source: [E-Commerce Regulations 2002, regulation 6](https://www.legislation.gov.uk/uksi/2002/2013/regulation/6), [Provision of Services Regulations 2009, regulation 8](https://www.legislation.gov.uk/uksi/2009/2999/regulation/8)

So what for this site: for a sole trader, show "WhiteHat Design Studio is the trading name of [full name]", a UK address where documents can be served, an email address and the VAT number if registered. For a partnership, name every partner. The 2002 and 2009 rules apply to companies as well, so whatever the structure, the site should show a geographic address, an email address and any VAT number. If staff are presented with protected professional titles (for example Chartered Engineer), check whether the regulated profession items apply.

### 3.4 Overseas company with a UK establishment

The trading disclosure rules apply to an overseas company that carries on business in the UK (regulation 58). It must state its name on websites used in its UK business (regulation 62). An overseas company with a registered UK establishment must state on business letters, order forms and websites used for that establishment: its country of incorporation; the registry and registration number there, if any; the location of its head office; its legal form; that it is a limited company if members' liability is limited; and any winding up or insolvency (regulation 63). Share capital, if mentioned, must be paid-up.
Source: [Overseas Companies Regulations 2009, regulation 58](https://www.legislation.gov.uk/uksi/2009/1801/regulation/58), [regulation 62](https://www.legislation.gov.uk/uksi/2009/1801/regulation/62), [regulation 63](https://www.legislation.gov.uk/uksi/2009/1801/regulation/63)

So what for this site: if WhiteHat is a Pakistani company with a UK establishment, the footer states something like "[Registered name] is a private limited company incorporated in Pakistan, registered with the Securities and Exchange Commission of Pakistan under number [number], head office [address]". Regulation 63 as read does not list the UK establishment number; showing it as well is harmless and helpful.

### 3.5 Pakistan: Companies Act 2017 and SECP

Section 22 requires every company to: (a) display its name and incorporation number outside its registered office and every place of business, in English or Urdu; (b) display a certified copy of its certificate of incorporation at every place of business; (c) "get its name, address of its registered office, telephone number, fax number, e-mail and website addresses, if any, printed on letter-head and all its documents, notices and other official publications"; and (d) show its name on bills of exchange, cheques, invoices, receipts and similar. Section 24 sets penalties up to level 1 on the standard scale, including for officers in default. SECP's updated text (August 2022) refused automated access, so this is the Act as gazetted on 31 May 2017, from the copy hosted by the Federal Board of Revenue.
Source: [Companies Act 2017, FBR copy](https://download1.fbr.gov.pk/Docs/202010512102039492CompaniesAct,2017.pdf), [SECP page for the updated Act](https://www.secp.gov.pk/document/the-companies-act-2017/)

So what for this site: section 22 does not mention websites by name, but "documents, notices and other official publications" can reasonably be read to cover the website and the capability statement PDF. Show the Pakistani company's registered name, incorporation number, registered office address, phone, email and website on the site, on the capability statement and on the letterhead template. A Pakistani corporate lawyer should confirm this against the current amended Act.

---

### 4. UK GDPR and PECR: analytics, cookies and the contact form

### 4.1 PECR regulation 6 after the Data (Use and Access) Act 2025

- Section 112 of the Data (Use and Access) Act 2025 (DUAA) replaced PECR regulation 6: "Subject to Schedule A1, a person must not store information, or gain access to information stored, in the terminal equipment of a subscriber or user." "Gaining access" now includes, "except as otherwise provided", "collecting or monitoring information automatically emitted by the terminal equipment". A new regulation 6A lets the Secretary of State add or change exceptions after consulting the regulator. In force 5 February 2026.
  Source: [DUAA section 112](https://www.legislation.gov.uk/ukpga/2025/18/section/112), [SI 2026/82 (Commencement No. 6)](https://www.legislation.gov.uk/uksi/2026/82/contents/made)
- Schedule 12 inserts Schedule A1 into PECR, in force 5 February 2026. Its exceptions are: consent (which can be signalled through browser settings), transmission, strictly necessary, statistical purposes, website appearance or functionality, and emergency assistance.
- The statistical purposes exception (paragraph 5) needs all of: the person provides an information society service; the "sole purpose" is to collect information for statistical purposes about how the service or website is used "with a view to making improvements"; the information "is not shared with any other person except for the purpose of enabling that other person to assist with making improvements"; the user is "provided with clear and comprehensive information about the purpose"; and the user is "given a simple means of objecting, free of charge" and does not object. Paragraph 5(2) says the exception does not cover "collecting or monitoring information automatically emitted by the terminal equipment". Paragraph 5(3) says that for repeated use for the same purpose, the information and objection conditions need only be met for the initial use.
  Source: [DUAA Schedule 12](https://www.legislation.gov.uk/ukpga/2025/18/schedule/12)

So what for this site: privacy-friendly analytics can run without consent, and so without a consent banner, if WhiteHat uses it only to count and improve the site, uses a provider that acts only for WhiteHat, tells visitors clearly, and offers a free, simple way to object from the first visit, then stops measuring anyone who objects.

### 4.2 Current ICO guidance

The ICO published final "storage and access technologies" guidance on 29 April 2026, replacing its cookie guidance. It covers cookies, tracking pixels, device fingerprinting, scripts, tags and web storage, and PECR applies whether or not personal data is involved. The ICO reads the statistical exception narrowly: it covers how a service is used, not who uses it; the output must be aggregate statistics that cannot identify people; it is not available for advertising; storage used for mixed purposes needs consent; and a third-party analytics provider must act for you (as a processor), not for its own purposes. An April 2026 update added a sub-chapter on what a "simple means of objecting" is (PECR does not define it), and if someone objects you must stop. The ICO's example of "automatically emitted" information is wifi probe requests.
ico.org.uk returned HTTP 403 to automated reading, so these points come from ICO text quoted in search results and two law firm summaries.
Source: [ICO: What are the exceptions?](https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guidance-on-the-use-of-storage-and-access-technologies/what-are-the-exceptions/), [ICO: About this guidance](https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guidance-on-the-use-of-storage-and-access-technologies/about-this-guidance/), [ICO news, April 2026](https://ico.org.uk/about-the-ico/media-centre/news-and-blogs/2026/04/final-storage-and-access-technologies-guidance-published/), [Wiggin LLP, 11 May 2026](https://wiggin.co.uk/insight/storage-and-access-technologies-ico-publishes-guidance/), [ZwillGen, 19 May 2026](https://www.zwillgen.com/eu-uk/ico-cookie-crackdown-2-icos-new-storage-access-technologies-guidance/)

So what for this site: keep analytics aggregate and separate. Never link analytics to the contact form, a CRM or advertising. A person must read the "What are the exceptions?" page, especially the "simple means of objecting" sub-chapter, before launch.

### 4.3 PECR penalties

DUAA Schedule 13 (in force 5 February 2026) applies the "higher maximum amount" to PECR infringements. Under section 157 of the Data Protection Act 2018 that is 17.5 million pounds or 4% of worldwide annual turnover, whichever is higher.
Source: [DUAA Schedule 13](https://www.legislation.gov.uk/ukpga/2025/18/schedule/13), [Data Protection Act 2018, section 157](https://www.legislation.gov.uk/ukpga/2018/12/section/157)

So what for this site: the risk is low with a compliant setup, but PECR mistakes now carry UK GDPR-level ceilings, so get the analytics design right before launch.

### 4.4 Do cookieless analytics tools need consent or a banner?

| Tool | Device storage (vendor's statement) | Data location | How it fits UK PECR |
|---|---|---|---|
| Plausible | "We do not use cookies, browser cache or local storage"; daily visitor hash from salt, domain, IP address and user agent; salt deleted every 24 hours | EU; "Visitor data does not leave the EU" | Script runs on the device, so regulation 6 applies; statistical exception can apply |
| Fathom | "Fathom doesn't use cookies"; processes IP address and user agent | EU visitor traffic routed through EU infrastructure; Canadian company | Same |
| Umami Cloud | "Umami works without cookies" | Servers in the US and EU (region choice not confirmed) | Same |
| Cloudflare Web Analytics | "does not use any client-side state, such as cookies or localStorage"; says it does not fingerprint by IP or user agent | Not stated | Same |
| Simple Analytics | Built "without analytics cookies, IP address storage, or persistent visitor profiles" | "EU-owned, EU-hosted" (Amsterdam company) | Same |
| Pirsch | "works without cookies" | "a secure server cluster in Germany" | Same |

Sources: [Plausible data policy](https://plausible.io/data-policy), [Fathom](https://usefathom.com/), [Fathom privacy](https://usefathom.com/privacy), [Umami](https://umami.is/), [Umami pricing](https://umami.is/pricing), [Cloudflare Web Analytics](https://www.cloudflare.com/web-analytics/), [Simple Analytics](https://www.simpleanalytics.com/), [Simple Analytics about](https://www.simpleanalytics.com/about), [Pirsch](https://pirsch.io/)

Verdict: none of these tools needs a consent banner if it is used for first-party, aggregate statistics and the paragraph 5 conditions are met. All of them still need clear information and a simple objection route, because a script running on the visitor's device is storage or access under regulation 6 whether or not cookies are used. One open question: Plausible computes a daily visitor hash from the IP address and user agent sent with each request, and Fathom says it processes both; other tools publish less detail. Whether that is "collecting ... information automatically emitted by the terminal equipment" (which the statistical exception does not cover) is untested; the ICO's example (wifi probe requests) suggests the phrase targets broadcast signals rather than ordinary request data. This needs specialist review.

So what for this site: no consent banner, but this pattern:
1. Analytics renders nothing until the owner supplies the ID.
2. A short line in normal page flow at the foot of every page: "We count visits to improve this site. No cookies. How it works and how to turn it off", linking to the analytics section of the privacy page.
3. A "Turn off analytics on this device" button on the privacy page (and reachable from that line). It stores a first-party flag that the analytics loader checks before sending anything. Analytics needs JavaScript anyway, so the button can too.
4. Treat a browser Global Privacy Control signal as an objection.
5. The privacy notice names the provider, purpose, data location and retention.
Specialist questions: does the footer line count as being "provided with" information at the first visit, and does storing the opt-out flag fall under the strictly necessary exception?

### 4.5 Privacy notice for the contact and capability statement forms

UK GDPR Article 13, as amended by the DUAA, requires at the point of collection:
- the controller's identity and contact details (and any representative), and any data protection officer's contact details;
- the purposes and the lawful basis, and the legitimate interests pursued where Article 6(1)(f) is used;
- recipients or categories of recipients;
- any intended transfer outside the UK, whether regulations under Article 45A (UK "data bridges") cover it, and otherwise the safeguards relied on and how to get a copy (wording in force 5 February 2026);
- the retention period or the criteria for it;
- the rights of access, rectification, erasure, restriction, objection and portability, and the right to withdraw consent where consent is the basis;
- the right to complain to the controller under section 164A of the Data Protection Act 2018 (new point (ca), in force 19 June 2026);
- the right to complain to the regulator, now "the Commission";
- whether giving the data is required and what happens if it is not given;
- any automated decision-making.
Source: [UK GDPR Article 13 on legislation.gov.uk](https://www.legislation.gov.uk/eur/2016/679/article/13) (shows each DUAA amendment and its date)

Section 164A requires controllers to make complaints easy (for example an electronic complaint form), acknowledge them within 30 days and respond without undue delay; fully in force 19 June 2026. On 30 September 2026 the Information Commissioner's Office became the Information Commission, still known as "the ICO".
Source: [Data Protection Act 2018, section 164A](https://www.legislation.gov.uk/ukpga/2018/12/section/164A), [GOV.UK: Information Commission succeeds the ICO](https://www.gov.uk/government/news/information-commission-succeeds-the-ico-as-uks-data-protection-regulator)

So what for this site: a privacy page with a contact-form section, linked beside each submit button (no checkbox), covering:
- Who we are: the legal entity that acts as controller (see "Needs specialist review"), its address and a privacy email address.
- What we collect: name, email, company, optional phone, the message, which form was used and when. The function also sees the IP address, used only for rate limiting and not stored.
- Why, and the lawful basis: to reply and to send a requested capability statement. Legitimate interests (responding to business enquiries), or steps taken at the person's request before a contract where they ask about engaging the studio. Record a short legitimate interests assessment.
- Who receives it: the hosting and function provider, the email delivery provider, the mailbox provider, and staff in the UK and Pakistan.
- Transfers: see 4.6.
- How long: for example, delete enquiries that do not lead to work after 24 months; keep provider-side email logs short; never log message bodies in function logs.
- Rights, how to complain to WhiteHat (an email address or simple form, acknowledged within 30 days), and the right to complain to the Information Commission at ico.org.uk.
- Giving the data is needed to reply. No automated decisions.
- The analytics section from 4.4.

### 4.6 International transfers, including to Pakistan

- DUAA section 85 and Schedule 7 (in force 5 February 2026) replaced the transfer rules with transfers approved by regulations (Article 45A, the data bridge list) and a "data protection test" that asks whether protection in the destination would be not materially lower than in the UK.
  Source: [DUAA section 85](https://www.legislation.gov.uk/ukpga/2025/18/section/85), [UK GDPR Chapter V](https://www.legislation.gov.uk/eur/2016/679/chapter/V)
- The ICO's test for a restricted transfer has three steps: the UK GDPR applies to your processing; you initiate sending personal information to a receiver outside the UK; and the receiver is a separate legal entity. A group company abroad counts as separate. The ICO FAQ treats your own employees reading data while abroad as a security issue, though it does not say in terms that this is not a transfer.
  Source: [ICO: A brief guide to international transfers](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/international-transfers/a-brief-guide-to-international-transfers/), [ICO: Quick reference FAQs](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/international-transfers/quick-reference-faqs/) (read through search extracts)
- Safeguards: the UK International Data Transfer Agreement (IDTA), or the UK Addendum to the EU standard contractual clauses, plus a transfer risk assessment. The ICO says to keep using the current versions while it updates both during 2026. Commentators report the ICO refreshed its transfer guidance on 15 January 2026, and that a pre-DUAA risk assessment that found adequate protection still satisfies the data protection test. Pakistan has no UK data bridge.
  Source: [ICO: the IDTA and the Addendum](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/international-transfers/appropriate-safeguards/what-are-standard-data-protection-clauses-the-uk-idta-and-the-addendum/), [ICO: transfer risk assessments](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/international-transfers/completing-a-transfer-risk-assessment/), [Handley Gill summary](https://www.handleygill.co.uk/handley-gill-blog/restricted-international-data-transfers-information-commissioner-updated-guidance-transfer-risk-assessment-data-protection-test)

So what for this site:
- If the people in Pakistan who read enquiries work for the same legal entity as the UK controller, it is probably not a restricted transfer, but the ICO expects security measures (managed devices, multi-factor sign-in).
- If the Pakistan office is a separate company, sending it enquiries is a restricted transfer: sign the IDTA (or the Addendum if EU clauses are also in use), complete a risk assessment, and say so in the notice with how to get a copy.
- Choose UK or EU processing regions wherever a provider offers them (Resend eu-west-1, Amazon SES eu-west-2, Plausible EU).

### 4.7 Pakistan's personal data protection law

Pakistan has no comprehensive personal data protection law in force. The Personal Data Protection Bill has gone through drafts since 2018: a 2020 consultation, a 2021 bill approved by cabinet in February 2022 but not tabled, a 2023 draft that included data localisation requirements, and reported in-principle cabinet approval in January 2025. A guide dated October 2026 says it had still not passed Parliament. The Prevention of Electronic Crimes Act 2016 is the main law touching data. These are secondary sources; no National Assembly or Senate record of passage was found.
Source: [ProPakistani, January 2025](https://propakistani.pk/2025/01/25/it-ministry-opposes-senators-data-protection-bill-over-legal-flaws/amp/), [The Friday Times, December 2025](https://www.thefridaytimes.com/11-Dec-2025/data-privacy-peril-pakistan-s-legal-vacuum-consequences), [Digital Policy Alert on the 2023 draft](https://digitalpolicyalert.org/event/11990-issued-draft-of-the-pakistan-personal-data-protection-bill-including-data-localisation-requirements), [Chambers Data Protection and Privacy 2026: Pakistan](https://practiceguides.chambers.com/practice-guides/data-protection-privacy-2026/pakistan)

So what for this site: there is no Pakistani statute to cite in the privacy notice today; UK obligations travel with the data through contracts. Put the bill on a watch list, because if it passes with localisation rules it could affect where enquiries are stored.

---

### 5. EU AI Act and UK export controls

### 5.1 Emotion recognition prohibition, Article 5(1)(f)

Article 5(1)(f) prohibits "the placing on the market, the putting into service for this specific purpose, or the use of AI systems to infer emotions of a natural person in the areas of workplace and education institutions, except where the use of the AI system is intended to be put in place or into the market for medical or safety reasons". The prohibitions have applied since 2 February 2025, national penalty rules were due by 2 August 2025, and fines for prohibited practices reach 35 million euros or 7% of worldwide turnover. The Digital Omnibus on AI (2026) added two new prohibitions from 2 December 2026 (non-consensual sexual deepfakes and child sexual abuse material) and moved the high-risk dates to 2 December 2027 (Annex III) and 2 August 2028 (AI in Annex I products such as machinery); 5(1)(f) is not marked as amended. The Commission's guidelines on prohibited practices (February 2025) are not binding; law firm summaries report that they treat physical states such as fatigue or pain as not emotions, read the safety exception as physical safety only, and exclude general wellbeing, stress or burnout monitoring from it.
Source: [AI Act Service Desk, Article 5](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-5), [implementation timeline](https://ai-act-service-desk.ec.europa.eu/en/ai-act/timeline/timeline-implementation-eu-ai-act), [Commission guidelines on prohibited practices](https://digital-strategy.ec.europa.eu/en/library/commission-publishes-guidelines-prohibited-artificial-intelligence-ai-practices-defined-ai-act), [Commission AI Act page](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai), [Lewis Silkin](https://www.lewissilkin.com/en/insights/2025/02/17/understanding-the-eu-ai-acts-prohibited-practices-key-workplace-and-advertising-102k011), [Freshfields](https://www.freshfields.com/en/our-thinking/blogs/technology-quotient/eu-ai-act-unpacked-25-european-commission-releases-critical-ai-act-implementati-102kfql)

So what for this site (copy rules for robot vision features):
- Describe what the system detects in the scene: people present, position and distance, body pose for collision avoidance, PPE, hand gestures used as commands, objects, parts and defects.
- Never say a robot reads, detects or infers the emotions, mood, stress, frustration, engagement, attention or wellbeing of workers, operators or students, and do not show such outputs in demo videos.
- Describe fatigue or drowsiness alerts only as safety functions, and only after review.
- If WhiteHat or a client places a vision system on the EU market, high-risk and transparency duties may apply (machinery dates above). Review before marketing any feature that infers emotions in any setting.

### 5.2 UK export controls for defence work (pointer only)

The Export Control Joint Unit (ECJU) administers UK licensing for military and dual-use items. The Export Control Order 2008 defines "transfer" of software or technology to include electronic transfer from the UK. Controls on technology transfer do not apply to information already "in the public domain". The UK Strategic Export Control Lists (2025 edition) define what is controlled.
Source: [ECJU](https://www.gov.uk/government/organisations/export-control-joint-unit), [Exporting military or dual-use technology: definitions and scope](https://www.gov.uk/government/publications/exporting-military-or-dual-use-technology-definitions/export-of-technology-remote-access-and-the-use-of-cloud-computing-services), [Export Control Order 2008](https://www.legislation.gov.uk/uksi/2008/3231/contents), [dual-use guidance](https://www.gov.uk/guidance/export-controls-dual-use-items-software-and-technology-goods-for-torture-and-radioactive-sources), [UK Strategic Export Control Lists 2025](https://assets.publishing.service.gov.uk/media/69415ba1f065108822537524/uk_export_control_list_2025.pdf)

So what for this site: capability-level marketing is normally fine, but before any defence case study, datasheet, CAD image, test data or video goes on the site or into the capability statement, check whether it describes controlled goods or technology; publishing new technical data on a worldwide website can itself be a transfer. Keep defence pages at capability level, route defence enquiries to a named person, and take export control advice for anything technical. The Pakistani entity needs its own advice on Pakistani controls.

---

### 6. Stack

### 6.1 Comparison against the build

| Requirement | Astro 7.4 | Eleventy 3.1 (now "Build Awesome") | Next.js 16 static export | Hand-written HTML |
|---|---|---|---|---|
| Almost no JavaScript | Renders to HTML at build; ships only scripts you add | No client runtime | Client-side navigation runs React in the browser on every page | None |
| Strict CSP on a static host | Built in: per-page hashes in a meta tag | Do it yourself | Nonces need dynamic rendering; hash support (SRI) is experimental; `headers` config unsupported in export | By hand |
| Self-hosted fonts, preload, fallback metrics | Fonts API | By hand or plugins | Not assessed | By hand |
| AVIF and WebP responsive images | `<Picture>` | Image plugin (WebP and JPEG by default, AVIF opt-in) | Default optimiser unsupported in export; needs a custom loader or service | By hand |
| Typed content with validation | Content layer with Zod 4 | Data cascade, no built-in schemas | Bring your own | None |
| Redirects and sitemap | Config plus official sitemap integration | By hand | `redirects` unsupported in export | By hand |
| Activity | 7.4.5 on 2 November 2026 | 3.1.8 on 3 November 2026; rebranded in March 2026; v4 in alpha | 16.4.5 on 3 November 2026 | n/a |

Source: [Astro client-side scripts](https://docs.astro.build/en/guides/client-side-scripts/), [Astro security.csp](https://docs.astro.build/en/reference/configuration-reference/#securitycsp), [Eleventy is now Build Awesome](https://www.11ty.dev/blog/build-awesome/), [Eleventy Image](https://www.11ty.dev/docs/plugins/image/), [Next.js static exports](https://nextjs.org/docs/app/guides/static-exports), [Next.js CSP guide](https://nextjs.org/docs/app/guides/content-security-policy), npm registry pages for [astro](https://www.npmjs.com/package/astro), [@11ty/eleventy](https://www.npmjs.com/package/@11ty/eleventy) and [next](https://www.npmjs.com/package/next)

So what for this site: Astro 7 is the only option that meets strict CSP, self-hosted fonts with fallback metrics, image processing and validated content out of the box while shipping no framework JavaScript. Eleventy is the credible fallback but would need hand-built CSP hashing and font handling. Next.js static export fails the "almost no JavaScript" and strict CSP goals. Hand-written HTML across 25 pages would drift and has no image pipeline. Verdict: Astro 7.4 with plain CSS and design tokens, no UI framework, no `<ClientRouter />`.

### 6.2 Versions and what changed from Astro 5 to 7

- astro 7.0.0 was released on 22 June 2026, 6.0.0 on 10 March 2026, and the latest is 7.4.5 (2 November 2026). The 7.4.5 package declares Node 22.23.4 or later and depends on Vite 8 and Zod 4.
  Source: [npm: astro](https://www.npmjs.com/package/astro)
- Astro 6 (relevant changes): Node 22.12 minimum; Vite 7; Zod 4, imported from `astro/zod` (`z` from `astro:content` and `astro:schema` deprecated); legacy content collections removed (use loaders, `getEntry()` and `render(entry)`); `Astro.glob()` removed; `<ViewTransitions />` removed in favour of `<ClientRouter />`; `experimental.csp` became the stable `security.csp`; `experimental.fonts` became stable; scripts and styles now render in the order written; the image service crops by default, never upscales, and responsive images use a hashed class and `data-astro-fit` and `data-astro-pos` attributes instead of inline `style` values; endpoints with a file extension (such as `sitemap.xml`) cannot be reached with a trailing slash; heading IDs keep trailing hyphens.
  Source: [Upgrade to Astro v6](https://docs.astro.build/en/guides/upgrade-to/v6/)
- Astro 7 (relevant changes): Vite 8; a Rust compiler that errors on unclosed tags and no longer corrects invalid nesting such as a `<div>` inside a `<p>`; `compressHTML` now defaults to `'jsx'`, which removes whitespace between inline elements (so `<span>hello</span> <em>world</em>` can render as "helloworld"; set `compressHTML: true` for the old behaviour); Markdown now uses Sätteri by default (remark and rehype plugins need `@astrojs/markdown-remark` and the `unified()` processor); `src/fetch.ts` is reserved; `astro:transitions` internals removed.
  Source: [Upgrade to Astro v7](https://docs.astro.build/en/guides/upgrade-to/v7/)

So what for this site: start on 7.4.x and Node 22.23.4 or later in CI and on the host build image. Set `compressHTML: true` unless every template is checked for collapsed spaces.

### 6.3 Content layer

Build-time collections live in `src/content.config.ts`, using `defineCollection` from `astro:content`, `glob` and `file` from `astro/loaders`, and `z` from `astro/zod`. `glob({ base, pattern })` reads Markdown, MDX, Markdoc, JSON, YAML or TOML files and makes IDs from file names. `file('src/data/x.json')` reads one JSON or YAML array whose objects each have a unique `id`. `z` "supports all of the features of Zod 4". `reference('authors')` links collections. Query with `getCollection()` and `getEntry()`, and render with `render(entry)`. Live collections (`src/live.config.ts`) need an adapter and are not needed here. Zod 4 changes from the v6 guide: `z.email()` replaces `z.string().email()`, custom messages move from `message` to `error`, `.default()` with transforms needs `.prefault()` for the old behaviour, and a function-form `schema` must become `createSchema()`.
Source: [Astro content collections](https://docs.astro.build/en/guides/content-collections/), [Upgrade to Astro v6](https://docs.astro.build/en/guides/upgrade-to/v6/)

So what for this site: model services, case studies, team, offices, the company disclosure data and robot videos as collections. Make the video schema require `title`, `durationSeconds`, `hasAudio`, `description` (the full sequential text) and, when `hasAudio` is true, a captions file, so a build fails rather than publishing an inaccessible video.

### 6.4 Content Security Policy (stable)

- `security.csp` has been stable since Astro 6.0, and the coordinator separately confirmed from the installed package that it is a stable top-level option in 7.4.5. When enabled, Astro adds a `<meta http-equiv="content-security-policy">` to the `<head>` of each page, with `script-src` and `style-src` set to `'self'` plus hashes of the scripts and styles used on that page. Options: `algorithm` (`SHA-256` by default, or `SHA-384`, `SHA-512`); `directives` (other directives for every page, such as `default-src` or `img-src`); `scriptDirective` and `styleDirective`, each with `resources` (which replace the defaults, so include `'self'` yourself) and `hashes` (from 7.1 a hash can target the `-elem` or `-attr` directive); and `strictDynamic`.
  Source: [Configuration reference: security.csp](https://docs.astro.build/en/reference/configuration-reference/#securitycsp)
- What gets hashed: in the 7.4.5 source, Astro hashes processed scripts it inlines, bundled script and style files, inline page styles, styles and scripts injected by integrations, and island scripts. The Fonts API also registers the hash of the inline `<style>` that `<Font>` emits (the coordinator confirmed that `<Font>` emits inline CSS) and adds its font origins to `font-src` automatically. Hand-written `is:inline` scripts are not hashed automatically; add them through `scriptDirective.hashes` or the per-page `Astro.csp.insertScriptHash()`.
  Source: astro 7.4.5 package files `dist/core/csp/common.js`, `dist/runtime/server/render/csp.js` and `dist/assets/fonts/vite-plugin-fonts.js` ([npm: astro](https://www.npmjs.com/package/astro?activeTab=code))
- Limitations stated in the docs: external scripts and styles need your own hashes; `<ClientRouter />` view transitions are not supported (the docs suggest the browser's native View Transition API); Shiki is not supported because it uses inline styles; adding `'unsafe-inline'` makes Astro drop hashes on that directive; it does not run in `astro dev`, so test with `build` and `preview`. Inline `style` attributes are blocked unless you allow them on the attribute directive (`'unsafe-inline'`, or `'unsafe-hashes'` with a hash per value), which either weakens the policy or adds upkeep.
  Source: [Configuration reference: security.csp](https://docs.astro.build/en/reference/configuration-reference/#securitycsp)
- Static versus server output: static pages get the meta tag. The Netlify adapter's `staticHeaders` option can instead put the policy into Netlify's header configuration for prerendered pages, and on-demand pages can send it as a header. A meta CSP cannot carry `frame-ancestors` (nor `report-uri` or `sandbox`), and when a header policy and a meta policy both exist the browser enforces both.
  Source: [Astro Netlify adapter](https://docs.astro.build/en/guides/integrations-guide/netlify/), [MDN: frame-ancestors](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/frame-ancestors), [MDN: Content-Security-Policy](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy)

So what for this site:
- Enable `security.csp` with `directives` for `default-src 'self'`, `img-src 'self'`, `media-src 'self'`, `connect-src 'self'` (plus the analytics endpoint only when an ID is set), `object-src 'none'`, `base-uri 'self'`, `form-action 'self'` and `upgrade-insecure-requests`.
- Ban `style=""` attributes, `define:vars`, Shiki and `<ClientRouter />` in code review; use classes and custom properties set in stylesheets instead.
- Avoid `is:inline`; where one is unavoidable, add its hash.
- Send a small header policy from the host for what the meta tag cannot do (`frame-ancestors 'none'`). Keep `script-src`, `style-src` and `default-src` out of that header, or it would block the hashed inline code (section 9.2).
- Add a CI step that loads every built page in a headless browser and fails on any console error, which also protects the Lighthouse Best Practices score.

### 6.5 Fonts API (stable)

- The `fonts` option has been stable since Astro 6.0 (`astro@6.0.0`), and the coordinator confirmed it is a stable top-level option in 7.4.5. Local files use `provider: fontProviders.local()` with `options.variants`, each giving `src` (one or more files kept under `src/`), `weight` (a range such as `"100 900"` for a variable font) and `style`. Other options include `fallbacks` (default `["sans-serif"]`), `optimizedFallbacks` (default true), `display` (default `swap`), `subsets`, `unicodeRange`, `featureSettings` and `variationSettings`.
  Source: [Astro fonts guide](https://docs.astro.build/en/guides/fonts/), [Configuration reference: fonts](https://docs.astro.build/en/reference/configuration-reference/)
- `<Font cssVariable="--font-x" />` comes from `astro:assets` and goes in the `<head>`. `preload` is `false` by default and accepts `true` or an array of `{ weight, style, subset }` filters.
  Source: [astro:assets reference](https://docs.astro.build/en/reference/modules/astro-assets/)
- Fallback metrics: when the last fallback is a generic family, Astro generates an optimised fallback `@font-face`. In the 7.4.5 source the metrics are computed with Capsize and emitted as `size-adjust`, `ascent-override` and related overrides. Font files are copied to `_astro/fonts` at build and served from your own site.
  Source: [Astro fonts guide](https://docs.astro.build/en/guides/fonts/), astro 7.4.5 `dist/assets/fonts/infra/capsize-font-metrics-resolver.js`

So what for this site: move the brand kit's `Archivo-Variable.woff2`, `ArchivoExpanded-Variable.woff2`, `B612-Regular.woff2`, `B612-Bold.woff2` and `B612Mono-Regular.woff2` into `src/assets/fonts/` and register them with the local provider. Use `sans-serif` as the last fallback for Archivo and B612 and `monospace` for B612 Mono so fallback metrics are generated (low CLS). Preload only the Archivo normal face used above the fold. The brand kit README states all four families are under the SIL Open Font License, which allows self-hosting.

### 6.6 How processed scripts are bundled or inlined

A `<script>` with no attributes other than `src` is processed: it is TypeScript, its imports are bundled, it becomes `type="module"`, and it is included once per page however many times the component is used. Any other attribute (including `type`), or `is:inline`, leaves the script unprocessed. In the 7.4.5 source, a processed script is inlined into the HTML when it imports nothing, has no dynamic imports, is not imported elsewhere, and is smaller than Vite's `build.assetsInlineLimit` (4 kB by default); otherwise it is emitted as a file under `/_astro/`. Since Astro 6, scripts render in the order written.
Source: [Astro client-side scripts](https://docs.astro.build/en/guides/client-side-scripts/), astro 7.4.5 `dist/core/build/plugins/plugin-scripts.js`, [Upgrade to Astro v6](https://docs.astro.build/en/guides/upgrade-to/v6/)

So what for this site: write the form enhancement and the AND gate as small processed scripts inside their components. Small ones will be inlined and hashed automatically; larger ones load from `/_astro/` under `'self'`. Either way they work with the CSP and cost almost nothing.

### 6.7 build.inlineStylesheets

Values are `'always'`, `'auto'` (default: inline only stylesheets smaller than `build.assetsInlineLimit`, 4 kB by default) and `'never'`.
Source: [Configuration reference: build.inlineStylesheets](https://docs.astro.build/en/reference/configuration-reference/#buildinlinestylesheets)

So what for this site: keep `'auto'` so the shared token and base stylesheet is an external, long-cached file and small page styles are inlined. If the whole stylesheet stays under about 14 kB, test `'always'` for first-visit LCP. Inline styles are hashed under the CSP either way.

### 6.8 Images: `<Picture>`

`formats` defaults to `['webp']`; `fallbackFormat` defaults to PNG for static images; `densities` (for fixed-size images, not used with `widths`) or `widths` with `sizes` (for responsive images); `layout` (since 5.10) or the global `image.layout`. `<Image>` outputs WebP by default, and its `priority` prop sets eager loading, synchronous decoding and high fetch priority. `getImage()` produces images for use elsewhere, such as video posters.
Source: [astro:assets reference](https://docs.astro.build/en/reference/modules/astro-assets/), [Upgrade to Astro v6](https://docs.astro.build/en/guides/upgrade-to/v6/)

So what for this site: use `<Picture formats={['avif', 'webp']} widths={[...]} sizes="...">` for content images, add `priority` to the one hero image, and generate video posters with `getImage()`.

### 6.9 Redirects

Without an adapter, a static build turns each `redirects` entry into a page with `<meta http-equiv="refresh">`, which "does not support status codes". With an adapter, or on demand, GET requests get a 301 and other methods a 308, and `{ status, destination }` sets a custom status. The Netlify adapter writes `dist/_redirects`, appended after any `public/_redirects`.
Source: [Configuration reference: redirects](https://docs.astro.build/en/reference/configuration-reference/#redirects), [Astro Netlify adapter](https://docs.astro.build/en/guides/integrations-guide/netlify/)

So what for this site: keep one list of redirects in code and generate the host's file (`_redirects` for Netlify and Cloudflare, `vercel.json` for Vercel) so redirects are real 301s. The meta refresh pages remain as a fallback for any other host. A new site will need very few.

### 6.10 trailingSlash and build.format

`trailingSlash` is `'ignore'` by default, or `'always'` or `'never'`. For prerendered pages the hosting platform handles trailing slashes and may ignore the setting. The docs advise `'always'` with `build.format: 'directory'` (the default, which writes `/about/index.html`). Hosts: Netlify's Pretty URLs forwards `/about` to `/about/`; Cloudflare Pages redirects `/about/index.html` to `/about/`; Vercel's `trailingSlash: true` sends a 308 to the slash form.
Source: [Configuration reference: trailingSlash](https://docs.astro.build/en/reference/configuration-reference/#trailingslash), [Netlify redirect options](https://docs.netlify.com/manage/routing/redirects/redirect-options/), [Cloudflare Pages serving](https://developers.cloudflare.com/pages/configuration/serving-pages/), [vercel.json](https://vercel.com/docs/project-configuration/vercel-json)

So what for this site: use `trailingSlash: 'always'` with `build.format: 'directory'`, write every internal link and canonical URL with the slash, and set `"trailingSlash": true` in `vercel.json` if deploying there.

### 6.11 404 page

`src/pages/404.astro` builds to `404.html`, which "most deploy services will find and use". A `500.astro` page is for on-demand pages only. Cloudflare Pages assumes a single-page app and serves the home page for unknown paths when there is no top-level `404.html`.
Source: [Astro pages](https://docs.astro.build/en/basics/astro-pages/), [Cloudflare Pages serving](https://developers.cloudflare.com/pages/configuration/serving-pages/)

So what for this site: always ship `404.astro`, and add a post-deploy check that a made-up URL returns status 404 (Lighthouse's http-status-code audit and search engines both depend on it).

### 6.12 Sitemap

`@astrojs/sitemap` 3.7.4 needs the `site` option and writes `sitemap-index.xml` and `sitemap-0.xml`. Options include `filter`, `serialize`, `customPages`, `entryLimit`, `chunks` and `i18n`; Google ignores `changefreq` and `priority`. Link it from `robots.txt` with a `Sitemap:` line and from the head with `<link rel="sitemap" href="/sitemap-index.xml" />`.
Source: [Astro sitemap integration](https://docs.astro.build/en/guides/integrations-guide/sitemap/)

So what for this site: add the integration, filter out the thank-you, form error and 404 pages (and mark them `noindex`), and generate `robots.txt` from `site`.

---

### 7. Form delivery for a static site

### 7.1 Function platforms

| Platform | Free tier | Paid entry | Where the function runs | Notes |
|---|---|---|---|---|
| Cloudflare Workers or Pages Functions | 100,000 requests a day, 10 ms CPU per call | 5 US dollars a month (10 million requests) | Cloudflare's network; pinning processing to chosen data centres (Data Localization Suite) is an Enterprise-only add-on | `send_email` to verified addresses in your account is free on Free and Paid; sending to any address needs Workers Paid and Email Service, which is in beta; rate limiting binding is approximate and per location (10 or 60 second windows) |
| Netlify Functions | 300 credits; a production deploy costs 15 credits, compute 10 credits per GB-hour, bandwidth 20 credits per GB | Personal, 9 US dollars a month (1,000 credits) | US East (Ohio) by default; London and EU regions selectable on Pro and Enterprise only | Code-based rate limiting on all plans (2 rules per project on Free and Personal); `_headers` rules do not apply to function responses |
| Vercel Functions | Hobby is "non-commercial, personal use only" | Pro, 20 US dollars per developer seat a month | Washington DC (`iad1`) by default; London (`lhr1`) and Paris (`cdg1`) selectable | WAF rate limiting on all plans (1 rule on Hobby) |

Source: [Cloudflare Workers pricing](https://developers.cloudflare.com/workers/platform/pricing/), [Cloudflare Email Service](https://developers.cloudflare.com/email-service/), [Send email from Workers](https://developers.cloudflare.com/email-routing/email-workers/send-email-workers/), [Cloudflare Data Localization Suite](https://developers.cloudflare.com/data-localization/), [Workers rate limiting](https://developers.cloudflare.com/workers/runtime-apis/bindings/rate-limit/), [Netlify functions configuration](https://docs.netlify.com/build/functions/optional-configuration/), [Netlify pricing](https://www.netlify.com/pricing/), [Netlify rate limiting](https://docs.netlify.com/manage/security/secure-access-to-sites/rate-limiting/), [Vercel Hobby plan](https://vercel.com/docs/plans/hobby), [Vercel function regions](https://vercel.com/docs/functions/configuring-functions/region), [Vercel WAF rate limiting](https://vercel.com/docs/vercel-firewall/vercel-waf/rate-limiting)

So what for this site: a contact form uses a tiny fraction of any free tier, so the deciding factors are email delivery, data location and plan terms. Cloudflare is the only host with free email to the studio's own inbox. Netlify's credit model makes frequent deploys a cost, and its London function region needs Pro. Vercel Hobby cannot be used for a business site.

### 7.2 Email APIs

| Service | Free tier | Paid entry | Data location |
|---|---|---|---|
| Resend | 3,000 emails a month, 100 a day, 30 days data retention | Pro, 20 US dollars a month (50,000) | Choice of us-east-1, eu-west-1 (Ireland), sa-east-1, ap-northeast-1 |
| Postmark | 100 emails a month | Basic, 15 US dollars a month (10,000) | United States, no EU servers planned |
| Mailgun | 100 emails a day, 1 domain, 1 day of logs | Basic, 15 US dollars a month (10,000) | US or EU |
| Amazon SES | New AWS customers get up to 200 US dollars of credits; the free plan lasts 6 months | 0.10 US dollars per 1,000 emails | Region you choose, including London (eu-west-2); new accounts start at 200 emails a day |

Source: [Resend pricing](https://resend.com/pricing), [Resend regions](https://resend.com/docs/dashboard/domains/regions), [Postmark pricing](https://postmarkapp.com/pricing), [Postmark GDPR FAQ](https://postmarkapp.com/support/article/1218-gdpr-faq), [Postmark EU privacy](https://postmarkapp.com/eu-privacy), [Mailgun pricing](https://www.mailgun.com/pricing/), [Amazon SES pricing](https://aws.amazon.com/ses/pricing/), [SES endpoints and quotas](https://docs.aws.amazon.com/general/latest/gr/ses.html)

So what for this site:
- First choice: Cloudflare (Workers static assets or Pages) with a small function that uses the `send_email` binding to send each enquiry to the studio's verified inbox. It costs nothing, adds no third-party email processor and needs no API key. Check whether onboarding the sending domain affects the domain's existing mail setup; if mail runs on Google Workspace or Microsoft 365, use a sending subdomain.
- If the site is hosted on Netlify: Netlify Functions plus Resend in eu-west-1; choose London for the function on Pro, or accept US East processing and say so in the privacy notice.
- Avoid Vercel Hobby for a business site.
- Do not send an automatic reply to the address someone typed. It needs paid sending to arbitrary addresses and turns the form into a way to send spam to strangers. Show the thank-you page instead.
- Write the function against standard `Request` and `Response` objects, with a thin wrapper per host, so the site stays portable.

### 7.3 Working without JavaScript

MDN: a `303 See Other` is "often sent back as a result of PUT or POST methods so the client may retrieve a confirmation", and the follow-up request "is always GET".
Source: [MDN: 303 See Other](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/303)

So what for this site:
1. Plain HTML: `<form method="post" action="/api/contact/">` with real `<label>`s, `autocomplete` values and native validation attributes, on the same origin, so `form-action 'self'` covers it.
2. Success: the function sends the email and replies `303` with `Location: /contact/thanks/`. Refreshing does not resubmit, and the thank-you page doubles as the analytics goal (section 8).
3. Validation failure: the function replies with status 422 and a server-rendered HTML page holding the same form with every value refilled (HTML-escaped), an error summary at the top that links to each field, messages next to each field, and a `<title>` starting "Error:". This also meets 3.3.7 Redundant entry.
4. The function sets its own security headers on that page, because Netlify and Cloudflare `_headers` rules do not apply to function responses (section 9.3).
5. With JavaScript: intercept submit, `fetch` the same endpoint with `Accept: application/json`, and show the result in a `role="status"` region. The non-JavaScript path stays the reference behaviour.
6. Never put personal data in redirect URLs, and do not log request bodies.

### 7.4 Spam protection without a captcha

- Evidence is thin. The W3C note on CAPTCHA alternatives says honeypots "appear to be sufficiently successful" to be built into several content management systems and are easy to add to hand-written markup; heuristics work only if good ones can be found and adaptive bots evolve; rate limits make sites unattractive to bots but need data to tune; and there is "no single, ideal solution", so test and monitor. It is a 2021 draft note.
  Source: [W3C: Inaccessibility of CAPTCHA](https://www.w3.org/TR/turingtest/)
- Time traps can block real people: on Drupal.org, raising a minimum form-fill time from 5 to 10 seconds blocked about 20 submissions, all from legitimate users. No independent, peer-reviewed measurement of honeypot or time trap effectiveness turned up; vendor figures such as "blocks 99.5%" cite no study.
  Source: [Drupal.org issue thread](https://www.drupal.org/node/1759272)
- Rate limiting is available on every candidate host (section 7.1).
- Cloudflare Turnstile, reCAPTCHA and similar challenge widgets count as captchas under this brief, and the W3C note warns that invisible checks can collect personal data.

So what for this site: layer cheap checks and measure them.
1. A honeypot field inside a visually hidden wrapper with `aria-hidden="true"`, the input `tabindex="-1"` and `autocomplete="off"`, labelled "Leave this empty", with a name that browsers do not autofill.
2. A same-origin check on the `Origin` header.
3. A per-IP rate limit at the platform, for example 5 posts per 10 minutes.
4. Content rules: required fields, length limits, a cap on links, and a short block list.
5. A time check only as a signal, with a low threshold (2 to 3 seconds), set by JavaScript on load. A static page cannot carry a per-visit start time without it, so visitors without JavaScript skip this check.
Show bots the normal thank-you page, count rejections by rule (not content) to tune the rules, and publish an email address on the contact page as a fallback for anyone blocked by mistake.

---

### 8. Privacy-friendly analytics with custom events

| Tool | Cookies | Data location | Entry price | Custom events |
|---|---|---|---|---|
| Plausible | None, no local storage | EU | Starter 9 US dollars a month, up to 10,000 pageviews, 1 site; 30-day trial | Yes on every plan (CSS class names or `plausible('Name')`); custom properties need Business (19 US dollars) |
| Fathom | None | EU traffic kept in EU; Canadian company | 15 US dollars a month, 100,000 pageviews, 50 sites; 7-day trial with card | Yes on all plans; events count toward pageviews |
| Umami Cloud | None | US and EU servers; region choice not confirmed | Free Hobby: 100,000 events a month, 1 site, 6 months of data; Pro 20 US dollars | Yes on both plans |
| Cloudflare Web Analytics | None, no local storage | Not stated | Free | No ("Not yet") |
| Simple Analytics | None | EU-owned, EU-hosted | Free plan keeps 30 days and needs a badge; paid from 20 a month (dollar price shown; euros and pounds accepted) | Yes, `sa_event()` or `data-simple-event` attributes; plan limits not confirmed |
| Pirsch | None | Germany | Standard 6 US dollars a month, 10,000 pageviews; 30-day trial | Yes, events and goals on Standard; unlimited retention |

Source: [Plausible pricing](https://plausible.io/#pricing), [Plausible data policy](https://plausible.io/data-policy), [Plausible custom events](https://plausible.io/docs/custom-event-goals), [Plausible script docs](https://plausible.io/docs/plausible-script), [Fathom pricing](https://usefathom.com/pricing), [Fathom](https://usefathom.com/), [Umami pricing](https://umami.is/pricing), [Umami](https://umami.is/), [Cloudflare Web Analytics](https://www.cloudflare.com/web-analytics/), [Cloudflare Web Analytics FAQ](https://developers.cloudflare.com/web-analytics/faq/), [Simple Analytics pricing](https://www.simpleanalytics.com/pricing), [Simple Analytics events](https://docs.simpleanalytics.com/events), [Pirsch pricing](https://pirsch.io/pricing), [Pirsch](https://pirsch.io/)

So what for this site: recommend Plausible Starter. It is EU-hosted, stores nothing on the device, publishes a clear data policy, covers all three events on the cheapest plan, and offers an npm tracker that bundles into the site's own code. Pirsch is the cheaper runner-up with German hosting. Cloudflare Web Analytics is ruled out because it has no custom events, Umami's free tier is held back by the unconfirmed data region, and Fathom costs more for traffic this site will not have.

How to wire it:
- Off by default: the analytics component renders nothing, and the CSP adds no analytics origin, unless an environment variable such as `PUBLIC_PLAUSIBLE_DOMAIN` is set.
- "Talk to an engineer" clicks: the class `plausible-event-name=Talk+to+an+engineer` on every such link, which needs no custom JavaScript.
- Briefs sent: a pageview goal on `/contact/thanks/`, which also works when the form was sent without JavaScript.
- AND gate use: `plausible('AND gate used')` fired once per page view on first interaction.
- CSP: either allow Plausible's script and event origins in `script-src` and `connect-src`, or bundle the npm tracker (then only `connect-src` is needed). Check which event features each method supports before choosing.
- Objection: the "Turn off analytics" control and Global Privacy Control check from 4.4.

---

### 9. Security

### 9.1 security.txt (RFC 9116)

`Contact` "MUST always be present" (one or more URIs such as `mailto:` or `https:`, in order of preference). `Expires` "MUST always be present and MUST NOT appear more than once", in RFC 3339 format, and it is "RECOMMENDED" that it be less than a year ahead. Optional fields: `Acknowledgments`, `Canonical`, `Encryption` (a URI, never the key itself), `Hiring`, `Policy`, `Preferred-Languages` (at most once). IANA also registers `CSAF` and `Bug-Bounty`. The file MUST be at `/.well-known/security.txt` (a copy or redirect at `/security.txt` is optional), served over HTTPS as `text/plain` with charset `utf-8`, and an OpenPGP cleartext signature is RECOMMENDED.
Source: [RFC 9116](https://www.rfc-editor.org/rfc/rfc9116.html), [IANA security.txt fields](https://www.iana.org/assignments/security-txt-fields/security-txt-fields.xhtml)

So what for this site: add `public/.well-known/security.txt` with `Contact: mailto:security@[domain]`, `Expires` about 11 months ahead, `Preferred-Languages: en`, `Canonical` and a `Policy` link to a short disclosure page. Add a CI check that fails when `Expires` is less than 30 days away, and a post-deploy check that the file returns 200 as `text/plain; charset=utf-8`.

### 9.2 Recommended response headers

The OWASP Secure Headers Project baseline (updated 18 October 2026) is: a CSP of `default-src 'self'; form-action 'self'; base-uri 'self'; object-src 'none'; frame-ancestors 'none'; upgrade-insecure-requests`; `Strict-Transport-Security: max-age=63072000; includeSubDomains`; `X-Content-Type-Options: nosniff`; `Referrer-Policy: no-referrer`; a `Permissions-Policy` that turns off most features (including `autoplay=()` and `fullscreen=()`); `Cross-Origin-Opener-Policy: same-origin`; `Cross-Origin-Resource-Policy: same-origin`; `Cross-Origin-Embedder-Policy: require-corp`; `X-Frame-Options: deny`; `X-Permitted-Cross-Domain-Policies: none`; `X-DNS-Prefetch-Control: off`; `Cache-Control: no-store, max-age=0`; and `Clear-Site-Data`. The last two suit applications that handle sensitive data rather than a public marketing site. It also lists headers to remove, such as `Server` and `X-Powered-By`. MDN: HSTS preload needs `max-age` of at least one year plus `includeSubDomains`, the header only works over HTTPS, and the preload list is not part of the standard.
Source: [OWASP headers_add.json](https://github.com/OWASP/www-project-secure-headers/blob/master/ci/headers_add.json), [OWASP headers_remove.json](https://github.com/OWASP/www-project-secure-headers/blob/master/ci/headers_remove.json), [MDN: Strict-Transport-Security](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Strict-Transport-Security)

So what for this site, adapting the baseline to a static marketing site:

| Header | Value | Why it differs from OWASP, if it does |
|---|---|---|
| Content-Security-Policy (header) | `frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'` | The full policy with hashes is in Astro's meta tag; a `default-src` in the header would also apply and block the hashed inline code |
| Strict-Transport-Security | `max-age=63072000; includeSubDomains` | Add `preload` only once every subdomain is HTTPS |
| X-Content-Type-Options | `nosniff` | |
| Referrer-Policy | `strict-origin-when-cross-origin` | OWASP's `no-referrer` is also fine; this sends partners only the origin |
| Permissions-Policy | OWASP list, but `fullscreen=(self)` and `picture-in-picture=(self)`, and `autoplay=(self)` only if a clip autoplays | OWASP's `fullscreen=()` and `autoplay=()` can disable video controls and autoplay |
| Cross-Origin-Opener-Policy | `same-origin` | |
| Cross-Origin-Resource-Policy | `same-origin` | |
| Cross-Origin-Embedder-Policy | omit | Not needed (no cross-origin isolation) and can break embeds |
| X-Frame-Options | `DENY` | For older browsers, alongside `frame-ancestors` |
| Cache-Control | `public, max-age=31536000, immutable` on `/_astro/*`; short or revalidated for HTML | OWASP's `no-store` is for applications with sensitive data |
| X-XSS-Protection | do not send | Deprecated; the Vercel docs example still includes it, so do not copy that line |

### 9.3 Setting headers on each host

- Netlify: a `_headers` file in the publish directory (put it in Astro's `public/`), or `[[headers]]` with `for` and `[headers.values]` in `netlify.toml`. Headers are global (not per branch), are not applied to function or edge function responses, and some names such as `Server` are ignored.
  Source: [Netlify custom headers](https://docs.netlify.com/manage/routing/headers/)
- Cloudflare Pages: the same `_headers` format in the output directory (from `public/`), up to 100 rules and 2,000 characters per line, not applied to Pages Functions responses; `! Header-Name` removes a header for a narrower path.
  Source: [Cloudflare Pages headers](https://developers.cloudflare.com/pages/configuration/headers/)
- Vercel: a `headers` array in `vercel.json`, each entry with `source` and a list of `key` and `value` pairs, optionally conditional with `has` or `missing`.
  Source: [vercel.json headers](https://vercel.com/docs/project-configuration/vercel-json)

So what for this site: one `public/_headers` file serves both Netlify and Cloudflare:

```
/*
  Content-Security-Policy: frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'
  Strict-Transport-Security: max-age=63072000; includeSubDomains
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: accelerometer=(), autoplay=(), camera=(), cross-origin-isolated=(), display-capture=(), encrypted-media=(), fullscreen=(self), geolocation=(), gyroscope=(), keyboard-map=(), magnetometer=(), microphone=(), midi=(), payment=(), picture-in-picture=(self), publickey-credentials-get=(), screen-wake-lock=(), sync-xhr=(self), usb=(), web-share=(), xr-spatial-tracking=(), clipboard-read=(), clipboard-write=(), gamepad=(), hid=(), idle-detection=(), interest-cohort=(), serial=(), unload=()
  Cross-Origin-Opener-Policy: same-origin
  Cross-Origin-Resource-Policy: same-origin
  X-Frame-Options: DENY

/_astro/*
  Cache-Control: public, max-age=31536000, immutable

/.well-known/security.txt
  Content-Type: text/plain; charset=utf-8
```

For Vercel, generate the same values into `vercel.json` at build time from one shared list. The form function must set the same security headers, plus the page's full CSP, on the HTML it returns.

---

### Decisions this research supports

1. Build with Astro 7.4.x, plain CSS and design tokens, no UI framework, no `<ClientRouter />`, Node 22.23.4 or later, and `compressHTML: true` unless templates are checked for collapsed spaces.
2. Turn on `security.csp` (SHA-256) with the directives in 6.4; ban `style` attributes, `define:vars`, Shiki and unhashed `is:inline`; send `frame-ancestors 'none'` and the other headers in 9.2 from the host; fail CI on any console error.
3. Self-host the brand fonts through the Fonts API local provider, with generic fallbacks for generated fallback metrics, and preload only the main Archivo face.
4. Use `<Picture formats={['avif', 'webp']}>` with `widths` and `sizes`, and `priority` on the single hero image.
5. Use `build.format: 'directory'`, `trailingSlash: 'always'`, `404.astro`, the sitemap integration with thank-you and error pages filtered out, and host redirect files generated from one list.
6. Model content in collections with Zod 4 schemas; the video schema requires a full sequential description, an audio flag and captions when there is audio.
7. Publish robot videos with the audio track removed, native controls, no autoplay (or a pause button and reduced-motion respect), a short accessible name and a full text description beside each.
8. Deliver forms through a same-origin function: POST, then 303 to a thank-you page; on error, a server-rendered page that keeps every value. First choice is Cloudflare with `send_email` to a verified studio inbox; the Netlify alternative is Netlify Functions plus Resend in eu-west-1. No Vercel Hobby, no captcha or Turnstile, no autoresponder.
9. Protect forms with a honeypot, an origin check, per-IP rate limiting, content rules and an optional JavaScript-only time signal, with rejection counts logged.
10. Use Plausible Starter for analytics, loaded only when an ID is set, with three events (CTA class, thank-you pageview goal, AND gate call), a visible information line, a "Turn off analytics" control and respect for Global Privacy Control. No consent banner.
11. Put company disclosures in one data file rendered in every footer, on the contact page, in the privacy notice and in the capability statement PDF.
12. Write the privacy notice to the amended Article 13 list, including complaints to WhiteHat (section 164A) and to the Information Commission.
13. Publish `/.well-known/security.txt` with `Contact` and `Expires`, plus a CI expiry check.
14. Gate releases on Lighthouse 13.6 (Performance 95 or more; Accessibility, Best Practices and SEO 100) plus manual WCAG 2.2 AA checks, because 100 in Lighthouse is not conformance.
15. Follow the AI Act copy rules in 5.1 for every description of robot vision features.

### Needs specialist review

1. Legal structure of the UK presence (company, LLP, sole trader, partnership, or UK establishment of a Pakistani company). It decides the disclosure text (section 3), who the controller is in the privacy notice, whether UK and Pakistani entities are joint controllers, and whether a UK representative under [UK GDPR Article 27](https://www.legislation.gov.uk/eur/2016/679/article/27) is needed. (Data protection and company lawyer.)
2. PECR statistical exception in practice: whether a footer line plus a privacy-page control meets "provided with clear and comprehensive information" and "a simple means of objecting" at the first visit; whether storing the opt-out flag is strictly necessary; and whether hashing the IP address and user agent counts as "collecting ... information automatically emitted by the terminal equipment" under paragraph 5(2). Someone must read the ICO pages directly, since they blocked automated reading. (Data protection specialist.)
3. Transfers to Pakistan: whether staff there are in the same legal entity; if not, the IDTA or Addendum and the transfer risk assessment, which must account for Pakistan having no data protection law; watch for revised ICO transfer documents during 2026. (Data protection specialist.)
4. Retention periods, the legitimate interests assessment, the complaints procedure and data processing agreements with Cloudflare or Netlify, the email provider, the mailbox provider and Plausible. (Data protection specialist.)
5. Pakistan Companies Act 2017 section 22 against the current amended text: whether the website and capability statement count as "official publications", and any Pakistan Engineering Council rules on advertising engineering services, which this research did not cover. (Pakistani corporate lawyer.)
6. Overseas Companies Regulations wording, if the UK presence is a UK establishment of the Pakistani company. (UK company lawyer.)
7. Whether any staff professional titles trigger the regulated profession items in the 2002 and 2009 regulations. (UK lawyer.)
8. EU AI Act: wording of every robot vision feature, any emotion or fatigue inference capability, and any product placed on the EU market (high-risk machinery dates). (EU AI regulatory lawyer.)
9. UK export controls: every defence-related case study, datasheet, image, video and capability statement section before publication; Pakistani export controls for the Pakistani entity. (Export control adviser.)
10. Equality Act scope for a B2B site and the accessibility statement wording; EAA only if WhiteHat starts selling to EU consumers or grows beyond microenterprise size. (Accessibility or equality lawyer, low priority.)
11. Pakistan's Personal Data Protection Bill: track whether it passes and whether it brings localisation rules. (Pakistani data protection lawyer, watch item.)
