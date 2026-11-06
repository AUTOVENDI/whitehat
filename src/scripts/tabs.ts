// Tabs: arrow keys move between them, and pointing at one is enough where the
// markup asks for it. Without this script every panel shows.
for (const root of document.querySelectorAll<HTMLElement>('[data-tabs]')) {
  const tabs = Array.from(root.querySelectorAll<HTMLElement>('[data-tab]'));
  const panels = Array.from(root.querySelectorAll<HTMLElement>('[data-panel]'));
  const hover = root.hasAttribute('data-tabs-hover');

  const select = (i: number, focus = false) => {
    tabs.forEach((t, n) => {
      const on = n === i;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      panels[n]?.classList.toggle('is-on', on);
    });
    root.dataset.at = String(i);
    root.style.setProperty('--at', String(i));
    if (focus) tabs[i].focus();
  };

  tabs.forEach((t, i) => {
    t.addEventListener('click', () => select(i));
    if (hover) t.addEventListener('pointerenter', (e) => e.pointerType === 'mouse' && select(i));
    t.addEventListener('keydown', (e) => {
      const next = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? i - 1 : null;
      if (next === null) return;
      e.preventDefault();
      select((next + tabs.length) % tabs.length, true);
    });
  });
}
