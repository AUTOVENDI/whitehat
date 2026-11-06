// Plays the scenes (src/components/scenes). Each step adds a class to the stage
// (s1, s2, and so on) and the stylesheet does the rest. A scene plays only
// while it is on screen. Press a step to stop on it, and Play to carry on. With
// motion off, it stays on its finished state with the steps still pressable.
import { motionAllowed } from './theme';

function setup(root: HTMLElement) {
  const stage = root.querySelector<HTMLElement>('[data-scene-stage]')!;
  const steps = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-scene-step]'));
  const toggle = root.querySelector<HTMLButtonElement>('[data-scene-toggle]')!;
  const times = (root.dataset.times || '').split(',').map(Number);
  const video = root.querySelector<HTMLVideoElement>('video[data-src]');
  const last = steps.length - 1;

  let at = last;
  let timer = 0;
  let visible = false;
  let held = false; // the visitor stopped it

  const show = (n: number) => {
    at = n;
    steps.forEach((b, i) => {
      stage.classList.toggle(`s${i + 1}`, i <= n);
      b.classList.toggle('is-done', i < n);
      b.classList.toggle('is-now', i === n);
      if (i === n) b.setAttribute('aria-current', 'step');
      else b.removeAttribute('aria-current');
    });
  };

  const playing = () => visible && !held && motionAllowed();

  const stop = () => {
    clearTimeout(timer);
    timer = 0;
  };

  const tick = () => {
    if (!playing()) return;
    timer = window.setTimeout(() => {
      show(at >= last ? 0 : at + 1);
      tick();
    }, times[at] ?? 2400);
  };

  const label = () => {
    toggle.hidden = !motionAllowed();
    toggle.textContent = held ? 'Play' : 'Pause';
    toggle.setAttribute('aria-pressed', String(held));
  };

  const syncVideo = () => {
    if (!video) return;
    if (playing()) {
      if (!video.src) video.src = video.dataset.src!;
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  };

  const resume = () => {
    stop();
    label();
    syncVideo();
    root.classList.toggle('is-playing', playing());
    if (playing()) tick();
  };

  for (const b of steps) {
    b.disabled = false;
    b.addEventListener('click', () => {
      held = true;
      stop();
      show(Number(b.dataset.sceneStep));
      label();
      syncVideo();
      root.classList.remove('is-playing');
    });
  }
  toggle.addEventListener('click', () => {
    held = !held;
    if (!held && at >= last) show(0);
    resume();
  });

  window.addEventListener('wh:motion', () => {
    if (!motionAllowed()) show(last);
    resume();
  });

  let started = false;
  new IntersectionObserver(
    (entries) => {
      visible = entries[0].isIntersecting;
      if (visible && !started && motionAllowed() && !held) {
        started = true;
        show(0);
      }
      resume();
    },
    { threshold: 0.3 },
  ).observe(stage);

  show(last);
  label();
}

document.querySelectorAll<HTMLElement>('[data-scene]').forEach(setup);
