// Runs inside a real window of the debug build (src-tauri/src/debug_driver.rs), put in
// front of main.js / studio.js by scripts/theme-studio-app-check.mjs.
const invoke = (cmd, args = {}) => window.__TAURI_INTERNALS__.invoke(cmd, args);
const report = (key, value) =>
  invoke('debug_report', { line: JSON.stringify({ key, value: value ?? null }) });
// a hidden window (locked screen, behind others) gets no frames and only slow timers:
// message events are not slowed down
const tick = () =>
  new Promise((r) => {
    const c = new MessageChannel();
    c.port1.onmessage = () => (c.port1.close(), r());
    c.port2.postMessage(0);
  });
const pause = async (ms) => {
  const end = performance.now() + ms;
  while (performance.now() < end) await tick();
};
if (document.visibilityState === 'hidden') {
  window.requestAnimationFrame = (run) => (tick().then(() => run(performance.now())), 1);
}
const until = async (probe, what, ms = 15000) => {
  const end = Date.now() + ms;
  for (;;) {
    const value = probe();
    if (value) return value;
    if (Date.now() > end) throw new Error(`timed out: ${what}`);
    await pause(50);
  }
};
const drive = (run) =>
  run().catch((e) =>
    report('error', `${e?.message ?? e} | ${document.body.innerText.slice(-200)}`),
  );
const type = (field, text, event) => {
  field.value = text;
  field.dispatchEvent(new Event(event, { bubbles: true }));
};
const press = (target, key, more = {}) =>
  target.dispatchEvent(
    new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true, ...more }),
  );
