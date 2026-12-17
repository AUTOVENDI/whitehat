// The words and spellings the brand rules out. Shared by the copy lint, which
// reads pages as a browser renders them, and the search gate, which reads the
// files only machines fetch: llms.txt, the Markdown pages and the feed.
export const BANNED = [
  'cutting-edge', 'cutting edge', 'innovative', 'innovation', 'next-gen', 'next generation', 'revolutionary', 'revolutionise',
  'seamless', 'seamlessly', 'world-class', 'world class', 'leading', 'industry-leading', 'synergy', 'synergies', 'unlock',
  'unlocks', 'unlocked', 'unlocking', 'empower', 'empowers', 'empowering', 'transform', 'transforms', 'transformation',
  'transformative', 'zero downtime', 'flawless', 'flawlessly', 'solution', 'solutions',
  // Weapons language (brand book, Voice)
  'target', 'targeting', 'kill', 'lethal', 'tactical', 'battle-tested', 'mission-critical',
];

/** Every banned word in a text, each with a little of what surrounds it. */
export function findBanned(text) {
  const hits = [];
  for (const w of BANNED) {
    const re = new RegExp(`(^|[^a-z-])${w.replace(/[-]/g, '[- ]?')}(?![a-z])`, 'i');
    const m = text.match(re);
    if (m) hits.push({ word: w, context: text.slice(Math.max(0, m.index - 30), m.index + 40).replace(/\s+/g, ' ') });
  }
  return hits;
}

export const WRONG_NAME = /White Hat|Whitehat|\bWHDS\b|\bWH\b/;
export const DASH = /[—–]/;
/**
 * The UK entity and domain are off the site for now (owner, 6 Nov 2026). The
 * UK may be named as a market (owner, 16 Dec 2026), never as the studio's
 * entity, office, address, domain or phone. So this fails the old company's
 * marks and any phrase that places the studio in the UK, and lets "buyers in
 * the UK" or "UK time" through. A net, not a proof: read what it lets pass.
 */
const UK_PLACE = String.raw`(?:the\s+)?(?:UK|U\.K\.|United\s+Kingdom|Great\s+Britain|Britain|England|Scotland|Wales|Northern\s+Ireland|London|Hayes)`;
export const UK_ENTITY = new RegExp(
  [
    String.raw`\.co\.uk\b`,
    String.raw`\+\s?44\b`,
    String.raw`Companies\s+House`,
    // The old company, by name and number (content/facts.yaml before 6 Nov 2026).
    String.raw`\bWhiteHat\s+Design\s+(?:Limited|Ltd)\b`,
    String.raw`\b17358494\b`,
    String.raw`\bEngland\s+and\s+Wales\b`,
    // The UK as the studio's own: "UK office", "British subsidiary", "UK-registered".
    String.raw`\b(?:UK|British|English|London)[\s-]+(?:entity|entities|company|companies|office|offices|address|branch|subsidiary|arm|studio|team|phone|number|registration|registered|incorporated|ltd|limited|llp)\b`,
    // "Based in London", "our office in the UK", "registered in England".
    String.raw`\b(?:office|offices|based|registered|incorporated|headquartered|head\s+office|address|branch|studio|entity|located|presence)\s+(?:in|at)\s+${UK_PLACE}\b`,
    String.raw`\bour\s+(?:UK|British|English|London)\b`,
  ].join('|'),
  'i',
);
