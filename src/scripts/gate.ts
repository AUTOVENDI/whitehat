// The AND gate. Routes a trace from each input's pad into the hat, keeps the
// hat, the readout and the truth table in step with the switches, and plays the
// load moment: the inputs come on along their traces, then the hat lights.
//
// Each trace exists once per layer (page, panel, lens) in the same coordinates,
// so it is black on the white and lime on the black, and the lens shows it lit.
import { gateMessage, type InputKey } from '../lib/site';
import { SPEED_LINE_TIPS, SLOT_ENTRY_Y, SLOT_JOG_X, CROWN_TOP, HAT_VIEWBOX } from '../lib/hat-geometry';
import { track } from './track';
import { motionAllowed } from './theme';

const KEYS: InputKey[] = ['A', 'B', 'C', 'D'];
const SVG_NS = 'http://www.w3.org/2000/svg';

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
  const hats = Array.from(root.querySelectorAll<SVGSVGElement>('[data-hat], [data-hat-ghost]'));
  const ghosts = KEYS.map((k) => root.querySelector<HTMLElement>(`[data-ghost-input="${k}"]`));
  const panel = root.querySelector<HTMLElement>('[data-hero-panel]');
  const hatShape = hat.querySelector<SVGPathElement>('path')!;
  const svgs = Array.from(root.querySelectorAll<SVGSVGElement>('[data-traces]'));
  const readout = root.querySelector<HTMLElement>('[data-readout]')!;
  const outPad = root.querySelector<HTMLElement>('[data-out]');
  const yEls = Array.from(root.querySelectorAll<HTMLElement>('[data-y]'));
  const missingEls = Array.from(root.querySelectorAll<HTMLElement>('[data-missing]'));
  const consequenceEls = Array.from(root.querySelectorAll<HTMLElement>('[data-consequence]'));
  const tags = Array.from(root.querySelectorAll<HTMLElement>('[data-tag]'));

  const state: GateState = { A: true, B: true, C: true, D: true };

  // One path per layer for each input, and for the output. The output and the
  // lens's branches live only where they can be seen.
  const paths: SVGPathElement[][] = KEYS.map(() => []);
  const outPaths: SVGPathElement[] = [];
  const make = (svg: SVGSVGElement, cls: string, key?: string) => {
    const p = document.createElementNS(SVG_NS, 'path');
    p.setAttribute('class', cls);
    if (key) p.dataset.input = key;
    svg.appendChild(p);
    return p;
  };
  for (const svg of svgs) {
    KEYS.forEach((k, i) => paths[i].push(make(svg, 'trace', k)));
    if (svg.dataset.traces?.startsWith('panel')) outPaths.push(make(svg, 'trace trace--out'));
  }
  const wiringSvg = svgs.find((s) => s.dataset.traces === 'panelghost');
  const branches = tags.map((tag) => {
    const line = make(wiringSvg!, 'branch', tag.dataset.tag);
    return { tag, line, key: tag.dataset.tag as InputKey };
  });

  // ---- Routing ----------------------------------------------------------
  function rel(el: Element) {
    const r = el.getBoundingClientRect();
    const o = root.getBoundingClientRect();
    return { x: r.left - o.left, y: r.top - o.top, w: r.width, h: r.height };
  }

  /** Highest y of the hat's ink at hat-x u (the top of the crown or the brim).
   *  Coarse steps first, then half units back from the first hit: a quarter of
   *  the hit tests of a plain scan, for the same answer within half a unit. */
  function hatTop(u: number): number | null {
    const pt = new DOMPoint(u, 0);
    const inside = (v: number) => {
      pt.y = v;
      return hatShape.isPointInFill(pt);
    };
    for (let v = 0; v < HAT_VIEWBOX.height; v += 2) {
      if (!inside(v)) continue;
      let top = v;
      for (let w = v - 0.5; w > v - 2 && w >= 0; w -= 0.5) {
        if (inside(w)) top = w;
        else break;
      }
      return top;
    }
    return null;
  }

  function route() {
    // Every measurement first, then every change, so the page is laid out once.
    const panelBox = panel ? rel(panel) : null;
    const panelY = panelBox ? panelBox.y : 0;
    const split = branches.length ? parseFloat(getComputedStyle(root).getPropertyValue('--split')) / 100 : 0;
    const boxes = svgs.map(rel);
    const h = rel(hat);
    const s = h.w / HAT_VIEWBOX.width;
    const hx = (u: number) => h.x + u * s;
    const hy = (v: number) => h.y + v * s;
    const pads = inputs.map((el) => rel(el.querySelector('[data-pad]')!));
    const out = outPad ? rel(outPad) : null;
    const padPoint = (i: number): Point => [pads[i].x + pads[i].w / 2, pads[i].y + pads[i].h / 2];
    // Side: every pad sits left of the hat, and traces run into the speed lines.
    const side = pads.every((p) => p.x + p.w < hx(40));
    const runs: { y: number; from: number; to: number }[] = [];
    const inputD: string[] = [];

    // The changes, now that everything is measured.
    // The lens's copy of the panel sits exactly over the real one.
    if (panel) root.style.setProperty('--panel-top', `${panelY.toFixed(1)}px`);
    // Every layer draws in the hero's own coordinates, wherever it sits.
    svgs.forEach((svg, i) => {
      const r = boxes[i];
      svg.setAttribute('viewBox', `${r.x.toFixed(1)} ${r.y.toFixed(1)} ${r.w.toFixed(1)} ${r.h.toFixed(1)}`);
    });
    root.dataset.route = side ? 'side' : 'over';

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
        runs.push({ y: cy, from: px, to: jx });
      } else {
        // Stacked: straight down from each switch onto the hat.
        const u = (px - h.x) / s;
        const v = u > 0 && u < HAT_VIEWBOX.width ? hatTop(u) : null;
        const end = v === null ? h.y + h.h * 0.7 : hy(v) + 0.5;
        pts = [[px, py], [px, end]];
      }
      inputD[i] = tracePath(pts);
    });
    KEYS.forEach((_, i) => {
      for (const p of paths[i]) {
        p.setAttribute('d', inputD[i]);
        delete p.dataset.length;
      }
    });

    // The output leaves the crown for the readout (wide layout only).
    if (side && out) {
      const o = out;
      const ox = o.x + o.w / 2;
      const oy = o.y + o.h / 2;
      const cx = hx(CROWN_TOP[0]);
      const cy = hy(CROWN_TOP[1]) + 0.5;
      const pts: Point[] = Math.abs(cx - ox) < 1 ? [[cx, cy], [cx, oy]] : [[cx, cy], [cx, oy + Math.abs(cx - ox)], [ox, oy]];
      for (const p of outPaths) p.setAttribute('d', tracePath(pts));
    } else {
      for (const p of outPaths) p.setAttribute('d', '');
    }
    for (const p of outPaths) delete p.dataset.length;

    // What the lens finds: the practices behind each input, listed like a
    // pinout on the panel with a branch rising to each from its input's trace.
    // They stand on the panel because nothing else uses that part of the hero:
    // on the white, the same labels ran behind the buttons. The list steps left
    // as it rises, so no branch runs through a label.
    if (side && branches.length && panelBox) {
      const left = panelBox.x + panelBox.w * split + 24;
      const foot = Math.min(...runs.map((r) => r.y)) - 28;
      branches.forEach((b, i) => {
        const run = runs[KEYS.indexOf(b.key)];
        const x = left + i * 10;
        const tipY = foot - (branches.length - 1 - i) * 22;
        const pts: Point[] = [[x + 16, run.y], [x, run.y - 16], [x, tipY]];
        b.line.setAttribute('d', pts.map(([a, c], n) => `${n ? 'L' : 'M'}${a.toFixed(1)} ${c.toFixed(1)}`).join(' '));
        b.tag.style.transform = `translate(${(x - 6).toFixed(1)}px, ${(tipY - 8).toFixed(1)}px)`;
      });
    }

  }

  // ---- State -------------------------------------------------------------
  function render(announce: boolean) {
    const msg = gateMessage(state);
    inputs.forEach((el, i) => {
      const on = state[KEYS[i]];
      el.dataset.on = on ? '1' : '0';
      for (const p of paths[i]) p.dataset.on = on ? '1' : '0';
      if (el instanceof HTMLButtonElement) {
        el.setAttribute('aria-pressed', String(on));
        el.querySelector('[data-value]')!.textContent = on ? '1' : '0';
        el.querySelector('[data-word]')!.textContent = on ? 'on' : 'off';
      }
      const ghost = ghosts[i];
      if (ghost) {
        ghost.dataset.on = on ? '1' : '0';
        ghost.querySelector('[data-value]')!.textContent = on ? '1' : '0';
        ghost.querySelector('[data-word]')!.textContent = on ? 'on' : 'off';
      }
    });
    for (const b of branches) {
      const on = state[b.key] ? '1' : '0';
      b.line.dataset.on = on;
      b.tag.dataset.on = on;
    }
    for (const p of outPaths) p.dataset.on = String(msg.y);
    for (const h of hats) h.dataset.lit = String(msg.y);
    root.dataset.yState = String(msg.y);
    if (!announce) readout.removeAttribute('aria-live');
    if (!root.hasAttribute('data-static')) {
      for (const el of yEls) el.textContent = String(msg.y);
      for (const el of missingEls) el.textContent = msg.missing;
      for (const el of consequenceEls) el.textContent = msg.consequence;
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
    for (const p of [...paths.flat(), ...outPaths]) p.removeAttribute('visibility');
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

  // Only the layers someone can see draw their traces; the lens's copies,
  // hidden at load, simply appear with them.
  const seen = (p: SVGPathElement) => {
    const layer = (p.ownerSVGElement as SVGSVGElement | null)?.dataset.traces;
    return layer === 'page' || layer === 'panel';
  };

  function intro() {
    root.dataset.intro = 'running';
    inputs.forEach((el) => (el.dataset.shown = '0'));
    for (const p of [...paths.flat(), ...outPaths]) p.setAttribute('visibility', 'hidden');
    const step = 260;
    KEYS.forEach((_, i) => {
      introTimers.push(
        window.setTimeout(() => {
          inputs[i].dataset.shown = '1';
          for (const p of paths[i]) {
            p.removeAttribute('visibility');
            if (seen(p)) draw(p, 340);
          }
        }, 500 + i * step),
      );
    });
    const lightAt = 500 + KEYS.length * step + 220;
    introTimers.push(
      window.setTimeout(() => {
        delete root.dataset.intro;
        for (const p of outPaths) {
          p.removeAttribute('visibility');
          if (seen(p)) draw(p, 240);
        }
      }, lightAt),
    );
    introTimers.push(window.setTimeout(finishIntro, lightAt + 300));
  }

  // ---- Start -------------------------------------------------------------
  let routed = false;
  let queued = 0;
  const relayout = () => {
    queued = 0;
    route();
    routed = true;
  };
  // Later layouts wait for the next frame, and several in a row route once.
  const later = () => {
    if (!queued) queued = requestAnimationFrame(relayout);
  };
  // The observer's first report repeats the routing done just below.
  let first = true;
  const ro = new ResizeObserver(() => {
    if (first) first = false;
    else later();
  });
  ro.observe(root);
  ro.observe(hat);
  document.fonts?.ready.then(later);

  render(false);
  relayout();
  const pending = root.hasAttribute('data-intro-pending');
  root.removeAttribute('data-intro-pending');
  if (pending && motionAllowed() && routed) intro();
  else finishIntro();
}

document.querySelectorAll<HTMLElement>('[data-gate]').forEach(setup);
