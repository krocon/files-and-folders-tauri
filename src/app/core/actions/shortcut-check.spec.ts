import { DESKTOP, Host } from '../host/host';
import { WEB } from '../../../web/web-host';
import type { ActionId } from './action-catalog';
import { editState, ExtraShortcut } from './shortcut-edit';
import { checkShortcut, ShortcutCheck } from './shortcut-check';
import { DEFAULT_KEYMAPS, RawBindings, reservedKeys, resolveKeymap } from './keymap';
import { Platform } from './platform';
import cases from './shortcut-check.cases.json';

interface Case {
  readonly name: string;
  readonly platforms?: readonly Platform[];
  readonly host?: 'web';
  readonly override?: RawBindings;
  readonly extras?: readonly ExtraShortcut[];
  readonly id: ActionId | null;
  readonly press: string;
  readonly expect: ShortcutCheck;
}

const ALL: readonly Platform[] = ['macos', 'windows', 'linux'];

describe('checkShortcut (design 092 E1–E3)', () => {
  for (const c of cases as unknown as readonly Case[]) {
    for (const platform of c.platforms ?? ALL) {
      it(`${platform}${c.host ? ', browser' : ''}: ${c.name}`, () => {
        const host: Host = c.host ? WEB : DESKTOP;
        const ctx = editState(platform, host, c.override ?? {}, c.extras ?? []);
        expect(checkShortcut(ctx, c.id, c.press)).toEqual(c.expect);
      });
    }
  }

  it('every default shortcut belongs to its action, in every keymap', () => {
    for (const host of [DESKTOP, WEB]) {
      for (const platform of ALL) {
        const ctx = editState(platform, host, {}, []);
        for (const [s, id] of ctx.keymap.lookup) {
          expect(checkShortcut(ctx, id, s), `${platform} ${s}`).toEqual({ kind: 'same' });
        }
      }
    }
  });
});

describe('reservedKeys', () => {
  it('says why, and only the browser version has the keys of the browser', () => {
    expect(reservedKeys('macos', DESKTOP).get('Mod+W')).toBe('system');
    expect(reservedKeys('windows', DESKTOP).get('Mod+W')).toBeUndefined();
    expect(reservedKeys('windows', WEB).get('Mod+W')).toBe('browser');
    expect(reservedKeys('linux', DESKTOP).get('PageUp')).toBe('list');
  });

  it('no default of any version is reserved', () => {
    for (const platform of ALL) {
      expect(resolveKeymap(platform, {}, DEFAULT_KEYMAPS[platform]).problems).toEqual([]);
      expect(editState(platform, WEB, {}, []).keymap.problems).toEqual([]);
    }
  });
});
