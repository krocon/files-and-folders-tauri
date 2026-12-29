import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FakeKeymapApi } from '../../../testing/fake-keymap-api';
import { FakeSettingsApi } from '../../../testing/fake-settings-api';
import { ActionId } from '../../core/actions/action-catalog';
import { ActionService } from '../../core/actions/action.service';
import { KeyboardDispatcher } from '../../core/actions/keyboard-dispatcher';
import { KeymapApi } from '../../core/actions/keymap-api';
import { SettingsApi } from '../../core/settings/settings-api';
import { SettingsStore } from '../../core/settings/settings.store';
import { DialogService } from '../../shared/dialog/dialog.service';
import { ShortcutDialog } from './shortcut-dialog';

describe('drawn keyboard of the shortcut dialog (design 092 phase 2)', () => {
  let api: FakeKeymapApi;
  let actions: ActionService;
  let settings: SettingsStore;
  let fixture: ComponentFixture<ShortcutDialog>;
  let el: HTMLElement;
  let detach: () => void;

  const size = (width: number, height: number) => {
    vi.stubGlobal('innerWidth', width);
    vi.stubGlobal('innerHeight', height);
    window.dispatchEvent(new Event('resize'));
  };

  beforeEach(async () => {
    size(1100, 720);
    api = new FakeKeymapApi();
    TestBed.configureTestingModule({
      providers: [
        { provide: KeymapApi, useValue: api },
        { provide: SettingsApi, useValue: new FakeSettingsApi() },
      ],
    });
    actions = TestBed.inject(ActionService);
    actions.platform.set('macos');
    settings = TestBed.inject(SettingsStore);
    settings.set('keyboard.layout', 'de');
    detach = TestBed.inject(KeyboardDispatcher).attach(document);
    TestBed.inject(DialogService).show('shortcuts');
    fixture = TestBed.createComponent(ShortcutDialog);
    el = fixture.nativeElement as HTMLElement;
    document.body.append(el);
    await settle();
  });

  afterEach(() => {
    detach();
    fixture.destroy();
    el.remove();
    vi.unstubAllGlobals();
  });

  const settle = async () => {
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
  };
  const key = (code: string) => el.querySelector<HTMLElement>(`[data-code="${code}"]`)!;
  const row = (id: string) => el.querySelector<HTMLElement>(`[data-row="${id}"]`)!;
  const rows = () => [...el.querySelectorAll('[data-row]')].map((r) => r.getAttribute('data-row'));
  const layer = (name: string) => el.querySelector<HTMLElement>(`.layers [aria-label="${name}"]`)!;
  const pressed = () =>
    [...el.querySelectorAll('.layers [aria-pressed="true"]')].map((b) => b.textContent!.trim());
  const count = () => el.querySelector('.count')!.textContent!.trim();
  const button = (id: string, text: string) =>
    [...row(id).querySelectorAll('button')].find((b) => b.textContent!.trim() === text)!;
  const byText = (text: string) =>
    [...el.querySelectorAll('button')].find((b) => b.textContent!.includes(text))!;
  const click = async (b: HTMLElement) => {
    b.focus();
    b.click();
    await settle();
  };
  const send = async (type: string, k: string, init: KeyboardEventInit = {}) => {
    const evt = new KeyboardEvent(type, { key: k, bubbles: true, cancelable: true, ...init });
    document.activeElement!.dispatchEvent(evt);
    await settle();
  };
  const message = (id: string) => row(id)?.querySelector('.message')?.textContent?.trim() ?? '';

  it('criterion 1: is there from 1000 × 700, the number pad from 1360, else only the list', async () => {
    expect(key('KeyR')).toBeTruthy();
    expect(key('Numpad1')).toBeNull();
    size(1360, 800);
    await settle();
    expect(key('Numpad1')).toBeTruthy();
    for (const [w, h] of [
      [999, 800],
      [1100, 699],
      [640, 400],
    ]) {
      size(w, h);
      await settle();
      expect(key('KeyR'), `${w} × ${h}`).toBeNull();
      expect(byText('Hide keyboard')).toBeUndefined();
      expect(el.textContent).toContain('A larger window shows a keyboard here.');
      expect(rows()).toContain('RELOAD_DIR');
    }
  });

  it('can be hidden, and stays hidden', async () => {
    await click(byText('Hide keyboard'));
    expect(key('KeyR')).toBeNull();
    expect(settings.get('keyboard.showMap')).toBe(false);
    await click(byText('Show keyboard'));
    expect(key('KeyR')).toBeTruthy();
  });

  it('shows the layer that is chosen, with its number of shortcuts', async () => {
    expect(pressed()).toEqual(['⌘']); // most shortcuts are there
    expect(count()).toMatch(/^⌘ · \d+ shortcuts$/);
    expect(key('KeyR').textContent).toContain('Reload');
    expect(key('BracketLeft').textContent).toContain('Ü');
    expect(key('BracketLeft').textContent).toContain('History back');
    await click(layer('Command'));
    expect(count()).toMatch(/^Without modifier · \d+ shortcuts$/);
    expect(key('F5').textContent).toContain('Copy');
    await click(layer('Option'));
    await click(layer('Shift'));
    expect(pressed()).toEqual(['⌥', '⇧']);
    expect(key('Enter').textContent).toContain('Calculate folder sizes');
  });

  it('criterion 4: holding keys shows their layer, letting go the chosen one', async () => {
    await send('keydown', 'Shift', { code: 'ShiftLeft', shiftKey: true });
    expect(pressed(), 'Shift while typing in the search').toEqual(['⌘']);
    await send('keydown', 'Meta', { code: 'MetaLeft', metaKey: true, shiftKey: true });
    expect(pressed()).toEqual(['⇧', '⌘']);
    await send('keyup', 'Shift', { code: 'ShiftLeft', metaKey: true });
    await send('keyup', 'Meta', { code: 'MetaLeft' });
    expect(pressed()).toEqual(['⌘']);

    key('KeyR').focus();
    await send('keydown', 'Alt', { code: 'AltLeft', altKey: true });
    expect(pressed()).toEqual(['⌥']);
    window.dispatchEvent(new Event('blur')); // ⌘Tab: the keyup goes to another app
    await settle();
    expect(pressed()).toEqual(['⌘']);
  });

  it('a modifier that hangs goes when the pointer moves over the keyboard', async () => {
    key('KeyR').focus();
    await send('keydown', 'Alt', { code: 'AltLeft', altKey: true });
    key('KeyR').dispatchEvent(new MouseEvent('pointermove', { bubbles: true, altKey: true }));
    await settle();
    expect(pressed()).toEqual(['⌥']);
    key('KeyR').dispatchEvent(new MouseEvent('pointermove', { bubbles: true }));
    await settle();
    expect(pressed()).toEqual(['⌘']);
  });

  it('criterion 8: a key says its name, what it does and its state', async () => {
    const says = (code: string) => key(code).getAttribute('aria-label');
    expect(says('KeyR')).toBe('⌘R: Reload');
    expect(says('Digit8')).toBe('⌘8: free');
    expect(says('KeyW')).toBe('⌘W belongs to the macOS menu.');
    expect(key('KeyR').dataset['tip']!.split('\n')).toEqual([
      '⌘R: Reload',
      'Navigation & view',
      '⌃⌘R: Reload',
      '⌥⌘R: Clean folders…',
    ]);
    await actions.changeOverrides({ RELOAD_DIR: ['F9'] });
    await settle();
    expect(says('KeyR')).toBe('⌘R: free, changed');
    expect(key('KeyR').querySelector('.dot')).toBeTruthy();
    expect(key('MetaLeft')).toBeNull(); // no button: it does nothing
  });

  it('criterion 8: one tab stop, the arrows move by position', async () => {
    const stops = () =>
      [...el.querySelectorAll<HTMLElement>('[data-code]')].filter((k) => k.tabIndex === 0);
    expect(stops().map((k) => k.dataset['code'])).toEqual(['Escape']);
    key('Escape').focus();
    await send('keydown', 'ArrowDown');
    expect((document.activeElement as HTMLElement).dataset['code']).toBe('Backquote');
    await send('keydown', 'End');
    expect((document.activeElement as HTMLElement).dataset['code']).toBe('PageUp');
    expect(stops().map((k) => k.dataset['code'])).toEqual(['PageUp']);
  });

  it('criterion 5: a key filters the list on all layers, the chip takes the filter away', async () => {
    await click(key('F5'));
    const onF5 = [...actions.keymap().lookup].filter(([s]) => /(^|\+)F5$/.test(s));
    expect(onF5.length).toBeGreaterThan(1);
    expect(new Set(rows())).toEqual(new Set(onF5.map(([, id]) => id)));
    expect(key('F5').getAttribute('aria-pressed')).toBe('true');
    expect(byText('Hide keyboard')).toBeTruthy();
    const chip = el.querySelector<HTMLElement>('.chip')!;
    expect(chip.textContent!.trim()).toBe('Key: F5');
    await click(chip.querySelector('button')!);
    expect(rows().length).toBeGreaterThan(50);
    expect(document.activeElement).toBe(el.querySelector('.search'));
    // the same key again does it, too
    await click(key('F5'));
    await click(key('F5'));
    expect(el.querySelector('.chip')).toBeNull();
  });

  it('a key without any shortcut says so; the first key of a chord lists its chords', async () => {
    await click(key('Digit8'));
    expect(rows()).toEqual([]);
    expect(el.textContent).toContain('This key has no shortcut.');
    await click(key('KeyK'));
    expect(rows()).toEqual(expect.arrayContaining(['OPEN_ACTIONS_MENU', 'OPEN_TASK_DLG']));
  });

  it('criterion 6: the row with the focus lights its keys, or says where they are', async () => {
    const lit = () =>
      [...el.querySelectorAll<HTMLElement>('.lit')].map((k) => k.dataset['code'] ?? '');
    button('RELOAD_DIR', '+ Add').focus();
    await settle();
    expect(lit()).toEqual(['KeyR']);
    expect(el.querySelector('.where')!.textContent!.trim()).toBe('“Reload”: ⌘R, ⌃⌘R');
    button('NAVIGATE_BACK', '+ Add').focus();
    await settle();
    expect(lit()).toEqual(['Semicolon', 'BracketLeft'].sort((a) => (a === 'BracketLeft' ? -1 : 1)));
    expect(el.querySelector('.where')!.textContent!.trim()).toBe('');
    el.querySelector<HTMLElement>('.search')!.focus();
    await settle();
    expect(lit()).toEqual([]);
  });

  describe('while recording', () => {
    beforeEach(() => click(button('RELOAD_DIR', '+ Add')));

    it('E7: a click on a free key gives it to the action, with the chosen layer', async () => {
      expect(key('Digit8').getAttribute('aria-disabled')).toBeNull();
      await click(layer('Shift')); // choosing a layer is not a click somewhere else
      expect(message('RELOAD_DIR')).toContain('Press the new shortcut');
      expect(message('RELOAD_DIR')).toContain('click it on the keyboard');
      await click(key('Digit8'));
      expect(api.saved.at(-1)).toEqual({ RELOAD_DIR: ['Mod+R', 'Mod+Ctrl+R', 'Mod+Shift+8'] });
      // criterion 7
      expect(key('Digit8').textContent).toContain('Reload');
      expect(document.activeElement).toBe(button('RELOAD_DIR', '+ Add'));
      expect(rows().length).toBeGreaterThan(50); // no filter
    });

    it('⌘W is locked and says why, the recording goes on', async () => {
      expect(key('KeyW').getAttribute('aria-disabled')).toBe('true');
      await click(key('KeyW'));
      expect(message('RELOAD_DIR')).toContain('⌘W belongs to the macOS menu.');
      expect(api.saved).toEqual([]);
      await send('keydown', 'F9', { code: 'F9' });
      expect(api.saved.at(-1)).toEqual({ RELOAD_DIR: ['Mod+R', 'Mod+Ctrl+R', 'F9'] });
    });

    it('a key that somebody has asks, and the question stays', async () => {
      await click(key('KeyL'));
      expect(message('RELOAD_DIR')).toBe('⌘L belongs to “Go to path…”. “Go to path…” keeps ⌃⌥D.');
      await click(row('RELOAD_DIR').querySelector<HTMLElement>('[data-use]')!);
      expect(key('KeyL').textContent).toContain('Reload');
    });

    it('a click on a key while it asks ends the question and filters', async () => {
      await click(key('KeyL'));
      await click(key('F5'));
      expect(message('RELOAD_DIR')).toBe('');
      expect(el.querySelector('.chip')!.textContent!.trim()).toBe('Key: F5');
      expect(api.saved).toEqual([]);
    });

    it('what a click offers is what the key press records', async () => {
      // ⌥ and the key labelled Z on a German Mac arrive as `Y`
      await click(layer('Command'));
      await click(layer('Option'));
      await click(key('KeyY'));
      expect(api.saved.at(-1)).toEqual({ RELOAD_DIR: ['Mod+R', 'Mod+Ctrl+R', 'Alt+Y'] });
      const shown = [...row('RELOAD_DIR').querySelectorAll('kbd')].map((k) =>
        k.textContent!.trim(),
      );
      expect(shown).toEqual(['⌘R', '⌃⌘R', '⌥Z']);
    });
  });

  it('E9: the list has the labels of the layout, the tooltip the ones of the US keyboard', async () => {
    const back = () => [...row('NAVIGATE_BACK').querySelectorAll('kbd')];
    expect(back().map((k) => k.textContent!.trim())).toEqual(['⌘Ü', '⌘Ö']);
    expect(back()[0].dataset['tip']).toBe('On a US keyboard: ⌘[');
    const select = el.querySelector<HTMLSelectElement>('.layout select')!;
    expect([...select.options].map((o) => o.textContent!.trim())).toEqual([
      'Automatic: QWERTY (US)',
      'QWERTZ (Deutsch)',
      'QWERTY (US)',
    ]);
    expect(select.value).toBe('de');
    select.value = 'us';
    select.dispatchEvent(new Event('change', { bubbles: true }));
    await settle();
    expect(settings.get('keyboard.layout')).toBe('us');
    expect(back().map((k) => k.textContent!.trim())).toEqual(['⌘[', '⌘;']);
    expect(back()[0].dataset['tip']).toBeUndefined();
  });

  it('names what is on no key: chords and the number pad', async () => {
    const rest = () => el.querySelector('.rest')!.textContent!.replace(/\s+/g, ' ');
    expect(rest()).toContain('Not on this keyboard:');
    expect(rest()).toContain('⌃K F6: Tasks…');
    expect(rest()).toContain('Num+');
    size(1400, 800);
    await settle();
    expect(rest()).not.toContain('Num+');
  });

  it('a tool is marked with its own sign', async () => {
    const id: ActionId = 'RELOAD_DIR';
    expect(key('KeyR').querySelector('.fa')).toBeNull();
    actions.setExtras([
      {
        id: 'tool:x',
        label: 'VS Code',
        shortcut: 'Mod+8',
        enabled: () => true,
        run: () => undefined,
      },
    ]);
    await settle();
    expect(key('Digit8').querySelector('.fa-wrench')).toBeTruthy();
    expect(key('Digit8').dataset['tip']).toContain('Tools and starter menu');
    await click(key('Digit8'));
    expect(rows()).toEqual(['tool:x']);
    expect(rows()).not.toContain(id);
  });

  describe('review of phase 2', () => {
    const esc = async () => {
      const closed = vi.spyOn(TestBed.inject(DialogService), 'close');
      await send('keydown', 'Escape', { code: 'Escape' });
      return closed.mock.calls.length > 0;
    };
    /** WebKit on macOS: a click takes the focus away and gives it to no button. */
    const mouse = async (b: HTMLElement) => {
      (document.activeElement as HTMLElement).blur();
      b.click();
      await settle();
    };

    it('#2 Esc still closes after a mouse click on a layer or on "Hide keyboard"', async () => {
      await mouse(layer('Shift'));
      expect(document.activeElement).toBe(layer('Shift'));
      await mouse(byText('Hide keyboard'));
      expect(document.activeElement).toBe(byText('Show keyboard'));
      expect(await esc()).toBe(true);
    });

    it('#2 the focus stays in the dialog when its key is gone', async () => {
      const search = el.querySelector('.search');
      key('KeyR').focus();
      await send('keydown', 'k', { code: 'KeyK', metaKey: true });
      expect(key('KeyR')).toBeNull();
      expect(document.activeElement).toBe(byText('Show keyboard'));
      await send('keydown', 'k', { code: 'KeyK', metaKey: true });
      expect(key('KeyR')).toBeTruthy();

      size(1400, 800);
      await settle();
      key('Numpad5').focus();
      size(1200, 800);
      await settle();
      expect(document.activeElement).toBe(search);
      key('KeyR').focus();
      size(640, 400);
      await settle();
      expect(document.activeElement).toBe(search);
      expect(await esc()).toBe(true);
    });

    it('#3 the drawn Esc cannot be assigned, as it cannot be pressed', async () => {
      await click(button('RELOAD_DIR', '+ Add'));
      await click(layer('Command'));
      expect(key('Escape').getAttribute('aria-disabled')).toBe('true');
      await click(key('Escape'));
      expect(api.saved).toEqual([]);
      expect(message('RELOAD_DIR')).toContain('Esc cancels');
    });

    it('#4 a move of the mouse takes a modifier away, but never sets one', async () => {
      key('KeyR').focus();
      await send('keydown', 'Alt', { code: 'AltLeft', altKey: true });
      window.dispatchEvent(new Event('blur'));
      // still held for the window switcher, and the pointer crosses the window behind it
      key('KeyR').dispatchEvent(new MouseEvent('pointermove', { bubbles: true, altKey: true }));
      await settle();
      expect(pressed()).toEqual(['⌘']);
    });

    it('#5 the row that records stays in sight when the layout changes', async () => {
      await actions.changeOverrides({ RELOAD_DIR: ['Mod+Z'] });
      await settle();
      await click(key('KeyY')); // labelled Z on this layout
      expect(rows()).toContain('RELOAD_DIR');
      await click(button('RELOAD_DIR', '+ Add'));
      const select = el.querySelector<HTMLSelectElement>('.layout select')!;
      select.value = 'us';
      select.dispatchEvent(new Event('change', { bubbles: true }));
      await settle();
      expect(message('RELOAD_DIR')).toContain('Press the new shortcut');
    });

    it('#6 while recording, every key that would be refused is locked and says why', async () => {
      await actions.changeOverrides({ OPEN_COPY_DLG: ['X'] }); // by hand: a letter alone
      await settle();
      await click(button('RELOAD_DIR', '+ Add'));
      expect(key('KeyR').getAttribute('aria-disabled')).toBe('true');
      expect(key('KeyR').getAttribute('aria-label')).toContain('This action already has ⌘R.');
      await click(layer('Command'));
      expect(key('KeyX').getAttribute('aria-disabled')).toBe('true');
      expect(key('KeyX').getAttribute('aria-label')).toMatch(
        /^X: Copy…, changed, X alone starts the quick/,
      );
    });

    it('#7 a tool names the taken key as the rest of the dialog does', async () => {
      const run = () => undefined;
      actions.setExtras([
        { id: 'tool:x', label: 'VS Code', shortcut: 'Mod+[', enabled: () => true, run },
      ]);
      await settle();
      expect(row('tool:x').textContent).toContain('⌘Ü');
      expect(row('tool:x').textContent).not.toContain('⌘[');
    });

    it('#9 a filter and a search without a hit say so', async () => {
      await click(key('F5'));
      const search = el.querySelector<HTMLInputElement>('.search')!;
      search.value = 'zzzz';
      search.dispatchEvent(new Event('input', { bubbles: true }));
      await settle();
      expect(rows()).toEqual([]);
      expect(el.querySelector('.nothing')!.textContent!.trim()).toBe('No matching action');
    });
  });
});
