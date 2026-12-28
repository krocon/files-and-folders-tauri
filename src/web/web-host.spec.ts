import { TestBed } from '@angular/core/testing';
import { describe, expect, it, vi } from 'vitest';
import { ACTION_IDS } from '../app/core/actions/action-catalog';
import { ActionService } from '../app/core/actions/action.service';
import { KeymapApi } from '../app/core/actions/keymap-api';
import { DEFAULT_KEYMAPS, hostBindings, resolveKeymap } from '../app/core/actions/keymap';
import type { Platform } from '../app/core/actions/platform';
import { ConfigApi } from '../app/core/config/config-api';
import { HOST } from '../app/core/host/host';
import { ButtonConfigStore } from '../app/features/config/button-config.store';
import { MenuItem } from '../app/features/workspace/context-menu';
import { resolveMenu, resolveMenuBar } from '../app/features/menus/menu-model';
import { fieldsFor } from '../app/features/attributes/attributes-logic';
import { SECTIONS, sectionsFor, valueLabel } from '../app/features/settings/settings-logic';
import { FakeConfigApi } from '../testing/fake-config-api';
import { FakeKeymapApi } from '../testing/fake-keymap-api';
import { WEB, WEB_KEYS, WEB_OFF } from './web-host';

function service(web: boolean): ActionService {
  TestBed.configureTestingModule({
    providers: [
      { provide: KeymapApi, useClass: FakeKeymapApi },
      ...(web ? [{ provide: HOST, useValue: WEB }] : []),
    ],
  });
  return TestBed.inject(ActionService);
}

function ids(items: readonly MenuItem[]): string[] {
  return items.flatMap((i) => [i.id, ...ids(i.children ?? [])]);
}

describe('the browser version', () => {
  it('has nothing that runs a program: every action of these families is off', () => {
    const families = /^(SHELL_|TERMINAL_|MCP_|LOCAL_SERVER_|REMOTE_|THEME_STUDIO)/;
    const names = /(SHELL|TERMINAL|TOOL|STARTER|MOLE|URL_DOWNLOAD|METADATA|FILE_ACTIONS)/;
    const off = new Set<string>(WEB_OFF);
    const missing = ACTION_IDS.filter(
      (id) => (families.test(id) || names.test(id)) && !off.has(id),
    );
    expect(missing).toEqual([]);
  });

  it('never registers them, and running one does nothing', async () => {
    const s = service(true);
    const run = vi.fn();
    s.register({ TOGGLE_TERMINAL: { run }, OPEN_COPY_DLG: { run } });
    expect(s.offered('TOGGLE_TERMINAL')).toBe(false);
    await expect(s.run('TOGGLE_TERMINAL')).resolves.toBe(false);
    expect(run).not.toHaveBeenCalled();
    await expect(s.run('OPEN_COPY_DLG')).resolves.toBe(true);
    expect(run).toHaveBeenCalledOnce();
  });

  it('leaves them out of every menu, with no empty submenu', () => {
    const s = service(true);
    const menus = resolveMenuBar(s, 'linux');
    const all = menus.flatMap((m) => ids(m.items));
    expect(all).toContain('OPEN_COPY_DLG');
    expect(all.filter((id) => WEB.offActions.has(id as never))).toEqual([]);
    const empty = menus
      .flatMap((m) => m.items)
      .filter((i) => i.children !== undefined && i.children.length === 0);
    expect(empty).toEqual([]);
    for (const m of menus) {
      expect(m.items.length, m.id).toBeGreaterThan(0);
      expect(m.items[0].separator ?? false, m.id).toBe(false);
      expect(m.items.at(-1)!.separator ?? false, m.id).toBe(false);
    }
  });

  it('offers no local web server in the context menu', () => {
    const local = { id: 'local-server', label: 'Open in local web server' };
    const src = (s: ActionService) => ({
      state: s.state.bind(s),
      shortcutLabel: s.shortcutLabel.bind(s),
      offered: s.offered.bind(s),
      localServerItems: () => [local],
    });
    const defs = ['@localServer'] as const;
    expect(ids(resolveMenu(defs, src(service(true)) as never, 'linux'))).toEqual([]);
    TestBed.resetTestingModule();
    expect(ids(resolveMenu(defs, src(service(false)) as never, 'linux'))).toEqual([local.id]);
  });

  it('answers what the server can do with its files, not this computer', () => {
    const s = service(true);
    s.platform.set('windows');
    expect(s.filePlatform()).toBe('linux');
    expect(fieldsFor(s.filePlatform())).toEqual(fieldsFor('linux'));
  });

  for (const platform of ['macos', 'windows', 'linux'] as Platform[]) {
    it(`uses no key twice on ${platform}, and leaves the keys of the browser alone`, () => {
      const map = resolveKeymap(platform, {}, hostBindings(DEFAULT_KEYMAPS[platform], WEB));
      expect(map.problems).toEqual([]);
      const keys = hostBindings(DEFAULT_KEYMAPS[platform], WEB);
      expect(keys['NEXT_TAB']).toEqual(WEB_KEYS['NEXT_TAB']);
      expect(keys['TOGGLE_FULLSCREEN']).toBeUndefined();
      const used = Object.values(keys).flat();
      expect(new Set(used).size).toBe(used.length);
      const taken = ['Mod+T', 'Mod+W', 'Mod+N', 'Mod+Tab', 'Mod+Shift+Tab', 'F11', 'Ctrl+Tab'];
      expect(used.filter((k) => taken.includes(k))).toEqual([]);
    });
  }

  it('edits text files with F4 – there is no other program to do it (design 090 E3)', () => {
    const s = service(true);
    expect(s.offered('OPEN_INTERNAL_EDITOR')).toBe(true);
    for (const platform of ['macos', 'windows', 'linux'] as Platform[]) {
      s.platform.set(platform);
      expect(s.keymap().bindings['OPEN_INTERNAL_EDITOR'], platform).toEqual(['F4']);
    }
  });

  it('has only buttons that work here, View and Edit first', () => {
    const sets = TestBed.configureTestingModule({
      providers: [
        { provide: KeymapApi, useClass: FakeKeymapApi },
        { provide: ConfigApi, useClass: FakeConfigApi },
        { provide: HOST, useValue: WEB },
      ],
    })
      .inject(ButtonConfigStore)
      .sets();
    expect(sets.default.slice(0, 2)).toEqual(['OPEN_VIEW_DLG', 'OPEN_INTERNAL_EDITOR']);
    const dead = Object.values(sets)
      .flat()
      .filter((id) => WEB.offActions.has(id));
    expect(dead).toEqual([]);
  });

  it('says that a double click downloads', () => {
    expect(valueLabel('behavior.doubleClick', 'open', false)).toBe('Open with the default app');
    expect(valueLabel('behavior.doubleClick', 'open', true)).toBe('Download');
    expect(valueLabel('behavior.doubleClick', 'view', true)).toBe('View (F3)');
  });

  it('shows no settings about programs of this computer', () => {
    expect(sectionsFor(false)).toBe(SECTIONS);
    const shown = sectionsFor(true).map((s) => s.id);
    expect(shown).toContain('view');
    expect(shown).not.toContain('shell');
    expect(shown).not.toContain('mcp');
    expect(shown).not.toContain('tools');
    // a section whose settings are all off would be empty
    for (const s of sectionsFor(true)) {
      const left = s.keys.filter((k) => !WEB.offSettings.has(k));
      expect(s.keys.length === 0 || left.length > 0, s.id).toBe(true);
    }
  });
});

describe('the desktop app', () => {
  it('has everything, with the keymap as it is', () => {
    const s = service(false);
    expect(ACTION_IDS.every((id) => s.offered(id))).toBe(true);
    s.platform.set('windows');
    expect(s.filePlatform()).toBe('windows');
    expect(s.keymap()).toEqual(resolveKeymap('windows', {}, DEFAULT_KEYMAPS.windows));
  });
});
