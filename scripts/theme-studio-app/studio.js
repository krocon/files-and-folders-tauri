// The studio window: edits, tries a command it must not call, saves a copy, closes itself.
drive(async () => {
  await until(() => document.querySelector('app-studio-footer'), 'the studio');
  const name = document.querySelector('app-studio-header input[type=text]').value;
  await report('open', { name, rows: document.querySelectorAll('.token').length });
  const refused = await invoke('list_directory', { path: null }).then(
    () => 'ALLOWED',
    (e) => e.code,
  );
  await report('gate', refused);
  await report(
    'gate-host',
    await invoke('theme_studio_host_send', { msg: { type: 'language', language: 'de' } }).then(
      () => 'ALLOWED',
      (e) => e.code,
    ),
  );
  document.querySelector('[data-key="--color-list-bg"]').click();
  const field = await until(() => document.querySelector('app-color-editor input.hex'), 'field');
  type(field, '#ff0000', 'change');
  await pause(700);
  document.querySelector('app-studio-footer [data-id=save]').click();
  const status = () => document.querySelector('app-studio-footer [role=status]').textContent;
  await until(() => status().startsWith('Saved') || status().startsWith('Not'), 'saving');
  await report('saved', status());
  await report('size', { width: innerWidth, height: innerHeight });
  // the grip at the lower edge: 40 px taller, the upper edge stays
  press(document.querySelector('app-studio-grip'), 'ArrowDown');
  await pause(300);
  const pointer = document.querySelector('[data-id=pointer]');
  pointer.click();
  await until(() => pointer.getAttribute('aria-pressed') === 'true', 'the pointer');
  await until(() => pointer.getAttribute('aria-pressed') === 'false', 'the end of it', 60000);
  await report('pointer-off', true);
  document.querySelector('app-studio-footer [data-id=close]').click();
});
