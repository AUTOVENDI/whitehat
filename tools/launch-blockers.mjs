// node tools/launch-blockers.mjs
// Writes LAUNCH-BLOCKERS.md from reports/launch.json (run npm run check:launch
// first). Short on purpose: what launch needs, then what would add to the site.
import fs from 'node:fs';
import { parse } from 'yaml';

const { needed, detail } = JSON.parse(fs.readFileSync('reports/launch.json', 'utf8'));
const facts = parse(fs.readFileSync('content/facts.yaml', 'utf8'));
const { email } = facts.offices[0];

const missing = needed.length
  ? `\n## Missing from the facts file\n\n${needed.map((n) => `- ${n}`).join('\n')}\n`
  : '';

const md = `# What launch needs

Everything is confirmed. Three things are left, and none of them is a question about the site.
${missing}
| # | What | Who |
|---|---|---|
| 1 | **Create the mailbox \`${email}\`.** It is the only email address on the site. | You |
| 2 | **Send one test brief from your own browser.** Open the contact page, fill it in and press Send your brief. It should land on the thank-you page, and the email should reach the inbox you created the Web3Forms key with. The automated tests stand in for Web3Forms, and Cloudflare stops automated browsers from sending for real, so this one has to be a person. | You |
| 3 | **Choose a host and point the domain at it.** The site is static, so any host works, and Netlify, Vercel and Cloudflare Pages are already set up in the repo. Deploying and changing DNS wait for your go-ahead. Make \`whitehatdesignstudio.com\` redirect permanently to \`www.whitehatdesignstudio.com\`. | You, then Claude |

## Not needed for launch

Each of these simply appears on the site once it is added to \`content/facts.yaml\`. Until then the row or section does not show.

${detail.map((d) => `- ${d.what}`).join('\n')}
`;

fs.writeFileSync('LAUNCH-BLOCKERS.md', md);
console.log(`wrote LAUNCH-BLOCKERS.md: ${needed.length} missing, ${detail.length} optional`);
