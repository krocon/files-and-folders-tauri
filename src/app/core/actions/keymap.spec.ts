import { ACTION_IDS } from './action-catalog';
import {
  DEFAULT_KEYMAPS,
  describeProblem,
  RESERVED_MACOS,
  resolveKeymap,
  TABLE_NAVIGATION_KEYS,
} from './keymap';
import { Platform } from './platform';
import { canonicalShortcut } from './shortcut';

const PLATFORMS: Platform[] = ['macos', 'windows', 'linux'];

describe('default keymaps', () => {
  for (const platform of PLATFORMS) {
    it(`${platform}: known ids, valid shortcuts, no double bindings, nothing reserved`, () => {
      const raw = DEFAULT_KEYMAPS[platform];
      for (const id of Object.keys(raw)) {
        expect(ACTION_IDS as readonly string[], id).toContain(id);
      }
      const seen = new Map<string, string>();
      const reserved = new Set(
        [...TABLE_NAVIGATION_KEYS, ...(platform === 'macos' ? RESERVED_MACOS : [])].map((s) =>
          canonicalShortcut(s, platform),
        ),
      );
      for (const [id, list] of Object.entries(raw)) {
        for (const s of list) {
          const c = canonicalShortcut(s, platform);
          expect(c, `${id}: ${s}`).not.toBeNull();
          expect(seen.get(c!), `${s} for ${id} and ${seen.get(c!)}`).toBeUndefined();
          expect(reserved.has(c), `${s} is reserved`).toBe(false);
          seen.set(c!, id);
        }
      }
      expect(resolveKeymap(platform).problems).toEqual([]);
    });
  }

  it('binds the Total Commander function keys and F7 = MkDir', () => {
    const b = resolveKeymap('windows').bindings;
    expect(b.OPEN_VIEW_DLG).toContain('F3');
    expect(b.OPEN_COPY_DLG).toContain('F5');
    expect(b.OPEN_RENAME_DLG).toContain('Shift+F6');
    expect(b.OPEN_MKDIR_DLG).toContain('F7');
    expect(b.OPEN_DELETE_DLG).toContain('F8');
    expect(b.TOGGLE_PANEL).toEqual(['Tab']);
  });

  it('macOS: ⌘Ö and ⌘Ä of the old menu are ordinary shortcuts now (092 E11)', () => {
    const mac = resolveKeymap('macos').bindings;
    expect(mac.NAVIGATE_BACK).toEqual(['Mod+[', 'Mod+;']);
    expect(mac.NAVIGATE_FORWARD).toEqual(['Mod+]', "Mod+'"]);
  });

  it('keeps the shortcuts of the old version that really fired (018 J1–J6, mr defaults)', () => {
    const mac = resolveKeymap('macos').bindings;
    expect(mac.DESELECT_ALL).toContain('Mod+Ctrl+D');
    expect(mac.OPEN_CHDIR_DLG).toContain('Ctrl+Alt+D');
    expect(mac.OPEN_COPY_DLG).toContain('Mod+Ctrl+C');
    expect(mac.OPEN_MOVE_DLG).toContain('Mod+Ctrl+M');
    expect(mac.RELOAD_DIR).toContain('Mod+Ctrl+R');
    expect(mac.SELECT_ALL).toContain('Mod+Ctrl+A');
    expect(mac.OPEN_MKDIR_DLG).toContain('Ctrl+Alt+N');
    expect(mac.OPEN_GROUPFILES_DLG).toContain('Ctrl+Alt+G');
    expect(mac.OPEN_DELETE_EMPTY_FOLDERS_DLG).toContain('Ctrl+Alt+Shift+D');
    expect(mac.OPEN_FIND_DUPLICATES_DLG).toContain('Ctrl+Alt+Shift+F');
    expect(mac.OPEN_MARK_PATTERN_DLG).toContain('Ctrl+Alt+A');
    for (const p of ['windows', 'linux'] as const) {
      const b = resolveKeymap(p).bindings;
      expect(b.OPEN_CHDIR_DLG).toContain('Mod+Alt+D');
      expect(b.OPEN_MARK_PATTERN_DLG).toContain('Mod+Alt+A');
      expect(b.OPEN_FIND_DUPLICATES_DLG).toContain('Mod+Alt+Shift+F');
    }
  });
});

describe('Actions menu shortcut (050)', () => {
  it('Alt+A first on every OS, the mr shortcuts stay as extra bindings', () => {
    const extra = { macos: 'Ctrl+K Ctrl+M', windows: 'Mod+F12', linux: 'Mod+F12' } as const;
    for (const p of ['macos', 'windows', 'linux'] as const) {
      expect(resolveKeymap(p).bindings.OPEN_ACTIONS_MENU, p).toEqual(['Alt+A', extra[p]]);
    }
  });
});

describe('resolveKeymap with an override', () => {
  it('replaces the list of an action and can remove all its shortcuts', () => {
    const r = resolveKeymap('linux', { OPEN_COPY_DLG: ['Mod+Alt+C'], OPEN_DELETE_DLG: [] });
    expect(r.bindings.OPEN_COPY_DLG).toEqual(['Mod+Alt+C']);
    expect(r.bindings.OPEN_DELETE_DLG).toEqual([]);
    expect(r.lookup.get('F5')).toBeUndefined();
    expect(r.lookup.get('Mod+Alt+C')).toBe('OPEN_COPY_DLG');
  });

  it('reports unknown ids, invalid and reserved shortcuts, and keeps the rest', () => {
    const r = resolveKeymap('macos', {
      NOPE: ['F1'],
      OPEN_COPY_DLG: ['Hyper+X', 'F9'],
      RELOAD_DIR: ['Mod+Q'],
    });
    expect(r.bindings.OPEN_COPY_DLG).toEqual(['F9']);
    expect(r.bindings.RELOAD_DIR).toEqual([]);
    expect(r.problems).toEqual([
      { kind: 'unknown', source: 'file', raw: 'NOPE' },
      { kind: 'invalid', source: 'file', raw: 'Hyper+X', id: 'OPEN_COPY_DLG' },
      {
        kind: 'reserved',
        source: 'file',
        shortcut: 'Mod+Q',
        id: 'RELOAD_DIR',
        reason: 'system',
      },
    ]);
  });

  it('gives an overridden shortcut to the overriding action', () => {
    const r = resolveKeymap('linux', { RELOAD_DIR: ['F5'] });
    expect(r.lookup.get('F5')).toBe('RELOAD_DIR');
    expect(r.bindings.OPEN_COPY_DLG).toEqual([]);
    expect(r.conflicts).toEqual([
      { kind: 'conflict', shortcut: 'F5', owner: 'RELOAD_DIR', id: 'OPEN_COPY_DLG' },
    ]);
  });

  it('a chord wins over its first key alone, like in the dispatcher (092 L8)', () => {
    const r = resolveKeymap('macos', { RELOAD_DIR: ['Ctrl+K', 'F9'] });
    expect(r.bindings.RELOAD_DIR).toEqual(['F9']);
    expect(r.lookup.has('Ctrl+K')).toBe(false);
    expect(r.lookup.get('Ctrl+K F6')).toBe('OPEN_TASK_DLG');
    expect(r.chords.get('Ctrl+K')).toEqual([
      { shortcut: 'Ctrl+K Ctrl+M', id: 'OPEN_ACTIONS_MENU' },
      { shortcut: 'Ctrl+K F6', id: 'OPEN_TASK_DLG' },
    ]);
    expect(r.conflicts).toEqual([
      {
        kind: 'chord',
        shortcut: 'Ctrl+K',
        chord: 'Ctrl+K Ctrl+M',
        owner: 'OPEN_ACTIONS_MENU',
        id: 'RELOAD_DIR',
      },
    ]);
  });

  it('messages name actions and show keys as everywhere else (092 L7, E12)', () => {
    const say = (platform: Platform, override: Record<string, string[]>) =>
      resolveKeymap(platform, override).problems.map((p) => describeProblem(p, platform));
    expect(say('macos', { RELOAD_DIR: ['F5', 'Mod+W', 'Ctrl+K'] })).toEqual([
      'Shortcut file: ⌘W for “Reload” is reserved and was ignored.',
      'Shortcut F5 is used by “Reload” and “Copy…”; “Reload” keeps it.',
      '⌃K for “Reload” has no effect: it starts ⌃K ⌃M (“Actions menu”).',
    ]);
    // what has no name and no display form is quoted as it stands in the file
    expect(say('windows', { NOPE: ['F1'], RELOAD_DIR: ['Hyper+X'] })).toEqual([
      'Shortcut file: unknown action “NOPE” was ignored.',
      'Shortcut file: “Hyper+X” for “Reload” is not a valid shortcut.',
    ]);
  });
});
