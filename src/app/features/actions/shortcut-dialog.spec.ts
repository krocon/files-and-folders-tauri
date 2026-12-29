import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FakeKeymapApi } from '../../../testing/fake-keymap-api';
import { ActionId, ACTIONS } from '../../core/actions/action-catalog';
import { ActionService, ExtraAction } from '../../core/actions/action.service';
import { KeymapApi } from '../../core/actions/keymap-api';
import { resolveKeymap } from '../../core/actions/keymap';
import { DialogService } from '../../shared/dialog/dialog.service';
import { ShortcutDialog } from './shortcut-dialog';

const extra = (id: string, label: string, shortcut: string): ExtraAction => ({
  id,
  label,
  shortcut,
  enabled: () => true,
  run: () => undefined,
});

describe('shortcut dialog (design 092 phase 1)', () => {
  let api: FakeKeymapApi;
  let actions: ActionService;
  let dialogs: DialogService;
  let fixture: ComponentFixture<ShortcutDialog>;
  let el: HTMLElement;

  beforeEach(async () => {
    api = new FakeKeymapApi();
    TestBed.configureTestingModule({ providers: [{ provide: KeymapApi, useValue: api }] });
    actions = TestBed.inject(ActionService);
    actions.platform.set('macos');
    dialogs = TestBed.inject(DialogService);
    dialogs.show('shortcuts');
    fixture = TestBed.createComponent(ShortcutDialog);
    el = fixture.nativeElement as HTMLElement;
    document.body.append(el);
    await settle();
  });

  afterEach(() => {
    fixture.destroy();
    el.remove();
  });

  const settle = async () => {
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
  };
  const row = (id: string) => el.querySelector<HTMLElement>(`[data-row="${id}"]`)!;
  const keys = (id: ActionId) =>
    [...row(id).querySelectorAll('kbd')].map((k) => k.textContent!.trim());
  const button = (id: string, text: string) =>
    [...row(id).querySelectorAll('button')].find((b) => b.textContent!.trim() === text)!;
  const message = (id: string) => row(id).querySelector('.message')?.textContent?.trim() ?? '';
  const live = () => el.querySelector('[aria-live="assertive"]')!.textContent!.trim();
  const click = async (b: HTMLElement) => {
    b.dispatchEvent(new Event('pointerdown', { bubbles: true }));
    b.focus();
    b.click();
    await settle();
  };
  /** A real click under macOS: WebKit takes the focus away and gives it to no button. */
  const mouse = async (target: HTMLElement) => {
    target.dispatchEvent(new Event('pointerdown', { bubbles: true }));
    (document.activeElement as HTMLElement).blur();
    await settle();
    target.click();
    await settle();
  };
  /** As the browser sends it: to the focused element. */
  const press = async (key: string, init: KeyboardEventInit = {}) => {
    const evt = new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true, ...init });
    document.activeElement!.dispatchEvent(evt);
    await settle();
    return evt;
  };
  const record = async (id: ActionId, key: string, init: KeyboardEventInit = {}) => {
    await click(button(id, '+ Add'));
    await press(key, init);
  };

  it('L1: Add adds one, × removes one, Reset goes back', async () => {
    expect(keys('OPEN_CHDIR_DLG')).toEqual(['⌘L', '⌃⌥D']);
    await record('OPEN_CHDIR_DLG', '(', { code: 'Digit9', metaKey: true, shiftKey: true });
    expect(keys('OPEN_CHDIR_DLG')).toEqual(['⌘L', '⌃⌥D', '⇧⌘9']);
    expect(row('OPEN_CHDIR_DLG').textContent).toContain('changed');

    const x = row('OPEN_CHDIR_DLG').querySelector<HTMLElement>(
      '[aria-label="Remove ⌃⌥D from Go to path…"]',
    )!;
    await click(x);
    expect(api.saved.at(-1)).toEqual({ OPEN_CHDIR_DLG: ['Mod+L', 'Mod+Shift+9'] });

    await click(button('OPEN_CHDIR_DLG', 'Reset'));
    expect(api.saved.at(-1)).toEqual({});
    expect(keys('OPEN_CHDIR_DLG')).toEqual(['⌘L', '⌃⌥D']);
    // Reset is off now: the focus must not fall out of the dialog
    expect(document.activeElement).toBe(button('OPEN_CHDIR_DLG', '+ Add'));
  });

  for (const [name, key, init, why] of [
    [
      'a key of the macOS menu',
      'w',
      { code: 'KeyW', metaKey: true },
      '⌘W belongs to the macOS menu.',
    ],
    [
      'a key of the list',
      'PageDown',
      { code: 'PageDown' },
      'PgDn moves the cursor in the file list.',
    ],
    [
      'a character',
      'x',
      { code: 'KeyX' },
      'X alone starts the quick search of the list. Hold ⌘, ⌃ or ⌥ with it.',
    ],
    ['its own key', 'r', { code: 'KeyR', metaKey: true }, 'This action already has ⌘R.'],
    [
      'the first key of a chord',
      'k',
      { code: 'KeyK', ctrlKey: true },
      '⌃K is the first key of ⌃K ⌃M (“Actions menu”), ⌃K F6 (“Tasks…”) and cannot stand alone.',
    ],
  ] as [string, string, KeyboardEventInit, string][]) {
    it(`L2: ${name} is refused with the reason, nothing is saved, recording goes on`, async () => {
      await record('RELOAD_DIR', key, init);
      expect(message('RELOAD_DIR')).toContain(why);
      // the reason takes the place of the general hint: below it, it was cut off in long languages
      expect(message('RELOAD_DIR')).not.toContain('the system keeps');
      expect(live()).toContain(why);
      expect(api.saved).toEqual([]);
      expect(keys('RELOAD_DIR')).toEqual(['⌘R', '⌃⌘R']);
      await press('F9', { code: 'F9' });
      expect(keys('RELOAD_DIR')).toEqual(['⌘R', '⌃⌘R', 'F9']);
    });
  }

  it('while recording, a hint says which keys never arrive', async () => {
    await click(button('RELOAD_DIR', '+ Add'));
    expect(message('RELOAD_DIR')).toContain('the system keeps');
  });

  it('L3: a taken key asks in the row; Cancel changes nothing', async () => {
    await record('RELOAD_DIR', 'F5', { code: 'F5' });
    const text = 'F5 belongs to “Copy…”. “Copy…” keeps ⌃⌘C.';
    expect(message('RELOAD_DIR')).toBe(text);
    expect(live()).toBe(text);
    const group = row('RELOAD_DIR').querySelector('[role="group"]')!;
    const label = document.getElementById(group.getAttribute('aria-labelledby')!);
    expect(label!.textContent!.trim()).toBe(text);
    expect(document.activeElement).toBe(button('RELOAD_DIR', 'Use here'));
    await click(button('RELOAD_DIR', 'Cancel'));
    expect(api.saved).toEqual([]);
    expect(message('RELOAD_DIR')).toBe('');
    expect(document.activeElement).toBe(button('RELOAD_DIR', '+ Add'));
  });

  it('L3: Use here writes both actions at once', async () => {
    await record('RELOAD_DIR', 'F5', { code: 'F5' });
    await click(button('RELOAD_DIR', 'Use here'));
    expect(api.saved).toEqual([
      { RELOAD_DIR: ['Mod+R', 'Mod+Ctrl+R', 'F5'], OPEN_COPY_DLG: ['Mod+Ctrl+C'] },
    ]);
    expect(resolveKeymap('macos', api.saved[0]).conflicts).toEqual([]);
    expect(keys('OPEN_COPY_DLG')).toEqual(['⌃⌘C']);
    expect(document.activeElement).toBe(button('RELOAD_DIR', '+ Add'));
  });

  it('L5: the action recorded last has the key, not the older entry of the file', async () => {
    await record('RELOAD_DIR', 'F9', { code: 'F9' });
    await record('OPEN_SETUP_DLG', 'F9', { code: 'F9' });
    await click(button('OPEN_SETUP_DLG', 'Use here'));
    expect(keys('OPEN_SETUP_DLG')).toEqual(['⌘,', 'F9']);
    expect(keys('RELOAD_DIR')).toEqual(['⌘R', '⌃⌘R']);
  });

  it('Reset asks as well when somebody has the default now', async () => {
    await record('RELOAD_DIR', 'F5', { code: 'F5' });
    await click(button('RELOAD_DIR', 'Use here'));
    await click(button('OPEN_COPY_DLG', 'Reset'));
    expect(message('OPEN_COPY_DLG')).toBe('F5 belongs to “Reload”. “Reload” keeps ⌘R, ⌃⌘R.');
    expect(api.saved.length).toBe(1);
    await click(button('OPEN_COPY_DLG', 'Use here'));
    expect(api.saved.at(-1)).toEqual({});
  });

  it('L6: Esc ends the recording, then the question, only then the dialog', async () => {
    await click(button('RELOAD_DIR', '+ Add'));
    expect(live()).toContain('Press the new shortcut…');
    await press('Escape', { code: 'Escape' });
    expect(dialogs.open()).toBe('shortcuts');
    expect(live()).toBe('');
    expect(document.activeElement).toBe(button('RELOAD_DIR', '+ Add'));

    await record('RELOAD_DIR', 'F5', { code: 'F5' });
    await press('Escape', { code: 'Escape' });
    expect(dialogs.open()).toBe('shortcuts');
    expect(message('RELOAD_DIR')).toBe('');

    await press('Escape', { code: 'Escape' });
    expect(dialogs.open()).toBeNull();
  });

  it('records after a mouse click that leaves the focus nowhere (WebKit on macOS)', async () => {
    await mouse(button('RELOAD_DIR', '+ Add'));
    expect(document.activeElement).toBe(button('RELOAD_DIR', 'Cancel'));
    // a click on the text of the row takes the focus again
    await mouse(row('RELOAD_DIR').querySelector<HTMLElement>('.message')!);
    const close = await press('w', { code: 'KeyW', metaKey: true });
    expect(close.defaultPrevented).toBe(true); // or the native menu closes the window
    expect(message('RELOAD_DIR')).toContain('⌘W belongs to the macOS menu.');
    await press('F9', { code: 'F9' });
    expect(keys('RELOAD_DIR')).toContain('F9');

    await mouse(button('RELOAD_DIR', '+ Add'));
    (document.activeElement as HTMLElement).blur();
    await press('Escape', { code: 'Escape' });
    expect(message('RELOAD_DIR')).toBe('');
    expect(dialogs.open()).toBe('shortcuts');
  });

  it('a key held too long does nothing more than the first press', async () => {
    const held = { repeat: true };
    await click(button('RELOAD_DIR', '+ Add'));
    await press('Escape', { code: 'Escape' });
    expect((await press('Escape', { code: 'Escape', ...held })).defaultPrevented).toBe(true);
    expect(dialogs.open()).toBe('shortcuts');

    await record('RELOAD_DIR', 'F5', { code: 'F5' });
    expect((await press('F5', { code: 'F5', ...held })).defaultPrevented).toBe(true); // a reload
    await press('Escape', { code: 'Escape', shiftKey: true });
    expect(message('RELOAD_DIR')).toBe('');
    expect(dialogs.open()).toBe('shortcuts');

    // other keys repeat as always
    el.querySelector<HTMLElement>('input[type="search"]')!.focus();
    expect((await press(' ', { code: 'Space' })).defaultPrevented).toBe(false);
    expect((await press(' ', { code: 'Space', ...held })).defaultPrevented).toBe(false);
  });

  it('while recording Enter, Tab and Mod+letter belong to the recording', async () => {
    await click(button('OPEN_ABOUT_DLG', '+ Add'));
    const tab = await press('Tab', { code: 'Tab' });
    expect(tab.defaultPrevented).toBe(true);
    expect(message('OPEN_ABOUT_DLG')).toMatch(/^⇥ belongs to “/);
    await press('Escape');
    await record('OPEN_ABOUT_DLG', 'Enter', { code: 'Enter', ctrlKey: true });
    expect(keys('OPEN_ABOUT_DLG')).toContain('⌃↩');
  });

  it('a held key, a modifier alone and an input method record nothing', async () => {
    await click(button('RELOAD_DIR', '+ Add'));
    await press('Enter', { code: 'Enter', repeat: true });
    await press('Meta', { code: 'MetaLeft', metaKey: true });
    await press('a', { code: 'KeyA', isComposing: true });
    expect(message('RELOAD_DIR')).toContain('Press the new shortcut…');
    expect(api.saved).toEqual([]);
  });

  it('holding Enter does not answer the question it just asked', async () => {
    // Enter is taken (opens the entry); the browser clicks the focused button on every repeat
    await record('RELOAD_DIR', 'Enter', { code: 'Enter' });
    expect(document.activeElement).toBe(button('RELOAD_DIR', 'Use here'));
    const evt = await press('Enter', { code: 'Enter', repeat: true });
    expect(evt.defaultPrevented).toBe(true);
  });

  it('a click somewhere else ends the recording', async () => {
    await click(button('RELOAD_DIR', '+ Add'));
    await click(el.querySelector<HTMLElement>('input[type="search"]')!);
    expect(message('RELOAD_DIR')).toBe('');
    await press('F9', { code: 'F9' });
    expect(api.saved).toEqual([]);
  });

  it('ends with the click, not before: rows that move up would lose it', async () => {
    await click(button('RELOAD_DIR', '+ Add'));
    const below = button('OPEN_CHDIR_DLG', '+ Add');
    below.dispatchEvent(new Event('pointerdown', { bubbles: true }));
    await settle();
    expect(message('RELOAD_DIR')).not.toBe('');
    below.click();
    await settle();
    expect(message('RELOAD_DIR')).toBe('');
    expect(message('OPEN_CHDIR_DLG')).toContain('Press the new shortcut…');
  });

  it('typing in the search ends the question, or it would wait out of sight', async () => {
    await record('RELOAD_DIR', 'F5', { code: 'F5' });
    const search = el.querySelector<HTMLInputElement>('input[type="search"]')!;
    search.focus();
    search.value = 'copy';
    search.dispatchEvent(new Event('input'));
    await settle();
    expect(live()).toBe('');
  });

  it('says what a recorded key does now, until the next change', async () => {
    await record('RELOAD_DIR', 'F9', { code: 'F9' });
    expect(live()).toBe('F9 now runs “Reload”.');
    await click(button('RELOAD_DIR', 'Reset'));
    expect(live()).toBe('');
  });

  it('an action that lost a default to an old file is changed, too, and can be reset', async () => {
    // what the old dialog wrote for F5 on Reload
    actions.override.set({ RELOAD_DIR: ['F5'] });
    await settle();
    expect(keys('OPEN_COPY_DLG')).toEqual(['⌃⌘C']);
    expect(row('OPEN_COPY_DLG').textContent).toContain('changed');
    await click(button('OPEN_COPY_DLG', 'Reset'));
    expect(message('OPEN_COPY_DLG')).toBe(
      'F5 belongs to “Reload”. “Reload” is left without a shortcut.',
    );
    await click(button('OPEN_COPY_DLG', 'Use here'));
    expect(keys('OPEN_COPY_DLG')).toEqual(['F5', '⌃⌘C']);
  });

  it('× moves the focus to the next one, at the end to Add', async () => {
    const x = () => [...row('OPEN_CHDIR_DLG').querySelectorAll<HTMLElement>('.key button')];
    await click(x()[0]);
    expect(document.activeElement).toBe(x()[0]);
    await click(x()[0]);
    expect(keys('OPEN_CHDIR_DLG')).toEqual([]);
    expect(document.activeElement).toBe(button('OPEN_CHDIR_DLG', '+ Add'));
  });

  it('not more shortcuts than the file keeps', async () => {
    const list = [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `Mod+Alt+F${n}`);
    actions.override.set({ RELOAD_DIR: list });
    await settle();
    const add = button('RELOAD_DIR', '+ Add');
    expect(add.getAttribute('aria-disabled')).toBe('true');
    expect(add.getAttribute('data-tip')).toBe('An action can have at most 8 shortcuts.');
    await click(add);
    expect(message('RELOAD_DIR')).toBe('');
  });

  it('L4: tools and Start menu entries are listed, read-only, and asked about', async () => {
    actions.setExtras([
      extra('tool:vscode', 'VS Code', 'Ctrl+Shift+V'),
      extra('tool:none', 'No shortcut', ''),
      extra('tool:late', 'Late', 'F5'),
    ]);
    actions.setExtras([extra('starter:1', 'Backup', 'Mod+Alt+9')], 'starter');
    await settle();
    expect(el.querySelector('.group')!.textContent).toContain('Tools and starter menu');
    expect(row('tool:vscode').querySelector('kbd')!.textContent).toBe('⌃⇧V');
    expect(row('tool:none')).toBeNull();
    expect(row('tool:late').querySelector('kbd')).toBeNull();
    expect(row('tool:late').textContent).toContain('the shortcut F5 is taken by “Copy…”');

    await record('RELOAD_DIR', '9', { code: 'Digit9', metaKey: true, altKey: true });
    expect(message('RELOAD_DIR')).toBe(
      '⌥⌘9 belongs to “Backup”. “Backup” is left without a shortcut.',
    );
    await click(button('RELOAD_DIR', 'Use here'));
    expect(row('starter:1').textContent).toContain('is taken by “Reload”');

    await click(button('starter:1', 'Change in starter menu…'));
    expect(dialogs.open()).toBe('starter-config');
  });

  it('the search also finds tools and leaves no empty group', async () => {
    actions.setExtras([extra('tool:vscode', 'VS Code', 'Ctrl+Shift+V')]);
    const search = el.querySelector<HTMLInputElement>('input[type="search"]')!;
    search.value = 'VS Code';
    search.dispatchEvent(new Event('input'));
    await settle();
    expect(row('tool:vscode')).not.toBeNull();
    search.value = ACTIONS.OPEN_CHDIR_DLG.label;
    search.dispatchEvent(new Event('input'));
    await settle();
    expect(row('OPEN_CHDIR_DLG')).not.toBeNull();
    expect(el.querySelector('.group')).toBeNull();
  });

  it('what is wrong in the file stands in the dialog, too', async () => {
    actions.override.set({ RELOAD_DIR: ['Mod+W'] });
    await settle();
    expect(el.querySelector('.problems')!.textContent).toContain(
      '⌘W for “Reload” is reserved and was ignored.',
    );
    actions.override.set({ RELOAD_DIR: ['Hyper+Q', 'Hyper+Q'] });
    await settle();
    expect(el.querySelectorAll('.problems li').length).toBe(1);
  });

  it('a failed save is shown in the dialog', async () => {
    api.save = () => Promise.reject({ code: 'io', message: 'disk full', path: null });
    await record('RELOAD_DIR', 'F9', { code: 'F9' });
    await settle();
    expect(el.querySelector('[role="alert"]')!.textContent).toContain('could not be saved');
  });
});
