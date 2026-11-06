// The workbench. Opens files, runs them and keeps the score. Two of the previews
// are real computation, in the visitor's browser: the motor loop is simulated
// step by step with the gains on the sliders, and the tracker is a Kalman filter
// on noisy measurements of the pointer. The numbers the terminal prints are the
// numbers they produce, and a run that misses its limits fails.
import { motionAllowed } from './theme';
import { track } from './track';

type FileId = 'readme' | 'motor' | 'phone' | 'web' | 'track' | 'flow' | 'sql';
type Pin = 'A' | 'B' | 'C' | 'D';
type View = 'code' | 'preview' | 'term';

interface FileMeta {
  input?: Pin;
  preview: string;
  title: string;
  lang: string;
  command: string;
  runLines: number[];
}

const META: Record<FileId, FileMeta> = {
  readme: { preview: 'gate', title: 'The output', lang: 'Markdown', command: 'cat README.md', runLines: [1, 3, 10] },
  motor: { input: 'A', preview: 'motor', title: 'Step response, simulated here', lang: 'C', command: 'make sim', runLines: [15, 16, 17, 18, 19, 25, 26] },
  phone: { input: 'B', preview: 'apps', title: 'The phone and the dashboard', lang: 'TypeScript', command: 'npm run app', runLines: [3, 4, 9, 10] },
  web: { input: 'B', preview: 'apps', title: 'The phone and the dashboard', lang: 'TypeScript', command: 'npm run web', runLines: [3, 4, 8, 9, 10] },
  track: { input: 'C', preview: 'track', title: 'A Kalman filter, running here', lang: 'Python', command: 'python track.py', runLines: [14, 15, 19, 20, 21, 22] },
  flow: { input: 'C', preview: 'flow', title: 'One run of the automation', lang: 'YAML', command: 'flow run enquiry-to-quote', runLines: [6, 9, 11, 13, 15, 18] },
  sql: { input: 'D', preview: 'report', title: 'The report, from sample rows', lang: 'SQL', command: 'psql -f enquiries.sql', runLines: [2, 6, 7, 8, 9] },
};

const TOUR: FileId[] = ['motor', 'phone', 'track', 'flow', 'sql', 'readme'];
const PINS: Pin[] = ['A', 'B', 'C', 'D'];

export function start(root: HTMLElement) {
  const q = <T extends Element = HTMLElement>(s: string) => root.querySelector<T>(s)!;
  const qa = <T extends Element = HTMLElement>(s: string) => Array.from(root.querySelectorAll<T>(s));

  const term = q('[data-wb-term]');
  const pretitle = q('[data-wb-pretitle]');
  const pos = q('[data-wb-pos]');
  const lang = q('[data-wb-lang]');
  const runBtn = q<HTMLButtonElement>('[data-wb-run]');
  const tourBtn = q<HTMLButtonElement>('[data-wb-tour]');
  const maxBtn = q<HTMLButtonElement>('[data-wb-max]');
  const problems = q('[data-wb-problems]');

  let active: FileId = (root.dataset.wbStart as FileId) || 'readme';
  const opened = new Set<FileId>([active]);
  const typed = new Set<FileId>([active]);
  const score: Record<Pin, boolean> = { A: false, B: false, C: false, D: false };
  let runId = 0;
  let touring = false;
  let tourHeld = false;
  let visible = false;
  let touched = false;
  // On a phone one pane shows at a time (src/styles/workbench.css).
  const narrow = window.matchMedia('(max-width: 719.98px)');
  let view: View = 'code';

  // Number the code lines once, for the typing stagger.
  for (const pane of qa('[data-wb-pane]')) {
    pane.querySelectorAll<HTMLElement>('.wb__ln').forEach((ln, i) => ln.style.setProperty('--i', String(Math.min(i, 26))));
  }

  // ---- Waiting ----------------------------------------------------------
  const wait = (ms: number) => new Promise<void>((res) => window.setTimeout(res, motionAllowed() ? ms : 0));
  /** Holds while the tour is paused or the window is off screen. */
  const gate = async () => {
    while (tourHeld || !visible) await new Promise((r) => window.setTimeout(r, 240));
  };

  // ---- Terminal ----------------------------------------------------------
  function print(text: string, cls = '') {
    const li = document.createElement('li');
    if (cls) li.className = cls;
    if (text.startsWith('$ ')) {
      const p = document.createElement('span');
      p.className = 'wb__prompt';
      p.textContent = '$';
      li.append(p, ` ${text.slice(2)}`);
    } else li.textContent = text;
    term.append(li);
    while (term.children.length > 60) term.firstElementChild?.remove();
    term.scrollTop = term.scrollHeight;
  }

  // ---- The score ---------------------------------------------------------
  function setPin(pin: Pin, on: boolean) {
    score[pin] = on;
    q(`[data-wb-pin="${pin}"]`).textContent = on ? '1' : '0';
    q(`[data-wb-pin="${pin}"]`).classList.toggle('is-on', on);
    const s = q(`[data-wb-spin="${pin}"]`);
    s.classList.toggle('is-on', on);
    s.querySelector('b')!.textContent = on ? '1' : '0';
    const row = q(`[data-wb-gate="${pin}"]`);
    row.classList.toggle('is-on', on);
    row.querySelector('em')!.textContent = on ? '1' : '0';
    const y = PINS.every((k) => score[k]);
    const was = q('[data-wb-ystat]').classList.contains('is-true');
    q('[data-wb-ystat]').textContent = `Y = ${y ? 1 : 0}`;
    q('[data-wb-ystat]').classList.toggle('is-true', y);
    q('[data-wb-y]').textContent = y ? '1' : '0';
    q('.wbp-gate').classList.toggle('is-true', y);
    const off = PINS.filter((k) => !score[k]);
    q('[data-wb-yline]').textContent = y ? 'It works, and customers are using it.' : off.length === 4 ? 'Run all four inputs.' : `Still to pass: ${off.join(', ')}.`;
    if (y && !was) {
      print('Y = 1. It works, and customers are using it.', 'is-y');
      track('Workbench finished', { page: location.pathname });
    }
  }

  // ---- Panes, on a phone ------------------------------------------------
  function setView(v: View) {
    view = v;
    root.dataset.view = v;
    for (const b of qa('[data-wb-view]')) b.setAttribute('aria-pressed', String(b.dataset.wbView === v));
    // The tracker draws only while it can be seen.
    if (META[active].preview === 'track' && (!narrow.matches || v === 'preview')) tracker.resume();
    else if (narrow.matches) tracker.pause();
  }
  /** A run's result is in the preview: from the code, go and show it. */
  function reveal() {
    if (narrow.matches && view === 'code') setView('preview');
  }

  // ---- Files -------------------------------------------------------------
  function clearRunLine() {
    root.querySelectorAll('.wb__ln.is-run').forEach((l) => l.classList.remove('is-run'));
  }

  function open(id: FileId, opts: { user?: boolean } = {}) {
    if (opts.user) stopTour();
    runId++;
    clearRunLine();
    active = id;
    const meta = META[id];
    opened.add(id);
    for (const b of qa('.wb__file')) {
      const on = b.dataset.wbOpen === id;
      b.classList.toggle('is-on', on);
      if (on) b.setAttribute('aria-current', 'true');
      else b.removeAttribute('aria-current');
    }
    for (const t of qa('[data-wb-tab]')) {
      const key = t.dataset.wbTab as FileId;
      t.hidden = !opened.has(key);
      t.classList.toggle('is-on', key === id);
    }
    for (const p of qa('[data-wb-pane]')) {
      const on = p.dataset.wbPane === id;
      p.hidden = !on;
      if (on) {
        p.scrollTop = 0;
        if (!typed.has(id) && motionAllowed()) {
          typed.add(id);
          p.classList.add('is-typing');
          window.setTimeout(() => p.classList.remove('is-typing'), 1500);
        }
      }
    }
    for (const p of qa('[data-wb-preview]')) p.hidden = p.dataset.wbPreview !== meta.preview;
    pretitle.textContent = meta.title;
    lang.textContent = meta.lang;
    pos.textContent = 'Ln 1, Col 1';
    if (meta.preview === 'track') tracker.resume();
    else tracker.pause();
    if (meta.preview === 'motor') drawMotor();
    // A file opened on a phone shows its code.
    if (narrow.matches) setView('code');
    showFile(id);
  }

  /** Under 1100 px the files run in a row that scrolls: keep the open one in it. */
  function showFile(id: FileId) {
    const row = q('.wb__tree');
    if (row.scrollWidth <= row.clientWidth) return;
    const file = q(`.wb__tree [data-wb-open="${id}"]`);
    const a = row.getBoundingClientRect();
    const b = file.getBoundingClientRect();
    const left = row.scrollLeft + b.left - a.left - (a.width - b.width) / 2;
    row.scrollTo({ left, behavior: motionAllowed() ? 'smooth' : 'auto' });
  }

  function close(id: FileId) {
    opened.delete(id);
    if (active === id) {
      const next = [...opened].pop() ?? 'readme';
      open(next, { user: true });
    } else {
      q(`[data-wb-tab="${id}"]`).hidden = true;
    }
  }

  async function walkLines(id: FileId, token: number, each = 200) {
    const pane = q(`[data-wb-pane="${id}"]`);
    const lines = pane.querySelectorAll<HTMLElement>('.wb__ln');
    for (const n of META[id].runLines) {
      if (token !== runId) return;
      clearRunLine();
      const line = lines[n - 1];
      line?.classList.add('is-run');
      pos.textContent = `Ln ${n}, Col 1`;
      if (line && pane.scrollHeight > pane.clientHeight) {
        const top = line.offsetTop - pane.clientHeight / 2;
        pane.scrollTo({ top: Math.max(0, top), behavior: motionAllowed() ? 'smooth' : 'auto' });
      }
      await wait(each);
    }
  }

  async function run(id: FileId, opts: { user?: boolean } = {}) {
    if (id !== active) open(id);
    const token = ++runId;
    print(`$ ${META[id].command}`);
    if (id === 'readme') await runReadme(token);
    if (id === 'motor') await runMotor(token);
    if (id === 'phone' || id === 'web') await runApps(token, Boolean(opts.user));
    if (id === 'track') await runTrack(token);
    if (id === 'flow') await runFlow(token, Boolean(opts.user));
    if (id === 'sql') await runReport(token);
    if (token === runId) clearRunLine();
  }

  // ---- README --------------------------------------------------------------
  async function runReadme(token: number) {
    await walkLines('readme', token, 260);
    if (token === runId) reveal();
    const on = PINS.filter((k) => score[k]);
    print(on.length === 4 ? '  all four inputs pass' : `  ${on.length} of 4 inputs pass so far`);
  }

  // ---- Motor: a real simulation --------------------------------------------
  const gains = { KP: 8, KI: 0.5, KD: 0.8 };
  const line = q<SVGPathElement>('[data-wb-line]');

  function simulate() {
    // One second and a half of the loop in motor_control.c, against a motor
    // with a little inertia and friction.
    const dt = 0.001;
    const J = 0.05;
    const b = 0.2;
    const max = 2;
    let th = 0;
    let w = 0;
    let I = 0;
    let last = 0;
    let peak = 0;
    let rise: number | null = null;
    let settle = 0;
    const pts: [number, number][] = [];
    for (let i = 0; i < 2000; i++) {
      const e = 1 - th;
      I += e * dt;
      const d = (e - last) / dt;
      last = e;
      const u = Math.max(-max, Math.min(max, gains.KP * e + gains.KI * I + gains.KD * d));
      w += ((u - b * w) / J) * dt;
      th += w * dt;
      if (th > peak) peak = th;
      if (rise === null && th >= 0.9) rise = i * dt;
      if (Math.abs(th - 1) > 0.02) settle = i * dt;
      if (i % 10 === 0) pts.push([i * dt, th]);
    }
    return { pts, rise: rise ?? 2, over: Math.max(0, (peak - 1) * 100), settle };
  }

  function drawMotor() {
    const r = simulate();
    // 0 to 2 s across, 0 to 1.6 of the goal up: the goal line is at y = 50.
    const d = r.pts.map(([t, th], i) => `${i ? 'L' : 'M'}${(t * 200).toFixed(1)} ${(190 - th * 140).toFixed(1)}`).join(' ');
    line.setAttribute('d', d);
    q('[data-wb-rise]').textContent = `${r.rise.toFixed(2)} s`;
    q('[data-wb-os]').textContent = `${r.over.toFixed(1)}%`;
    q('[data-wb-settle]').textContent = r.settle >= 1.99 ? 'over 2 s' : `${r.settle.toFixed(2)} s`;
    const pass = r.over <= 10 && r.settle <= 1;
    const v = q('[data-wb-verdict]');
    v.textContent = pass ? 'Pass: under 10% overshoot, settled inside 1 s.' : `Fault: ${r.over > 10 ? `${r.over.toFixed(0)}% overshoot is over the 10% limit` : 'it does not settle inside 1 s'}.`;
    v.classList.toggle('is-fail', !pass);
    return { ...r, pass };
  }

  async function runMotor(token: number) {
    print('  CC  motor_control.c');
    await wait(240);
    print('  simulating 2,000 steps at 1 kHz, in your browser');
    await walkLines('motor', token, 170);
    if (token !== runId) return;
    reveal();
    const r = drawMotor();
    if (motionAllowed()) {
      const len = line.getTotalLength();
      line.animate([{ strokeDasharray: `${len}`, strokeDashoffset: len }, { strokeDasharray: `${len}`, strokeDashoffset: 0 }], { duration: 900, easing: 'ease-out' });
    }
    await wait(900);
    if (token !== runId) return;
    print(`  rise ${r.rise.toFixed(2)} s, overshoot ${r.over.toFixed(1)}%, settled at ${r.settle.toFixed(2)} s`);
    print(r.pass ? '  pass' : '  fault: over the limits agreed before the build', r.pass ? 'is-pass' : 'is-fault');
    problems.textContent = r.pass ? '0' : '1';
    setPin('A', r.pass);
  }

  for (const input of qa<HTMLInputElement>('[data-wb-gain]')) {
    input.disabled = false;
    input.addEventListener('input', () => {
      const key = input.dataset.wbGain as keyof typeof gains;
      gains[key] = Number(input.value);
      const bind = q(`[data-bind="${key}"]`);
      bind.textContent = gains[key].toFixed(2);
      bind.classList.add('is-hot');
      window.setTimeout(() => bind.classList.remove('is-hot'), 500);
      const r = drawMotor();
      stopTour();
      problems.textContent = r.pass ? '0' : '1';
      setPin('A', r.pass);
    });
  }

  // ---- Apps: one record, two screens ---------------------------------------
  let result: 'pass' | 'fault' = 'pass';
  let total = 128;
  let faults = 6;
  let batch = 1042;
  const rows = q('[data-wb-rows]');
  const send = q<HTMLButtonElement>('[data-wb-send]');

  for (const b of qa<HTMLButtonElement>('[data-wb-result]')) {
    b.addEventListener('click', () => {
      result = b.dataset.wbResult as 'pass' | 'fault';
      for (const o of qa('[data-wb-result]')) o.setAttribute('aria-pressed', String(o === b));
    });
  }
  function record() {
    total += 1;
    if (result === 'fault') faults += 1;
    q('[data-wb-total]').textContent = String(total);
    q('[data-wb-faults]').textContent = String(faults);
    const li = document.createElement('li');
    li.className = 'is-new';
    const s = document.createElement('span');
    s.textContent = String(batch);
    const i = document.createElement('i');
    i.textContent = result === 'pass' ? 'Pass' : 'Fault';
    li.append(s, i);
    rows.prepend(li);
    rows.lastElementChild?.remove();
    print(`  record ${batch} saved: ${result}`);
    print('  dashboard updated from the same record');
    batch += 1;
    q('.wbp-h').textContent = `Batch ${batch}`;
    setPin('B', true);
  }
  send.addEventListener('click', () => {
    touched = true;
    stopTour();
    if (active !== 'phone' && active !== 'web') return;
    record();
  });
  async function runApps(token: number, user: boolean) {
    print('  phone and dashboard ready');
    await walkLines(active, token, 200);
    if (token !== runId) return;
    reveal();
    if (user) {
      print('  press Send on the phone');
      return;
    }
    send.classList.add('is-press');
    await wait(260);
    send.classList.remove('is-press');
    if (token === runId) record();
  }

  // ---- Tracker: a real Kalman filter ---------------------------------------
  const tracker = (() => {
    const canvas = q<HTMLCanvasElement>('[data-wb-canvas]');
    const ctx = canvas.getContext('2d')!;
    const rawEl = q('[data-wb-raw]');
    const estEl = q('[data-wb-est]');
    let raf = 0;
    let running = false;
    let t = 0;
    let frames = 0;
    let rawSum = 0;
    let estSum = 0;
    let pointer: { x: number; y: number } | null = null;
    const dots: [number, number][] = [];
    const trail: [number, number][] = [];

    // Position and velocity on each axis, with the same matrices as track.py.
    const dt = 1 / 60;
    const qp = 0.5;
    const qv = 120;
    const r0 = 64;
    const axis = () => ({ x: 0, v: 0, p: [500, 0, 0, 500] as [number, number, number, number] });
    let ax = axis();
    let ay = axis();
    const step = (a: ReturnType<typeof axis>, z: number) => {
      // Predict.
      a.x += a.v * dt;
      const [p00, p01, p10, p11] = a.p;
      const n00 = p00 + dt * (p10 + p01) + dt * dt * p11 + qp;
      const n01 = p01 + dt * p11;
      const n10 = p10 + dt * p11;
      const n11 = p11 + qv;
      // Update.
      const s = n00 + r0;
      const k0 = n00 / s;
      const k1 = n10 / s;
      const y = z - a.x;
      a.x += k0 * y;
      a.v += k1 * y;
      a.p = [(1 - k0) * n00, (1 - k0) * n01, n10 - k1 * n00, n11 - k1 * n01];
    };
    const gauss = () => Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(2 * Math.PI * Math.random());

    // The canvas's size comes from an observer, so drawing a frame never makes
    // the browser lay the page out.
    let cw = 0;
    let ch = 0;
    new ResizeObserver((entries) => {
      const r = entries[0].contentRect;
      cw = r.width;
      ch = r.height;
    }).observe(canvas);
    const size = () => {
      const d = Math.min(2, window.devicePixelRatio || 1);
      if (canvas.width !== Math.round(cw * d)) {
        canvas.width = Math.round(cw * d);
        canvas.height = Math.round(ch * d);
      }
      return { w: cw, h: ch, d };
    };

    /** The same filter on the test path, as fast as it computes: what the
     *  terminal reports, whatever the screen's frame rate. */
    const simulate = (n: number) => {
      const w = 400;
      const h = 190;
      const fx = axis();
      const fy = axis();
      let raw = 0;
      let est = 0;
      for (let i = 0; i < n; i++) {
        const s = i * dt;
        const tx = w / 2 + w * 0.38 * Math.sin(s * 0.9);
        const ty = h / 2 + h * 0.34 * Math.sin(s * 1.7 + 0.8);
        const mx = tx + gauss() * 8;
        const my = ty + gauss() * 8;
        if (i === 0) {
          fx.x = mx;
          fy.x = my;
        }
        step(fx, mx);
        step(fy, my);
        if (i >= 30) {
          raw += Math.hypot(mx - tx, my - ty);
          est += Math.hypot(fx.x - tx, fy.x - ty);
        }
      }
      return { frames: n, raw: raw / (n - 30), est: est / (n - 30) };
    };

    const frame = () => {
      raf = 0;
      if (!running) return;
      const { w, h, d } = size();
      if (!w) {
        raf = requestAnimationFrame(frame);
        return;
      }
      t += dt;
      const tx = pointer ? pointer.x : w / 2 + (w * 0.38) * Math.sin(t * 0.9);
      const ty = pointer ? pointer.y : h / 2 + (h * 0.34) * Math.sin(t * 1.7 + 0.8);
      const mx = tx + gauss() * 8;
      const my = ty + gauss() * 8;
      if (frames === 0) {
        ax = axis();
        ay = axis();
        ax.x = mx;
        ay.x = my;
      }
      step(ax, mx);
      step(ay, my);
      frames++;
      if (frames > 30) {
        rawSum += Math.hypot(mx - tx, my - ty);
        estSum += Math.hypot(ax.x - tx, ay.x - ty);
      }
      dots.push([mx, my]);
      if (dots.length > 90) dots.shift();
      trail.push([ax.x, ay.x]);
      if (trail.length > 90) trail.shift();

      ctx.setTransform(d, 0, 0, d, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = '#8C8C8C';
      for (const [x, y] of dots) ctx.fillRect(x - 1.5, y - 1.5, 3, 3);
      ctx.strokeStyle = '#C6F432';
      ctx.lineWidth = 2;
      ctx.beginPath();
      trail.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
      ctx.stroke();
      ctx.fillStyle = '#C6F432';
      ctx.beginPath();
      ctx.arc(ax.x, ay.x, 5, 0, Math.PI * 2);
      ctx.fill();
      // Where the filter says it will be in a quarter of a second.
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(ax.x + ax.v * 0.25, ay.x + ay.v * 0.25, 7, 0, Math.PI * 2);
      ctx.stroke();

      if (frames % 20 === 0 && frames > 30) {
        const n = frames - 30;
        rawEl.textContent = `${(rawSum / n).toFixed(1)} px`;
        estEl.textContent = `${(estSum / n).toFixed(1)} px`;
      }
      raf = requestAnimationFrame(frame);
    };

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      pointer = { x: e.clientX - r.left, y: e.clientY - r.top };
    };
    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerleave', () => (pointer = null));

    return {
      resume() {
        if (!motionAllowed()) return;
        running = true;
        if (!raf) raf = requestAnimationFrame(frame);
      },
      pause() {
        running = false;
      },
      stats: () => ({ frames, raw: frames > 30 ? rawSum / (frames - 30) : 0, est: frames > 30 ? estSum / (frames - 30) : 0 }),
      simulate,
      reset() {
        frames = 0;
        rawSum = 0;
        estSum = 0;
        dots.length = 0;
        trail.length = 0;
      },
    };
  })();

  async function runTrack(token: number) {
    tracker.reset();
    tracker.resume();
    print('  filtering noisy detections of a moving point, in your browser');
    await walkLines('track', token, 220);
    if (token === runId) reveal();
    await wait(1200);
    if (token !== runId) return;
    // The verdict comes from 600 frames of the test path, computed now, so it
    // does not depend on how fast this screen draws. The box above keeps
    // running the same filter live, on your pointer if it is there.
    const s = tracker.simulate(600);
    print(`  ${s.frames} frames on the test path: detections off by ${s.raw.toFixed(1)} px, filter off by ${s.est.toFixed(1)} px`);
    const pass = s.est < s.raw;
    print(pass ? '  pass' : '  fault: the filter should beat the raw detections', pass ? 'is-pass' : 'is-fault');
    setPin('C', pass);
  }

  // ---- Automation ----------------------------------------------------------
  const nodes = qa('[data-wb-node]');
  const approve = q<HTMLButtonElement>('[data-wb-approve]');
  const reject = q<HTMLButtonElement>('[data-wb-reject]');
  let decide: ((yes: boolean) => void) | null = null;
  approve.addEventListener('click', () => {
    stopTour();
    decide?.(true);
  });
  reject.addEventListener('click', () => {
    stopTour();
    decide?.(false);
  });

  async function runFlow(token: number, user: boolean) {
    nodes.forEach((n) => n.classList.remove('is-on', 'is-wait'));
    reveal();
    const steps = ['  read   item: blue case, quantity: 40, needed by: Friday', '  match  customer found', '  check  stock: 120', '  draft  reply written'];
    for (let i = 0; i < steps.length; i++) {
      if (token !== runId) return;
      nodes[i].classList.add('is-on');
      print(steps[i]);
      await walkLines('flow', token, 0);
      await wait(420);
    }
    if (token !== runId) return;
    nodes[4].classList.add('is-wait');
    print('  ask    waiting for a person');
    approve.disabled = false;
    reject.disabled = false;
    const yes = await new Promise<boolean>((res) => {
      decide = res;
      if (!user) window.setTimeout(() => decide?.(true), motionAllowed() ? 1500 : 0);
    });
    decide = null;
    approve.disabled = true;
    reject.disabled = true;
    if (token !== runId) return;
    nodes[4].classList.remove('is-wait');
    if (!yes) {
      print('  ask    sent back, nothing went out');
      nodes[3].classList.remove('is-on');
      return;
    }
    nodes[4].classList.add('is-on');
    await wait(300);
    nodes[5].classList.add('is-on');
    print('  send   approved, reply sent, record saved');
    print('  pass', 'is-pass');
    setPin('C', true);
  }

  // ---- Report --------------------------------------------------------------
  const DATA: Record<'30' | '90', [string, number, number, number][]> = {
    '30': [['Search', 41, 21, 5], ['Referral', 12, 9, 3], ['Paid', 26, 6, 1], ['Social', 7, 2, 0]],
    '90': [['Search', 118, 57, 14], ['Referral', 31, 24, 8], ['Paid', 74, 19, 4], ['Social', 22, 5, 1]],
  };
  let range: '30' | '90' = '30';
  function drawReport() {
    const body = q('[data-wb-table]');
    const rowsData = [...DATA[range]].sort((a, b) => b[2] - a[2]);
    body.replaceChildren(
      ...rowsData.map((r) => {
        const tr = document.createElement('tr');
        for (const v of r) {
          const td = document.createElement('td');
          td.textContent = String(v);
          tr.append(td);
        }
        return tr;
      }),
    );
    const enq = rowsData.reduce((n, r) => n + r[1], 0);
    const qual = rowsData.reduce((n, r) => n + r[2], 0);
    q('[data-wb-enq]').textContent = String(enq);
    q('[data-wb-qual]').textContent = String(qual);
    q('[data-bind="range"]').textContent = `${range} days`;
    return { enq, qual, rows: rowsData.length };
  }
  for (const b of qa<HTMLButtonElement>('[data-wb-range]')) {
    b.addEventListener('click', () => {
      stopTour();
      range = b.dataset.wbRange as '30' | '90';
      for (const o of qa('[data-wb-range]')) o.setAttribute('aria-pressed', String(o === b));
      const r = drawReport();
      print(`$ ${META.sql.command}`);
      print(`  ${r.rows} rows, ${r.qual} qualified of ${r.enq} enquiries, sample rows`);
      setPin('D', true);
    });
  }
  async function runReport(token: number) {
    await walkLines('sql', token, 220);
    if (token !== runId) return;
    reveal();
    const r = drawReport();
    print(`  ${r.rows} rows, ${r.qual} qualified of ${r.enq} enquiries, sample rows`);
    print('  pass', 'is-pass');
    setPin('D', true);
  }

  // ---- The tour ------------------------------------------------------------
  function stopTour() {
    touring = false;
    tourBtn.hidden = true;
  }
  async function tour() {
    if (touring || touched) return;
    touring = true;
    tourBtn.hidden = false;
    for (const id of TOUR) {
      await gate();
      if (!touring) return;
      open(id);
      await wait(1000);
      await gate();
      if (!touring) return;
      await run(id);
      await wait(1500);
    }
    stopTour();
  }

  // ---- Controls ------------------------------------------------------------
  for (const b of qa<HTMLButtonElement>('[data-wb-open]')) {
    b.addEventListener('click', () => {
      touched = true;
      open(b.dataset.wbOpen as FileId, { user: true });
    });
  }
  for (const b of qa<HTMLButtonElement>('[data-wb-close]')) {
    b.addEventListener('click', () => {
      touched = true;
      close(b.dataset.wbClose as FileId);
    });
  }
  for (const b of qa<HTMLButtonElement>('[data-wb-view]')) {
    b.addEventListener('click', () => {
      touched = true;
      stopTour();
      setView(b.dataset.wbView as View);
    });
  }
  setView('code');
  narrow.addEventListener('change', () => setView(view));

  runBtn.hidden = false;
  runBtn.addEventListener('click', () => {
    touched = true;
    stopTour();
    run(active, { user: true });
  });
  tourBtn.addEventListener('click', () => {
    tourHeld = !tourHeld;
    tourBtn.textContent = tourHeld ? 'Play the tour' : 'Pause the tour';
  });

  maxBtn.hidden = false;
  const setMax = (on: boolean) => {
    root.classList.toggle('is-max', on);
    maxBtn.setAttribute('aria-pressed', String(on));
    maxBtn.setAttribute('aria-label', on ? 'Back to the page' : 'Fill the screen');
    document.documentElement.classList.toggle('menu-open', on);
  };
  maxBtn.addEventListener('click', () => setMax(!root.classList.contains('is-max')));
  root.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && root.classList.contains('is-max')) {
      setMax(false);
      maxBtn.focus();
    }
  });

  window.addEventListener('wh:motion', () => {
    if (!motionAllowed()) {
      tracker.pause();
      stopTour();
    } else if (META[active].preview === 'track') tracker.resume();
  });

  // Starts once it is properly on screen, and only if nobody has touched it.
  new IntersectionObserver(
    (entries) => {
      visible = entries[0].isIntersecting;
      if (!visible) tracker.pause();
      else {
        if (META[active].preview === 'track') tracker.resume();
        if (motionAllowed()) tour();
      }
    },
    { threshold: 0.35 },
  ).observe(root);

  drawMotor();
  print(`$ git log --oneline -1`);
  print('  one repository, four inputs');
}
