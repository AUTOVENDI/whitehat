// The AND gate. Routes a trace from each input's pad into the hat, keeps the
// hat, the readout and the truth table in step with the switches, and plays
// the page's one motion moment: the inputs come on along their traces, then
// the hat lights.
import { gateMessage, type InputKey } from '../lib/site';
import { SPEED_LINE_TIPS, SLOT_ENTRY_Y, SLOT_JOG_X, CROWN_TOP, HAT_VIEWBOX } from '../lib/hat-geometry';
import { track } from './track';

const KEYS: InputKey[] = ['A', 'B', 'C', 'D'];
const SVG_NS = 'http://www.w3.org/2000/svg';
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

type Point = [number, number];
export type GateState = Record<InputKey, boolean>;

/** Polyline to path, cutting each right-angle corner at 45 degrees, as a
 *  board's traces are drawn. */
function tracePath(points: Point[], cut = 10): string {
  const out: Point[] = [points[0]];
  for (let i = 1; i < points.length - 1; i++) {
    const [px, py] = points[i - 1];
    const [x, y] = points[i];
    const [nx, ny] = points[i + 1];
    const inAxis = px === x || py === y;
    const outAxis = nx === x || ny === y;
    const turn = inAxis && outAxis && !((px === x && nx === x) || (py === y && ny === y));
    if (!turn) {
      out.push([x, y]);
      continue;
    }
    const lenIn = Math.hypot(x - px, y - py);
    const lenOut = Math.hypot(nx - x, ny - y);
    const c = Math.min(cut, lenIn / 2, lenOut / 2);
    out.push([x - ((x - px) / lenIn) * c, y - ((y - py) / lenIn) * c]);
    out.push([x + ((nx - x) / lenOut) * c, y + ((ny - y) / lenOut) * c]);
  }
  out.push(points[points.length - 1]);
  return out.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join(' ');
}

function setup(root: HTMLElement) {
  const inputs = KEYS.map((k) => root.querySelector<HTMLElement>(`[data-gate-input="${k}"]`)!);
  const buttons = inputs.filter((el): el is HTMLButtonElement => el instanceof HTMLButtonElement);
  const hat = root.querySelector<SVGSVGElement>('[data-hat]')!;
  const hatShape = hat.querySelector<SVGPathElement>('path')!;
  const svg = root.querySelector<SVGSVGElement>('[data-traces]')!;
  const readout = root.querySelector<HTMLElement>('[data-readout]')!;
  const outPad = root.querySelector<HTMLElement>('[data-out]');
  const yEl = root.querySelector<HTMLElement>('[data-y]')!;
  const missingEl = root.querySelector<HTMLElement>('[data-missing]')!;
  const consequenceEl = root.querySelector<HTMLElement>('[data-consequence]')!;

  const state: GateState = { A: true, B: true, C: true, D: true };
  const paths = KEYS.map((k) => {
    const p = document.createElementNS(SVG_NS, 'path');
    p.setAttribute('class', 'trace');
    p.dataset.input = k;
    svg.appendChild(p);
    return p;
  });
  const outPath = document.createElementNS(SVG_NS, 'path');
  outPath.setAttribute('class', 'trace trace--out');
  svg.appendChild(outPath);

  // ---- Routing ----------------------------------------------------------
  function rel(el: Element) {
    const r = el.getBoundingClientRect();
    const o = root.getBoundingClientRect();
    return { x: r.left - o.left, y: r.top - o.top, w: r.width, h: r.height };
  }

  /** Lowest y of the hat's ink at hat-x u (the underside of the brim). */
  function brimBottom(u: number): number | null {
    const pt = new DOMPoint(u, 0);
    for (let v = HAT_VIEWBOX.height; v > 0; v -= 0.5) {
      pt.y = v;
      if (hatShape.isPointInFill(pt)) return v;
    }
    return null;
  }

  function route() {
    const box = root.getBoundingClientRect();
    svg.setAttribute('viewBox', `0 0 ${box.width.toFixed(1)} ${box.height.toFixed(1)}`);
    const h = rel(hat);
    const s = h.w / HAT_VIEWBOX.width;
    const hx = (u: number) => h.x + u * s;
    const hy = (v: number) => h.y + v * s;
    const pads = inputs.map((el) => rel(el.querySelector('[data-pad]')!));
    const padPoint = (i: number): Point => [pads[i].x + pads[i].w / 2, pads[i].y + pads[i].h / 2];
    // Side: every pad sits left of the hat. Traces run into the speed lines.
    const side = pads.every((p) => p.x + p.w < hx(40));
    root.dataset.route = side ? 'side' : 'under';

    KEYS.forEach((_, i) => {
      const [px, py] = padPoint(i);
      let pts: Point[];
      if (side) {
        const cy = hy(SLOT_ENTRY_Y[i]);
        const [tu, tv] = SPEED_LINE_TIPS[i];
        const jx = hx(SLOT_JOG_X);
        const ty = hy(tv);
        const rise = cy - ty;
        pts = [[px, py], [px, cy], [jx, cy]];
        if (rise > 0.5) pts.push([jx + rise, ty]);
        pts.push([hx(tu), ty]);
      } else {
        const u = (px - h.x) / s;
        const v = u > 0 && u < HAT_VIEWBOX.width ? brimBottom(u) : null;
        const end = v === null ? h.y + h.h : hy(v) - 0.5;
        pts = [[px, py], [px, end]];
      }
      paths[i].setAttribute('d', tracePath(pts));
    });

    // The output leaves the crown for the readout (wide layout only).
    if (side && outPad) {
      const o = rel(outPad);
      const ox = o.x + o.w / 2;
      const oy = o.y + o.h / 2;
      const cx = hx(CROWN_TOP[0]);
      const cy = hy(CROWN_TOP[1]) + 0.5;
      const pts: Point[] = Math.abs(cx - ox) < 1 ? [[cx, cy], [cx, oy]] : [[cx, cy], [cx, oy + Math.abs(cx - ox)], [ox, oy]];
      outPath.setAttribute('d', tracePath(pts));
      outPath.removeAttribute('hidden');
    } else {
      outPath.setAttribute('d', '');
    }
    for (const p of [...paths, outPath]) {
      const len = p.getTotalLength();
      p.dataset.length = String(len);
    }
  }

  // ---- State -------------------------------------------------------------
  function render(announce: boolean) {
    const msg = gateMessage(state);
    inputs.forEach((el, i) => {
      const on = state[KEYS[i]];
      el.dataset.on = on ? '1' : '0';
      paths[i].dataset.on = on ? '1' : '0';
      if (el instanceof HTMLButtonElement) {
        el.setAttribute('aria-pressed', String(on));
        el.querySelector('[data-value]')!.textContent = on ? '1' : '0';
        el.querySelector('[data-word]')!.textContent = on ? 'on' : 'off';
      }
    });
    outPath.dataset.on = String(msg.y);
    hat.dataset.lit = String(msg.y);
    root.dataset.yState = String(msg.y);
    if (!announce) readout.removeAttribute('aria-live');
    if (!root.hasAttribute('data-static')) {
      yEl.textContent = String(msg.y);
      missingEl.textContent = msg.missing;
      consequenceEl.textContent = msg.consequence;
    }
    if (announce) if (!root.hasAttribute('data-static')) readout.setAttribute('aria-live', 'polite');
    window.dispatchEvent(new CustomEvent<GateState>('gate:change', { detail: { ...state } }));
  }

  let used = false;
  for (const b of buttons) {
    b.addEventListener('click', () => {
      finishIntro();
      const k = b.dataset.gateInput as InputKey;
      state[k] = !state[k];
      render(true);
      if (!used) {
        used = true;
        track('Gate used', { input: k, page: location.pathname });
      }
    });
  }

  // ---- The moment --------------------------------------------------------
  let introTimers: number[] = [];
  let animations: Animation[] = [];
  function finishIntro() {
    introTimers.forEach((t) => clearTimeout(t));
    introTimers = [];
    animations.forEach((a) => a.finish());
    for (const p of [...paths, outPath]) p.removeAttribute('visibility');
    animations = [];
    delete root.dataset.intro;
    inputs.forEach((el) => delete el.dataset.shown);
    if (!root.hasAttribute('data-static')) readout.setAttribute('aria-live', 'polite');
  }

  function draw(p: SVGPathElement, ms: number) {
    const len = Number(p.dataset.length || p.getTotalLength());
    if (!len) return;
    const a = p.animate([{ strokeDasharray: `${len}`, strokeDashoffset: len }, { strokeDasharray: `${len}`, strokeDashoffset: 0 }], {
      duration: ms,
      easing: 'linear',
      fill: 'none',
    });
    animations.push(a);
  }

  function intro() {
    root.dataset.intro = 'running';
    inputs.forEach((el) => (el.dataset.shown = '0'));
    for (const p of [...paths, outPath]) p.setAttribute('visibility', 'hidden');
    const step = 260;
    KEYS.forEach((_, i) => {
      introTimers.push(
        window.setTimeout(() => {
          inputs[i].dataset.shown = '1';
          paths[i].removeAttribute('visibility');
          draw(paths[i], 340);
        }, 200 + i * step),
      );
    });
    const lightAt = 200 + KEYS.length * step + 220;
    introTimers.push(
      window.setTimeout(() => {
        delete root.dataset.intro;
        outPath.removeAttribute('visibility');
        draw(outPath, 240);
      }, lightAt),
    );
    introTimers.push(window.setTimeout(finishIntro, lightAt + 300));
  }

  // ---- Start -------------------------------------------------------------
  let routed = false;
  const relayout = () => {
    route();
    routed = true;
  };
  const ro = new ResizeObserver(() => requestAnimationFrame(relayout));
  ro.observe(root);
  ro.observe(hat);
  document.fonts?.ready.then(() => requestAnimationFrame(relayout));

  render(false);
  relayout();
  const pending = root.hasAttribute('data-intro-pending');
  root.removeAttribute('data-intro-pending');
  if (pending && !reduceMotion.matches && routed) intro();
  else finishIntro();
}

document.querySelectorAll<HTMLElement>('[data-gate]').forEach(setup);
