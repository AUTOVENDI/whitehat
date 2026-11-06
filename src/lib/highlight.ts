// A small syntax highlighter, run at build time for the workbench. Black and
// white only: words differ by brightness, the brand adds no tech colours, and
// lime is kept for the line that is running. One pass over the raw text, so no
// rule can touch another rule's output.
export type Lang = 'c' | 'tsx' | 'python' | 'yaml' | 'sql' | 'markdown';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const span = (cls: string, text: string) => `<span class="tk-${cls}">${esc(text)}</span>`;

const KEYWORDS: Record<Lang, string> = {
  c: 'static|float|void|return|define',
  tsx: 'export|function|const|return|string',
  python: 'import|as|class|def|return|self',
  yaml: '',
  sql: 'SELECT|FROM|WHERE|GROUP|BY|ORDER|AS|DESC|FILTER|interval',
  markdown: '',
};

const COMMENT: Record<Lang, RegExp | null> = {
  c: /\/\/.*$/,
  tsx: /\/\/.*$/,
  python: /#.*$|""".*"""/,
  yaml: /#.*$/,
  sql: /--.*$/,
  markdown: /^#.*$/,
};

function tokenRule(lang: Lang) {
  const parts = [
    `('[^']*'|"[^"]*"|\`[^\`]*\`)`, // strings
    String.raw`\b(\d+(?:\.\d+)?f?)\b`, // numbers
    KEYWORDS[lang] ? String.raw`\b(${KEYWORDS[lang]})\b` : '(?!)()', // keywords
    String.raw`\b([A-Za-z_][A-Za-z0-9_]*)(?=\()`, // calls
  ];
  return new RegExp(parts.join('|'), 'g');
}

export function highlightLine(raw: string, lang: Lang): string {
  const cm = COMMENT[lang]?.exec(raw);
  const code = cm ? raw.slice(0, cm.index) : raw;
  let out = '';
  let rest = code;
  // A YAML key is a keyword only at the start of a line.
  const key = lang === 'yaml' ? /^(\s*-?\s*)([a-z_]+)(:)/.exec(code) : null;
  if (key) {
    out = `${esc(key[1])}${span('k', key[2])}:`;
    rest = code.slice(key[0].length);
  }
  let last = 0;
  if (lang !== 'markdown') {
    for (const m of rest.matchAll(tokenRule(lang))) {
      out += esc(rest.slice(last, m.index));
      const [whole, str, num, word, call] = m;
      out += str ? span('s', str) : num ? span('n', num) : word ? span('k', word) : call ? span('f', call) : esc(whole);
      last = m.index + whole.length;
    }
  }
  out += esc(rest.slice(last));
  if (cm) out += span('c', raw.slice(cm.index));
  return out;
}
