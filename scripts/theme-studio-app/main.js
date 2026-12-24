// The main window: opens the live colour editor through the command palette, then says
// what the studio's changes did here.
drive(async () => {
  await until(() => document.querySelectorAll('app-file-list').length >= 2, 'the app');
  await pause(800);
  const mac = navigator.platform.startsWith('Mac');
  press(document.body, 'P', { code: 'KeyP', shiftKey: true, metaKey: mac, ctrlKey: !mac });
  const field = await until(() => document.querySelector('app-command-palette input'), 'the palette');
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
});
