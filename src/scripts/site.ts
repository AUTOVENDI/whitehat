// Runs on every page: the header action, the phone menu and click tracking.
import { track } from './track';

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
    { rootMargin: `-${Math.round(header.offsetHeight)}px 0px 0px 0px`, threshold: 0 },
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
  window.matchMedia('(min-width: 1024px)').addEventListener('change', (m) => {
    if (m.matches) setOpen(false);
  });
}

// ---- Tracking ------------------------------------------------------------
document.addEventListener('click', (e) => {
  const el = (e.target as Element).closest<HTMLElement>('[data-track]');
  if (!el) return;
  const name = el.dataset.track === 'whatsapp' ? 'WhatsApp' : 'Talk to an engineer';
  track(name, { place: el.dataset.trackPlace || 'page', page: location.pathname });
});
