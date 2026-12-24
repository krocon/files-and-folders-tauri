import { Injector, Type } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { FakeKeymapApi } from '../../../testing/fake-keymap-api';
import { ActionService } from '../../core/actions/action.service';
import { KeymapApi } from '../../core/actions/keymap-api';
import { ACTIONS_MENU_COLUMNS, OPENS_DIALOG } from '../actions/actions-menu-def';
import { MENU_BAR } from '../menus/menu-model';
import type { ThemeStudioHost } from './host/theme-studio-host';
import { registerThemeStudioActions } from './theme-studio-actions';

describe('live colour editor actions', () => {
  const host = {
    open: vi.fn(() => Promise.resolve()),
    togglePick: vi.fn(() => Promise.resolve()),
  };
  let actions: ActionService;
  let loads: number;

  beforeEach(() => {
    host.open.mockClear();
    loads = 0;
    class Fake {}
    TestBed.configureTestingModule({
      providers: [
        { provide: KeymapApi, useValue: new FakeKeymapApi() },
        { provide: Fake, useValue: host },
      ],
    });
    actions = TestBed.inject(ActionService);
    registerThemeStudioActions(actions, TestBed.inject(Injector), () => {
      loads++;
      return Promise.resolve({ ThemeStudioHost: Fake as unknown as Type<ThemeStudioHost> });
    });
  });

  it('loads the host only when the editor is opened', async () => {
    expect(loads).toBe(0);
    expect(await actions.run('OPEN_THEME_STUDIO')).toBe(true);
    expect(loads).toBe(1);
    expect(host.open).toHaveBeenCalledOnce();
    await actions.run('THEME_STUDIO_PICK');
    expect(host.togglePick).toHaveBeenCalledOnce();
  });

  it('says when it cannot be opened', async () => {
    host.open.mockRejectedValueOnce({ code: 'no_backend', message: 'x', path: null });
    expect(await actions.run('OPEN_THEME_STUDIO')).toBe(false);
    expect(actions.messages().join()).toContain('Edit colours live…');
  });

  it('is in the menus right after the other editor', () => {
    const after = (list: readonly unknown[]) => list[list.indexOf('OPEN_THEMES_DLG') + 1];
    expect(after(ACTIONS_MENU_COLUMNS[3])).toBe('OPEN_THEME_STUDIO');
    expect(OPENS_DIALOG.has('OPEN_THEME_STUDIO')).toBe(true);
    const lists: (readonly unknown[])[] = [];
    const walk = (items: readonly unknown[]) => {
      if (items.includes('OPEN_THEMES_DLG')) {
        lists.push(items);
      }
      items.forEach((i) => {
        if (typeof i === 'object' && i !== null && 'items' in i) {
          walk((i as { items: readonly unknown[] }).items);
        }
      });
    };
    MENU_BAR.forEach((m) => walk(m.items));
    expect(lists.length).toBe(2);
    expect(lists.map(after)).toEqual(['OPEN_THEME_STUDIO', 'OPEN_THEME_STUDIO']);
  });
});
