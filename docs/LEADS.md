# Inbound leads: the steps outside the code

The plan of 16 December 2026, after the outside report card of 11 December and a read of Search Console. The owner's answers that shape it, and what the site itself does, are in the first section of `docs/DECISIONS.md`. This file is the checklist for everything the site cannot do by itself, and the words to paste into every profile. Nothing here costs money. Three things that do (Upwork proposals, Vercel Pro, PSEB) wait for the owner's yes.

## 1. Switch counting on (Umami, about 15 minutes)

Steps 1 to 3 were done on 16 December 2026: a Hobby account in the EU region, the website added, its ID and region in the facts file.

1. Make a free Umami Cloud account (Hobby plan). Choose the **EU** data region at sign-up: it cannot be changed later.
2. Add the website `www.whitehatdesignstudio.com`. Copy its Website ID (Settings, Websites, the site).
3. In `content/facts.yaml`, put the ID in `analytics.umamiWebsiteId` and `the European Union` in `analytics.region`, then build and deploy. The privacy notice switches to the counting text by itself.
4. Done on 16 December 2026: through a rewrite on this site, Umami saw Vercel and not the visitor, so the site posts straight to Umami (`docs/DECISIONS.md`). Once a week for the first month, open a page of the live site and see it in Umami's live view with your own country. Umami moved its endpoint once without notice (June 2026): if the live view stays empty, read Umami's tracker documentation and change `ENDPOINT` in `src/scripts/track.ts` and the origin in `tools/postbuild-headers.mjs` together.
5. Hobby keeps six months and has no second login. Write the numbers down in the monthly review.

## 2. Never lose an enquiry (this week)

- **Briefs to contact@.** Done on 16 December 2026. A free Web3Forms key delivers to one address, the one that verified it, so the account's form "WhiteHat Design Studio website (contact@)" was made for contact@whitehatdesignstudio.com, and its key is in `content/facts.yaml`. It keeps submissions 30 days, as the privacy notice says. contact@ is an alias of the ahyan@ mailbox at Hostinger. The form "WhiteHat" of 6 November is left alone: it still delivers to the Gmail inbox and is the way back (swap its key into the facts file and deploy). It keeps submissions up to three years; shortening that deletes its older submissions for good, so only the owner decides it. The Hostinger email plan renews on 28 December 2026: keep auto-renewal on, or every brief bounces.
- **The outreach engine shares the mailbox.** Give it one rule first: mail from web3forms.com, and anything written to contact@, is for a person, is never answered automatically, and goes to `engine-needs-owner`. Never send outreach from contact@.
- **Copies.** Forward contact@ to each partner's inbox. Web3Forms writes from notify+(a code)@web3forms.com, so match the domain: in each Gmail, the filter "from web3forms.com: never send to Spam". In Hostinger webmail, add nothing to Settings, Allow list: that list is exclusive and would turn away every other sender. If a brief ever lands in Junk there, mark it "Not spam".
- **Reply from contact@**, never a personal address.
- **One real test**, by a person, from a long-used address (never a disposable one), in a normal browser on the live site, then from a phone on mobile data, a few minutes apart. Check five places: the thank-you page, the Web3Forms dashboard, the contact@ inbox and Junk, each forward, and that the reply reaches the tester's inbox and not their spam. Done from a computer on 18 December 2026: thank-you page, contact@ inbox, and a reply from contact@ (webmail's From menu offers it) in the Gmail inbox. The phone test is still to do.
- **The outreach engine's rule** is in place since 18 December 2026: its Inbox task (step 3a) moves mail from web3forms.com or to contact@ into `engine-needs-owner` untouched and alerts the owner, and never classifies, suppresses or answers it.
- **Hostinger email** auto-renews monthly (Rs. 499, next on 28 December 2026) on the card on file, which expires August 2027: add a new card before then.
- **WhatsApp Business** on the studio number: name exactly "WhiteHat Design Studio", the description below, hours, email and website; a greeting that asks what has to work; an away message with the hours; quick replies (the NDA, what to send, the capability statement, the reply to students); labels new, replied, call held, proposal, won, lost; a second engineer's phone linked. Back up the chats first.
- **Weekly, 5 minutes:** compare the Web3Forms dashboard with the lead log. The free plan lists only the last 30 days.

### The lead log

One Google Sheet, one row per enquiry from any channel, filled the day it arrives, owned by one named person. Rows are kept 730 calendar days, as the privacy notice says. Columns: date, who, company, country, channel (form, WhatsApp, phone, email, outreach, LinkedIn, Upwork, referral, profile), how they found us in their words, Sent from, Previous page, Campaign, practice, stage, first reply at, proposal value, won value, closed, reason lost, notes. A supplier's own sales pitch is not an enquiry: no row.

### The first reply

Inside the promised time ("An engineer replies the same day"), from a named engineer:

> Thank you for your brief. I am [name], [role] at WhiteHat Design Studio, and I will look after it.
>
> Two questions so we can say how we would do it: [question about what has to work], [question about where it will run or how many].
>
> Could we talk for 30 minutes? I can do [time 1] or [time 2], your time. If you would rather send drawings, code or data first, we sign your NDA before you do; if you do not have one, we send ours.

## 3. Tags on every link you post

The site reads these and the brief carries them. `utm_source` is the place: linkedin, instagram, facebook, youtube, google (the Business Profile), clutch, techbehemoths, goodfirms, outreach, email-signature, whatsapp-status. `utm_medium` is social, profile, email or referral. `utm_campaign` is the post, the batch or the month. Lower case, hyphens, never a person's name. Example: `https://www.whitehatdesignstudio.com/?utm_source=clutch&utm_medium=profile`.

Nothing on Upwork links to the site: its terms count a website that shows an email address or a WhatsApp number as contact details, and suspend accounts for it.

## 4. The words for every profile

Paste these exactly. A profile that says something different from the site confuses the assistants that read both. The facts below that the site does not show are the owner's own answers of 18 December 2026. A field with no fact here stays empty or says "undisclosed".

- **Name:** WhiteHat Design Studio
- **One line:** Engineering design studio for hardware, software, AI and growth, based in Islamabad, Pakistan.
- **Short description:** WhiteHat Design Studio is an engineering design studio based in Islamabad, Pakistan. We design and build hardware, software and AI systems and take them to market with digital marketing, so one accountable team owns the result from circuit board to customer.
- **Longer description:** WhiteHat Design Studio is an engineering design studio based in Islamabad, Pakistan. We design and build hardware, software and AI systems and take them to market with digital marketing, so one accountable team owns the result from circuit board to customer. Our work includes a drone detection and tracking system, robots, factory software, AI systems and phone apps in the App Store and Google Play. We sign your NDA before you send drawings, code or data, and an engineer replies the same day. See the work running at whitehatdesignstudio.com.
- **Services:** Hardware; Software; Mobile and web applications; AI; AI automations; Growth.
- **What it is not:** not a cybersecurity firm, a training provider, a graphic design agency or a games studio.
- **Phone and WhatsApp:** +92 311 2721007. **Email:** contact@whitehatdesignstudio.com
- **Founded:** 2025. **Team size:** 2 to 9 people. **Founders:** four partners, the four engineers the site names. **Projects a year:** 5 to 15.
- **Hourly rate:** under $25 ("< $25" on Clutch and GoodFirms, "< $30" on TechBehemoths). **Smallest project:** undisclosed ("N/A" on Clutch).
- **Service split, where a profile asks:** five lines at 20% each, the closest each directory offers to IoT, AI (computer vision), mobile apps (iPhone and Android), engineering or product design (electrical and mechanical) and software (embedded).
- **Industry and clients, where a profile asks:** consumer products, 100%. Clients starting to scale, the smallest size band. No client is named.
- **Address, where a profile insists on one:** the institutional address the owner chose on 18 December 2026, with 2 to 5 people there. The site still prints no street address.
- **Tagline, where a profile asks for one:** For when it all has to work.
- **Website:** https://www.whitehatdesignstudio.com with that profile's tag.
- **Logo:** the square logo from the brand kit, as supplied. **Portfolio:** the published case studies, never a client of another agency, never the automated gun. Each item is its case study's summary, how it works, what it was built with and what it does not claim, word for word, linked to the case study with the profile's tag. Its pictures are the colour photographs the site shows (`src/assets/photos-colour/`), whole and padded on black to the directory's frame, never cropped. A field the case study does not answer (budget, duration, team size, client) stays empty.

## 5. Be found and checkable (weeks 1 to 4)

- **Google Business Profile, as a service-area business.** Claim the existing place ("WHITEHAT DESIGN STUDIO (PVT) Limited", filed as "Association / Organization") from the Google account that owns Search Console. Correct it before verifying: name "WhiteHat Design Studio"; primary category "Research and product development"; the real workspace as the address, hidden; service areas Islamabad and Rawalpindi and any city you really travel to; the phone; the website with `utm_source=google`; hours as truly kept. If Google asks for a video: one unbroken take of 30 seconds or more at the workspace (the street or sector marker, the door being unlocked, the benches, robots and boards, then the certificate of incorporation or a bill in the studio's name), no faces, no bank or ID numbers, nothing that shows the automated gun. After verifying: a few true extra categories, the services, the description, about ten real colour photographs, two or three short clips, a second owner after 7 days. Then put the Maps link in `profiles` once the schema has a key for it.
- **Reviews from the 1 to 3 direct clients.** Only clients who hired WhiteHat directly: never a client of TechXpert or another agency, staff, family, a supplier or a partner. Ask every one, not only the pleased ones; offer nothing; suggest no wording. Clutch first, then Google once the profile is verified. Then ask the same client in writing whether their words may be quoted on the site with name, role, company and country. Answer every review.
- **Free directory profiles, from section 4, then stop:** Clutch (also creates The Manifest), TechBehemoths (claim with contact@), GoodFirms, DesignRush, ensun, SuperbCompanies. Decline every paid tier and every sales call. A profile goes into `profiles` in `content/facts.yaml` only once it is live and says the same as the site. Clutch, TechBehemoths and GoodFirms were submitted on 18 December 2026 from the ahyan Google account, on their free plans, and each waits for the directory's own review before it is published. TechBehemoths holds four portfolio items: SKYLOCK, the quality inspection platform, HARP and Auto Vendi. Clutch makes a portfolio item only from a project with its client, start and end months and cost range, and drafts a client review from the same entry, so its portfolio waits for those facts from the owner. GoodFirms opens its portfolio after its review. ensun was claimed on 18 December 2026 with the same facts and the contact details the site prints, on the free listing with no ads. It holds four services in the site's own words, each linked to its practice page with the profile's tag and shown with a photograph the site shows: hardware, AI, software, and mobile and web applications. ensun reviews each service before its search shows it. The buyer regions set on it are Europe, North America and Asia, which holds the Gulf: it offers continents only. DesignRush will not pass its second step until three featured clients are named, so its draft was saved and left unsubmitted on 18 December 2026, by the owner's choice, until three clients who hired WhiteHat directly agree to be named. It shows no hourly rate (DesignRush hides a rate of 0) and "Inquire" for the smallest budget. SuperbCompanies was filled from section 4 and submitted on 18 December 2026, and its moderation takes 5 to 10 business days. It shows the hat on black as the logo, four photographs the site shows, "< $25" an hour, "Undisclosed" for the project cost, 1 to 9 people and the city of Islamabad with no street. It offers two levels of service, so the five lines are Software Development at 80% (AI, custom software, IoT and mobile apps, a quarter each) and Engineering Services at 20% (electrical and mechanical, half each). Its team and portfolio pages are left empty.
- **YouTube.** A channel named WhiteHat Design Studio with the log clips you clear, one per video, titled with what it shows and the studio's name, linked to its case study with a tag. SKYLOCK as tracking only.
- **LinkedIn, the founder's own profile.** Twice a week: one build or test note with a real clip or photograph, one lesson for buyers from a guide, the link in the first comment with its tag. All engineers list the company page as their employer. Defence work stays off the feed.
- **An hour each:** apply to NVIDIA Inception (say "programme member", nothing more); ask each direct client to credit the studio on their product page; ask the pages that already describe the work (NERC, ICRAI 2024, COMPECC) to link the studio; once the Business Profile is verified, import it into Bing Places; give the Facebook page a username; remove the Gumtree UK listing and correct the SignalHire one.

## 6. People

- **The outreach engine** is the export channel already running. Its readers search the studio's name, so the site's next releases are for them first. Any link it sends carries `utm_source=outreach&utm_medium=email&utm_campaign=` the batch. Keep the daily number small and the text plain.
- **Upwork: one engineer's own profile first.** A free agency cannot send proposals, buy Connects, add members or show in search (checked 16 December 2026). One engineer's profile, in their real name, with their own ID and a personal bank account in the same name. A narrow title from the published work (ROS 2 and navigation, STM32 and ESP32 firmware, board design), photographs and clips uploaded to Upwork, and two or three fixed-price Catalog offers, which need no Connects. Never link the site or any contact detail there. Proposals cost money: owner's yes first.
- **Referral asks:** one short personal message to every past client and partner.
- **Partners:** two or three PCB assemblers, the programme staff at NIC Islamabad or NSTP, two software houses with no hardware skills. A plain two-way referral.

## 7. Monthly review, 30 minutes

Search Console (28 days against the 28 before, by page and country, the AI report, indexing), Bing Webmaster Tools, Umami (visits by source, country and entry page, and the events), the lead log, and the assistant check in `docs/SEO.md`. Compare counts, never percentages. Check that `https://gateway.umami.is/api/send` still answers a GET with 405: Umami moved its endpoint once without notice. On 10 March 2027, twelve weeks in, stop the two weakest channels and put the hours into the strongest.
