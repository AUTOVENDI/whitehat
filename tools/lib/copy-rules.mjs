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
/** The UK entity and domain are off the site for now (owner, 6 Nov 2026). */
export const UK_ENTITY = /\bUK\b|United Kingdom|\.co\.uk|\+44\b|Companies House/;
