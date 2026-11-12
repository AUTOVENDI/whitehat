// Motion, the script half (owner's request, 5 Nov 2026). The styles, and the
// reasons, are in src/styles/motion.css.
//   - Clips stay in colour while they play.
//   - On touch screens, which cannot hover, photographs and clips show their
//     colour while they cross the middle of the screen.
//   - Blocks below the fold rise into place as they scroll into view, a few
//     at a time in reading order; short blocks fade and lift away as they near
//     the header. Only blocks the reader has not seen yet are hidden, so nothing
//     already on screen disappears, and without this script nothing is hidden.

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const touch = window.matchMedia('(hover: none)').matches;
const canObserve = 'IntersectionObserver' in window;

// ---- Colour while a clip plays -------------------------------------------
for (const video of Array.from(document.querySelectorAll<HTMLVideoElement>('[data-tone="clip"] video'))) {
  const figure = video.closest('[data-tone]');
  if (!figure) continue;
  const set = () => figure.classList.toggle('is-playing', !video.paused && !video.ended);
  for (const type of ['play', 'pause', 'ended']) video.addEventListener(type, set);
}

// ---- Colour on touch screens ---------------------------------------------
if (touch && canObserve) {
  const middle = new IntersectionObserver(
    (entries) => {
      for (const e of entries) e.target.classList.toggle('is-lit', e.isIntersecting);
    },
    { rootMargin: '-38% 0px -38% 0px' },
  );
  document.querySelectorAll('[data-tone]').forEach((el) => middle.observe(el));
}

// ---- Clips that play on hover -----------------------------------------------
// A project's clip plays over its photograph, muted, while the pointer stays.
// Nothing downloads until someone points at it, and it never plays on a touch
// screen or with motion off.
if (!touch) {
  const hosts = document.querySelectorAll<HTMLElement>('[data-clip], [data-clip-host]');
  for (const host of Array.from(hosts)) {
    const src = host.dataset.clip || host.dataset.clipHost!;
    let video: HTMLVideoElement | null = null;
    const start = () => {
      if (reduce || document.documentElement.dataset.motion === 'off') return;
      if (!video) {
        video = document.createElement('video');
        video.muted = true;
        video.loop = true;
        video.playsInline = true;
        video.preload = 'auto';
        video.setAttribute('aria-hidden', 'true');
        video.src = src;
        video.addEventListener('playing', () => video?.classList.add('is-on'));
        host.querySelector('.wcard__media, .lead-work__media')?.append(video);
      }
      video.play().catch(() => {});
    };
    const stop = () => {
      video?.pause();
      video?.classList.remove('is-on');
    };
    host.addEventListener('pointerenter', start);
    host.addEventListener('pointerleave', stop);
    host.addEventListener('focusin', start);
    host.addEventListener('focusout', stop);
  }
}

// ---- Printing ----------------------------------------------------------------
// Everything in place, now. A running transition outranks even the print
// styles, so a block caught arriving would print half see-through.
window.addEventListener('beforeprint', () => {
  document.querySelectorAll('.rv').forEach((el) => el.classList.add('is-in'));
  document.querySelectorAll('.is-out').forEach((el) => el.classList.remove('is-out'));
  for (const a of document.getAnimations()) if (a instanceof CSSTransition) a.finish();
});

// ---- Scrolling in and out ------------------------------------------------
// Blocks, smallest first in meaning: a heading, a paragraph, a list item, a
// plate, a photograph. A block inside another block moves with it.
const BLOCKS = [
  'h2', 'h3', 'h4', 'p', 'li', 'dl', 'table', 'figure', 'form', 'details', 'blockquote', 'pre', 'hr',
  '.plate', '.cluster', '.btn', '.board', '.photo', '.clip', '.wb', '.show', '.wcard', '.lead-work', '.proc', '.story__stage',
].join(', ');
// Heroes have their own entrance, the how-we-work sequence draws its own
// trace, and anything marked data-no-reveal stays put.
const SKIP = '.phero, .shero, [data-gate], [data-seq], [data-no-reveal], .vh, noscript, [hidden]';
// Lime fills, switches that can turn lime, and the truth table with its lit
// row: never faded, so lime is never seen through.
const LIME = '[data-lime], .btn--action, table, [aria-pressed], .fswitch, .wb, .show, .proc, .scene, .story__stage';

function variant(el: HTMLElement) {
  if (el.matches('.board')) return 'rv--draw';
  if (el.matches('.photo, .clip, .gpiece')) return 'rv--scan';
  if (el.matches(LIME) || el.querySelector(LIME)) return 'rv--lift';
  return '';
}

// Set up once the page has painted and the browser is idle: blocks below the
// fold are off screen anyway, and the first paint never waits for this.
function setUpReveal() {
  const main = document.getElementById('main');
  const blocks: HTMLElement[] = [];
  // One walk down the page: a block's own contents move with it, so the walk
  // never goes inside one, or inside anything that stays put.
  const collect = (node: Element) => {
    for (const child of Array.from(node.children)) {
      if (child.matches(SKIP)) continue;
      if (child.matches(BLOCKS)) {
        (child as HTMLElement).dataset.rv = '';
        blocks.push(child as HTMLElement);
        continue;
      }
      collect(child);
    }
  };
  if (main) collect(main);

  // Positions come from the observers, never from reading layout here, so
  // nothing forces the browser to lay the page out while it loads. The
  // header is 64 px tall, 80 px from 1100 px (BaseLayout, --header-h).
  const headerH = window.matchMedia('(min-width: 1100px)').matches ? 80 : 64;
  const kinds = new Map<HTMLElement, string>(blocks.map((el) => [el, variant(el)]));
  const seen = new Set<Element>();

  // Short, plain blocks fade and lift away once they have nearly reached the
  // header, and come back when the page scrolls back to them.
  const away = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        const gone = !e.isIntersecting && e.rootBounds !== null && e.boundingClientRect.bottom <= e.rootBounds.top + 1;
        e.target.classList.toggle('is-out', gone);
      }
    },
    { rootMargin: `-${headerH + Math.round(window.innerHeight * 0.08)}px 0px 0px 0px`, threshold: 0 },
  );
  const fades = (el: HTMLElement, height: number, vh: number) =>
    !kinds.get(el) && !el.matches('form, details, [data-no-fade] *, [data-no-fade]') && !el.querySelector('input, textarea, select, video') && height < vh * 0.4;

  const reveal = new IntersectionObserver(
    (entries) => {
      // Read once, before any class changes: reading it after one would make
      // the browser lay the page out again for every block.
      const vh = window.innerHeight;
      const arriving: { el: HTMLElement; top: number; left: number }[] = [];
      const hidden: HTMLElement[] = [];
      for (const e of entries) {
        const el = e.target as HTMLElement;
        const r = e.boundingClientRect;
        if (!seen.has(el)) {
          // First report: decide once whether this block waits.
          seen.add(el);
          if (fades(el, r.height, vh)) {
            el.classList.add('fx');
            away.observe(el);
          }
          // Hide only what is wholly below the screen, never what is
          // already painted, even at its bottom edge.
          if (!e.isIntersecting && r.top >= vh) {
            // Hidden at once, not faded out: a block nobody can see yet has
            // nothing to animate, and a hundred fades below the fold would
            // keep the browser busy while the page loads.
            el.classList.add('rv', 'rv-now');
            const kind = kinds.get(el);
            if (kind) el.classList.add(kind);
            hidden.push(el);
            continue;
          }
          reveal.unobserve(el);
          continue;
        }
        if (e.isIntersecting) arriving.push({ el, top: r.top, left: r.left });
      }
      // Once a frame has drawn them hidden, their arrival may animate.
      if (hidden.length) {
        requestAnimationFrame(() => requestAnimationFrame(() => hidden.forEach((el) => el.classList.remove('rv-now'))));
      }
      // Arrivals cascade in reading order, a few at a time.
      arriving.sort((a, b) => a.top - b.top || a.left - b.left);
      arriving.forEach(({ el }, i) => {
        reveal.unobserve(el);
        const delay = Math.min(i, 5) * 90;
        el.style.setProperty('--rv-delay', `${delay}ms`);
        el.classList.add('is-in');
        // Once it has arrived, its fade away should not wait for the cascade.
        window.setTimeout(() => el.style.removeProperty('--rv-delay'), delay + 1200);
      });
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0 },
  );
  // A few dozen blocks a frame, top of the page first, so no single frame
  // carries the whole page's worth of work.
  let next = 0;
  const watch = () => {
    const end = Math.min(blocks.length, next + 30);
    for (; next < end; next++) reveal.observe(blocks[next]);
    if (next < blocks.length) requestAnimationFrame(watch);
  };
  watch();

  // A jump back up (the Home key, a link) can carry a faded block past the
  // screen without it ever crossing the line the observer watches.
  let lastY = window.scrollY;
  window.addEventListener(
    'scroll',
    () => {
      const y = window.scrollY;
      if (lastY - y > window.innerHeight) {
        for (const el of Array.from(document.querySelectorAll<HTMLElement>('.fx.is-out'))) {
          if (el.getBoundingClientRect().bottom > headerH) el.classList.remove('is-out');
        }
      }
      lastY = y;
    },
    { passive: true },
  );

  // Focus never lands on something see-through: a block that gets focus
  // arrives at once (motion.css also shows it while focus is inside).
  document.addEventListener('focusin', (e) => {
    const block = (e.target as Element).closest<HTMLElement>('.rv:not(.is-in)');
    if (!block) return;
    reveal.unobserve(block);
    block.style.removeProperty('--rv-delay');
    block.classList.add('is-in');
  });
}

if (!reduce && canObserve) {
  const idle = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback;
  if (idle) idle(setUpReveal, { timeout: 600 });
  else window.setTimeout(setUpReveal, 200);
}
