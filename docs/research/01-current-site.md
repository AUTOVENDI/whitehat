# The current site, and other sources of fact

Fetched and read on 5 November 2026 with curl and a browser. Raw copies were kept outside the repo. Nothing here is copied for its wording or look: the brief allows the current site for facts only.

## Method

- Downloaded `https://www.whitehatdesignstudio.com/` and `/project_details.html`, every asset they reference, and probed the common URLs (`robots.txt`, `sitemap.xml`, `about.html`, `services.html`, `portfolio.html`, `contact.html`, `privacy.html`, `terms.html`).
- Read the dashboard recording frame by frame and the photographs at full size.
- Read the TechXpert engineering portfolio at `https://www.techxpert.io/portfolio`, which the owner asked us to use. It lists the same engineering work (HARP, Auto Vendi, SKYLOCK) plus four more projects.
- Checked `whitehatdesign.co.uk`, the domain of the UK email address, and the Companies House register.

## What the site is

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

## Facts worth keeping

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

## The TechXpert engineering portfolio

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

## What to fix, from the brand book's rollout list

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

## Redirects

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
