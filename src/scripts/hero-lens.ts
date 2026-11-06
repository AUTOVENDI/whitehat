// The hero's cursor. A window with the pin 1 cut follows the pointer, a little
// behind it, anywhere in the hero, and inside the window everything is the other
// way round: on the white, a black ground, white words and the wiring under the
// headline, lit; on the black panel, a white ground and a black hat. The hat and
// its traces drift the other way, so the panel has depth.
//
// On a touch screen, where there is no pointer to follow, the window takes one
// slow walk along the wiring after the page has settled, and follows a finger
// after that. Decoration only: the layer is hidden from assistive technology
// and takes no clicks, and with motion off it never appears.
import { motionAllowed } from './theme';

const hero = document.querySelector<HTMLElement>('[data-lensed]');
const lens = hero?.querySelector<HTMLElement>('[data-lens]');

if (hero && lens) {
  const CUT = 28;
  let size = 0; // what is drawn
  let goal = 0; // what it is heading for
  let x = 0;
  let y = 0;
  let tx = 0;
  let ty = 0;
  let raf = 0;
  let inside = false;
  let walking = false;
  // Measured when the pointer arrives, never while the page loads.
  let box = new DOMRect();

  const full = () => Math.min(300, Math.max(190, window.innerWidth * 0.2));

  const draw = () => {
    const s = size;
    const c = Math.min(CUT, s / 3);
    const l = x - s / 2;
    const t = y - s / 2;
    const r = l + s;
    const b = t + s;
    lens.style.clipPath = `polygon(${(l + c).toFixed(1)}px ${t.toFixed(1)}px, ${r.toFixed(1)}px ${t.toFixed(1)}px, ${r.toFixed(1)}px ${b.toFixed(1)}px, ${l.toFixed(1)}px ${b.toFixed(1)}px, ${l.toFixed(1)}px ${(t + c).toFixed(1)}px)`;
  };

  const frame = () => {
    raf = 0;
    x += (tx - x) * 0.16;
    y += (ty - y) * 0.16;
    size += (goal - size) * 0.14;
    draw();
    const settled = Math.abs(tx - x) < 0.2 && Math.abs(ty - y) < 0.2 && Math.abs(goal - size) < 0.2;
    if (!settled) raf = requestAnimationFrame(frame);
  };
  const wake = () => {
    if (!raf) raf = requestAnimationFrame(frame);
  };

  const place = (cx: number, cy: number) => {
    tx = cx - box.left;
    ty = cy - box.top;
    if (!inside) {
      // Arrive under the pointer, rather than flying in from the last place.
      if (size < 2) {
        x = tx;
        y = ty;
      }
      inside = true;
      goal = full();
    }
    wake();
  };
  const leave = () => {
    inside = false;
    goal = 0;
    wake();
  };

  const onMove = (e: PointerEvent) => {
    if (!motionAllowed()) return;
    walking = false;
    box = hero.getBoundingClientRect();
    place(e.clientX, e.clientY);
    // Depth: the panel's contents lean away from the pointer.
    const px = Math.max(-1, Math.min(1, (e.clientX - box.left - box.width / 2) / (box.width / 2)));
    hero.style.setProperty('--px', (-px).toFixed(3));
  };

  hero.addEventListener('pointermove', onMove, { passive: true });
  hero.addEventListener('pointerleave', () => {
    leave();
    hero.style.setProperty('--px', '0');
  });
  window.addEventListener('wh:motion', () => {
    if (!motionAllowed()) {
      leave();
      hero.style.setProperty('--px', '0');
    }
  });
  window.addEventListener('resize', () => {
    if (size > 1) {
      box = hero.getBoundingClientRect();
      goal = inside ? full() : 0;
    }
  });

  // ---- The walk, on touch screens ----------------------------------------
  if (window.matchMedia('(hover: none)').matches) {
    const walk = () => {
      if (!motionAllowed() || inside) return;
      const title = hero.querySelector<HTMLElement>('.hero__title')?.getBoundingClientRect();
      const hat = hero.querySelector<HTMLElement>('[data-hat]')?.getBoundingClientRect();
      if (!title || !hat) return;
      walking = true;
      box = hero.getBoundingClientRect();
      // Across the headline, then down onto the hat.
      const stops = [
        { x: title.left - box.left + 30, y: title.top - box.top + title.height * 0.3 },
        { x: title.right - box.left - 30, y: title.top - box.top + title.height * 0.7 },
        { x: Math.min(box.width - 60, hat.left - box.left + hat.width * 0.5), y: hat.top - box.top + hat.height * 0.45 },
      ];
      const started = performance.now();
      const dur = 5200;
      goal = Math.min(170, window.innerWidth * 0.42);
      x = stops[0].x;
      y = stops[0].y;
      const step = (now: number) => {
        if (!walking) return;
        const t = Math.max(0, Math.min(1, (now - started) / dur));
        const leg = Math.max(0, Math.min(1, Math.floor(t * 2)));
        const part = t * 2 - leg;
        const e = 0.5 - 0.5 * Math.cos(part * Math.PI);
        tx = stops[leg].x + (stops[leg + 1].x - stops[leg].x) * e;
        ty = stops[leg].y + (stops[leg + 1].y - stops[leg].y) * e;
        wake();
        if (t < 1) requestAnimationFrame(step);
        else {
          walking = false;
          goal = 0;
          wake();
        }
      };
      requestAnimationFrame(step);
    };
    window.setTimeout(walk, 2600);
  }
}
