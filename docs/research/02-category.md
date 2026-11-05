# Category research: engineering studios, robotics and lime on black

Research date: 5 November 2026. Written for the new WhiteHat Design Studio website.

Screenshots of every site are in `docs/research/screens/`, named `<site>-1440.jpg` (desktop, 1440 x 900) and `<site>-390.jpg` (phone, 390 x 844). Three file names keep the name the site had when the research started: `bresslergroup` is now Delve, `kinneirdufort` is now Ensera Design and `42technology` is now 42T.

## In short

- The category has barely moved since 4 November, with one exception: Beart & Gibson replaced its navy and gold site and its line "Websites that sell. Systems that run." with a generic automation template.
- The current WhiteHat site is unchanged. Its second featured card is titled "AI Object Tracking" but still loads the gun photograph (`gun1` with the alt text "Automated gun system").
- The strongest proof in the category is live, dated and conditioned: Formic's counters update while you watch, and each carries a time window. Studios mostly prove themselves with counts of years, awards and patents.
- Engineering credibility on a dark page comes from datasheet language: Oxide captions its product "Fig. 1" and gives latencies with units.
- The devices WhiteHat plans to use are already being copied by Framer templates for robotics startups: mono spec readouts, "systems nominal" status chips, fleet counters and even the button "Talk to an engineer". WhiteHat's difference has to be that its values are true and its gate really works.
- Lime is rare: 7 of the 76 sites use a lime or acid green accent. Only 2 of 10 defence sites do. Anduril uses lime for nothing but a 3 px page-load bar. Saronic uses it for its announcement bar, 8 of its 9 buttons and a closing panel, which is the pattern closest to WhiteHat's plan.
- Nobody in the sample lets a visitor operate a model of how the studio's disciplines depend on each other, names the engineer who will answer the enquiry, or lists what a client receives at handover.

## Method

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

## The original 16, revisited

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

## The new sites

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

## Clichés to avoid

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

## What nobody does yet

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

## Lime on black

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

## The five best sites to compare the finished home page against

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
