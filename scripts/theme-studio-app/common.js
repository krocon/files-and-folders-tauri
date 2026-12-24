// Runs inside a real window of the debug build (src-tauri/src/debug_driver.rs), put in
// front of main.js / studio.js by scripts/theme-studio-app-check.mjs.
const invoke = (cmd, args = {}) => window.__TAURI_INTERNALS__.invoke(cmd, args);
const report = (key, value) =>
  invoke('debug_report', { line: JSON.stringify({ key, value: value ?? null }) });
const until = async (probe, what, ms = 15000) => {
  const end = Date.now() + ms;
  for (;;) {
    const value = probe();
    if (value) return value;
    if (Date.now() > end) throw new Error(`timed out: ${what}`);
    await new Promise((r) => setTimeout(r, 50));
  }
};
const pause = (ms) => new Promise((r) => setTimeout(r, ms));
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
