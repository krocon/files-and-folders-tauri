// The main window of scripts/image-drop-app-check.mjs: a drag without paths, as Tauri
// reports a picture dragged out of a browser, dropped on the left list.
drive(async () => {
  const list = await until(
    () => document.querySelector('app-file-panel app-file-list'),
    'the left list',
  );
  await pause(500);
  const image = await invoke('dragged_image');
  // only the host: the address stays out of the output
  await report('dragged', image ? { host: new URL(image.url).host } : null);
  if (!image) return;
  const box = list.getBoundingClientRect();
  const position = {
    x: Math.round(box.left + box.width / 2),
    y: Math.round(box.top + box.height * 0.7),
  };
  const emit = (event, payload) => invoke('plugin:event|emit', { event, payload });
  const ghost = () => document.querySelector('app-drag-ghost .what')?.textContent ?? '';
  await emit('tauri://drag-enter', { paths: [], position });
  await until(() => ghost().includes('Save image here'), 'the hint at the pointer');
  await report('hint', ghost());
  await emit('tauri://drag-drop', { paths: [], position });
  const picture = /[^\n]*\.(jpe?g|png|gif|webp|avif|svg|bmp|tiff|ico|heic)\b/i;
  const row = await until(() => picture.exec(list.innerText)?.[0], 'the file in the list', 40000);
  await report('listed', row.trim().slice(0, 120));
});
