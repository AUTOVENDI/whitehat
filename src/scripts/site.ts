// Runs on every page: counting, the WhatsApp first line, the header action,
// the menus, the phone menu, search and click tracking.
import { campaignTags, countPageView, track } from './track';
import './theme';

// ---- Counting ----------------------------------------------------------------
// One page view per page load (track.ts says when nothing is sent).
countPageView();

// A visitor who arrived from a tagged link keeps the tags on the way to the
// form, so the brief says which post or profile brought them. Nothing is
// stored: the tags ride on the links to the contact page.
const tags = campaignTags();
if (tags) {
  for (const a of document.querySelectorAll<HTMLAnchorElement>('a[href^="/contact/"]')) {
    const u = new URL(a.href);
    if (u.pathname !== '/contact/' || u.search.includes('utm_')) continue;
    a.href = `${u.pathname}${u.search ? `${u.search}&` : '?'}${tags}${u.hash}`;
  }
}

// ---- WhatsApp ------------------------------------------------------------------
// The typed first line names the page, so the engineer who answers knows what
// the visitor was reading. Without JavaScript the link keeps the general line.
const pageName = document.documentElement.dataset.pageName;
if (pageName) {
  const line = `Hello WhiteHat Design Studio, I am on your page "${pageName}" and would like to talk to an engineer about my project.`;
  for (const a of document.querySelectorAll<HTMLAnchorElement>('a[href^="https://wa.me/"]')) {
    a.href = `https://wa.me/${new URL(a.href).pathname.slice(1)}?text=${encodeURIComponent(line)}`;
  }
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
// Which way people chose to get in touch, and which links took them elsewhere.
// The names are fixed in docs/DECISIONS.md and the privacy notice.
document.addEventListener('click', (e) => {
  const el = (e.target as Element).closest<HTMLElement>('a[href], [data-track]');
  if (!el) return;
  const place = el.dataset.trackPlace || 'page';
  if (el.dataset.track === 'whatsapp') return track('WhatsApp', { place });
  if (el.dataset.track === 'talk') return track('Talk to an engineer', { place });
  if (!(el instanceof HTMLAnchorElement)) return;
  if (el.protocol === 'tel:') return track('Phone click', { place });
  if (el.protocol === 'mailto:') return track('Email click', { place });
  if (el.hostname === 'wa.me') return track('WhatsApp', { place });
  if (el.host === location.host) {
    if (el.pathname === '/contact/') track('Talk to an engineer', { place });
    return;
  }
  if (el.protocol === 'https:' || el.protocol === 'http:') track('Outbound', { host: el.hostname });
});
