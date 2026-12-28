// An editor window. a.yml: edit, save, another program writes it, overwrite, close.
// b.txt: edit and leave it unsaved – the app is closed meanwhile.
drive(async () => {
  const mac = navigator.platform.startsWith('Mac');
  const el = (id) => document.querySelector(`[data-id="${id}"]`);
  const area = () => document.querySelector('editlicious-editor');
  const deep = () => {
    let a = document.activeElement;
    while (a?.shadowRoot?.activeElement) a = a.shadowRoot.activeElement;
    return a;
  };
  const inside = (el) => {
    const r = el.getBoundingClientRect();
    const at = el.shadowRoot?.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
    return at === el ? null : at;
  };
  const bad = [];
  document.addEventListener('securitypolicyviolation', (e) =>
    bad.push(`${e.violatedDirective} ${e.blockedURI}`),
  );
  await until(() => el('save') && !document.querySelector('.wait'), 'the text', 30000);
  const name = el('path').textContent.trim().split('/').at(-1);
  await report('ready', {
    name,
    ms: Math.round(performance.now()),
    text: await area().getValue(),
    status: `${el('encoding').textContent.trim()} ${el('eol').selectedOptions[0].text.trim()}`,
    save: el('save').disabled,
    colours: ['--ed-bg', '--ed-text', '--syn-keyword'].map((n) => area().style.getPropertyValue(n)),
    lang: area().uiLanguage,
    // what is under the middle of the text: a line, not the bare component
    drawn: inside(area())?.className,
    height: inside(area())?.getBoundingClientRect().height,
    focus: deep()?.tagName,
  });
  const mod = { metaKey: mac, ctrlKey: !mac, composed: true };
  const refused = (cmd, args) =>
    invoke(cmd, args).then(
      () => 'allowed',
      (e) => e.code ?? String(e),
    );

  // not the button: it is off while the text is being written, too
  const saved = () => !document.title.startsWith('●');

  if (name === 'a.yml') {
    await report('gate', [
      await refused('list_directory', { path: '/' }),
      await refused('editor_open', { path: '/etc/hosts' }),
      await refused('save_settings', { settings: {} }),
    ]);
    await area().runCommand({ type: 'selectAll' });
    await area().replaceSelection('ä: 2\r\n');
    await until(() => !el('save').disabled, 'the text is unsaved');
    press(deep(), 's', { code: 'KeyS', ...mod });
    await until(saved, 'saved');
    // the check writes the file as soon as it hears of this
    const before = (await invoke('editor_check')).modifiedNs;
    await report('saved', { focus: deep()?.tagName });
    for (const end = Date.now() + 20000; Date.now() < end; await pause(100))
      if ((await invoke('editor_check')).modifiedNs !== before) break;
    window.dispatchEvent(new Event('focus'));
    await until(() => el('disk'), 'the banner');
    await area().replaceSelection('ö');
    await until(() => !el('save').disabled, 'unsaved again');
    press(deep(), 's', { code: 'KeyS', ...mod });
    await until(() => el('overwrite'), 'the question about the conflict');
    await report('conflict', { focus: deep()?.dataset.id });
    el('overwrite').click();
    await until(() => !el('overwrite') && saved(), 'overwritten');
    await report('overwritten', bad);
    await pause(200);
    press(deep(), 'w', { code: 'KeyW', ...mod });
    return;
  }

  if (name === 'b.txt') {
    await area().replaceSelection('not saved ');
    await until(() => !el('save').disabled, 'the text is unsaved');
    await report('unsaved', true);
    await until(() => el('save-close'), 'the question', 40000);
    await report('asked', { focus: deep()?.dataset.id });
    el('save-close').click();
  }
});
