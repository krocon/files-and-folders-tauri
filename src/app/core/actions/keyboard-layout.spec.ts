import { Platform } from './platform';
import {
  capOf,
  guessLayout,
  keyboardRows,
  keyName,
  keyOf,
  layoutEvidence,
  LAYOUT_IDS,
  LayoutId,
  shortcutLabel,
} from './keyboard-layout';
import { DEFAULT_KEYMAPS } from './keymap';
import {
  canonicalShortcut,
  eventKey,
  KeyEventLike,
  NO_MODIFIERS,
  parseShortcut,
  strokeFromEvent,
  strokeToString,
} from './shortcut';

const PLATFORMS: readonly Platform[] = ['macos', 'windows', 'linux'];
const all = LAYOUT_IDS.flatMap((layout) => PLATFORMS.map((platform) => ({ layout, platform })));
const drawn = (layout: LayoutId, platform: Platform, numpad = true) =>
  keyboardRows(layout, platform, numpad).flatMap((r) => r.flatMap((x) => ('code' in x ? [x] : [])));

const ev = (key: string, code: string, init: Partial<KeyEventLike> = {}): KeyEventLike => ({
  key,
  code,
  ctrlKey: false,
  metaKey: false,
  altKey: false,
  shiftKey: false,
  ...init,
});

describe('keyboard layouts (design 092 §4.1)', () => {
  it('every row has the same width, every key is there once', () => {
    for (const { layout, platform } of all) {
      for (const [numpad, width] of [
        [false, 18.25],
        [true, 22.5],
      ] as const) {
        const rows = keyboardRows(layout, platform, numpad);
        expect(rows).toHaveLength(6);
        for (const [i, row] of rows.entries()) {
          const sum = row.reduce((n, x) => n + ('code' in x ? x.width : x.gap), 0);
          expect(sum, `${layout} ${platform} row ${i}`).toBe(width);
        }
      }
      const codes = drawn(layout, platform).map((k) => k.code);
      expect(new Set(codes).size, `${layout} ${platform}`).toBe(codes.length);
    }
  });

  // [layout, code, cap, name in the shortcut file]
  const KEYS: readonly [LayoutId, string, string, string | null][] = [
    ['us', 'KeyY', 'Y', 'Y'],
    ['us', 'KeyZ', 'Z', 'Z'],
    ['us', 'BracketLeft', '[', '['],
    ['us', 'Backslash', '\\', '\\'],
    ['us', 'Backquote', '`', '`'],
    ['de', 'KeyY', 'Z', 'Z'],
    ['de', 'KeyZ', 'Y', 'Y'],
    ['de', 'KeyR', 'R', 'R'],
    ['de', 'Digit7', '7', '7'],
    ['de', 'BracketLeft', 'Ü', '['],
    ['de', 'BracketRight', '+', ']'],
    ['de', 'Semicolon', 'Ö', ';'],
    ['de', 'Quote', 'Ä', "'"],
    ['de', 'Backslash', '#', '\\'],
    ['de', 'Minus', 'ß', '-'],
    ['de', 'Equal', '´', '='],
    ['de', 'Slash', '-', '/'],
    ['de', 'Comma', ',', ','],
    ['de', 'Backquote', '^', '`'],
    ['de', 'IntlBackslash', '<', '<'],
    ['de', 'F5', 'F5', 'F5'],
    ['de', 'Escape', 'Esc', 'Escape'],
    ['de', 'NumpadAdd', 'Num+', 'NumpadAdd'],
    ['de', 'NumpadEnter', '↩', 'Enter'],
    ['de', 'ShiftLeft', '⇧', null],
    ['de', 'MetaLeft', '⌘', null],
    ['de', 'CapsLock', '⇪', null],
  ];
  it.each(KEYS)('%s %s is labelled %s and called %s', (layout, code, cap, name) => {
    expect(capOf(layout, code, 'macos')).toBe(cap);
    expect(keyName(layout, code, 'macos', NO_MODIFIERS)).toBe(name);
  });

  it('⌥ on the Mac hides the letter: the key labelled Z is Y then, as in a real event', () => {
    const alt = { ...NO_MODIFIERS, alt: true };
    // measured on a German keyboard: ⌥ and ⌥⌘ type Ω, ⌃⌥ types z
    expect(strokeFromEvent(ev('Ω', 'KeyY', { altKey: true }), 'macos')?.key).toBe('Y');
    expect(keyName('de', 'KeyY', 'macos', alt)).toBe('Y');
    expect(keyName('de', 'KeyY', 'macos', { ...alt, mod: true })).toBe('Y');
    expect(keyName('de', 'KeyY', 'macos', { ...alt, ctrl: true })).toBe('Z');
    expect(keyName('de', 'KeyY', 'windows', alt)).toBe('Z');
    // so the label names the key to press
    expect(shortcutLabel('Alt+Y', 'macos', 'de')).toBe('⌥Z');
    expect(shortcutLabel('Ctrl+Alt+Y', 'macos', 'de')).toBe('⌃⌥Y');
    expect(shortcutLabel('Alt+Y', 'windows', 'de')).toBe('Alt+Y');
  });

  it('^ and < have one name each, whatever modifier and whichever code WebKit gives (M7)', () => {
    const name = (key: string, code: string, platform: Platform = 'macos') =>
      eventKey(ev(key, code), platform);
    // WKWebView: the two codes are swapped; these are the characters macOS types
    for (const key of ['Dead', '°', '^', '„', '“']) {
      expect(name(key, 'IntlBackslash'), key).toBe('`');
    }
    for (const key of ['<', '>', '≤', '≥']) {
      expect(name(key, 'Backquote'), key).toBe('<');
      expect(name(key, 'IntlBackslash'), key).toBe('<'); // Chromium
    }
    for (const key of ['<', '>', '|']) {
      expect(name(key, 'IntlBackslash', 'windows'), key).toBe('<');
    }
    expect(name('Dead', 'Backquote', 'windows')).toBe('`');
    expect(name('~', 'Backquote')).toBe('`');
    // British and Brazilian keyboards have the backslash there
    expect(name('\\', 'IntlBackslash', 'windows')).toBe('\\');
    // what older versions wrote for the same keys still works
    expect(canonicalShortcut('Mod+^', 'macos')).toBe('Mod+`');
    expect(canonicalShortcut('Mod+Shift+>', 'windows')).toBe('Mod+Shift+<');
    expect(canonicalShortcut('Alt+„', 'macos')).toBe('Alt+`');
  });

  // review of phase 2 #1: an entry of an older version must not go dead on another keyboard
  it.each([
    ['British Mac, § left of 1', '§', 'IntlBackslash', 'macos', '§'],
    ['French Mac, @ left of 1', '@', 'IntlBackslash', 'macos', '@'],
    ['Norwegian PC, | left of 1', '|', 'Backquote', 'windows', '`'],
    ['Latin American PC on Linux, | left of 1', '|', 'Backquote', 'linux', '`'],
    ['Canadian PC, ù left of Z', 'ù', 'IntlBackslash', 'windows', 'ù'],
  ] as const)('%s keeps its name', (_, key, code, platform, name) => {
    expect(eventKey(ev(key, code), platform)).toBe(name);
  });

  it('a key has the same name as the event it sends', () => {
    for (const { layout, platform } of all) {
      const mac = platform === 'macos';
      for (const { code } of drawn(layout, platform)) {
        const cap = capOf(layout, code, platform);
        const printed =
          /^(Key|Digit|Intl|Bracket|Back(quote|slash)$|Minus|Equal|Semi|Quote|Comma|Per|Sl)/;
        const key = printed.test(code) ? cap : code;
        for (const shift of [false, true]) {
          const evt = ev(shift || key.length > 1 ? key : key.toLowerCase(), code, {
            [mac ? 'metaKey' : 'ctrlKey']: true,
            shiftKey: shift,
          });
          const name = keyName(layout, code, platform, { ...NO_MODIFIERS, mod: true, shift });
          expect(name, `${layout} ${platform} ${code}`).toBe(
            strokeFromEvent(evt, platform)?.key ?? null,
          );
        }
      }
    }
  });

  it('every default shortcut is on exactly one key; the Mac has no menu key', () => {
    for (const { layout, platform } of all) {
      const codes = drawn(layout, platform).map((k) => k.code);
      for (const s of Object.values(DEFAULT_KEYMAPS[platform]).flat()) {
        for (const stroke of parseShortcut(s, platform)!) {
          const names = codes.filter((c) => keyName(layout, c, platform, stroke) === stroke.key);
          const where = `${layout} ${platform} ${s}`;
          if (stroke.key === 'ContextMenu' && platform === 'macos') {
            expect(names, where).toEqual([]);
          } else {
            expect(
              names.filter((c) => c !== 'NumpadEnter'),
              where,
            ).toHaveLength(1);
          }
          expect(keyOf(stroke, layout, platform), where).toBe(names[0] ?? null);
        }
      }
    }
  });

  it('labels name the keys of the layout, the notation stays', () => {
    expect(shortcutLabel('Mod+[', 'macos', 'de')).toBe('⌘Ü');
    expect(shortcutLabel('Mod+[', 'macos', 'us')).toBe('⌘[');
    expect(shortcutLabel('Mod+;', 'macos', 'de')).toBe('⌘Ö');
    expect(shortcutLabel('Mod+Z', 'macos', 'de')).toBe('⌘Z');
    expect(shortcutLabel('Mod+Shift+.', 'windows', 'de')).toBe('Ctrl+Shift+.');
    expect(shortcutLabel('Ctrl+K Ctrl+[', 'macos', 'de')).toBe('⌃K ⌃Ü');
    expect(shortcutLabel('Mod+Enter', 'macos', 'de')).toBe('⌘↩');
    expect(shortcutLabel('Mod+F13', 'macos', 'de')).toBe('⌘F13');
    expect(shortcutLabel('nonsense+', 'macos', 'de')).toBe('nonsense+');
  });

  it('only letters on letter keys prove a layout', () => {
    expect(layoutEvidence(ev('z', 'KeyY'))).toBe('de');
    expect(layoutEvidence(ev('Z', 'KeyY', { shiftKey: true }))).toBe('de');
    expect(layoutEvidence(ev('y', 'KeyY'))).toBe('us');
    expect(layoutEvidence(ev('r', 'KeyR'))).toBeNull();
    expect(layoutEvidence(ev('Ω', 'KeyY', { altKey: true }))).toBeNull();
    expect(layoutEvidence(ev('a', 'KeyQ'))).toBeNull(); // AZERTY: not here yet
    expect(layoutEvidence(ev('ö', 'Semicolon'))).toBeNull(); // Swedish has it, too
    expect(layoutEvidence(ev('Shift', 'ShiftLeft'))).toBeNull();
    expect(layoutEvidence(ev('y', ''))).toBeNull();
  });

  it('without a typed key the language decides', () => {
    expect(guessLayout(['en', 'en-US'])).toBe('us');
    expect(guessLayout(['en', 'en-US', 'de-DE'])).toBe('de');
    expect(guessLayout(['de'])).toBe('de');
    expect(guessLayout(['fr-CH'])).toBe('us');
    expect(guessLayout([])).toBe('us');
  });

  it('every key keeps a name the notation can read back', () => {
    for (const { layout, platform } of all) {
      for (const { code } of drawn(layout, platform)) {
        for (const alt of [false, true]) {
          const key = keyName(layout, code, platform, { ...NO_MODIFIERS, alt });
          if (key !== null) {
            const text = strokeToString({ ...NO_MODIFIERS, alt, key });
            expect(canonicalShortcut(text, platform), `${layout} ${code}`).toBe(text);
          }
        }
      }
    }
  });
});
