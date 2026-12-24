// The main window: opens the live colour editor through the command palette, then says
// what the studio's changes did here.
drive(async () => {
  await until(() => document.querySelectorAll('app-file-list').length >= 2, 'the app');
  await pause(800);
  const mac = navigator.platform.startsWith('Mac');
  press(document.body, 'P', { code: 'KeyP', shiftKey: true, metaKey: mac, ctrlKey: !mac });
  const field = await until(
    () => document.querySelector('app-command-palette input'),
    'the palette',
  );
  type(field, 'Edit colours live', 'input');
  await pause(500);
  press(field, 'Enter', { code: 'Enter' });
  const bg = () => document.documentElement.style.getPropertyValue('--color-list-bg').trim();
  await report('before', bg());
  await until(() => bg() === '#ff0000', 'the colour of the studio');
  await report('followed', {
    token: bg(),
    // the inactive panel (the active one has colours of its own)
    lists: [...document.querySelectorAll('.ge-table')].map((t) =>
      getComputedStyle(t).getPropertyValue('--ge-table-bg').trim(),
    ),
  });

  // the pointer (085) in this WebView: tokens and what a look costs
  const overlay = await until(() => document.querySelector('app-pick-overlay'), 'the pointer');
  await report('visible', { state: document.visibilityState, focus: document.hasFocus() });
  const look = async (x, y) => {
    window.dispatchEvent(new PointerEvent('pointermove', { clientX: x, clientY: y }));
    await pause(90);
    return [...overlay.querySelectorAll('[data-token]')].map((r) => r.dataset.token);
  };
  const middle = (el) => {
    const r = el.getBoundingClientRect();
    return [r.left + r.width / 2, r.top + r.height / 2];
  };
  const found = {};
  for (const [key, selector] of Object.entries({
    tab: 'app-tab-bar.fnf-active-panel .tab.selected',
    status: 'footer.status',
    button: '.fbtn',
    keycap: 'kbd.badge',
  })) {
    found[key] = await look(...middle(document.querySelector(selector)));
  }
  await report('tokens', found);
  const ms = [];
  const looks = document.visibilityState === 'visible' ? 60 : 8;
  for (let i = 0; i < looks; i++) {
    await look((i * 137) % innerWidth, (i * 89) % innerHeight);
    ms.push(Number(overlay.dataset.probeMs));
  }
  ms.sort((a, b) => a - b);
  await report('ms', {
    median: ms[looks >> 1],
    p95: ms[Math.floor(looks * 0.95)],
    max: ms[looks - 1],
  });
  window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', code: 'Escape' }));
  await until(() => !document.querySelector('app-pick-overlay'), 'the end of the pointer');
  await report(
    'clean',
    !document.querySelector('#fnf-probe') && !document.documentElement.className,
  );
  await pause(1500); // the studio closes itself
  const { session } = await invoke('load_session', {});
  await invoke('save_session', { session });
  await report('session', true);
});
