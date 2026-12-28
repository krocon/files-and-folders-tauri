// The main window: opens a.yml from the list with the shortcut, b.txt with the command, and
// closes the app at the end – while b.txt has unsaved text.
drive(async () => {
  const mac = navigator.platform.startsWith('Mac');
  // the innermost element with the name (the extension has a column of its own)
  const row = await until(
    () =>
      [...document.querySelectorAll('app-file-panel *')]
        .filter((e) => /^a(\.yml)?$/.test(e.textContent.trim()) && e.offsetHeight > 0)
        .at(-1),
    'a.yml in the list',
    10000,
  );
  const { x, y, height } = row.getBoundingClientRect();
  const at = { bubbles: true, composed: true, clientX: x + 5, clientY: y + height / 2, buttons: 1 };
  for (const type of ['pointerdown', 'mousedown', 'pointerup', 'mouseup', 'click'])
    row.dispatchEvent(new (type.startsWith('pointer') ? PointerEvent : MouseEvent)(type, at));
  await pause(300);
  const f4 = { code: 'F4', metaKey: mac, ctrlKey: !mac, composed: true };
  const { files } = window.__FNF_CHECK__;
  // two in the same moment: the second one must not hide the first
  press(document.activeElement ?? document.body, 'F4', f4);
  await invoke('editor_open', { path: files.b });
  await invoke('editor_open', { path: files.b }); // the same window, not a second one
  for (const key of ['folder', 'binary', 'big'])
    await report(
      key,
      await invoke('editor_open', { path: files[key] }).then(
        () => 'opened',
        (e) => e.code,
      ),
    );
  // the check says when: it puts a file there
  const quit = () =>
    invoke('list_directory', { path: files.signals }).then((l) => l.entries.length);
  for (const end = Date.now() + 40000; !(await quit()) && Date.now() < end;) await pause(200);
  await invoke('close_main_window');
  await report('quit-asked', true);
});
