// Light and dark, and the pause for all motion. boot.inline.js sets both before
// first paint from what the visitor chose last time. The site is light by
// default whatever the system says: the owner asked for the light site, and a
// visitor who prefers dark is one click from it.
const root = document.documentElement;
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');

type Mode = 'light' | 'dark';

function store(key: string, value: string | null) {
  try {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, value);
  } catch {
    // Private windows can refuse storage. The choice then lasts for this page.
  }
}

export const motionAllowed = () => !reduce.matches && root.dataset.motion !== 'off';

function label(mode: Mode) {
  const next = mode === 'dark' ? 'light' : 'dark';
  for (const b of document.querySelectorAll<HTMLElement>('[data-theme-toggle]')) {
    b.setAttribute('aria-label', `Switch to ${next} mode`);
    const word = b.querySelector('[data-theme-word]');
    if (word) word.textContent = next === 'dark' ? 'Dark mode' : 'Light mode';
  }
  if (meta) meta.content = mode === 'dark' ? '#000000' : '#FFFFFF';
}

function apply(mode: Mode) {
  root.dataset.mode = mode;
  store('wh-mode', mode === 'dark' ? 'dark' : null);
  label(mode);
  window.dispatchEvent(new CustomEvent('wh:mode', { detail: mode }));
}

export function toggleMode() {
  const next: Mode = root.dataset.mode === 'dark' ? 'light' : 'dark';
  const doc = document as Document & { startViewTransition?: (cb: () => void) => { ready: Promise<void>; finished: Promise<void> } };
  if (!doc.startViewTransition || !motionAllowed()) {
    apply(next);
    return;
  }
  root.classList.add('is-wiping');
  const t = doc.startViewTransition(() => apply(next));
  t.ready
    .then(() => {
      // The new mode comes in from the top right, along one 45 degree edge.
      root.animate(
        { clipPath: ['polygon(100% 0, 100% 0, 100% 0)', 'polygon(100% 0, calc(100% - 260vmax) 0, 100% 260vmax)'] },
        { duration: 720, easing: 'cubic-bezier(0.65, 0, 0.35, 1)', pseudoElement: '::view-transition-new(root)' },
      );
    })
    .catch(() => {});
  t.finished.finally(() => root.classList.remove('is-wiping'));
}

export function setMotion(on: boolean) {
  if (on) delete root.dataset.motion;
  else root.dataset.motion = 'off';
  store('wh-motion', on ? null : 'off');
  for (const b of document.querySelectorAll<HTMLElement>('[data-motion-toggle]')) {
    b.setAttribute('aria-pressed', String(!on));
    b.textContent = on ? 'Pause all motion' : 'Play all motion';
  }
  window.dispatchEvent(new CustomEvent('wh:motion', { detail: on }));
}

for (const b of document.querySelectorAll<HTMLElement>('[data-theme-toggle]')) {
  b.hidden = false;
  b.addEventListener('click', toggleMode);
}
for (const b of document.querySelectorAll<HTMLElement>('[data-motion-toggle]')) {
  b.hidden = false;
  b.addEventListener('click', () => setMotion(root.dataset.motion === 'off'));
}
label(root.dataset.mode === 'dark' ? 'dark' : 'light');
if (root.dataset.motion === 'off') setMotion(false);
