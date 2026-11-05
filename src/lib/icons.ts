// The kit's 36 icons, read from WhiteHat-brand-kit/icons/wh-sprite.svg (copied
// to src/assets/brand). Each icon is inlined where it is used, so it inherits
// the text colour and costs no extra request.
import fs from 'node:fs';
import path from 'node:path';

const sprite = fs.readFileSync(path.resolve(process.cwd(), 'src/assets/brand/wh-sprite.svg'), 'utf8');
const symbols = new Map<string, string>();
for (const m of sprite.matchAll(/<symbol id="wh-([a-z-]+)"[^>]*>([\s\S]*?)<\/symbol>/g)) {
  symbols.set(m[1], m[2]);
}

export type IconName =
  | 'chip' | 'board' | 'robot-arm' | 'motor' | 'sensor' | 'production-line' | 'code' | 'phone-app'
  | 'dashboard' | 'cloud' | 'workflow' | 'vision' | 'model' | 'agent' | 'edge' | 'search' | 'megaphone'
  | 'content' | 'analytics' | 'design' | 'test-log' | 'handover' | 'person' | 'lock' | 'check' | 'close'
  | 'fault' | 'arrow-right' | 'arrow-up-right' | 'download' | 'mail' | 'phone' | 'location' | 'menu'
  | 'plus' | 'minus';

export function iconBody(name: IconName): string {
  const body = symbols.get(name);
  if (!body) throw new Error(`Unknown icon wh-${name}`);
  return body;
}
