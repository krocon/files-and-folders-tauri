// @ts-expect-error – specs run in node; the app has no node types
import { readFileSync } from 'node:fs';
import { DESKTOP } from '../host/host';
import { ActionId, isActionId } from './action-catalog';
import { RawBindings } from './keymap';
import { Platform } from './platform';
import { checkShortcut } from './shortcut-check';
import {
  addShortcut,
  applyPatch,
  editState,
  EditState,
  ExtraShortcut,
  indexExtras,
  MAX_SHORTCUTS,
  OverridePatch,
  removeShortcut,
  resetShortcuts,
} from './shortcut-edit';

const state = (
  platform: Platform,
  override: RawBindings = {},
  extras: readonly ExtraShortcut[] = [],
): EditState => editState(platform, DESKTOP, override, extras);
/** The state after a change, as the app has it. */
const after = (s: EditState, patch: OverridePatch, extras: readonly ExtraShortcut[] = []) =>
  editState(s.platform, DESKTOP, applyPatch(s.override, patch), extras);

describe('addShortcut', () => {
  it('adds to the shortcuts of the action, it replaces none (L1)', () => {
    const s = state('macos');
    const patch = addShortcut(s, 'OPEN_CHDIR_DLG', 'Mod+Shift+9');
    expect(patch).toEqual({ OPEN_CHDIR_DLG: ['Mod+L', 'Ctrl+Alt+D', 'Mod+Shift+9'] });
  });

  it('takes the shortcut from its owner in the same step (L3)', () => {
    const s = state('macos');
    const patch = addShortcut(s, 'RELOAD_DIR', 'F5');
    expect(patch).toEqual({
      RELOAD_DIR: ['Mod+R', 'Mod+Ctrl+R', 'F5'],
      OPEN_COPY_DLG: ['Mod+Ctrl+C'],
    });
    const next = after(s, patch);
    expect(next.keymap.conflicts).toEqual([]);
    expect(next.keymap.lookup.get('F5')).toBe('RELOAD_DIR');
  });

  it('the action changed last wins, whatever the order in the file (L5)', () => {
    let s = state('macos');
    s = after(s, addShortcut(s, 'RELOAD_DIR', 'F9'));
    s = after(s, addShortcut(s, 'OPEN_SETUP_DLG', 'F9'));
    expect(s.keymap.lookup.get('F9')).toBe('OPEN_SETUP_DLG');
    expect(s.keymap.bindings.RELOAD_DIR).toEqual(['Mod+R', 'Mod+Ctrl+R']);
    expect(s.keymap.conflicts).toEqual([]);
    expect(Object.keys(s.override)).toEqual(['OPEN_SETUP_DLG']);
  });

  it('an action that lost a default to the file does not claim it again (092 review)', () => {
    // what the old dialog wrote for F5 on Reload: Copy has no entry, but F5 is its default
    const s = state('macos', { RELOAD_DIR: ['F5'] });
    const next = after(s, addShortcut(s, 'OPEN_SETUP_DLG', 'F5'));
    expect(next.keymap.lookup.get('F5')).toBe('OPEN_SETUP_DLG');
    expect(next.keymap.bindings.OPEN_COPY_DLG).toEqual(['Mod+Ctrl+C']);
    expect(next.keymap.conflicts).toEqual([]);
  });

  it('a tool loses the shortcut, nothing is written for it', () => {
    const extras = [{ id: 'tool:x', label: 'X', shortcut: 'Mod+Alt+9' }];
    const patch = addShortcut(state('linux', {}, extras), 'RELOAD_DIR', 'Mod+Alt+9');
    expect(patch).toEqual({ RELOAD_DIR: ['Mod+R', 'Mod+Alt+9'] });
  });

  it('knows the same limit as the file (keymap.rs cuts the rest silently)', () => {
    const rust = readFileSync('src-tauri/src/keymap.rs', 'utf8') as string;
    expect(rust).toContain(`pub const MAX_SHORTCUTS: usize = ${MAX_SHORTCUTS};`);
  });
});

describe('removeShortcut', () => {
  it('removes only that one', () => {
    const patch = removeShortcut(state('macos'), 'OPEN_CHDIR_DLG', 'Ctrl+Alt+D');
    expect(patch).toEqual({ OPEN_CHDIR_DLG: ['Mod+L'] });
  });

  it('the last one leaves an empty list, a chord can be removed too', () => {
    expect(removeShortcut(state('windows'), 'OPEN_COPY_DLG', 'F5')).toEqual({ OPEN_COPY_DLG: [] });
    expect(removeShortcut(state('macos'), 'OPEN_ACTIONS_MENU', 'Ctrl+K Ctrl+M')).toEqual({
      OPEN_ACTIONS_MENU: ['Alt+A'],
    });
  });

  it('back at the defaults the entry goes, also in another order', () => {
    let s = state('macos');
    s = after(s, removeShortcut(s, 'RELOAD_DIR', 'Mod+R'));
    expect(s.override).toEqual({ RELOAD_DIR: ['Mod+Ctrl+R'] });
    s = after(s, addShortcut(s, 'RELOAD_DIR', 'Mod+R'));
    expect(s.override).toEqual({});
  });

  it('a default that another action had lost comes back to it', () => {
    // a file of the old dialog: it wrote only the winner
    const s = state('macos', { RELOAD_DIR: ['F5'] });
    const next = after(s, removeShortcut(s, 'RELOAD_DIR', 'F5'));
    expect(next.keymap.lookup.get('F5')).toBe('OPEN_COPY_DLG');
  });
});

describe('resetShortcuts', () => {
  it('drops the entry when nobody has the defaults', () => {
    const s = state('macos', { RELOAD_DIR: ['F9'] });
    expect(resetShortcuts(s, 'RELOAD_DIR')).toEqual({ patch: { RELOAD_DIR: null }, taken: [] });
  });

  it('names who has a default now and takes it back in the same step', () => {
    let s = state('macos');
    s = after(s, addShortcut(s, 'RELOAD_DIR', 'F5'));
    const r = resetShortcuts(s, 'OPEN_COPY_DLG');
    expect(r.taken).toEqual([
      {
        shortcut: 'F5',
        owner: { kind: 'action', id: 'RELOAD_DIR', left: ['Mod+R', 'Mod+Ctrl+R'] },
      },
    ]);
    const next = after(s, r.patch);
    expect(next.override).toEqual({});
    expect(next.keymap.conflicts).toEqual([]);
  });

  it('several owners are one question', () => {
    const s = state('macos', {
      RELOAD_DIR: [],
      OPEN_COPY_DLG: ['Mod+R'],
      OPEN_MOVE_DLG: ['Mod+Ctrl+R', 'F6'],
    });
    const r = resetShortcuts(s, 'RELOAD_DIR');
    expect(r.taken.map((t) => t.shortcut)).toEqual(['Mod+R', 'Mod+Ctrl+R']);
    const next = after(s, r.patch);
    expect(next.keymap.bindings.RELOAD_DIR).toEqual(['Mod+R', 'Mod+Ctrl+R']);
    expect(next.keymap.bindings.OPEN_MOVE_DLG).toEqual(['F6']);
    expect(next.keymap.conflicts).toEqual([]);
  });

  it('a tool that has a default is named as well', () => {
    const extras = [{ id: 'tool:x', label: 'X', shortcut: 'F5' }];
    const s = state('linux', { OPEN_COPY_DLG: [] }, extras);
    expect(resetShortcuts(s, 'OPEN_COPY_DLG').taken).toEqual([
      { shortcut: 'F5', owner: { kind: 'extra', id: 'tool:x', label: 'X' } },
    ]);
  });

  it('a chord that comes back takes its first key from whoever has it alone', () => {
    const s = state('macos', {
      OPEN_TASK_DLG: [],
      OPEN_ACTIONS_MENU: ['Alt+A'],
      RELOAD_DIR: ['Mod+R', 'Ctrl+K'],
    });
    const r = resetShortcuts(s, 'OPEN_TASK_DLG');
    expect(r.taken).toEqual([
      { shortcut: 'Ctrl+K', owner: { kind: 'action', id: 'RELOAD_DIR', left: ['Mod+R'] } },
    ]);
    const next = after(s, r.patch);
    expect(next.keymap.bindings.RELOAD_DIR).toEqual(['Mod+R']);
    expect(next.keymap.conflicts).toEqual([]);
  });
});

describe('chords in the way (092 review)', () => {
  it('Reset takes a chord that starts with one of the defaults', () => {
    const s = state('macos', { OPEN_COPY_DLG: ['F9'], RELOAD_DIR: ['F5 F6', 'Mod+R'] });
    const { patch, taken } = resetShortcuts(s, 'OPEN_COPY_DLG');
    expect(taken.map((t) => t.shortcut)).toEqual(['F5 F6']);
    const next = after(s, patch);
    expect(next.keymap.lookup.get('F5')).toBe('OPEN_COPY_DLG');
    expect(next.keymap.bindings.RELOAD_DIR).toEqual(['Mod+R']);
    expect(next.keymap.conflicts).toEqual([]);
  });

  it('a chord of a tool never runs, so it is not shown as working', () => {
    const extras = [{ id: 'tool:x', label: 'X', shortcut: 'Alt+X F5' }];
    const { keymap } = state('macos');
    const { lookup, lost } = indexExtras('macos', keymap, extras);
    expect(lookup.size).toBe(0);
    expect(lost).toEqual([{ extra: extras[0], owner: null }]);
  });
});

describe('any sequence of changes, also on a file edited by hand', () => {
  // small on purpose: collisions are the point
  const ids: ActionId[] = [
    'RELOAD_DIR',
    'OPEN_COPY_DLG',
    'OPEN_MOVE_DLG',
    'OPEN_SETUP_DLG',
    'OPEN_TASK_DLG',
    'OPEN_ACTIONS_MENU',
  ];
  const keys = [
    'F5',
    'F6',
    'F9',
    'Mod+R',
    'Mod+Ctrl+R',
    'Mod+Ctrl+C',
    'Mod+,',
    'Ctrl+K',
    'Ctrl+K F6',
    'F5 F6',
    'Mod+W',
    'Hyper+Q',
    'X',
  ];
  const random = (seed: number) => () => {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    return seed / 2147483648;
  };

  it('gives the pressed shortcut to that action and takes nothing else from anybody', () => {
    for (let seed = 1; seed <= 300; seed++) {
      const next = random(seed);
      const pick = <T>(list: readonly T[]): T => list[Math.floor(next() * list.length)];
      const file: Record<string, string[]> = {};
      for (let i = 0; i < 3; i++) {
        file[pick([...ids, 'NOPE'])] = [pick(keys), pick(keys)];
      }
      let s = state('macos', file);
      for (let step = 0; step < 6; step++) {
        const id = pick(ids);
        const key = pick(['F5', 'F6', 'F9', 'Mod+R', 'Mod+,']);
        const what = pick(['add', 'remove', 'reset'] as const);
        const before = s.keymap.bindings;
        const had = before[id] ?? [];
        let patch: OverridePatch;
        let gone: readonly string[];
        if (what === 'add') {
          if (!['free', 'taken'].includes(checkShortcut(s, id, key).kind)) {
            continue; // the dialog refuses it
          }
          patch = addShortcut(s, id, key);
          gone = [key];
        } else if (what === 'remove') {
          patch = removeShortcut(s, id, key);
          gone = [];
        } else {
          const r = resetShortcuts(s, id);
          patch = r.patch;
          gone = r.taken.map((t) => t.shortcut);
        }
        s = after(s, patch);
        const now = s.keymap.bindings;
        const where = `seed ${seed} step ${step}: ${what} ${id} ${key} on ${JSON.stringify(file)}`;
        if (what === 'add') {
          expect(now[id], where).toEqual(expect.arrayContaining([...had, key]));
        } else if (what === 'remove') {
          expect(now[id] ?? [], where).toEqual(had.filter((k) => k !== key));
        } else {
          expect(now[id] ?? [], where).toEqual(s.defaults[id] ?? []);
        }
        for (const [other, list] of Object.entries(before)) {
          if (other !== id && isActionId(other)) {
            const rest = list.filter((k) => !gone.includes(k));
            expect(now[other] ?? [], `${where}, ${other}`).toEqual(expect.arrayContaining(rest));
          }
        }
        // nobody else claims what the changed action has: no notice at the next start
        for (const c of s.keymap.conflicts) {
          expect(now[id] ?? [], where).not.toContain(c.shortcut);
          expect(now[id] ?? [], where).not.toContain(c.kind === 'chord' ? c.chord : '');
        }
        // an unknown entry of the file is not ours to delete
        expect('NOPE' in s.override, where).toBe('NOPE' in file);
      }
    }
  });
});
