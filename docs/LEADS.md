# Inbound leads: the steps outside the code

The plan of 16 December 2026, after the outside report card of 11 December and a read of Search Console. The owner's answers that shape it, and what the site itself does, are in the first section of `docs/DECISIONS.md`. This file is the checklist for everything the site cannot do by itself, and the words to paste into every profile. Nothing here costs money. Three things that do (Upwork proposals, Vercel Pro, PSEB) wait for the owner's yes.

## 1. Switch counting on (Umami, about 15 minutes)

Steps 1 to 3 were done on 16 December 2026: a Hobby account in the EU region, the website added, its ID and region in the facts file.

1. Make a free Umami Cloud account (Hobby plan). Choose the **EU** data region at sign-up: it cannot be changed later.
2. Add the website `www.whitehatdesignstudio.com`. Copy its Website ID (Settings, Websites, the site).
3. In `content/facts.yaml`, put the ID in `analytics.umamiWebsiteId` and `the European Union` in `analytics.region`, then build and deploy. The privacy notice switches to the counting text by itself.
4. The same day, prove Umami sees the visitor and not Vercel. From one computer, run each line twice with the real ID, keeping the same browser name. Umami counts them as the event "Proxy test", not as page views:

   ```
   curl -4 -sS -X POST https://gateway.umami.is/api/send -H "Content-Type: application/json" -A "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36" -d "{\"type\":\"event\",\"payload\":{\"website\":\"ID\",\"hostname\":\"www.whitehatdesignstudio.com\",\"url\":\"/proxy-test/direct\",\"name\":\"Proxy test\",\"title\":\"Proxy test\",\"language\":\"en-GB\",\"screen\":\"1536x864\"}}"
   curl -4 -sS -X POST https://www.whitehatdesignstudio.com/u/send.json -H "Content-Type: application/json" -A "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36" -d "{\"type\":\"event\",\"payload\":{\"website\":\"ID\",\"hostname\":\"www.whitehatdesignstudio.com\",\"url\":\"/proxy-test/proxy\",\"name\":\"Proxy test\",\"title\":\"Proxy test\",\"language\":\"en-GB\",\"screen\":\"1536x864\"}}"
   ```

   Pass: both answer with the same `sessionId`, and a page opened in a browser shows in Umami's live view with Pakistan as the country. Fail: different IDs, or another country. Then change `ENDPOINT` in `src/scripts/track.ts` to `https://gateway.umami.is/api/send` and add that origin to `connect-src` in `tools/postbuild-headers.mjs` (record it in `docs/DECISIONS.md`).
5. Hobby keeps six months and has no second login. Write the numbers down in the monthly review.

## 2. Never lose an enquiry (this week)

- **Briefs to contact@.** Done on 16 December 2026. A free Web3Forms key delivers to one address, the one that verified it, so the account's form "WhiteHat Design Studio website (contact@)" was made for contact@whitehatdesignstudio.com, and its key is in `content/facts.yaml`. It keeps submissions 30 days, as the privacy notice says. contact@ is an alias of the ahyan@ mailbox at Hostinger. The form "WhiteHat" of 6 November is left alone: it still delivers to the Gmail inbox and is the way back (swap its key into the facts file and deploy). It keeps submissions up to three years; shortening that deletes its older submissions for good, so only the owner decides it. The Hostinger email plan renews on 28 December 2026: keep auto-renewal on, or every brief bounces.
- **The outreach engine shares the mailbox.** Give it one rule first: mail from web3forms.com, and anything written to contact@, is for a person, is never answered automatically, and goes to `engine-needs-owner`. Never send outreach from contact@.
- **Copies.** Forward contact@ to each partner's inbox. Web3Forms writes from notify+(a code)@web3forms.com, so match the domain: in each Gmail, the filter "from web3forms.com: never send to Spam". In Hostinger webmail, add nothing to Settings, Allow list: that list is exclusive and would turn away every other sender. If a brief ever lands in Junk there, mark it "Not spam".
- **Reply from contact@**, never a personal address.
- **One real test**, by a person, from a long-used address (never a disposable one), in a normal browser on the live site, then from a phone on mobile data, a few minutes apart. Check five places: the thank-you page, the Web3Forms dashboard, the contact@ inbox and Junk, each forward, and that the reply reaches the tester's inbox and not their spam.
- **WhatsApp Business** on the studio number: name exactly "WhiteHat Design Studio", the description below, hours, email and website; a greeting that asks what has to work; an away message with the hours; quick replies (the NDA, what to send, the capability statement, the reply to students); labels new, replied, call held, proposal, won, lost; a second engineer's phone linked. Back up the chats first.
- **Weekly, 5 minutes:** compare the Web3Forms dashboard with the lead log. The free plan lists only the last 30 days.

### The lead log

One Google Sheet, one row per enquiry from any channel, filled the day it arrives, owned by one named person. Rows are kept 730 calendar days, as the privacy notice says. Columns: date, who, company, country, channel (form, WhatsApp, phone, email, outreach, LinkedIn, Upwork, referral, profile), how they found us in their words, Sent from, Previous page, Campaign, practice, stage, first reply at, proposal value, won value, closed, reason lost, notes. A supplier's own sales pitch is not an enquiry: no row.

### The first reply

Inside the promised time ("An engineer replies within 2 calendar days"), from a named engineer:

> Thank you for your brief. I am [name], [role] at WhiteHat Design Studio, and I will look after it.
>
> Two questions so we can say how we would do it: [question about what has to work], [question about where it will run or how many].
>
> Could we talk for 30 minutes? I can do [time 1] or [time 2], your time. If you would rather send drawings, code or data first, we sign your NDA before you do; if you do not have one, we send ours.

## 3. Tags on every link you post

The site reads these and the brief carries them. `utm_source` is the place: linkedin, instagram, facebook, youtube, google (the Business Profile), clutch, techbehemoths, goodfirms, outreach, email-signature, whatsapp-status. `utm_medium` is social, profile, email or referral. `utm_campaign` is the post, the batch or the month. Lower case, hyphens, never a person's name. Example: `https://www.whitehatdesignstudio.com/?utm_source=clutch&utm_medium=profile`.

Nothing on Upwork links to the site: its terms count a website that shows an email address or a WhatsApp number as contact details, and suspend accounts for it.

## 4. The words for every profile

Paste these exactly. A profile that says something different from the site confuses the assistants that read both. Fields that need a fact the site does not have yet (founding year, team size band, smallest project, rate band) stay empty or say "undisclosed" until the owner gives them.

- **Name:** WhiteHat Design Studio
- **One line:** Engineering design studio for hardware, software, AI and growth, based in Islamabad, Pakistan.
- **Short description:** WhiteHat Design Studio is an engineering design studio based in Islamabad, Pakistan. We design and build hardware, software and AI systems and take them to market with digital marketing, so one accountable team owns the result from circuit board to customer.
- **Longer description:** WhiteHat Design Studio is an engineering design studio based in Islamabad, Pakistan. We design and build hardware, software and AI systems and take them to market with digital marketing, so one accountable team owns the result from circuit board to customer. Our work includes a drone detection and tracking system, robots, factory software, AI systems and phone apps in the App Store and Google Play. We sign your NDA before you send drawings, code or data, and an engineer replies within 2 calendar days. See the work running at whitehatdesignstudio.com.
- **Services:** Hardware; Software; Mobile and web applications; AI; AI automations; Growth.
- **What it is not:** not a cybersecurity firm, a training provider, a graphic design agency or a games studio.
- **Phone and WhatsApp:** +92 311 2721007. **Email:** contact@whitehatdesignstudio.com
- **Website:** https://www.whitehatdesignstudio.com with that profile's tag.
- **Logo:** the square logo from the brand kit, as supplied. **Portfolio:** the published case studies, never a client of another agency, never the automated gun.

## 5. Be found and checkable (weeks 1 to 4)

- **Google Business Profile, as a service-area business.** Claim the existing place ("WHITEHAT DESIGN STUDIO (PVT) Limited", filed as "Association / Organization") from the Google account that owns Search Console. Correct it before verifying: name "WhiteHat Design Studio"; primary category "Research and product development"; the real workspace as the address, hidden; service areas Islamabad and Rawalpindi and any city you really travel to; the phone; the website with `utm_source=google`; hours as truly kept. If Google asks for a video: one unbroken take of 30 seconds or more at the workspace (the street or sector marker, the door being unlocked, the benches, robots and boards, then the certificate of incorporation or a bill in the studio's name), no faces, no bank or ID numbers, nothing that shows the automated gun. After verifying: a few true extra categories, the services, the description, about ten real colour photographs, two or three short clips, a second owner after 7 days. Then put the Maps link in `profiles` once the schema has a key for it.
- **Reviews from the 1 to 3 direct clients.** Only clients who hired WhiteHat directly: never a client of TechXpert or another agency, staff, family, a supplier or a partner. Ask every one, not only the pleased ones; offer nothing; suggest no wording. Clutch first, then Google once the profile is verified. Then ask the same client in writing whether their words may be quoted on the site with name, role, company and country. Answer every review.
- **Free directory profiles, from section 4, then stop:** Clutch (also creates The Manifest), TechBehemoths (claim with contact@), GoodFirms, DesignRush, ensun, SuperbCompanies. Decline every paid tier and every sales call. A profile goes into `profiles` in `content/facts.yaml` only once it is live and says the same as the site.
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
