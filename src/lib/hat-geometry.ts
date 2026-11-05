// Geometry of the hat, in the units of the kit's mark (viewBox 0 0 308.47 192.13).
// Measured from WhiteHat-brand-kit/logo/svg/whitehat-mark-on-black.svg.
// Shared by the server (layout) and the browser (trace routing).

export const HAT_VIEWBOX = { width: 308.47, height: 192.13 } as const;

/** The tips of the hat's four speed lines, top to bottom. Each input trace
 *  ends on one: A on the first, D on the last. */
export const SPEED_LINE_TIPS: readonly [number, number][] = [
  [183.97, 104.87],
  [186.67, 114.17],
  [185.37, 123.27],
  [192.97, 131.57],
];

/** Where the traces enter the slot between the visor and the brim (y), and
 *  where they turn up at 45 degrees towards their tips (x). The slot is open
 *  to the left between y 114 and y 136. */
export const SLOT_ENTRY_Y = [116.6, 121.6, 126.6, 131.57] as const;
export const SLOT_JOG_X = 100;

/** The top of the crown, where the output trace leaves the hat. */
export const CROWN_TOP: [number, number] = [178, 0.6];

/** The big hat on a panel: share of its own width past the right edge
 *  (brand book: the brim runs off the right edge). */
export const HAT_OVERHANG = 0.085;
