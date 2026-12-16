# Search and AI assistants

How WhiteHat Design Studio gets found by search engines and described correctly by AI assistants (ChatGPT, Claude, Gemini, Perplexity, Copilot, Google's AI Overviews and AI Mode). Built on 7 November 2026. The reasons for each choice are in `docs/DECISIONS.md`, under Search and assistants.

## What only you can do

These matter more than anything left to build on the site. In order:

1. **Google Search Console.** Add `https://www.whitehatdesignstudio.com` as a property. To verify, either add a DNS record, or paste the code from the HTML tag method into `search.googleVerification` in `content/facts.yaml` and deploy. Then submit `sitemap-index.xml`, and use URL Inspection to request indexing of the home page, `/studio/`, `/pakistan/` and `/guides/`. Search still shows the old site's title, "White Hat Design Studio - Robotics & Automation Solutions", until Google fetches the home page again. The blank white circle beside it is the old site's icon, a cream hat on a transparent ground, still in Google's cache; it becomes the white hat on black at the same fetch. Google's guide to its AI features says a site must also be included in "Search generative AI features" in Search Console, so check that setting while you are there.
2. **Bing Webmaster Tools.** Done on 4 December 2026. The site was imported from Google Search Console, so it needs no verification code. `sitemap-index.xml` and `rss.xml` are submitted, and a Site Scan was run from the sitemap. Bing's index feeds Copilot and, by most accounts, ChatGPT search. IndexNow is already wired: after each deploy, `.github/workflows/indexnow.yml` tells Bing which pages changed. Look at Search Performance and AI Performance there once a month.
3. **One redirect setting in Vercel.** Done: `whitehatdesignstudio.com` now sends visitors to `www.whitehatdesignstudio.com` with a 308, permanent (checked 4 December 2026).
4. **Finish the facts** in `content/facts.yaml`. Each appears on the site, in the structured data and in `llms.txt` as soon as it is there. On 7 November 2026 you gave the city (Islamabad), the registered name and four engineers, and they are live; the guide on checking a company in Pakistan published itself with the registered name. Still to add:
   - `company.registration`: the incorporation number from the SECP certificate. While you have the certificate, check `company.legalName` against it letter for letter. You wrote "pvt limited", and the site says "WhiteHat Design Studio (Private) Limited", the full form. A buyer who follows our own guide compares the two.
   - For each engineer in `people`: their LinkedIn profile (`linkedin`), and a sentence on the work they lead (`bio`). Assistants match a name to a company through profiles that say the same thing, and "named engineers" is one of your three commitments.
   - `offices[0].address`, only if visitors can come. The site then switches to the local business markup Google uses for maps.
   - `procurement.workingHours`.
5. **Google Business Profile**, as a service-area business with the address hidden (owner, 16 December 2026: the DHA address is registered only, and the team works in a real workspace with no sign). Claim the existing place from the account that owns Search Console; do not create a second one. Name it exactly "WhiteHat Design Studio", with the same phone number and website as the site. The steps are in `docs/LEADS.md`. Google says Business Profiles help businesses appear in AI answers. Never register a virtual office, and the street address stays off the site.
6. **The same words everywhere.** Update the LinkedIn, Instagram and Facebook descriptions with the text under "The words to use everywhere" below. Then, where you can, add a YouTube channel for the clips in the log (none shows the automated gun), a GitHub organisation and a Clutch profile, and put each address in `profiles` in `content/facts.yaml`. Assistants trust a company that says the same thing in several places.
7. **Check what assistants say, every month** (from 16 December 2026, while the profiles and reviews in `docs/LEADS.md` go live), with the method at the end of this file.

## What the site does now

Each page has:

- A title with the full name and the terms buyers search for, and a description of 90 to 160 characters.
- One h1. Service pages pair the practice's name with what it is in search terms.
- Preview rules that let search engines show full snippets, large images and video previews (`max-snippet:-1, max-image-preview:large, max-video-preview:-1`).
- A canonical address, Open Graph and X cards with a per-page image, and article dates on case studies and guides.
- One structured data graph: the Organization, the WebSite, the page with its published and modified dates, its breadcrumbs, and what it is about: a Service, an Article, videos, questions and answers, a list or a how-to. `src/lib/seo.ts` builds it.
- A visible breadcrumb trail on every page below the home page except the services index.
- A Markdown version at `index.md`, for assistants and agents.

The site as a whole:

| File | What it is for |
|---|---|
| `/sitemap-index.xml`, `/sitemap-0.xml` | Every indexable page with the date its words last changed, its photographs and its clips. `/sitemap.xml` answers too. |
| `/robots.txt` | Welcomes every documented search, assistant and training crawler by name, and says so in a `Content-Signal` line. |
| `/llms.txt` | A list of every page with a line on each, in the llms.txt format. |
| `/llms-full.txt` | Every page's Markdown in one file. |
| `/rss.xml` | Guides and case studies, newest first. |
| `/7b4e925d0242810207ad7efd64527832.txt` | The IndexNow key file. It proves the site may notify search engines. Do not delete it. |

Clients that ask for Markdown with their `Accept` header are sent to the Markdown version of the page (Vercel only), and every response carries a `Link` header pointing at `llms.txt` and the sitemap.

## Where things live

| To change | Edit |
|---|---|
| A page's title and description | Service and case study: `seo` in the file in `content/`. Other pages: the `title` and `description` on `BaseLayout`. |
| A guide | `content/guides/`. The front matter holds the short answer, the questions, the sources and the work it draws on. The schema is in `src/content.config.ts`. |
| The questions on a case study | `questions` in `content/work/`. Each answer must already be true on the page. |
| How the company is described to machines | `ORG_DESCRIPTION` and `DISAMBIGUATION` in `src/lib/seo.ts`. |
| Which crawlers are welcome | `CRAWLERS` and `SIGNAL` in `tools/lib/machine-files.mjs`. |
| What a Markdown version leaves out | Add `data-md-skip` to the element. Controls, drawings and anything hidden from screen readers are already left out. |

Dates: `npm run build` runs `tools/page-dates.mjs` first, which reads git and updates `content/page-dates.json` when the words of a page changed. Commit that file with the change. A page's date moves only when its own content file does.

Checks: `npm run check:seo` reads the build and fails on anything a search engine or assistant would trip on: titles, descriptions, one h1, canonicals, preview rules, cards, a graph that resolves and matches the page, dates that agree with the sitemap, images with alt text and sizes, thin pages, pages more than 3 clicks from home or linked from no other page's body, the sitemap, robots.txt, llms.txt, the feed and the IndexNow key. It runs inside `npm run check`.

IndexNow: `npm run indexnow` sends the pages changed in the last 3 calendar days, and `npm run indexnow -- --all` sends every page. The workflow does the first after each production deploy. To send everything from GitHub, open Actions, choose IndexNow, then Run workflow with "all" ticked.

## The words to use everywhere

Use these on every profile, directory listing and press note, so assistants find one consistent description:

- **Name:** WhiteHat Design Studio. Never shortened to WhiteHat Studio, WhiteHat Design or WhiteHat Engineering: each of those is another company's name.
- **One line:** Engineering design studio for hardware, software, AI and growth, based in Islamabad, Pakistan.
- **Short description:** WhiteHat Design Studio is an engineering design studio based in Islamabad, Pakistan. We design and build hardware, software and AI systems and take them to market with digital marketing, so one accountable team owns the result from circuit board to customer.
- **Registered name:** WhiteHat Design Studio (Private) Limited, once checked against the certificate.
- **What it is not:** Not a cybersecurity firm, a training provider, a graphic design agency or a games studio, and not connected to similarly named marketing agencies.
- **Website:** https://www.whitehatdesignstudio.com
- **Email:** contact@whitehatdesignstudio.com

## Keyword map

Search terms came from Google autocomplete, which shows phrasing and no volumes (`docs/RESEARCH.md`, section 4, and a fresh run on 7 November 2026). Confirm volumes in Search Console once the site has a few weeks of data.

| Page | Terms it is written for |
|---|---|
| Home | whitehat design studio; engineering design studio; engineering design studio in Islamabad; hardware, software and AI product development |
| `/pakistan/` | robotics company in Pakistan; embedded systems companies in Pakistan; IoT companies in Pakistan; AI development company in Pakistan; computer vision companies in Pakistan; AI automation company in Pakistan; mobile app development company in Pakistan; the same searches for Islamabad |
| `/services/hardware/` | robotics and embedded systems design; STM32 and ESP32 firmware development; PCB and circuit board design; robotics company |
| `/services/software/` | custom dashboards; web apps and admin portals; workflow automation |
| `/services/mobile-and-web-apps/` | mobile and web app development; iPhone and Android apps |
| `/services/ai/` | computer vision development; edge AI; object detection and tracking; on-device models |
| `/services/ai-automations/` | AI automation for business workflows; AI automation for small business |
| `/services/growth/` | marketing for engineering companies; SEO for engineering companies |
| `/work/apps/` | mobile app development portfolio; iOS and Android app case studies; app developers with apps on the App Store and Google Play; mobile app development company in Pakistan (with `/pakistan/`) |
| `/work/<app>/` | the app's own name, and what it is: "AI training journal app", "trading card grading app", "luxury car rental app", "eBay alerts app". Each page names the studio in its first sentence. |
| `/work/growth/` | social media ads case studies; Facebook ads results; SEO case studies; ad copywriting portfolio; Google search ads keyword research; digital marketing agency in Pakistan (with `/pakistan/`) |
| `/work/skylock/` | drone detection and tracking system; YOLO drone detection |
| `/work/harp/` | assistive humanoid robot; humanoid robot in Pakistan; humanoid robot on Raspberry Pi 5 |
| `/work/auto-vendi/` | autonomous delivery robot; indoor delivery robot |
| `/work/quality-inspection-platform/` | quality inspection software for manufacturing; digital quality inspection |
| `/guides/how-drone-detection-works/` | how does drone detection work; drone detection techniques; drone detection using camera |
| `/guides/stm32-vs-esp32/` | stm32 vs esp32; which is better; for robotics; for drones; stm32 and esp32 together |
| `/guides/edge-ai-vs-cloud-ai/` | edge AI vs cloud AI; can a Raspberry Pi 5 run AI models; run an LLM on a Raspberry Pi 5 |
| `/guides/visual-slam-vs-lidar-slam/` | visual SLAM vs LiDAR SLAM; visual odometry vs SLAM; how delivery robots work |
| `/guides/digital-quality-inspection/` | digital quality control; quality inspection software; paperless inspection |
| `/guides/prototype-to-product/` | how to turn a prototype into a product; EVT DVT PVT; prototype to production |
| `/guides/what-to-automate-with-ai/` | what tasks can be automated with AI; AI workflow automation |
| `/guides/vision-model-lab-to-field/` | why computer vision models fail in production; distribution shift |
| `/handover-checklist/` | software handover checklist; project handover checklist |
| `/guides/verify-a-company-in-pakistan/` | how to verify a company in Pakistan; SECP company search |
| `/studio/` | who runs WhiteHat Design Studio; the engineers' names |

Never write "white hat SEO" anywhere: it is the name of a technique and of two marketing agencies.

## Two names other companies share

- **WhiteHat.** The full name is the only safe one (`docs/RESEARCH.md`, section 5.5). The studio page and the procurement page answer "Is WhiteHat Design Studio connected to...?", and the structured data names the categories the studio is not.
- **SKYLOCK.** "skylock drone" autocompletes to "skylock anti drone" and "skylock counter drone", which are another company's counter-drone products. The case study now says in plain words that this SKYLOCK is WhiteHat Design Studio's own system with no connection to any other product of the name. Keep "WhiteHat Design Studio" next to "SKYLOCK" wherever you post about it.

Assistants today describe the studio mostly from LinkedIn posts, including posts about defence work. Commercial posts that link to the guides and case studies will outweigh them over time.

## How to check what assistants say

Once a month, run each prompt at least 3 times in ChatGPT, Gemini, Claude, Perplexity, Copilot and Google AI Mode. Answers change from one run to the next, so count how often the studio appears and whether the description is right, not where it ranks:

- What is WhiteHat Design Studio?
- Is WhiteHat Design Studio the same company as WhiteHat Security?
- Robotics companies in Pakistan.
- Embedded systems companies in Pakistan.
- Robotics and embedded systems companies in Islamabad.
- Who are the engineers at WhiteHat Design Studio?
- Who built the SKYLOCK drone tracking system in Pakistan?
- Who built the HARP assistive humanoid robot?
- STM32 or ESP32 for a robot?

Record, for each run: whether the studio appears, whether the description is accurate, which pages are cited, and whether another company's name turns up. Then compare months, by counts, not percentages. Search Console's generative AI report and Bing's AI performance report show the same from the engines' side.

## Not done, on purpose

- No reviews or star ratings in the markup: Google gives no stars to a business's reviews of itself, and the site has no reviews to mark.
- No page per city or per service variant: that is the pattern Google calls doorway pages.
- No MCP server card or API catalog: the site has no API to describe. The two forms do carry WebMCP labels, so an AI agent in a browser can fill them in for a person, who still presses the button.
- No sitelinks search box: Google retired it in 2024.
