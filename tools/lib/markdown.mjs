// Turns a built page into Markdown: the words of its <main>, without the
// controls. Written from the finished HTML rather than from the content files,
// so a Markdown page can never say anything the page itself does not.
//
// Left out: scripts, drawings, buttons and forms, navigation, anything hidden
// from screen readers, and anything marked data-md-skip (the gate, the scenes
// and the workbench, which only make sense on screen).
import { parse, ELEMENT_NODE, TEXT_NODE } from 'ultrahtml';

const SKIP = new Set(['script', 'style', 'noscript', 'svg', 'button', 'form', 'input', 'select', 'textarea', 'canvas', 'template', 'nav', 'iframe', 'kbd', 'source', 'head', 'hr', 'dialog']);
const HEADINGS = { h1: 1, h2: 2, h3: 3, h4: 4, h5: 5, h6: 6 };
const BLOCK = new Set(['address', 'article', 'aside', 'blockquote', 'details', 'div', 'dl', 'fieldset', 'figure', 'figcaption', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'header', 'footer', 'legend', 'li', 'main', 'ol', 'p', 'pre', 'section', 'summary', 'table', 'ul']);

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', '#39': "'", '#x27': "'" };
const decode = (s) => s.replace(/&(#\d+|#x[\da-f]+|[a-z]+);/gi, (m, e) => {
  if (ENTITIES[e.toLowerCase()]) return ENTITIES[e.toLowerCase()];
  const code = e.startsWith('#x') || e.startsWith('#X') ? parseInt(e.slice(2), 16) : e.startsWith('#') ? Number(e.slice(1)) : NaN;
  return Number.isNaN(code) ? m : String.fromCodePoint(code);
});

const isEl = (n) => n.type === ELEMENT_NODE;
const isText = (n) => n.type === TEXT_NODE;
const hidden = (el) => {
  const a = el.attributes || {};
  return SKIP.has(el.name) || a['aria-hidden'] === 'true' || 'hidden' in a || 'data-md-skip' in a;
};
const hasBlock = (el) => (el.children || []).some((c) => isEl(c) && !hidden(c) && (BLOCK.has(c.name) || hasBlock(c)));
const hasHeading = (el) => (el.children || []).some((c) => isEl(c) && !hidden(c) && (c.name in HEADINGS || hasHeading(c)));

export function pageToMarkdown(html, { site }) {
  const url = (href) => {
    if (!href) return null;
    if (href.startsWith('#')) return null;
    if (/^(mailto|tel):/.test(href)) return href;
    return new URL(decode(href), `${site}/`).href;
  };

  function inline(nodes, ctx = {}) {
    let out = '';
    for (const n of nodes || []) {
      if (isText(n)) out += decode(n.value).replace(/\s+/g, ' ');
      else if (isEl(n) && !hidden(n)) {
        const piece = inlineEl(n, ctx);
        // Two links side by side in the markup still need a space between them,
        // and so does a link set straight against its description (a list of
        // work or pages, where the layout puts them on separate lines).
        const links = /[\])]$/.test(out) && /^[[!]/.test(piece);
        const described = /\]\([^)\s]*\)$/.test(out) && /^[\p{L}\p{N}]/u.test(piece);
        if (piece && (links || described)) out += ' ';
        out += piece;
      }
    }
    return out;
  }
  function inlineEl(el, ctx) {
    const inner = () => inline(el.children, ctx);
    switch (el.name) {
      case 'br':
        return ' ';
      case 'strong':
      case 'b': {
        const t = inner().trim();
        return t ? `**${t}**` : '';
      }
      case 'em':
      case 'i': {
        const t = inner().trim();
        return t ? `*${t}*` : '';
      }
      case 'code':
        return `\`${inner()}\``;
      case 'a': {
        const t = inner().trim();
        const href = url(el.attributes.href);
        return href && t ? `[${t}](${href})` : t;
      }
      case 'img': {
        if (ctx.noImages) return '';
        const alt = decode(el.attributes.alt || '').trim();
        const src = url(el.attributes.src);
        return alt && src ? `![${alt}](${src})` : '';
      }
      default:
        return inner();
    }
  }

  const blocks = (nodes, ctx) => {
    const out = [];
    let run = [];
    const flush = () => {
      const t = inline(run, ctx).trim();
      if (t) out.push(t);
      run = [];
    };
    for (const n of nodes || []) {
      if (isText(n)) run.push(n);
      else if (isEl(n) && !hidden(n)) {
        if (BLOCK.has(n.name) || n.name === 'video' || n.name === 'picture' || (n.name === 'a' && hasBlock(n)) || (n.name === 'span' && hasBlock(n))) {
          flush();
          const b = block(n, ctx);
          if (b) out.push(b);
        } else run.push(n);
      }
    }
    flush();
    return out;
  };

  function list(el, ctx, ordered) {
    const items = (el.children || []).filter((c) => isEl(c) && c.name === 'li' && !hidden(c));
    // Items that hold a heading become sections, with a blank line between them.
    const sections = items.some((li) => hasHeading(li));
    return items
      .map((li, i) => {
        if (hasHeading(li)) return blocks(li.children, ctx).join('\n\n');
        const parts = blocks(li.children, ctx);
        const text = parts.join(parts.some((p) => /^(- |\d+\. )/.test(p)) ? '\n' : ' ');
        return `${ordered ? `${i + 1}.` : '-'} ${text.replace(/\n/g, '\n  ')}`;
      })
      .filter((s) => s.trim() && s.trim() !== '-')
      .join(sections ? '\n\n' : '\n');
  }
  function definitions(el, ctx) {
    const lines = [];
    let term = '';
    for (const c of el.children || []) {
      if (!isEl(c) || hidden(c)) continue;
      if (c.name === 'dt') term = inline(c.children, ctx).trim();
      if (c.name === 'dd') lines.push(`- **${term}:** ${inline(c.children, ctx).trim()}`);
    }
    return lines.join('\n');
  }
  function table(el, ctx) {
    const rows = [];
    const collect = (node) => {
      for (const c of node.children || []) {
        if (!isEl(c)) continue;
        if (c.name === 'tr') rows.push(c);
        else if (['thead', 'tbody', 'tfoot'].includes(c.name)) collect(c);
      }
    };
    collect(el);
    const cells = rows.map((r) => (r.children || []).filter((c) => isEl(c) && ['th', 'td'].includes(c.name)).map((c) => inline(c.children, ctx).trim().replace(/\|/g, '\\|')));
    if (!cells.length) return '';
    const width = Math.max(...cells.map((r) => r.length));
    const line = (r) => `| ${Array.from({ length: width }, (_, i) => r[i] ?? '').join(' | ')} |`;
    return [line(cells[0]), `| ${Array(width).fill('---').join(' | ')} |`, ...cells.slice(1).map(line)].join('\n');
  }

  function block(el, ctx = {}) {
    if (el.name in HEADINGS) {
      const t = inline(el.children, { ...ctx, noImages: true }).trim();
      return t ? `${'#'.repeat(HEADINGS[el.name])} ${t}` : '';
    }
    switch (el.name) {
      case 'p':
      case 'address':
      case 'figcaption': {
        return inline(el.children, ctx).trim();
      }
      case 'ul':
        return list(el, ctx, false);
      case 'ol':
        return list(el, ctx, true);
      case 'dl':
        return definitions(el, ctx);
      case 'table':
        return table(el, ctx);
      case 'pre':
        return `\`\`\`\n${decode(textContent(el)).trim()}\n\`\`\``;
      case 'blockquote':
        return blocks(el.children, ctx).join('\n\n').split('\n').map((l) => `> ${l}`).join('\n');
      case 'summary':
        return `### ${inline(el.children, ctx).trim()}`;
      case 'legend':
        return `## ${inline(el.children, ctx).trim()}`;
      case 'picture':
        return inline(el.children, ctx).trim();
      case 'video': {
        const src = (el.children || []).find((c) => isEl(c) && c.name === 'source')?.attributes.src;
        const label = decode(el.attributes['aria-label'] || 'Video').trim();
        return src ? `[${label}](${url(src)})` : '';
      }
      case 'a': {
        const href = url(el.attributes.href);
        const parts = blocks(el.children, { ...ctx, noImages: true });
        let linked = false;
        const done = parts.map((p) => {
          const m = !linked && href && p.match(/^(#+) (.*)$/);
          if (!m) return p;
          linked = true;
          return `${m[1]} [${m[2]}](${href})`;
        });
        if (href && !linked && done.length) done[0] = `[${done[0]}](${href})`;
        return done.join('\n\n');
      }
      default:
        return blocks(el.children, ctx).join('\n\n');
    }
  }
  const textContent = (el) => (el.children || []).map((c) => (isText(c) ? c.value : isEl(c) ? textContent(c) : '')).join('');

  const root = parse(html);
  let main = null;
  const find = (n) => {
    if (main) return;
    if (isEl(n) && n.name === 'main') main = n;
    else (n.children || []).forEach(find);
  };
  find(root);
  if (!main) throw new Error('No <main> in the page');
  return blocks(main.children, {})
    .join('\n\n')
    .replace(/[ \t]+$/gm, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}
