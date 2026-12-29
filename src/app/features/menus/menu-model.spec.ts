import { afterEach } from 'vitest';
import { HIT_ACTION_IDS } from '../palette/palette-actions';
import { setLanguage, useLanguage } from '../../core/i18n/i18n';
import { LANGUAGE_CODES } from '../../core/i18n/languages';
import { MENU_TEXTS } from './menu-texts';
import { ACTION_IDS, ACTIONS, ActionId } from '../../core/actions/action-catalog';
import { ActionState, ExtraAction } from '../../core/actions/action.service';
import { NativeMenuNode } from '../../core/menu/menu.models';
import {
  COLUMN_MENU,
  contextKind,
  contextMenuFor,
  HEADER_MENU,
  MENU_BAR,
  MenuDef,
  MenuSource,
  resolveMenu,
  resolveMenuBar,
  enabledChanges,
  nativeEnabled,
  nativeStructureKey,
  toNativeSpec,
} from './menu-model';
import { actionsMenuIds } from '../actions/actions-menu-def';
import { resolveKeymap } from '../../core/actions/keymap';
import { ACT_TEXTS } from '../actions/actions-texts';
import { MenuItem } from '../workspace/context-menu';

function source(
  states: Partial<Record<ActionId, ActionState>> = {},
  extras: ExtraAction[] = [],
): MenuSource {
  return {
    state: (id) => states[id] ?? 'ready',
    shortcutLabel: (id) => (id === 'OPEN_COPY_DLG' ? 'F5' : ''),
    shortcuts: (id) =>
      id === 'OPEN_COPY_DLG' ? ['F5'] : id === 'OPEN_COMMAND_PALETTE' ? ['Mod+Shift+P'] : [],
    extras: () => extras,
    extraShortcutLabel: (id) => (id === 'tool:edit' ? 'Ctrl+E' : ''),
    extraReady: (id) => extras.find((x) => x.id === id)?.enabled() ?? false,
  };
}

const tool = (id: string, enabled = true, shortcut: string | null = null): ExtraAction => ({
  id,
  label: id.slice(5),
  shortcut,
  enabled: () => enabled,
  run: () => undefined,
});

function ids(defs: readonly MenuDef[], out = new Set<string>()): Set<string> {
  for (const d of defs) {
    if (typeof d === 'string') {
      out.add(d);
    } else if ('sub' in d || 'when' in d) {
      ids(d.items, out);
    }
  }
  return out;
}

describe('menu model', () => {
  it('has every action of the catalog in the menu bar (mouse reaches everything)', () => {
    const inBar = ids(MENU_BAR.flatMap((m) => m.items));
    // keys only (Shift+arrows, context menu itself, menu bar focus)
    const keysOnly: ActionId[] = [
      'MARK_DOWN',
      'MARK_UP',
      'MARK_TO_START',
      'MARK_TO_END',
      'OPEN_CONTEXT_MENU',
      'FOCUS_MENU_BAR',
      // keys of the old version (018 J7/J10): Space variants, the Actions menu itself
      'TOGGLE_MARK_AND_RETREAT',
      'TOGGLE_MARK',
      // the starter menu itself (Alt+S) is the menu "Start" (design 032)
      'OPEN_STARTER_MENU',
      // the actions on palette hits work only in the palette (design 043 E4)
      ...HIT_ACTION_IDS,
    ];
    const missing = ACTION_IDS.filter((id) => !inBar.has(id) && !keysOnly.includes(id));
    expect(missing).toEqual([]);
  });

  it('056: every entry of the Actions menu is in the menu bar under the same name (en, de)', async () => {
    expect(actionsMenuIds('macos')).toContain('OPEN_MOLE_CLEAN_DLG');
    expect(actionsMenuIds('linux')).not.toContain('OPEN_MOLE_CLEAN_DLG');
    for (const lang of LANGUAGE_CODES) {
      await useLanguage(lang);
      // an entry only macOS has (Mole) is looked up in the menus of macOS – the rest of that bar is
      // native there and leaves out what the app menu holds (About, Setup)
      const everywhere = actionsMenuIds('linux');
      for (const platform of ['linux', 'macos'] as const) {
        const shown = new Map<string, string>();
        const walk = (items: readonly MenuItem[]) =>
          items.forEach((i) => {
            shown.set(i.id, i.label);
            walk(i.children ?? []);
          });
        resolveMenuBar(source(), platform).forEach((m) => walk(m.items));
        const ids =
          platform === 'linux'
            ? everywhere
            : actionsMenuIds('macos').filter((id) => !everywhere.includes(id));
        const wrong = ids
          .filter((id) => shown.get(id) !== (ACT_TEXTS.menu[id] ?? ACTIONS[id].label))
          .map((id) => `${lang} ${platform} ${id}: ${shown.get(id)}`);
        expect(wrong).toEqual([]);
      }
    }
    setLanguage('en');
  });

  it('056: no top menu longer than 25 entries, no id twice in one, File without the tools', () => {
    for (const m of MENU_BAR) {
      const top = m.items.filter((d) => d !== '-');
      expect(top.length, m.id).toBeLessThanOrEqual(25);
      const all: string[] = [];
      const walk = (defs: readonly MenuDef[]) =>
        defs.forEach((d) =>
          typeof d === 'string' ? d !== '-' && all.push(d) : 'items' in d && walk(d.items),
        );
      walk(m.items);
      expect(all.length - new Set(all).size, m.id).toBe(0);
    }
    const file = ids(MENU_BAR.find((m) => m.id === 'file')!.items);
    for (const tool of ['OPEN_MULTIRENAME_DLG', 'COMPARE_DIRS', 'OPEN_DISK_USAGE'] as const) {
      expect(file.has(tool)).toBe(false);
      expect(ids(MENU_BAR.find((m) => m.id === 'commands')!.items).has(tool)).toBe(true);
    }
  });

  it('builds the context per situation (design 014 E2/E3)', () => {
    const file = { kind: 'file' };
    expect(contextKind({ resultTab: false, markedCount: 0, entry: file })).toBe('file');
    expect(contextKind({ resultTab: false, markedCount: 0, entry: { kind: 'directory' } })).toBe(
      'folder',
    );
    expect(contextKind({ resultTab: false, markedCount: 2, entry: file })).toBe('marked');
    expect(contextKind({ resultTab: false, markedCount: 0, entry: null })).toBe('empty');
    expect(contextKind({ resultTab: true, markedCount: 0, entry: file })).toBe('result');
    expect(contextKind({ resultTab: true, markedCount: 3, entry: file })).toBe('resultMarked');
    expect(contextKind({ resultTab: true, markedCount: 3, entry: null })).toBe('marked');
    // 060: a folder in a result tab can open as a normal folder tab next to it
    expect(contextKind({ resultTab: true, markedCount: 0, entry: { kind: 'directory' } })).toBe(
      'resultFolder',
    );
    expect(contextMenuFor('resultFolder').slice(0, 3)).toEqual([
      'NAVIGATE_OPEN',
      'OPEN_IN_NEW_TAB',
      'GOTO_FILE',
    ]);
    expect(contextMenuFor('resultFolder')).not.toContain('OPEN_VIEW_DLG');
    expect(contextMenuFor('result').slice(0, 3)).toEqual([
      'GOTO_FILE',
      'OPEN_IN_NEW_TAB',
      'NAVIGATE_OPEN',
    ]);
    expect(contextMenuFor('resultMarked', 3).slice(0, 3)).toEqual([
      { heading: '3 marked entries' },
      'OPEN_IN_NEW_TAB',
      '-',
    ]);
    expect(contextMenuFor('marked', 3)[0]).toEqual({ heading: '3 marked entries' });
    expect(ids(contextMenuFor('marked')).has('OPEN_IN_NEW_TAB')).toBe(false);
    expect(ids(contextMenuFor('folder')).has('OPEN_IN_NEW_TAB')).toBe(true);
    // clean folders judges the folder under the cursor or the marked ones (design 077 E5)
    for (const kind of ['folder', 'marked'] as const) {
      expect(ids(contextMenuFor(kind)).has('OPEN_DELETE_EMPTY_FOLDERS_DLG'), kind).toBe(true);
    }
    for (const kind of ['file', 'archive', 'result', 'resultFolder', 'empty'] as const) {
      expect(ids(contextMenuFor(kind)).has('OPEN_DELETE_EMPTY_FOLDERS_DLG'), kind).toBe(false);
    }
    expect(ids(contextMenuFor('file')).has('OPEN_IN_NEW_TAB')).toBe(false);
  });

  it('archives: unpack on an archive file, inside an archive only extract and marks (design 016)', () => {
    const file = { kind: 'file' };
    expect(contextKind({ resultTab: false, markedCount: 0, entry: file, archiveFile: true })).toBe(
      'archiveFile',
    );
    expect(contextKind({ resultTab: false, markedCount: 2, entry: file, inArchive: true })).toBe(
      'archive',
    );
    expect(contextKind({ resultTab: false, markedCount: 0, entry: null, inArchive: true })).toBe(
      'archive',
    );
    expect(ids(contextMenuFor('archiveFile')).has('OPEN_UNPACK_DLG')).toBe(true);
    expect(ids(contextMenuFor('marked')).has('OPEN_UNPACK_DLG')).toBe(true);
    const inside = ids(contextMenuFor('archive'));
    expect(inside.has('OPEN_UNPACK_DLG')).toBe(true);
    expect(inside.has('OPEN_DELETE_DLG')).toBe(false);
    expect(inside.has('OPEN_RENAME_DLG')).toBe(false);
    expect(contextMenuFor('archive', 2)[0]).toEqual({ heading: '2 marked entries' });
  });

  it('free space has no entries acting on the (old) cursor row (review 014 #2)', () => {
    const empty = ids(contextMenuFor('empty'));
    expect(empty.has('REVEAL_IN_FILE_MANAGER')).toBe(false);
    expect(empty.has('CALC_DIR_SIZES')).toBe(false);
    expect(empty.has('OPEN_TERMINAL_HERE')).toBe(true);
  });

  it('resolves labels, badges, dimmed entries with hints and the tools submenu', () => {
    const items = resolveMenu(
      contextMenuFor('file'),
      source({ OPEN_PACK_DLG: 'unavailable', OPEN_RENAME_DLG: 'disabled' }, [
        tool('tool:edit'),
        tool('tool:diff', false),
      ]),
      'linux',
    );
    const copy = items.find((i) => i.id === 'OPEN_COPY_DLG')!;
    expect(copy).toMatchObject({ label: 'Copy…', shortcut: 'F5', disabled: false });
    expect(items.find((i) => i.id === 'OPEN_RENAME_DLG')).toMatchObject({
      disabled: true,
      hint: undefined,
    });
    const withTool = items.find((i) => i.label === 'Open with tool')!;
    expect(withTool.children?.map((c) => [c.id, c.disabled ?? false, c.shortcut ?? ''])).toEqual([
      ['tool:edit', false, 'Ctrl+E'],
      ['tool:diff', true, ''],
      [expect.stringMatching(/^-/), false, ''],
      ['OPEN_TOOLS_DLG', false, ''],
    ]);
    const marked = resolveMenu(
      contextMenuFor('marked', 1),
      source({ OPEN_PACK_DLG: 'unavailable' }),
      'linux',
    );
    expect(marked[0]).toMatchObject({ heading: true, label: '1 marked entry' });
    expect(marked.find((i) => i.id === 'OPEN_PACK_DLG')).toMatchObject({
      disabled: true,
      hint: 'Coming in prompt 016',
    });
  });

  // design 041 E8
  it('lists the columns as check entries: header menu, View → Columns, native menu', () => {
    const src: MenuSource = {
      ...source(),
      columnChoices: () => [
        { id: 'column:ext', label: 'Extension', checked: true, run: () => undefined },
        { id: 'column:createdMs', label: 'Created', checked: false, run: () => undefined },
      ],
    };
    const header = resolveMenu(HEADER_MENU, src, 'linux');
    expect(header.map((i) => (i.separator ? '-' : i.id))).toEqual([
      'column:ext',
      'column:createdMs',
      '-',
      'OPEN_COLUMNS_DLG',
      '-',
      'VIEW_MODE_FULL',
      'VIEW_MODE_BRIEF',
      'VIEW_MODE_THUMBNAILS',
    ]);
    expect(header.slice(0, 2).map((i) => [i.label, i.checked])).toEqual([
      ['Extension', true],
      ['Created', false],
    ]);
    const view = resolveMenuBar(src, 'linux').find((m) => m.id === 'view')!;
    const columns = view.items.find((i) => i.label === 'Columns')!;
    expect(columns.children?.map((c) => c.id).slice(0, 2)).toEqual([
      'column:ext',
      'column:createdMs',
    ]);
    const native = JSON.stringify(toNativeSpec(src, 'macos', false));
    expect(native).toContain('"id":"column:createdMs","label":"Created","accelerator":null');
    // without a source of columns (tests, start) the menus just have the dialog
    expect(resolveMenu(COLUMN_MENU, source(), 'linux').map((i) => i.id)).toEqual([
      'OPEN_COLUMNS_DLG',
    ]);
  });

  it('lists the double-click actions that match the cursor file, one per command', () => {
    const rule = (id: string, label: string, enabled: boolean): ExtraAction => ({
      ...tool(id, enabled),
      label,
    });
    const src = source({}, [
      rule('fileaction:a', 'Run: node %N', true),
      rule('fileaction:b', 'Run: node %N', true),
      rule('fileaction:c', 'Run: python3 %N', false),
      tool('tool:edit'),
    ]);
    for (const kind of ['file', 'result'] as const) {
      const items = resolveMenu(contextMenuFor(kind), src, 'linux');
      const open = items.findIndex((i) => i.id === 'NAVIGATE_OPEN');
      expect(items[open + 1]).toMatchObject({ id: 'fileaction:a', label: 'Run: node %N' });
      expect(items.filter((i) => i.id.startsWith('fileaction:')).length).toBe(1);
    }
    const folder = resolveMenu(contextMenuFor('folder'), src, 'linux');
    expect(folder.some((i) => i.id.startsWith('fileaction:'))).toBe(false);
  });

  it('drops separators that would stand first, last or doubled (no tools)', () => {
    const items = resolveMenu(
      ['-', 'RELOAD_DIR', '-', '@tools', '-', 'OPEN_COPY_DLG', '-'],
      source(),
      'linux',
    );
    expect(items.map((i) => (i.separator ? '-' : i.id))).toEqual([
      'RELOAD_DIR',
      '-',
      'OPEN_COPY_DLG',
    ]);
    const sub = resolveMenu(
      [{ sub: 'X', items: ['RELOAD_DIR'] }],
      source({ RELOAD_DIR: 'disabled' }),
      'linux',
    );
    expect(sub[0].disabled).toBe(true);
  });

  it('"Show metadata" sits next to "View" in the File menu and on files (design 083 E-m)', () => {
    const after = (ids: readonly unknown[]) => ids[ids.indexOf('OPEN_VIEW_DLG') + 1];
    const file = resolveMenuBar(source(), 'linux')[0];
    expect(after(file.items.map((i) => i.id))).toBe('OPEN_METADATA_VIEW');
    for (const kind of ['file', 'result'] as const) {
      expect(after(contextMenuFor(kind))).toBe('OPEN_METADATA_VIEW');
    }
  });

  it('the built-in editor sits next to "Edit" in the File menu and on files (design 090 E3)', () => {
    const after = (ids: readonly unknown[]) => ids[ids.indexOf('OPEN_EDIT_DLG') + 1];
    const file = resolveMenuBar(source(), 'linux')[0];
    expect(after(file.items.map((i) => i.id))).toBe('OPEN_INTERNAL_EDITOR');
    for (const kind of ['file', 'result'] as const) {
      expect(after(contextMenuFor(kind))).toBe('OPEN_INTERNAL_EDITOR');
    }
    expect(contextMenuFor('folder')).not.toContain('OPEN_INTERNAL_EDITOR');
  });

  it('shows the app menu only on macOS and Quit/About only elsewhere', () => {
    const linux = resolveMenuBar(source(), 'linux');
    expect(linux.map((m) => m.label)).toEqual([
      'File',
      'Edit',
      'View',
      'Go',
      'Commands',
      'Configuration',
      'Start',
      'Window',
      'Help',
    ]);
    expect(linux[0].items.some((i) => i.id === 'QUIT_APP')).toBe(true);
    const mac = toNativeSpec(source(), 'macos', false);
    expect(mac.menus.length).toBe(10);
    const flat = (nodes: readonly NativeMenuNode[]): NativeMenuNode[] =>
      nodes.flatMap((n) => (n.kind === 'submenu' ? flat(n.items) : [n]));
    const all = flat(mac.menus);
    expect(all.some((n) => n.kind === 'item' && n.id === 'QUIT_APP')).toBe(false);
    for (const name of ['about', 'quit', 'copy', 'paste', 'selectAll', 'minimize']) {
      expect(
        all.some((n) => n.kind === 'predefined' && n.name === name),
        name,
      ).toBe(true);
    }
    expect(
      flat(toNativeSpec(source(), 'linux', false).menus).some((n) => n.kind === 'predefined'),
    ).toBe(false);
  });

  it('native spec: keymap shortcuts as accelerators, everything off while a dialog is open', () => {
    const src = source({ OPEN_PACK_DLG: 'unavailable' }, [tool('tool:edit', true, 'Mod+E')]);
    const items = (blocked: boolean) => {
      const out: NativeMenuNode[] = [];
      const walk = (n: readonly NativeMenuNode[]) =>
        n.forEach((x) => (x.kind === 'submenu' ? walk(x.items) : out.push(x)));
      walk(toNativeSpec(src, 'macos', blocked).menus);
      return out.filter((n): n is Extract<NativeMenuNode, { kind: 'item' }> => n.kind === 'item');
    };
    const open = items(false);
    expect(open.find((n) => n.id === 'OPEN_COPY_DLG')).toMatchObject({
      accelerator: 'F5',
      enabled: true,
    });
    expect(open.find((n) => n.id === 'OPEN_COMMAND_PALETTE')?.accelerator).toBe('Mod+Shift+P');
    expect(open.find((n) => n.id === 'OPEN_PACK_DLG')?.enabled).toBe(false);
    expect(open.find((n) => n.id === 'tool:edit')).toMatchObject({ accelerator: 'Mod+E' });
    expect(items(true).every((n) => !n.enabled)).toBe(true);
  });

  it('native spec: no accelerator that macOS moves to another key (092 E11)', () => {
    // AppKit makes ⌘Ö of ⌘[ on a German keyboard – the menu would claim a key the keymap denies
    const tools = [tool('tool:a', true, 'Mod+/'), tool('tool:b', true, 'Mod+Alt+.')];
    const found = new Map<string, string | null>();
    const walk = (n: readonly NativeMenuNode[]) =>
      n.forEach((x) =>
        x.kind === 'submenu' ? walk(x.items) : x.kind === 'item' && found.set(x.id, x.accelerator),
      );
    const src: MenuSource = {
      ...source({}, tools),
      shortcuts: (id) => resolveKeymap('macos').bindings[id] ?? [],
      extraShortcutLabel: () => 'shown',
    };
    walk(toNativeSpec(src, 'macos', false).menus);
    expect(found.get('NAVIGATE_BACK')).toBeNull();
    expect(found.get('NAVIGATE_FORWARD')).toBeNull();
    expect(found.get('tool:a')).toBeNull();
    // the same key on every layout
    expect(found.get('tool:b')).toBe('Mod+Alt+.');
    expect(found.get('OPEN_SETUP_DLG')).toBe('Mod+,');
  });

  it('native spec: tool labels lose control characters (review 014 #4)', () => {
    const t = { ...tool('tool:x'), label: ' Ed\nit\u0007 ' + 'x'.repeat(200) };
    const spec = toNativeSpec(source({}, [t]), 'linux', false);
    const json = JSON.stringify(spec);
    expect(json).not.toMatch(/\\n|\\u0007/);
    const found: string[] = [];
    const walk = (n: readonly NativeMenuNode[]) =>
      n.forEach((x) =>
        x.kind === 'submenu'
          ? walk(x.items)
          : x.kind === 'item' && x.id === 'tool:x' && found.push(x.label),
      );
    walk(spec.menus);
    expect(found.length).toBeGreaterThan(0);
    expect(found[0].startsWith('Ed it x')).toBe(true);
    expect([...found[0]].length).toBeLessThanOrEqual(120);
  });

  it('native spec: a state change is an enabled diff, not a new structure (review 014 #7)', () => {
    const a = toNativeSpec(source(), 'macos', false);
    const b = toNativeSpec(source({ OPEN_COPY_DLG: 'unavailable' }), 'macos', false);
    expect(nativeStructureKey(a)).toBe(nativeStructureKey(b));
    expect(enabledChanges(nativeEnabled(a), nativeEnabled(b))).toEqual([
      { id: 'OPEN_COPY_DLG', enabled: false },
    ]);
    expect(enabledChanges(nativeEnabled(b), nativeEnabled(b))).toEqual([]);
    const c = toNativeSpec(source({}, [tool('tool:new')]), 'macos', false);
    expect(nativeStructureKey(c)).not.toBe(nativeStructureKey(a));
  });
});

describe('menu labels and the language (design 015)', () => {
  afterEach(() => setLanguage('en'));

  it('menu titles and submenus follow a language switch (no labels frozen at load)', async () => {
    await useLanguage('de');
    const bar = resolveMenuBar(source(), 'linux');
    expect(bar.map((m) => m.label)).toContain('Datei');
    const subs = bar.flatMap((m) => m.items).filter((i) => i.id.startsWith('sub:'));
    expect(subs.map((s) => s.label)).toContain(MENU_TEXTS.copyAs);
    expect(MENU_TEXTS.copyAs).not.toBe('Copy to clipboard');
  });
});
