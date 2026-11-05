# Standards, law and stack research

Research for the WhiteHat Design Studio website (Pakistan and UK offices). Compiled on 5 November 2026.

## How to use this document

- Each finding gives its source and a line starting "So what for this site:".
- This is research, not legal advice. Anything that needs a lawyer, a data protection specialist or an export control adviser is marked and collected in "Needs specialist review" at the end.
- Official sources come first. Three official sites refused automated reading during this research: ico.org.uk (HTTP 403), eur-lex.europa.eu (empty pages) and secp.gov.pk (HTTP 403). In those cases I used the same law as published on legislation.gov.uk, ICO text quoted in search results, or a government-hosted copy, and the finding says so. A person should open the ICO pages linked in section 4 before the privacy and analytics decisions are signed off.
- Package versions checked on the npm registry on 5 November 2026: astro 7.4.5 (released 2 November 2026), @astrojs/sitemap 3.7.4, @11ty/eleventy 3.1.8, next 16.4.5, lighthouse 13.6.0.

---

## 1. Accessibility: WCAG 2.2 AA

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

## 2. Core Web Vitals and Lighthouse 13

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

## 3. Website disclosure rules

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

## 4. UK GDPR and PECR: analytics, cookies and the contact form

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

## 5. EU AI Act and UK export controls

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

## 6. Stack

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

## 7. Form delivery for a static site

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

## 8. Privacy-friendly analytics with custom events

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

## 9. Security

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

## Decisions this research supports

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

## Needs specialist review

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
