import { TestBed } from '@angular/core/testing';
import { FakeKeymapApi } from '../../../testing/fake-keymap-api';
import { ActionService } from './action.service';
import { KeymapApi } from './keymap-api';

describe('ActionService', () => {
  let api: FakeKeymapApi;
  let actions: ActionService;

  beforeEach(() => {
    api = new FakeKeymapApi();
    TestBed.configureTestingModule({ providers: [{ provide: KeymapApi, useValue: api }] });
    actions = TestBed.inject(ActionService);
    actions.platform.set('windows');
  });

  it('runs registered actions, explains missing ones, respects enabled()', async () => {
    let n = 0;
    let allowed = false;
    actions.register({ RELOAD_DIR: { run: () => void n++, enabled: () => allowed } });
    expect(actions.state('RELOAD_DIR')).toBe('disabled');
    expect(await actions.run('RELOAD_DIR')).toBe(false);
    allowed = true;
    expect(actions.state('RELOAD_DIR')).toBe('ready');
    expect(await actions.run('RELOAD_DIR')).toBe(true);
    expect(n).toBe(1);
    expect(actions.state('OPEN_COPY_DLG')).toBe('unavailable');
    await actions.run('OPEN_COPY_DLG');
    expect(actions.messages()).toEqual(['Copy – coming in prompt 006.']);
  });

  it('unregisters handlers', () => {
    const off = actions.register({ RELOAD_DIR: { run: () => undefined } });
    off();
    expect(actions.state('RELOAD_DIR')).toBe('unavailable');
  });

  it('reports errors thrown by an action', async () => {
    actions.register({
      RELOAD_DIR: { run: () => Promise.reject({ code: 'io', message: 'boom', path: null }) },
    });
    await actions.run('RELOAD_DIR');
    // the code's description first, Rust's message as detail (design 015)
    expect(actions.messages()).toEqual(['Reload: Read or write error. (boom)']);
  });

  it('loads the override, applies it and saves changes per action', async () => {
    api.loaded = {
      bindings: { OPEN_COPY_DLG: ['Mod+Alt+J'], NOPE: ['F1'] },
      warning: 'old file kept',
    };
    await actions.init();
    expect(actions.shortcuts('OPEN_COPY_DLG')).toEqual(['Mod+Alt+J']);
    expect(actions.shortcutLabel('OPEN_COPY_DLG')).toBe('Ctrl+Alt+J');
    expect(actions.messages()).toEqual([
      'old file kept',
      'Shortcut file: unknown action “NOPE” was ignored.',
    ]);
    await actions.changeOverrides({ OPEN_DELETE_DLG: [], OPEN_COPY_DLG: null });
    // both actions in one step: a crash in between must not leave a key with nobody (092)
    expect(api.saved).toEqual([{ NOPE: ['F1'], OPEN_DELETE_DLG: [] }]);
    expect(actions.shortcuts('OPEN_COPY_DLG')).toEqual(['F5']);
  });

  it('quick changes are saved one after the other, the last one is what stays (092)', async () => {
    const running: (() => void)[] = [];
    const seen: unknown[] = [];
    api.save = (b) => {
      seen.push(b);
      return new Promise<void>((done) => running.push(done));
    };
    const first = actions.changeOverrides({ RELOAD_DIR: ['F9'] });
    const second = actions.changeOverrides({ RELOAD_DIR: ['F10'] });
    expect(actions.shortcuts('RELOAD_DIR')).toEqual(['F10']);
    await Promise.resolve();
    expect(seen).toEqual([{ RELOAD_DIR: ['F9'] }]);
    running[0]();
    await first;
    await Promise.resolve();
    expect(seen).toEqual([{ RELOAD_DIR: ['F9'] }, { RELOAD_DIR: ['F10'] }]);
    running[1]();
    await second;
  });

  it('a failed save is reported and kept until one works (092)', async () => {
    api.save = () => Promise.reject({ code: 'io', message: 'disk full', path: null });
    await actions.changeOverrides({ RELOAD_DIR: ['F9'] });
    const text = 'The keyboard shortcuts could not be saved: Read or write error. (disk full)';
    expect(actions.saveError()).toBe(text);
    expect(actions.messages()).toEqual([text]);
    api.save = () => Promise.resolve();
    await actions.changeOverrides({ RELOAD_DIR: null });
    expect(actions.saveError()).toBeNull();
  });

  it('a tool loses a shortcut that starts a chord, the message names keys and actions (092)', () => {
    actions.platform.set('macos');
    const tool = (id: string, shortcut: string) => ({
      id,
      label: id,
      shortcut,
      enabled: () => true,
      run: () => undefined,
    });
    actions.setExtras([
      tool('A', 'Ctrl+K'),
      tool('B', 'Mod+R'),
      tool('C', 'Mod+Alt+9'),
      tool('D', 'Mod+Alt+9'),
      tool('E', 'Hyper+9'),
    ]);
    expect(actions.extraFor('Ctrl+K')).toBeNull();
    expect(actions.extraFor('Mod+Alt+9')?.id).toBe('C');
    expect(actions.extraShortcutLabel('C')).toBe('⌥⌘9');
    expect(actions.extraProblems()).toEqual([
      'A: the shortcut ⌃K is taken by “Actions menu”.',
      'B: the shortcut ⌘R is taken by “Reload”.',
      'D: the shortcut ⌥⌘9 is taken by “C”.',
      'E: the shortcut “Hyper+9” is not valid.',
    ]);
  });

  it('several vetoes: the first reason wins, each can be removed alone (design 030 E4)', () => {
    const svc = TestBed.inject(ActionService);
    svc.register({ OPEN_DELETE_DLG: { run: () => undefined } });
    const a = svc.setVeto((id) => (id === 'OPEN_DELETE_DLG' ? 'archive' : null));
    const b = svc.setVeto(() => 'cache');
    expect(svc.state('OPEN_DELETE_DLG')).toBe('disabled');
    a();
    expect(svc.state('OPEN_DELETE_DLG')).toBe('disabled');
    b();
    expect(svc.state('OPEN_DELETE_DLG')).toBe('ready');
  });
});
