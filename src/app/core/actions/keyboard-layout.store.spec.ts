import { TestBed } from '@angular/core/testing';
import { FakeSettingsApi } from '../../../testing/fake-settings-api';
import { FakeKeymapApi } from '../../../testing/fake-keymap-api';
import { useLanguage } from '../i18n/i18n';
import { SettingsApi } from '../settings/settings-api';
import { SettingsStore } from '../settings/settings.store';
import { KeyboardDispatcher } from './keyboard-dispatcher';
import { KeymapApi } from './keymap-api';
import { KeyboardLayoutStore } from './keyboard-layout.store';

describe('KeyboardLayoutStore (design 092 §4.1)', () => {
  let store: KeyboardLayoutStore;
  let settings: SettingsStore;

  function start(languages: readonly string[], map?: ReadonlyMap<string, string>): void {
    vi.stubGlobal('navigator', {
      languages,
      ...(map ? { keyboard: { getLayoutMap: () => Promise.resolve(map) } } : {}),
    });
    TestBed.configureTestingModule({
      providers: [
        { provide: SettingsApi, useValue: new FakeSettingsApi() },
        { provide: KeymapApi, useValue: new FakeKeymapApi() },
      ],
    });
    settings = TestBed.inject(SettingsStore);
    store = TestBed.inject(KeyboardLayoutStore);
  }
  afterEach(async () => {
    vi.unstubAllGlobals();
    await useLanguage('en'); // the settings switched to the languages above
  });

  const type = (key: string, code: string) =>
    document.dispatchEvent(new KeyboardEvent('keydown', { key, code }));

  it('takes the language until a key proves the layout', () => {
    start(['en-US']);
    expect(store.layout()).toBe('us');
    const detach = TestBed.inject(KeyboardDispatcher).attach(document);
    type('r', 'KeyR');
    expect(store.layout()).toBe('us');
    type('z', 'KeyY'); // an English system with a German keyboard (M4)
    expect(store.layout()).toBe('de');
    type('y', 'KeyY'); // another keyboard
    expect(store.layout()).toBe('us');
    detach();
  });

  it('the language of the app counts, too', () => {
    start(['en-US']);
    settings.set('general.language', 'de');
    expect(store.layout()).toBe('de');
  });

  it('asks the browser where it knows, a typed key is newer', async () => {
    start(['en-US'], new Map([['KeyY', 'z']]));
    await store.ask();
    expect(store.layout()).toBe('de');
    store.observe({ key: 'y', code: 'KeyY' } as KeyboardEvent);
    expect(store.layout()).toBe('us');
  });

  it('a browser that refuses changes nothing', async () => {
    start(['de']);
    vi.stubGlobal('navigator', {
      languages: ['de'],
      keyboard: { getLayoutMap: () => Promise.reject(new Error('no')) },
    });
    await store.ask();
    expect(store.layout()).toBe('de');
  });

  it('the setting wins over everything', () => {
    start(['de']);
    settings.set('keyboard.layout', 'us');
    store.observe({ key: 'z', code: 'KeyY' } as KeyboardEvent);
    expect(store.layout()).toBe('us');
    settings.set('keyboard.layout', 'auto');
    expect(store.layout()).toBe('de');
  });
});
