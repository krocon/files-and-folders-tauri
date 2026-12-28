import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { FakeEditlicious } from '../../../../testing/fake-editlicious';
import { FakeEditorApi } from '../../../../testing/fake-editor-api';
import { FakeKeymapApi } from '../../../../testing/fake-keymap-api';
import { FakeSettingsApi } from '../../../../testing/fake-settings-api';
import { FakeThemeApi } from '../../../../testing/fake-theme-api';
import { KeymapApi } from '../../../core/actions/keymap-api';
import { ActionService } from '../../../core/actions/action.service';
import { EditorApi } from '../../../core/editor/editor-api';
import { DESKTOP, HOST } from '../../../core/host/host';
import { setLanguage } from '../../../core/i18n/i18n';
import { SettingsApi } from '../../../core/settings/settings-api';
import { ThemeApi } from '../../../core/theme/theme-api';
import { DIALOG_PLATFORM } from '../../../shared/dialog/dialog-key';
import { EDITLICIOUS } from './editor-area';
import { EditorApp } from './editor-app';

let api: FakeEditorApi;
let themes: FakeThemeApi;
let settings: FakeSettingsApi;
let fixture: ComponentFixture<EditorApp>;
let el: HTMLElement;

async function start(web = false): Promise<void> {
  TestBed.configureTestingModule({
    providers: [
      { provide: EditorApi, useValue: api },
      { provide: ThemeApi, useValue: themes },
      { provide: SettingsApi, useValue: settings },
      { provide: KeymapApi, useClass: FakeKeymapApi },
      { provide: EDITLICIOUS, useValue: async () => FakeEditlicious.define() },
      { provide: DIALOG_PLATFORM, useValue: 'linux' },
      ...(web ? [{ provide: HOST, useValue: { ...DESKTOP, web: true } }] : []),
    ],
  });
  TestBed.inject(ActionService).platform.set('linux');
  fixture = TestBed.createComponent(EditorApp);
  el = fixture.nativeElement;
  document.body.append(el);
  await settle();
}

/** Reading takes a few turns of the event loop (`ed-ready` is one). */
async function settle(): Promise<void> {
  for (let i = 0; i < 4; i++) {
    await fixture.whenStable();
    await new Promise((r) => setTimeout(r));
  }
}

const text = () => FakeEditlicious.created.at(-1)!;
const q = <T extends HTMLElement>(id: string) => el.querySelector<T>(`[data-id="${id}"]`);
const press = async (id: string) => {
  const button = q(id);
  if (!button) {
    throw new Error(`no ${id} in ${el.textContent}`);
  }
  button.click();
  await settle();
};
const type = async (content: string) => {
  text().type(content);
  await settle();
};
const key = async (init: KeyboardEventInit, target: EventTarget = text()) => {
  const evt = new KeyboardEvent('keydown', { bubbles: true, cancelable: true, ...init });
  target.dispatchEvent(evt);
  await settle();
  return evt.defaultPrevented;
};
const S = { key: 's', code: 'KeyS', ctrlKey: true };
const W = { key: 'w', code: 'KeyW', ctrlKey: true };

beforeEach(() => {
  document.body.replaceChildren();
  FakeEditlicious.mode = 'works';
  FakeEditlicious.created = [];
  api = new FakeEditorApi();
  themes = new FakeThemeApi();
  settings = new FakeSettingsApi();
  setLanguage('en');
});

describe('the window of the built-in editor', () => {
  it('shows the file, its place and how it is written', async () => {
    api.file = { ...api.file, text: 'a\r\nb', encoding: 'windows-1252' };
    await start();
    expect(text().content).toBe('a\r\nb');
    expect(q('path')?.textContent).toContain('/data/config.yml');
    expect(el.querySelector('footer')?.textContent).toMatch(/Windows-1252/);
    expect(q<HTMLSelectElement>('eol')?.value).toBe('crlf');
    text().caret(2, 7, 3);
    await settle();
    expect(el.querySelector('footer')?.textContent).toMatch(/Ln 2, Col 7.*3 selected/s);
    expect(document.title).toContain('config.yml');
  });

  it('has the caret in the text at once, also when it was read again', async () => {
    await start();
    expect(text().focused).toBe(1);
    api.touch('b: 2\n');
    window.dispatchEvent(new Event('focus'));
    await settle();
    await press('reload');
    expect(text().content).toBe('b: 2\n');
    expect(text().focused).toBe(2);
  });

  it('can be used only when the text is there', async () => {
    FakeEditlicious.mode = 'never-starts';
    await start();
    expect(el.querySelector('main')?.querySelector('[role=status]')?.textContent).toMatch(
      /Opening/,
    );
    expect(el.querySelector('app-editor-area')?.hasAttribute('inert')).toBe(true);
    expect(q<HTMLButtonElement>('save')?.disabled).toBe(true);
  });

  it('says why a file cannot be shown and tries again', async () => {
    api.fail.set('load', { code: 'not_text', message: '', path: null });
    await start();
    expect(el.querySelector('main [role=alert]')?.textContent).toMatch(/text/i);
    expect(el.querySelector('app-editor-area')?.hasAttribute('inert')).toBe(true);
    await press('retry');
    expect(el.querySelector('main [role=alert]')).toBeNull();
    expect(text().content).toBe('a: 1\n');
  });

  it('saves with Mod+S and the button; there is nothing to do on a clean text', async () => {
    await start();
    expect(q<HTMLButtonElement>('save')?.disabled).toBe(true);
    await type('x');
    expect(document.title).toMatch(/^● /);
    expect(q<HTMLButtonElement>('save')?.disabled).toBe(false);
    expect(await key(S)).toBe(true);
    expect(api.saves.map((s) => s.text)).toEqual(['x']);
    expect(document.title).not.toMatch(/●/);
    await type('y');
    await press('save');
    expect(api.saves).toHaveLength(2);
    expect(text().focused).toBeGreaterThan(1); // back to the text after the click
  });

  it('closes with Mod+W, Esc does not', async () => {
    await start();
    expect(await key({ key: 'Escape', code: 'Escape' })).toBe(false);
    expect(api.closed).toBe(0);
    expect(await key(W)).toBe(true);
    expect(api.closed).toBe(1);
  });

  it('never loads the page again – the text would be gone', async () => {
    await start();
    expect(await key({ key: 'F5', code: 'F5' })).toBe(true);
    expect(await key({ key: 'r', code: 'KeyR', ctrlKey: true })).toBe(true);
    expect(await key({ key: 'R', code: 'KeyR', ctrlKey: true, shiftKey: true })).toBe(true);
    const menu = new MouseEvent('contextmenu', { bubbles: true, cancelable: true });
    text().dispatchEvent(menu);
    expect(menu.defaultPrevented).toBe(true);
  });

  it('asks before unsaved text is lost: Save is the main button', async () => {
    await start();
    await type('mine');
    api.emit({ type: 'closeRequested', quit: true });
    await settle();
    const buttons = [...el.querySelectorAll('app-modal .buttons button')];
    expect(buttons.map((b) => b.getAttribute('data-id'))).toEqual([
      'discard',
      'stay',
      'save-close',
    ]);
    expect(document.activeElement).toBe(q('save-close'));
    await key({ key: 'Escape', code: 'Escape' }, document.activeElement!);
    expect(el.querySelector('app-modal')).toBeNull();
    expect(api.closed).toBe(0);
    await key(W);
    await press('save-close');
    expect(api.saves.at(-1)?.text).toBe('mine');
    expect(api.closed).toBe(1);
  });

  it('closes without saving only on demand', async () => {
    await start();
    await type('mine');
    await key(W);
    await press('discard');
    expect(api.saves).toEqual([]);
    expect(api.closed).toBe(1);
  });

  it('tells that the file changed as soon as the window has the focus again', async () => {
    await start();
    api.touch('theirs');
    window.dispatchEvent(new Event('focus'));
    await settle();
    expect(q('disk')?.textContent).toMatch(/changed/);
    await press('reload');
    expect(text().content).toBe('theirs');
    expect(q('disk')).toBeNull();
  });

  it('asks before it overwrites what another program wrote', async () => {
    await start();
    await type('mine');
    api.touch('theirs');
    await key(S);
    expect(document.activeElement).toBe(q('stay'));
    await press('overwrite');
    expect(api.saves.at(-1)).toMatchObject({ text: 'mine', overwrite: true });
    expect(el.querySelector('app-modal')).toBeNull();
  });

  it('shows why saving failed; a character without a place offers UTF-8', async () => {
    await start();
    await type('€');
    api.fail.set('save', { code: 'disk_full', message: '', path: null });
    await key(S);
    expect(q('save-error')?.textContent).toMatch(/space|full/i);
    expect(q('utf8')).toBeNull();
    await press('dismiss');
    expect(q('save-error')).toBeNull();
    api.fail.set('save', { code: 'unmappable_char', message: '€ (1:1)', path: null });
    await key(S);
    await press('utf8');
    expect(api.saves.at(-1)?.encoding).toBe('utf-8');
    expect(q('save-error')).toBeNull();
  });

  it('chooses the encoding: read again, or save as', async () => {
    await start();
    const select = q<HTMLSelectElement>('encoding')!;
    const choose = async (value: string) => {
      select.value = value;
      expect(select.value).toBe(value);
      select.dispatchEvent(new Event('change', { bubbles: true }));
      await settle();
    };
    await choose('read:latin-1');
    expect(api.loads).toEqual([null, 'latin-1']);
    expect(select.selectedOptions[0].textContent).toContain('Latin-1');
    await choose('save:utf-16le');
    expect(q<HTMLButtonElement>('save')?.disabled).toBe(false);
    expect(select.selectedOptions[0].textContent).toContain('UTF-16 LE');
    await key(S);
    expect(api.saves.at(-1)).toMatchObject({ encoding: 'utf-16le', bom: true });
  });

  it('does not let a file be saved whose bytes it could not read', async () => {
    api.file = { ...api.file, lossy: true };
    await start();
    expect(el.textContent).toMatch(/Read-only/);
    expect(el.textContent).toMatch(/UTF-8/);
    expect(text().readOnly).toBe(true);
    expect(q('encoding')?.querySelector('[value^="save:"]')).toBeNull();
    expect(q<HTMLSelectElement>('eol')?.disabled).toBe(true);
  });

  it('speaks the language and has the colours of the app, also when they change', async () => {
    settings.loaded = { ...settings.loaded, settings: { 'general.language': 'de' } };
    themes.loaded = {
      warning: null,
      file: {
        version: 1,
        themes: [],
        selection: { mode: 'fixed', theme: 'classic-norton', light: 'light', dark: 'dark' },
      },
    };
    await start();
    expect(q('save')?.textContent).toContain('Speichern');
    expect(text().uiLanguage).toBe('de');
    const before = text().style.getPropertyValue('--ed-bg');
    expect(before).not.toBe('');
    settings.loaded = { ...settings.loaded, settings: {} };
    themes.loaded = {
      warning: null,
      file: {
        version: 1,
        themes: [],
        selection: { mode: 'fixed', theme: 'light', light: 'light', dark: 'dark' },
      },
    };
    api.emit({ type: 'lookChanged' });
    await settle();
    expect(q('save')?.textContent).toContain('Save');
    expect(text().style.getPropertyValue('--ed-bg')).not.toBe(before);
    expect(themes.saved).toEqual([]);
    expect(settings.saved).toEqual([]);
  });

  it('in a browser the page itself asks; Mod+W belongs to the browser', async () => {
    await start(true);
    const leave = () => {
      const evt = new Event('beforeunload', { cancelable: true });
      window.dispatchEvent(evt);
      return evt.defaultPrevented;
    };
    expect(leave()).toBe(false);
    await type('x');
    expect(leave()).toBe(true);
    expect(await key(W)).toBe(false);
    expect(el.querySelector('app-modal')).toBeNull();
    vi.restoreAllMocks();
  });
});
