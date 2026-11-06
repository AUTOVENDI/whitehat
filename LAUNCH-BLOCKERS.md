# What launch needs

Everything is confirmed. Three things are left, and none of them is a question about the site.

| # | What | Who |
|---|---|---|
| 1 | **Create the mailbox `contact@whitehatdesignstudio.com`.** It is the only email address on the site. | You |
| 2 | **Send one test brief from your own browser.** Open the contact page, fill it in and press Send your brief. It should land on the thank-you page, and the email should reach the inbox you created the Web3Forms key with. The automated tests stand in for Web3Forms, and Cloudflare stops automated browsers from sending for real, so this one has to be a person. | You |
| 3 | **Choose a host and point the domain at it.** The site is static, so any host works, and Netlify, Vercel and Cloudflare Pages are already set up in the repo. Deploying and changing DNS wait for your go-ahead. Make `whitehatdesignstudio.com` redirect permanently to `www.whitehatdesignstudio.com`. | You, then Claude |

## Not needed for launch

Each of these simply appears on the site once it is added to `content/facts.yaml`. Until then the row or section does not show.

- The office's city, address, hours
- The registered company name and number, if there is one
- For procurement teams: NTN, e-PADS, PEC, insurance, certifications, working hours
- Engineers' names and roles
- Customer quotes
- Growth results
- Year, measured result and what was tested, for 7 projects
- Dates and conditions for 8 clips in the log
- What HARP stands for (the two old sites disagree)
- What runs on HARP's Raspberry Pi 5, and what on its laptop
- What computer runs SKYLOCK, what its STM32 does, and whether its MT11 gimbal is your own
- Whether Auto Vendi is a client or the robot's name
- The quality platform client's name and sector
- Who built the tree-planting robot
- The two ICRAI 2024 papers: titles, authors, links
- The law that governs the website terms
- Captions for the clips, so their sound can come back
- New photographs from the brand book's shot list
- Clutch and GitHub profile links
