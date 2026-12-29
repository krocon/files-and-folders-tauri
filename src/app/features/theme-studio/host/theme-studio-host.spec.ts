import { TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { FakeKeymapApi } from '../../../../testing/fake-keymap-api';
import { FakeThemeApi } from '../../../../testing/fake-theme-api';
import { FakeStudioRelay } from '../../../../testing/fake-theme-studio-api';
import { ActionService } from '../../../core/actions/action.service';
import { KeymapApi } from '../../../core/actions/keymap-api';
import { setLanguage, useLanguage } from '../../../core/i18n/i18n';
import { parseColor } from '../../../core/theme/color';
import { ThemeApi } from '../../../core/theme/theme-api';
import { ThemeService } from '../../../core/theme/theme.service';
import { TOKEN_NAMES } from '../../../core/theme/tokens';
import { StudioFocus } from '../../../core/themestudio/studio-focus';
import { ThemeStudioApi } from '../../../core/themestudio/theme-studio-api';
import { HostMsg, StudioMsg, Tokens } from '../../../core/themestudio/theme-studio.models';
import { STUDIO_FRAME } from './studio-frame';
import { flashColour, ThemeStudioHost } from './theme-studio-host';

const settle = () => new Promise((r) => setTimeout(r));

describe('ThemeStudioHost', () => {
  let relay: FakeStudioRelay;
  let api: FakeThemeApi;
  let theme: ThemeService;
  let actions: ActionService;
  let host: ThemeStudioHost;
  let frames: (() => void)[];
  const ran: string[] = [];

  beforeEach(async () => {
    relay = new FakeStudioRelay();
    api = new FakeThemeApi();
    api.loaded = {
      file: {
        version: 1,
        selection: { mode: 'fixed', theme: 'classic-norton', light: 'light', dark: 'dark' },
        themes: [
          {
            id: 'user-old',
            name: 'Old',
            dark: true,
            tokens: { '--color-bg': '#101010', '--fnf-table-bg-color': '#222222' },
          },
        ],
      },
      warning: null,
    };
    frames = [];
    TestBed.configureTestingModule({
      providers: [
        { provide: ThemeApi, useValue: api },
        { provide: KeymapApi, useValue: new FakeKeymapApi() },
        { provide: ThemeStudioApi, useValue: relay.main },
        { provide: STUDIO_FRAME, useValue: (run: () => void) => frames.push(run) },
      ],
    });
    theme = TestBed.inject(ThemeService);
    actions = TestBed.inject(ActionService);
    actions.platform.set('macos');
    ran.length = 0;
    const h = (id: string) => ({ run: () => void ran.push(id) });
    actions.register({
      OPEN_THEMES_DLG: h('OPEN_THEMES_DLG'),
      OPEN_THEME_PICKER: h('OPEN_THEME_PICKER'),
    });
    await theme.init();
    host = TestBed.inject(ThemeStudioHost);
  });

  afterEach(() => setLanguage('en'));

  const frame = () => frames.splice(0).forEach((f) => f());
  const say = async (msg: StudioMsg) => {
    await relay.studio.send(msg);
    TestBed.tick();
  };
  const last = <T extends HostMsg['type']>(type: T) =>
    relay.sent.toStudio.filter((m): m is Extract<HostMsg, { type: T }> => m.type === type).at(-1);
  const inits = () => relay.sent.toStudio.filter((m) => m.type === 'init').length;

  /** Opens the studio; its page connects and answers with its (unchanged) draft. */
  async function start(): Promise<void> {
    await host.open();
    await relay.studio.subscribe(() => undefined);
    TestBed.tick();
    await draft({}, false);
  }

  const draft = (change: Tokens, dirty = true, name = 'Norton (2)') => {
    const s = last('init')!.scheme;
    return say({
      type: 'draft',
      name,
      dark: s.dark,
      tokens: { ...s.tokens, ...change },
      dirty,
    });
  };

  async function save(asCopy = false, name = 'Norton (2)'): Promise<void> {
    await say({ type: 'save', requestId: 7, name, asCopy });
    await settle();
    TestBed.tick();
  }

  it('opens the window and sends the active scheme when the studio is there', async () => {
    await host.open();
    expect(relay.opened).toEqual(['Live colour editor']);
    expect(host.active()).toBe(true);
    expect(inits()).toBe(0);
    await relay.studio.subscribe(() => undefined);
    const init = last('init')!;
    expect(init.scheme).toMatchObject({ id: 'classic-norton', name: 'Norton', builtIn: true });
    expect(Object.keys(init.scheme.tokens).sort()).toEqual([...TOKEN_NAMES].sort());
    expect(init.takenNames).toEqual(expect.arrayContaining(['Norton', 'Old', 'Light']));
    expect(init).toMatchObject({ language: 'en', platform: 'macos' });
  });

  it('connects again when the studio is there already (reloaded main window)', async () => {
    await relay.studio.subscribe(() => undefined);
    await host.open();
    expect(inits()).toBe(1);
  });

  it('brings the window to the front the second time', async () => {
    await start();
    await host.open();
    expect(relay.opened.length).toBe(2);
    expect(inits()).toBe(1);
  });

  it('is not active when the window cannot be opened', async () => {
    relay.openError = { code: 'io', message: 'no', path: null };
    await expect(host.open()).rejects.toMatchObject({ code: 'io' });
    expect(host.active()).toBe(false);
    await actions.run('OPEN_THEMES_DLG');
    expect(ran).toEqual(['OPEN_THEMES_DLG']);
  });

  it('shows the changes live, once per frame with the newest state', async () => {
    await start();
    for (const c of ['#000001', '#000002', '#000003']) {
      await say({ type: 'patch', tokens: { '--color-list-bg': c }, dirty: true });
    }
    expect(theme.preview()).toBeNull();
    expect(frames.length).toBe(1);
    frame();
    expect(theme.preview()?.tokens['--color-list-bg']).toBe('#000003');
    expect(host.dirty()).toBe(true);
    await draft({}, false);
    frame();
    expect(theme.preview()).toBeNull();
    expect(host.dirty()).toBe(false);
  });

  it('saves a copy of a built-in scheme and goes on with it', async () => {
    await start();
    await draft({ '--color-list-bg': '#ff0000' });
    frame();
    await save();
    const saved = last('saved')!;
    expect(saved).toMatchObject({ requestId: 7, name: 'Norton (2)' });
    expect(theme.active()).toMatchObject({ id: saved.id, name: 'Norton (2)' });
    expect(theme.active().tokens['--color-list-bg']).toBe('#ff0000');
    expect(theme.find('classic-norton')?.tokens['--color-list-bg']).not.toBe('#ff0000');
    expect(last('init')?.scheme).toMatchObject({ id: saved.id, builtIn: false });
    expect(inits()).toBe(2);
    expect(theme.preview()).toBeNull();
    expect(theme.lock()).toBeNull();
  });

  it('saves the state of the moment, also if its frame has not come yet', async () => {
    await start();
    await say({ type: 'patch', tokens: { '--color-list-bg': '#00ff00' }, dirty: true });
    await save();
    expect(theme.active().tokens['--color-list-bg']).toBe('#00ff00');
    frame();
    expect(theme.preview()).toBeNull();
  });

  it('replaces an own scheme, or adds another as a copy; foreign tokens survive', async () => {
    await theme.select('user-old');
    await start();
    expect(last('init')!.scheme.tokens['--fnf-table-bg-color']).toBeUndefined();
    await draft({ '--color-bg': '#202020' }, true, 'Old');
    await save(false, 'Old');
    expect(last('saved')).toMatchObject({ id: 'user-old', name: 'Old' });
    expect(theme.find('user-old')?.tokens).toMatchObject({
      '--color-bg': '#202020',
      '--fnf-table-bg-color': '#222222',
    });
    await save(true, 'Old');
    expect(last('saved')).toMatchObject({ name: 'Old (2)' });
    expect(theme.userThemes().length).toBe(2);
    expect(theme.active().tokens['--fnf-table-bg-color']).toBe('#222222');
  });

  it('saving the active scheme does not end "follow the system"', async () => {
    await theme.followSystem({ light: 'user-old', dark: 'user-old' });
    expect(theme.active().id).toBe('user-old');
    await start();
    await draft({ '--color-bg': '#202020' }, true, 'Old');
    await save(false, 'Old');
    expect(theme.find('user-old')?.tokens['--color-bg']).toBe('#202020');
    expect(theme.selection().mode).toBe('system');
  });

  it('gives a studio whose page was loaded again its unsaved draft back', async () => {
    await start();
    expect(last('init')!.draft).toBeNull();
    await draft({ '--color-list-bg': '#123456' }, true, 'Mine');
    await relay.studio.subscribe(() => undefined); // the new page connects
    expect(last('init')!.draft).toMatchObject({ name: 'Mine' });
    expect(last('init')!.draft!.tokens['--color-list-bg']).toBe('#123456');
  });

  it('says when saving failed and keeps everything as it was', async () => {
    await start();
    await draft({ '--color-list-bg': '#ff0000' });
    frame();
    api.saveError = { code: 'disk_full', message: 'x'.repeat(400), path: null };
    await save();
    expect(last('saved')).toBeUndefined();
    const failed = last('saveFailed')!;
    expect(failed.requestId).toBe(7);
    expect(failed.message).toContain('The disk is full');
    expect(failed.message.length).toBeLessThanOrEqual(300);
    expect(theme.active().id).toBe('classic-norton');
    expect(theme.preview()?.tokens['--color-list-bg']).toBe('#ff0000');
    expect(host.dirty()).toBe(true);
    expect(theme.lock()).not.toBeNull();
  });

  it('says so when a plain copy could not be written, and starts nothing anew', async () => {
    await start();
    api.saveError = { code: 'disk_full', message: '', path: null };
    await save();
    expect(relay.sent.toStudio.at(-1)?.type).toBe('saveFailed');
    expect(inits()).toBe(1);
    expect(theme.active().id).toBe('classic-norton');
  });

  it('answers a save for which there is nothing to save', async () => {
    await host.open();
    await relay.studio.subscribe(() => undefined);
    await say({ type: 'save', requestId: 3, name: 'x', asCopy: false });
    expect(last('saveFailed')?.requestId).toBe(3);
  });

  it('a session that ended during a save stays ended', async () => {
    await start();
    await draft({ '--color-list-bg': '#ff0000' });
    const saving = say({ type: 'save', requestId: 7, name: 'n', asCopy: false });
    relay.destroyStudio();
    await saving;
    await settle();
    TestBed.tick();
    expect(host.active()).toBe(false);
    expect(theme.preview()).toBeNull();
    expect(last('saved')).toBeUndefined();
  });

  it('sends a scheme again that an import replaced under the same id', async () => {
    await theme.select('user-old');
    await start();
    await theme.init();
    TestBed.tick();
    expect(inits()).toBe(2);
  });

  it('saves a scheme whose base is gone as a new one', async () => {
    await theme.select('user-old');
    await start();
    await draft({ '--color-bg': '#202020' }, true, 'Old');
    theme.userThemes.set([]); // an import of the settings replaced the schemes
    TestBed.tick();
    expect(inits()).toBe(1);
    await save(false, 'Old');
    expect(theme.active()).toMatchObject({ name: 'Old', dark: true });
    expect(theme.userThemes().length).toBe(1);
  });

  it('ends with the studio: no preview, no lock, nothing blocked', async () => {
    for (const end of [() => say({ type: 'end' }), () => relay.destroyStudio()]) {
      await start();
      relay.focusStudio(true);
      expect(TestBed.inject(StudioFocus).focused()).toBe(true);
      await draft({ '--color-list-bg': '#ff0000' });
      frame();
      await say({ type: 'patch', tokens: { '--color-list-bg': '#ff0001' }, dirty: true });
      await end();
      frame();
      TestBed.tick();
      expect(theme.preview()).toBeNull();
      expect(theme.lock()).toBeNull();
      expect(host.active()).toBe(false);
      expect(TestBed.inject(StudioFocus).focused()).toBe(false);
      await actions.run('OPEN_THEMES_DLG');
      expect(ran.splice(0)).toEqual(['OPEN_THEMES_DLG']);
    }
  });

  it('blocks the other scheme dialogs while it is open, and a change of the scheme only with unsaved colours', async () => {
    await start();
    await actions.run('OPEN_THEMES_DLG');
    await actions.run('OPEN_THEME_PICKER');
    expect(ran).toEqual([]);
    expect(actions.messages().join()).toContain('Close the live colour editor first');
    await draft({ '--color-list-bg': '#ff0000' });
    await theme.select('dark');
    expect(theme.active().id).toBe('classic-norton');
    await draft({}, false);
    await theme.select('dark');
    TestBed.tick();
    expect(last('init')?.scheme.id).toBe('dark');
  });

  it('does not open next to the preview of another dialog', async () => {
    theme.preview.set({ name: 'x', dark: false, tokens: {} });
    await host.open();
    expect(relay.opened).toEqual([]);
    expect(host.active()).toBe(false);
    expect(actions.messages().join()).toContain('Close the colour scheme dialog first');
  });

  describe('pointer (085)', () => {
    const overlay = () => document.querySelector('app-pick-overlay');
    const pick = (mode: 'off' | 'token' | 'color', delayMs = 0) =>
      say({ type: 'pick', mode, delayMs });
    const states = () =>
      relay.sent.toStudio.flatMap((m) => (m.type === 'pickState' ? [[m.mode, m.countdownMs]] : []));
    beforeEach(() => vi.useFakeTimers({ toFake: ['setInterval', 'clearInterval'] }));
    afterEach(() => {
      vi.useRealTimers();
      relay.destroyStudio();
      expect(overlay()).toBeNull();
    });

    it('switches on and off, and gives the main window the focus', async () => {
      await start();
      await pick('token');
      expect(overlay()).not.toBeNull();
      expect(host.pick()).toEqual({ mode: 'token', countdownMs: 0 });
      expect(relay.focusMainCalls).toBe(1);
      await pick('off');
      expect(overlay()).toBeNull();
      expect(states()).toEqual([
        ['token', 0],
        ['off', 0],
      ]);
    });

    it('counts down first', async () => {
      await start();
      await pick('token', 3000);
      expect(relay.focusMainCalls).toBe(1); // to open a menu there
      vi.advanceTimersByTime(3000);
      expect(states()).toEqual([
        ['token', 3000],
        ['token', 2000],
        ['token', 1000],
        ['token', 0],
      ]);
      await pick('token', 2000);
      await pick('off');
      vi.advanceTimersByTime(5000);
      expect(host.pick().mode).toBe('off');
    });

    it('sends what was picked; Esc in the main window ends it', async () => {
      await start();
      await pick('token');
      const ref = host.overlay!;
      const items = [
        { role: 'text' as const, token: '--color-text', value: '#ffffff', mixed: false },
      ];
      ref.instance.picked.emit({ items, selected: 0 });
      expect(last('picked')).toEqual({ type: 'picked', purpose: 'token', items, selected: 0 });
      expect(overlay()).not.toBeNull();
      await say({ type: 'editing', token: '--color-text' });
      expect(ref.instance.editing()).toBe('--color-text');
      ref.instance.stopped.emit();
      expect(states().at(-1)).toEqual(['off', 0]);
    });

    it('the eyedropper takes one colour, then it is off', async () => {
      await start();
      await pick('color');
      const items = [{ role: 'text' as const, token: null, value: '#123456', mixed: false }];
      host.overlay!.instance.picked.emit({ items, selected: 0 });
      expect(last('picked')).toEqual({ type: 'picked', purpose: 'color', items, selected: 0 });
      expect(overlay()).toBeNull();
      expect(states().at(-1)).toEqual(['off', 0]);
    });

    it('after the eyedropper the studio has the keyboard again, also after Esc', async () => {
      await start();
      await pick('color');
      const before = relay.opened.length;
      host.overlay!.instance.picked.emit({ items: [], selected: 0 });
      expect(relay.opened.length).toBe(before + 1);
      await pick('color');
      host.overlay!.instance.stopped.emit();
      expect(relay.opened.length).toBe(before + 2);
      // the pointer stays where one works with it
      await pick('token');
      host.overlay!.instance.stopped.emit();
      expect(relay.opened.length).toBe(before + 2);
      await pick('color');
      await pick('off'); // from the studio itself
      expect(relay.opened.length).toBe(before + 2);
    });

    it('the second click of a double click does not reach the app', async () => {
      await start();
      await pick('color');
      const got: string[] = [];
      const button = document.createElement('button');
      document.body.append(button);
      const types = ['pointerdown', 'mousedown', 'pointerup', 'mouseup', 'click', 'dblclick'];
      types.forEach((t) => button.addEventListener(t, () => got.push(t)));
      const press = (detail: number) =>
        types
          .slice(0, detail > 1 ? 6 : 5)
          .forEach((t) =>
            button.dispatchEvent(new MouseEvent(t, { bubbles: true, cancelable: true, detail })),
          );
      const now = vi.spyOn(performance, 'now').mockReturnValue(1000);
      host.overlay!.instance.picked.emit({ items: [], selected: 0 });
      now.mockReturnValue(1200);
      press(2);
      expect(got).toEqual([]);
      now.mockReturnValue(1650); // a slow double click is one, too
      button.dispatchEvent(new MouseEvent('click', { bubbles: true, detail: 3 }));
      expect(got).toEqual([]);
      now.mockReturnValue(1700);
      press(1);
      expect(got).toEqual(types.slice(0, 5));
      got.length = 0;
      press(2); // from now on double clicks work as always
      expect(got).toEqual(types);
      now.mockRestore();
      button.remove();
    });

    it('the action opens the studio with the pointer on, then switches it', async () => {
      await host.togglePick();
      expect(relay.opened.length).toBe(1);
      expect(overlay()).toBeNull();
      await relay.studio.subscribe(() => undefined);
      expect(overlay()).toBeNull(); // the page still starts
      await draft({}, false);
      expect(overlay()).not.toBeNull();
      await host.togglePick();
      expect(overlay()).toBeNull();
      await host.togglePick();
      expect(overlay()).not.toBeNull();
    });

    it('blocks the menu bar while the pointer is on, not during the countdown', async () => {
      const pointing = TestBed.inject(StudioFocus).pointing;
      await start();
      await pick('token', 1000);
      expect(pointing()).toBe(false);
      vi.advanceTimersByTime(1000);
      expect(pointing()).toBe(true);
      await pick('off');
      expect(pointing()).toBe(false);
    });

    it('tells a studio that comes back that the pointer is on', async () => {
      await start();
      await pick('token');
      relay.sent.toStudio.length = 0;
      await relay.studio.subscribe(() => undefined);
      expect(relay.sent.toStudio.map((m) => m.type)).toEqual(['init', 'pickState']);
    });

    it('does not start the pointer later when the studio could not open now', async () => {
      theme.preview.set({ name: 'x', dark: false, tokens: {} });
      await host.togglePick();
      theme.preview.set(null);
      await start();
      expect(overlay()).toBeNull();
    });

    it('sends the shortcut of the keymap, also a changed one', async () => {
      await start();
      expect(last('init')?.pickShortcut).toBe('Mod+Shift+E');
      relay.destroyStudio();
      actions.override.set({ THEME_STUDIO_PICK: ['Mod+Alt+9'] });
      await start();
      expect(last('init')?.pickShortcut).toBe('Mod+Alt+9');
      relay.destroyStudio();
      actions.override.set({ THEME_STUDIO_PICK: [] });
      await start();
      expect(last('init')?.pickShortcut).toBeNull();
    });

    it('lets a colour blink without touching the draft; a change stops it', async () => {
      await start();
      const shown = () => theme.preview()?.tokens['--color-list-bg'] ?? 'scheme';
      await say({ type: 'flash', token: '--color-list-bg' });
      const seen = [shown()];
      for (let i = 0; i < 7; i++) {
        vi.advanceTimersByTime(150);
        seen.push(shown());
      }
      expect(seen).toEqual([
        '#ff00d4',
        'scheme',
        '#ff00d4',
        'scheme',
        '#ff00d4',
        'scheme',
        'scheme',
        'scheme',
      ]);
      expect(host.dirty()).toBe(false);
      await say({ type: 'flash', token: '--color-list-bg' });
      await say({ type: 'patch', tokens: { '--color-list-bg': '#010101' }, dirty: true });
      frame();
      expect(shown()).toBe('#010101');
      vi.advanceTimersByTime(1000);
      expect(shown()).toBe('#010101');
    });

    it('blinks in another colour where the first one would not be seen', () => {
      expect(flashColour(parseColor('#0000aa'))).toBe('#ff00d4');
      expect(flashColour(parseColor('#f010c8'))).toBe('#00e5ff');
      expect(flashColour(null)).toBe('#ff00d4');
    });
  });

  it('tells the studio about a new language', async () => {
    await start();
    expect(last('language')).toBeUndefined();
    await useLanguage('de');
    TestBed.tick();
    expect(last('language')).toEqual({ type: 'language', language: 'de' });
  });
});
