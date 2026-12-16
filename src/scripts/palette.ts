// The command palette. Loads what it searches the first time it opens, ranks
// by where the words match, and shows what will happen before it happens. The
// actions are real: they do the same as the buttons on the page.
import { setMotion, toggleMode } from './theme';
import { track } from './track';

interface Item {
  group: string;
  title: string;
  text: string;
  href?: string;
  keys?: string;
  run?: () => void;
}

const dialog = document.querySelector<HTMLDialogElement>('[data-palette]')!;
const input = dialog.querySelector<HTMLInputElement>('[data-pal-input]')!;
const list = dialog.querySelector<HTMLElement>('[data-pal-list]')!;
const side = dialog.querySelector<HTMLElement>('[data-pal-side]')!;
const root = document.documentElement;
const wa = dialog.dataset.wa!;

let items: Item[] = [];
let shown: Item[] = [];
let at = 0;

const actions = (): Item[] => [
  { group: 'Actions', title: 'Talk to an engineer', text: 'Send your brief. One sentence is enough.', href: '/contact/', keys: 'contact email brief quote' },
  { group: 'Actions', title: 'WhatsApp an engineer', text: 'Opens a chat with the first line typed.', keys: 'chat message phone call', run: () => { track('WhatsApp', { place: 'search' }); window.open(whatsappUrl('I would like to talk to an engineer about my project.'), '_blank', 'noopener'); } },
  { group: 'Actions', title: root.dataset.mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode', text: 'The same page, the other way round.', keys: 'theme dark light night day invert', run: () => toggleMode() },
  { group: 'Actions', title: root.dataset.motion === 'off' ? 'Play all motion' : 'Pause all motion', text: 'Stops everything that plays by itself.', keys: 'animation reduce stop', run: () => setMotion(root.dataset.motion === 'off') },
];

const whatsappUrl = (text: string) => `https://wa.me/${wa}?text=${encodeURIComponent(`Hello WhiteHat Design Studio. ${text}`)}`;

function score(item: Item, words: string[]) {
  const title = item.title.toLowerCase();
  const text = item.text.toLowerCase();
  const keys = (item.keys || '').toLowerCase();
  let total = 0;
  for (const w of words) {
    if (title.startsWith(w)) total += 12;
    else if (new RegExp(`\\b${w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`).test(title)) total += 8;
    else if (title.includes(w)) total += 6;
    else if (keys.includes(w)) total += 3;
    else if (text.includes(w)) total += 2;
    else return 0;
  }
  return total;
}

function select(i: number) {
  at = i;
  const opts = list.querySelectorAll<HTMLElement>('[role="option"]');
  opts.forEach((o, n) => o.setAttribute('aria-selected', String(n === i)));
  const on = opts[i];
  if (on) {
    input.setAttribute('aria-activedescendant', on.id);
    on.scrollIntoView({ block: 'nearest' });
  } else input.removeAttribute('aria-activedescendant');
  const item = shown[i];
  if (item) {
    const kind = Object.assign(document.createElement('p'), { className: 'pal__sidekind', textContent: item.group });
    const title = Object.assign(document.createElement('p'), { className: 'pal__sidetitle', textContent: item.title });
    const text = Object.assign(document.createElement('p'), { className: 'pal__sidetext', textContent: item.text });
    side.replaceChildren(kind, title, text);
  }
}

function render() {
  const q = input.value.trim().toLowerCase();
  const pool = [...actions(), ...items];
  if (q) {
    const words = q.split(/\s+/);
    shown = pool
      .map((item) => ({ item, s: score(item, words) }))
      .filter((r) => r.s > 0)
      .sort((a, b) => b.s - a.s)
      .slice(0, 12)
      .map((r) => r.item);
    shown.push({ group: 'Not what you need', title: `Ask an engineer: ${input.value.trim()}`, text: 'Opens WhatsApp with your question typed.', run: () => { track('WhatsApp', { place: 'search' }); window.open(whatsappUrl(input.value.trim()), '_blank', 'noopener'); } });
  } else {
    shown = pool.filter((i) => i.group === 'Actions' || i.group === 'Services');
  }
  const out: HTMLElement[] = [];
  let last = '';
  // Results keep their groups, in the order they first appear.
  const groups = [...new Set(shown.map((i) => i.group))];
  const ordered: Item[] = [];
  for (const g of groups) {
    const rows = shown.filter((i) => i.group === g);
    for (const item of rows) {
      if (g !== last) {
        last = g;
        out.push(Object.assign(document.createElement('li'), { className: 'pal__group', role: 'presentation', textContent: g }));
      }
      const n = ordered.length;
      ordered.push(item);
      const li = document.createElement('li');
      li.id = `pal-opt-${n}`;
      li.className = 'pal__opt';
      li.setAttribute('role', 'option');
      const b = document.createElement('b');
      b.textContent = item.title;
      const s = document.createElement('span');
      s.textContent = item.text;
      li.append(b, s);
      li.addEventListener('pointermove', () => n !== at && select(n));
      li.addEventListener('click', () => choose(n));
      out.push(li);
    }
  }
  shown = ordered;
  list.replaceChildren(...out);
  select(0);
}

function choose(i: number) {
  const item = shown[i];
  if (!item) return;
  // That search was used, never what was typed.
  track('Search used');
  dialog.close();
  if (item.run) item.run();
  else if (item.href) location.assign(item.href);
}

input.addEventListener('input', render);
input.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    e.preventDefault();
    const d = e.key === 'ArrowDown' ? 1 : -1;
    select((at + d + shown.length) % shown.length);
  }
  if (e.key === 'Enter') {
    e.preventDefault();
    choose(at);
  }
});
dialog.querySelector('[data-pal-close]')!.addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (e) => {
  if (e.target === dialog) dialog.close();
});

let loaded = false;
export async function open() {
  if (!dialog.open) dialog.showModal();
  input.value = '';
  input.focus();
  render();
  if (!loaded) {
    loaded = true;
    try {
      const res = await fetch('/search.json');
      items = await res.json();
      render();
    } catch {
      loaded = false;
    }
  }
}
export const close = () => dialog.close();
export const isOpen = () => dialog.open;
