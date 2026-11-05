// The hat path, read from the kit's own file at build time, so the big hat is
// always the supplied drawing and never a copy that can drift.
import fs from 'node:fs';
import path from 'node:path';

const file = path.resolve(process.cwd(), 'src/assets/brand/whitehat-mark-on-black.svg');
const match = fs.readFileSync(file, 'utf8').match(/<path[^>]* d="([^"]+)"/);
if (!match) throw new Error('Could not read the hat path from whitehat-mark-on-black.svg');
export const HAT_PATH = match[1];
