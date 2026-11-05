// node tools/qa-tables.mjs
// Prints the QA report's data tables (markdown) from reports/*.json.
import fs from 'node:fs';
const read = (f) => JSON.parse(fs.readFileSync(`reports/${f}`, 'utf8'));
const lime = read('lime.json');
const lh = read('lighthouse.json');
const pages = [...new Set(lime.map((r) => r.page))];
let md = '| Page | 1440 px | 390 px |\n|---|---|---|\n';
for (const p of pages) {
  const a = lime.find((r) => r.page === p && r.width === 1440);
  const b = lime.find((r) => r.page === p && r.width === 390);
  md += `| \`${p}\`${p === '/style-guide/' ? ' (catalogue, not gated)' : ''} | ${a.share.toFixed(2)}% | ${b.share.toFixed(2)}% |\n`;
}
md += '\n| Page | Device | Performance | Accessibility | Best practices | SEO | LCP | TBT | CLS |\n|---|---|---|---|---|---|---|---|---|\n';
for (const r of lh) md += `| \`${r.path}\` | ${r.form} | ${r.scores.performance} | ${r.scores.accessibility} | ${r.scores['best-practices']} | ${r.scores.seo} | ${r.metrics.lcp} | ${r.metrics.tbt} | ${r.metrics.cls} |\n`;
console.log(md);
