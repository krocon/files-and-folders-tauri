import { ActionId } from '../../core/actions/action-catalog';
import { LAYOUT_IDS } from '../../core/actions/keyboard-layout';
import { RawBindings } from '../../core/actions/keymap';
import { Platform } from '../../core/actions/platform';
import { HeldModifiers, NO_MODIFIERS } from '../../core/actions/shortcut';
import {
  addShortcut,
  applyPatch,
  editState,
  ExtraShortcut,
} from '../../core/actions/shortcut-edit';
import { DESKTOP } from '../../core/host/host';
import { WEB } from '../../../web/web-host';
import { codeOf, keyboardMap, MapKey, neighbour } from './keyboard-map-logic';

const PLATFORMS: readonly Platform[] = ['macos', 'windows', 'linux'];
const EXTRAS: readonly ExtraShortcut[] = [
  { id: 'tool:code', label: 'VS Code', shortcut: 'Mod+Alt+9' },
  { id: 'tool:gimp', label: 'GIMP', shortcut: 'F5' }, // an action has it
  { id: 'starter:f20', label: 'Notes', shortcut: 'F20' },
];
const state = (platform: Platform, override: RawBindings = {}, extras = EXTRAS) =>
  editState(platform, DESKTOP, override, extras);

const layers = (platform: Platform): HeldModifiers[] =>
  Array.from({ length: platform === 'macos' ? 16 : 8 }, (_, n) => ({
    shift: !!(n & 1),
    alt: !!(n & 2),
    mod: !!(n & 4),
    ctrl: !!(n & 8),
  }));
const MOD = { ...NO_MODIFIERS, mod: true };

function key(s: ReturnType<typeof state>, code: string, layer = MOD, layout: 'de' | 'us' = 'de') {
  const found = keyboardMap(s, layout, layer, true)
    .rows.flat()
    .find((x) => 'code' in x && x.code === code);
  return found as MapKey;
}

describe('keyboard map (design 092 §4.2)', () => {
  it('criterion 2: all layers and the rest line together are all shortcuts', () => {
    const files: RawBindings[] = [
      {},
      { RELOAD_DIR: ['X', 'Mod+^', 'Ctrl+K F7', 'F22', 'NumpadEnter'], OPEN_COPY_DLG: [] },
    ];
    for (const platform of PLATFORMS) {
      for (const layout of LAYOUT_IDS) {
        for (const override of files) {
          for (const numpad of [true, false]) {
            const s = state(platform, override);
            const maps = layers(platform).map((l) => keyboardMap(s, layout, l, numpad));
            const onKeys = maps.reduce((n, m) => n + m.count, 0);
            const where = `${platform} ${layout} ${numpad} ${JSON.stringify(override)}`;
            expect(onKeys + maps[0].rest.length, where).toBe(s.keymap.lookup.size + s.extras.size);
            // and what is counted can be seen
            for (const m of maps) {
              const seen = m.rows.flat().filter((x) => 'code' in x && x.owner) as MapKey[];
              expect(new Set(seen.map((k) => k.shortcut)).size, where).toBe(m.count);
              expect(m.rest).toEqual(maps[0].rest);
            }
          }
        }
      }
    }
  });

  it('criterion 3: “back” is on Ü or [, Y and Z change places', () => {
    const s = state('macos', { RELOAD_DIR: ['Mod+Z'] });
    expect(key(s, 'BracketLeft')).toMatchObject({
      cap: 'Ü',
      shortcut: 'Mod+[',
      owner: { id: 'NAVIGATE_BACK' },
    });
    expect(key(s, 'BracketLeft', MOD, 'us').cap).toBe('[');
    expect(key(s, 'KeyY')).toMatchObject({ cap: 'Z', owner: { id: 'RELOAD_DIR' } });
    expect(key(s, 'KeyZ', MOD, 'us')).toMatchObject({ cap: 'Z', owner: { id: 'RELOAD_DIR' } });
  });

  it('says what a key is: action, tool, reserved, start of a chord, quick search, free', () => {
    const s = state('macos');
    const kind = (code: string, layer = MOD) => key(s, code, layer).check?.kind;
    expect(kind('KeyR')).toBe('taken');
    expect(key(s, 'KeyW').check).toEqual({ kind: 'reserved', reason: 'system' });
    expect(kind('KeyK', { ...NO_MODIFIERS, ctrl: true })).toBe('chordPrefix');
    expect(kind('KeyX', NO_MODIFIERS)).toBe('quickSearch');
    expect(kind('PageDown', NO_MODIFIERS)).toBe('reserved');
    expect(kind('Digit8', { ...MOD, alt: true })).toBe('free');
    const tool = key(s, 'Digit9', { ...MOD, alt: true });
    expect(tool.owner).toMatchObject({ kind: 'extra', id: 'tool:code' });
    // keys without a name: neither state nor shortcut
    expect(key(s, 'ShiftLeft')).toMatchObject({ shortcut: null, check: null, owner: null });
  });

  it('names what the same key does on the other layers', () => {
    const others = key(state('macos'), 'KeyR').others;
    expect(others.map((o) => [o.shortcut, o.id])).toEqual([
      ['Mod+Ctrl+R', 'RELOAD_DIR'],
      ['Mod+Alt+R', 'OPEN_DELETE_EMPTY_FOLDERS_DLG'],
    ]);
  });

  it('marks keys that do something else than by default', () => {
    const changed = (override: RawBindings, code: string, layer = NO_MODIFIERS) =>
      key(state('macos', override), code, layer).changed;
    expect(changed({}, 'F5')).toBe(false);
    expect(changed({ OPEN_COPY_DLG: [] }, 'F5')).toBe(true); // the tool gets it
    expect(changed({ RELOAD_DIR: ['F9'] }, 'F9')).toBe(true);
    expect(changed({ RELOAD_DIR: ['F9'] }, 'KeyR', MOD)).toBe(true);
    expect(changed({ RELOAD_DIR: ['F9'] }, 'F6')).toBe(false);
  });

  it('a key that is free on the map works once it is given to an action', () => {
    for (const platform of PLATFORMS) {
      for (const layout of LAYOUT_IDS) {
        for (const layer of layers(platform)) {
          const s = state(platform);
          const id: ActionId = 'RELOAD_DIR';
          for (const k of keyboardMap(s, layout, layer, true).rows.flat()) {
            if (!('code' in k) || k.check?.kind !== 'free') {
              continue;
            }
            const next = state(platform, applyPatch({}, addShortcut(s, id, k.shortcut!)));
            const where = `${platform} ${layout} ${k.shortcut}`;
            expect(next.keymap.lookup.get(k.shortcut!), where).toBe(id);
            expect(codeOf(k.shortcut!, platform, layout), where).toBe(
              k.code === 'NumpadEnter' ? 'Enter' : k.code,
            );
          }
        }
      }
    }
  });

  it('criterion 7: the key shows the new owner', () => {
    const next = state('macos', addShortcut(state('macos'), 'RELOAD_DIR', 'F9') as RawBindings);
    expect(key(next, 'F9', NO_MODIFIERS).owner).toMatchObject({ id: 'RELOAD_DIR' });
  });

  it('the rest line: chords, keys that are not drawn, the number pad if there is no room', () => {
    const rest = (numpad: boolean) =>
      keyboardMap(state('macos'), 'de', MOD, numpad).rest.map((r) => r.shortcut);
    expect(rest(true)).toEqual(expect.arrayContaining(['Ctrl+K Ctrl+M', 'ContextMenu', 'F20']));
    expect(rest(true)).not.toContain('NumpadAdd');
    expect(rest(false)).toContain('NumpadAdd');
  });

  it('the browser version: actions it does not have are not on the keys', () => {
    const s = editState('linux', WEB, {}, []);
    const map = keyboardMap(s, 'us', MOD, false);
    const ids = map.rows.flat().flatMap((k) => ('code' in k && k.owner ? [k.owner.id] : []));
    expect(ids.filter((id) => WEB.offActions.has(id as ActionId))).toEqual([]);
    const t = map.rows.flat().find((k) => 'code' in k && k.code === 'KeyT') as MapKey;
    expect(t.check).toEqual({ kind: 'reserved', reason: 'browser' });
  });
});

describe('moving on the keyboard by position', () => {
  const rows = keyboardMap(state('macos'), 'de', MOD, false).rows;
  it.each([
    ['KeyR', 'ArrowRight', 'KeyT'],
    ['KeyR', 'ArrowLeft', 'KeyE'],
    ['KeyR', 'ArrowDown', 'KeyF'],
    ['KeyR', 'ArrowUp', 'Digit4'], // between 4 and 5
    ['KeyG', 'ArrowDown', 'KeyV'],
    ['Space', 'ArrowUp', 'KeyB'], // between B and N
    ['Space', 'ArrowDown', 'Space'], // the last row
    ['KeyA', 'ArrowLeft', 'KeyA'], // Caps Lock has no name
    ['Backspace', 'ArrowRight', 'Insert'],
    ['Escape', 'ArrowLeft', 'Escape'],
    ['ArrowUp', 'ArrowUp', 'End'], // over the row that has nothing there
    ['KeyD', 'Home', 'KeyA'],
    ['KeyD', 'End', 'Backslash'],
    ['Numpad7', 'ArrowLeft', 'Escape'], // no longer drawn: the first key
  ] as const)('%s %s → %s', (from, step, to) => {
    expect(neighbour(rows, from, step)).toBe(to);
  });
});
