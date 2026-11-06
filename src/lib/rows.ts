// Cards in rows, each at its photograph's own shape (owner, 6 Nov 2026: no
// photograph cut off). In a row the cards share one height, so a card is as
// wide as its photograph is at that height: a tall photograph makes a narrow
// card. Rows are packed here, at build time, so that each adds up to about the
// same width and fills the page without standing taller than the screen.
import type { Work } from './content';
import { photoColour } from './media';

/** A project without a photograph shows its diagram on a plate of this shape. */
const PLATE = 1.3;

/** Width over height of the card's picture. */
export function cardRatio(work: Work): number {
  const lead = work.data.photos[0];
  if (!lead) return PLATE;
  const img = photoColour(lead.id);
  return img.width / img.height;
}

/** The class that gives the card its shape (src/styles/ratios.css). */
export function ratioClass(r: number): string {
  return `ar-${Math.min(260, Math.max(40, Math.round(r * 100)))}`;
}

/**
 * Splits the list, in order, into rows of at most `most` cards whose shapes add
 * up as evenly as possible. A row's shapes add up to its width over its height,
 * so `target` is about how wide a row of photographs a laptop screen holds:
 * at 1536 by 730 (the owner's) about 3.2 times as wide as the photographs are tall.
 */
export function packRows<T>(items: T[], ratio: (t: T) => number, target = 3.2, most = 4): T[][] {
  const r = items.map(ratio);
  const n = r.length;
  if (n === 0) return [];
  const total = r.reduce((a, b) => a + b, 0);
  const count = Math.min(n, Math.max(Math.ceil(n / most), Math.round(total / target), 1));
  const mean = total / count;
  // The cheapest way to cut the first i cards into k rows.
  const cost: number[][] = Array.from({ length: n + 1 }, () => Array(count + 1).fill(Infinity));
  const cut: number[][] = Array.from({ length: n + 1 }, () => Array(count + 1).fill(0));
  cost[0][0] = 0;
  for (let i = 1; i <= n; i++) {
    for (let k = 1; k <= count; k++) {
      let sum = 0;
      for (let j = i - 1; j >= 0 && i - j <= most; j--) {
        sum += r[j];
        const c = cost[j][k - 1] + (sum - mean) ** 2;
        if (c < cost[i][k]) {
          cost[i][k] = c;
          cut[i][k] = j;
        }
      }
    }
  }
  const rows: T[][] = [];
  for (let i = n, k = count; k > 0; k--) {
    const j = cut[i][k];
    rows.unshift(items.slice(j, i));
    i = j;
  }
  return rows;
}
