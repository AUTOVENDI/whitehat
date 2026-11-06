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

Everything is confirmed. The mailbox \`${email}\` exists and the site deploys to Vercel from github.com/AUTOVENDI/whitehat, both done by the owner on 6 November 2026. One thing is left.
${missing}
| # | What | Who |
|---|---|---|
| 1 | **Send one test brief from your own browser.** Open the contact page, fill it in and press Send your brief. It should land on the thank-you page, and the email should reach the inbox you created the Web3Forms key with. The automated tests stand in for Web3Forms, and Cloudflare stops automated browsers from sending for real, so this one has to be a person. | You |

## Not needed for launch

Each of these simply appears on the site once it is added to \`content/facts.yaml\`. Until then the row or section does not show.

${detail.map((d) => `- ${d.what}`).join('\n')}
`;

fs.writeFileSync('LAUNCH-BLOCKERS.md', md);
console.log(`wrote LAUNCH-BLOCKERS.md: ${needed.length} missing, ${detail.length} optional`);
