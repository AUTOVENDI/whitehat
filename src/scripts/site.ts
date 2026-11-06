// Runs on every page: the header action, the menus, the phone menu, search
// and click tracking.
import { track } from './track';
import './theme';

// Queue events until the analytics script (if configured) has loaded.
window.plausible =
  window.plausible ||
  Object.assign((...args: unknown[]) => {
    (window.plausible!.q = window.plausible!.q || []).push(args);
  }, {});

// ---- Analytics -----------------------------------------------------------
// Privacy-friendly, cookieless, and off until the owner sets
// PUBLIC_PLAUSIBLE_DOMAIN. Never loaded when the browser sends Global Privacy
// Control or the visitor has turned it off on the privacy page.
const root = document.documentElement;
const domain = root.dataset.analyticsDomain;
const optedOut = (() => {
  try {
    return localStorage.getItem('plausible_ignore') === 'true';
  } catch {
    return false;
  }
})();
const gpc = (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true;
if (domain && root.dataset.analyticsSrc && !optedOut && !gpc) {
  const s = document.createElement('script');
  s.defer = true;
  s.dataset.domain = domain;
  s.src = root.dataset.analyticsSrc;
  document.head.append(s);
}

// ---- Header action -------------------------------------------------------
// At most one lime button per viewport (brief section 4): the header action
// stays outlined while any other lime button or the lime band is on screen,
// and fills lime otherwise.
const action = document.querySelector<HTMLAnchorElement>('[data-header-action]');
const header = document.querySelector<HTMLElement>('[data-header]');
if (action && header && !action.dataset.quietAlways && 'IntersectionObserver' in window) {
  const lime = Array.from(document.querySelectorAll<HTMLElement>('[data-lime]'));
  const onScreen = new Set<Element>();
  const update = () => {
    const quiet = onScreen.size > 0;
    action.classList.toggle('btn--quiet', quiet);
    action.classList.toggle('btn--action', !quiet);
    action.dataset.state = quiet ? 'quiet' : 'lime';
  };
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) onScreen.add(e.target);
        else onScreen.delete(e.target);
      }
      update();
    },
    // The header is 64 px tall, 80 px from 1100 px (BaseLayout, --header-h),
    // known without measuring it while the page loads.
    { rootMargin: `-${window.matchMedia('(min-width: 1100px)').matches ? 80 : 64}px 0px 0px 0px`, threshold: 0 },
  );
  lime.forEach((el) => io.observe(el));
  if (lime.length === 0) update();
}

// ---- Phone menu ------------------------------------------------------------
const menuLink = document.querySelector<HTMLAnchorElement>('[data-menu-link]');
const menuButton = document.querySelector<HTMLButtonElement>('[data-menu-button]');
const menu = document.querySelector<HTMLElement>('[data-menu]');
if (menuLink && menuButton && menu) {
  menuLink.hidden = true;
  menuButton.hidden = false;
  const others = [document.getElementById('main'), document.querySelector('.site-footer')].filter(Boolean) as HTMLElement[];
  const setOpen = (open: boolean) => {
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.textContent = open ? 'Close' : 'Menu';
    menu.hidden = !open;
    others.forEach((el) => (el.inert = open));
    document.documentElement.classList.toggle('menu-open', open);
    if (open) menu.querySelector<HTMLElement>('a')?.focus();
  };
  menuButton.addEventListener('click', () => setOpen(menuButton.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !menu.hidden) {
      setOpen(false);
      menuButton.focus();
    }
  });
  menu.addEventListener('click', (e) => {
    if ((e.target as Element).closest('a')) setOpen(false);
  });
  window.matchMedia('(min-width: 1100px)').addEventListener('change', (m) => {
    if (m.matches) setOpen(false);
  });
}

// ---- Header menus ------------------------------------------------------------
// Open on hover with a short grace period, so a diagonal move towards the menu
// does not close it; open and close from the keyboard with the caret; Escape
// closes and puts focus back. Without this script the CSS opens them on hover
// and focus.
const navRoot = document.querySelector<HTMLElement>('[data-nav-root]');
if (navRoot) {
  navRoot.dataset.enhanced = '';
  const items = Array.from(navRoot.querySelectorAll<HTMLElement>('[data-nav]'));
  let timer = 0;
  const shut = (item: HTMLElement) => {
    delete item.dataset.open;
    item.querySelector('button')?.setAttribute('aria-expanded', 'false');
    item.querySelectorAll('.is-live').forEach((el) => el.classList.remove('is-live'));
  };
  const showPane = (item: HTMLElement, key: string | undefined) => {
    if (!key) return;
    for (const row of item.querySelectorAll<HTMLElement>('[data-mega-row]')) row.classList.toggle('is-on', row.dataset.megaRow === key);
    for (const pane of item.querySelectorAll<HTMLElement>('[data-mega-pane]')) {
      const on = pane.dataset.megaPane === key;
      pane.hidden = !on;
      pane.classList.toggle('is-live', on);
    }
  };
  const open = (item: HTMLElement) => {
    items.forEach((other) => other !== item && shut(other));
    item.dataset.open = '';
    item.querySelector('button')?.setAttribute('aria-expanded', 'true');
    item.querySelector<HTMLElement>('[data-mega-pane]:not([hidden])')?.classList.add('is-live');
  };
  for (const item of items) {
    item.addEventListener('pointerenter', (e) => {
      if (e.pointerType !== 'mouse') return;
      clearTimeout(timer);
      open(item);
    });
    item.addEventListener('pointerleave', (e) => {
      if (e.pointerType !== 'mouse') return;
      clearTimeout(timer);
      timer = window.setTimeout(() => shut(item), 180);
    });
    item.querySelector('button')?.addEventListener('click', () => {
      if ('open' in item.dataset) shut(item);
      else open(item);
    });
    item.addEventListener('focusout', (e) => {
      if (!item.contains(e.relatedTarget as Node | null)) shut(item);
    });
    for (const row of item.querySelectorAll<HTMLElement>('[data-mega-row]')) {
      const show = () => showPane(item, row.dataset.megaRow);
      row.addEventListener('pointerenter', show);
      row.addEventListener('focus', show);
    }
  }
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    const openItem = items.find((i) => 'open' in i.dataset);
    if (!openItem) return;
    shut(openItem);
    openItem.querySelector('button')?.focus();
  });
}

// ---- Search ------------------------------------------------------------------
// The palette's code loads the first time it is wanted.
const openers = Array.from(document.querySelectorAll<HTMLElement>('[data-palette-open]'));
if (document.querySelector('[data-palette]')) {
  const load = () => import('./palette');
  const mac = /Mac|iPhone|iPad/.test(navigator.platform);
  for (const b of openers) {
    b.hidden = false;
    b.addEventListener('click', () => load().then((m) => m.open()));
    const key = b.querySelector('[data-palette-key]');
    if (key && mac) key.textContent = '\u2318 K';
  }
  document.addEventListener('keydown', (e) => {
    const typing = (e.target as Element).matches?.('input, textarea, select, [contenteditable]');
    if ((e.key === 'k' || e.key === 'K') && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      load().then((m) => (m.isOpen() ? m.close() : m.open()));
    } else if (e.key === '/' && !typing && !e.ctrlKey && !e.metaKey) {
      e.preventDefault();
      load().then((m) => m.open());
    }
  });
}

// ---- Tracking ------------------------------------------------------------
document.addEventListener('click', (e) => {
  const el = (e.target as Element).closest<HTMLElement>('[data-track]');
  if (!el) return;
  const name = el.dataset.track === 'whatsapp' ? 'WhatsApp' : 'Talk to an engineer';
  track(name, { place: el.dataset.trackPlace || 'page', page: location.pathname });
});
