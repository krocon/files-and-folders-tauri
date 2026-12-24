import { TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { FakeStudioRelay } from '../../../../testing/fake-theme-studio-api';
import { language, setLanguage } from '../../../core/i18n/i18n';
import { DARK, LIGHT } from '../../../core/theme/builtin-themes';
import { ThemeStudioApi } from '../../../core/themestudio/theme-studio-api';
import { HostMsg, Scheme, StudioMsg } from '../../../core/themestudio/theme-studio.models';
import { StudioStore } from './studio.store';

const BG = '--color-bg';
const TAB = '--color-tab-selected-bg';
const NORTON: Scheme = {
  id: 'classic-norton',
  name: 'Norton',
  dark: false,
  builtIn: true,
  tokens: LIGHT.tokens,
};
const OWN: Scheme = { ...NORTON, id: 'user-own', name: 'Own', builtIn: false };

const settle = () => new Promise((r) => setTimeout(r));

describe('StudioStore', () => {
  let relay: FakeStudioRelay;
  let store: StudioStore;

  beforeEach(async () => {
    relay = new FakeStudioRelay();
    TestBed.configureTestingModule({
      providers: [{ provide: ThemeStudioApi, useValue: relay.studio }],
    });
    store = TestBed.inject(StudioStore);
    await store.connect();
  });

  afterEach(() => setLanguage('en'));

  const init = (scheme: Scheme, extra: Partial<Extract<HostMsg, { type: 'init' }>> = {}) =>
    relay.toStudio({
      type: 'init',
      scheme,
      takenNames: ['Norton', 'Own'],
      language: 'en',
      platform: 'macos',
      pickShortcut: 'Mod+Shift+E',
      ...extra,
    });
  const sent = () => relay.sent.toMain.splice(0);
  const lastDraft = () =>
    relay.sent.toMain
      .filter((m): m is Extract<StudioMsg, { type: 'draft' }> => m.type === 'draft')
      .at(-1);
  const colour = (token = BG) => store.draft().tokens[token];

  it('waits for the scheme, then works on a copy of it and says so', () => {
    expect(store.base()).toBeNull();
    init(NORTON);
    expect(store.draft()).toMatchObject({ name: 'Norton (2)', dark: false });
    expect(sent()).toEqual([
      {
        type: 'draft',
        name: 'Norton (2)',
        dark: false,
        tokens: LIGHT.tokens,
        dirty: false,
      },
    ]);
  });

  it('keeps an edited draft when the same scheme is sent again (main window reloaded)', () => {
    init(NORTON);
    store.setColor(BG, '#111111', 'commit');
    init(NORTON);
    expect(colour()).toBe('#111111');
    expect(lastDraft()).toMatchObject({ dirty: true, tokens: { [BG]: '#111111' } });
    expect(store.canUndo()).toBe(true);
  });

  it('starts over with another scheme', () => {
    init(NORTON);
    store.setColor(BG, '#111111', 'commit');
    init({ ...OWN, tokens: DARK.tokens, dark: true });
    expect(store.draft()).toEqual({ name: 'Own', dark: true, tokens: DARK.tokens });
    expect(store.canUndo()).toBe(false);
    expect(lastDraft()?.dirty).toBe(false);
  });

  it('sends every move of a slider but makes one step of it', () => {
    init(NORTON);
    sent();
    store.setColor(BG, '#000001', 'live');
    store.setColor(BG, '#000002', 'live');
    expect(store.canUndo()).toBe(false);
    store.setColor(BG, '#000003', 'commit');
    expect(sent()).toEqual(
      ['#000001', '#000002', '#000003'].map((c) => ({
        type: 'patch',
        tokens: { [BG]: c },
        dirty: true,
      })),
    );
    store.undo();
    expect(colour()).toBe(LIGHT.tokens[BG]);
    expect(store.canUndo()).toBe(false);
    expect(lastDraft()).toMatchObject({ dirty: false });
    store.redo();
    expect(colour()).toBe('#000003');
    expect(store.dirty()).toBe(true);
  });

  it('ends a drag that goes back to its start without a step', () => {
    init(NORTON);
    store.setColor(BG, '#000001', 'live');
    store.setColor(BG, LIGHT.tokens[BG], 'commit');
    expect(store.canUndo()).toBe(false);
    expect(store.dirty()).toBe(false);
  });

  it('closes an unfinished drag before the next change', () => {
    init(NORTON);
    store.setColor(BG, '#000001', 'live');
    store.setColor(TAB, '#000002', 'commit');
    store.undo();
    expect(colour(TAB)).toBe('var(--color-list-bg)');
    expect(colour()).toBe('#000001');
    store.undo();
    expect(colour()).toBe(LIGHT.tokens[BG]);
  });

  it('ignores a value that is no colour', () => {
    init(NORTON);
    sent();
    expect(store.setColor(BG, '12px', 'commit')).toBe(false);
    expect(store.setColor(BG, 'url(x)', 'live')).toBe(false);
    expect(sent()).toEqual([]);
    expect(store.setColor(BG, '#fff', 'commit')).toBe(true);
  });

  it('resets one colour or everything, each as one step', () => {
    init(NORTON);
    store.setColor(BG, '#000001', 'commit');
    store.setColor(TAB, '#000002', 'commit');
    store.setDark(true);
    expect(store.changed()).toEqual([BG, TAB]);
    store.resetToken(TAB);
    expect(colour(TAB)).toBe('var(--color-list-bg)');
    store.undo();
    store.resetAll();
    expect(store.dirty()).toBe(false);
    store.undo();
    expect(store.draft().dark).toBe(true);
    expect(colour(TAB)).toBe('#000002');
  });

  it('counts a new name only for an own scheme', () => {
    init(NORTON);
    store.setName('Mine');
    expect(store.dirty()).toBe(false);
    init(OWN);
    store.setName('Mine');
    expect(store.dirty()).toBe(true);
    expect(lastDraft()).toMatchObject({ name: 'Mine', dirty: true });
  });

  describe('saving', () => {
    it('makes the saved scheme the new base; what changed meanwhile stays', () => {
      init(NORTON);
      store.setColor(BG, '#000001', 'commit');
      sent();
      store.save(false);
      const save = sent()[0] as Extract<StudioMsg, { type: 'save' }>;
      expect(save).toMatchObject({ type: 'save', name: 'Norton (2)', asCopy: false });
      expect(store.saving()).toBe(true);
      store.setColor(TAB, '#000002', 'commit');
      relay.toStudio({
        type: 'saved',
        requestId: save.requestId,
        id: 'user-x',
        name: 'Norton (2)',
      });
      expect(store.saving()).toBe(false);
      expect(store.base()).toMatchObject({ id: 'user-x', builtIn: false, name: 'Norton (2)' });
      expect(store.changed()).toEqual([TAB]);
      expect(store.message()).toEqual({ kind: 'ok', text: 'Saved as “Norton (2)”' });
      // the host sends the saved scheme once more
      init({ ...store.base()!, tokens: { ...LIGHT.tokens, [BG]: '#000001' } });
      expect(store.changed()).toEqual([TAB]);
      expect(store.draft().name).toBe('Norton (2)');
      store.undo();
      expect(store.dirty()).toBe(false);
      store.undo();
      expect(colour()).toBe(LIGHT.tokens[BG]);
    });

    it('takes the name the main window made unique', () => {
      init(OWN);
      store.save(true);
      relay.toStudio({ type: 'saved', requestId: 1, id: 'user-own-2', name: 'Own (2)' });
      expect(store.draft().name).toBe('Own (2)');
      expect(store.dirty()).toBe(false);
    });

    it('keeps everything when it failed', () => {
      init(NORTON);
      store.setColor(BG, '#000001', 'commit');
      store.save(false);
      relay.toStudio({ type: 'saveFailed', requestId: 1, message: 'The disk is full.' });
      expect(store.message()).toEqual({ kind: 'error', text: 'Not saved: The disk is full.' });
      expect(store.dirty()).toBe(true);
      expect(store.saving()).toBe(false);
      expect(store.base()?.id).toBe('classic-norton');
    });

    it('needs a name and runs once at a time', () => {
      init(NORTON);
      sent();
      store.setName('   ');
      expect(store.canSave()).toBe(false);
      store.save(false);
      store.setName('x');
      store.save(false);
      store.save(false);
      expect(sent().filter((m) => m.type === 'save').length).toBe(1);
    });

    it('"Save" of an own scheme needs a change, a copy does not', () => {
      init(OWN);
      expect(store.canSave()).toBe(false);
      expect(store.canCopy()).toBe(true);
      store.setColor(BG, '#000001', 'commit');
      expect(store.canSave()).toBe(true);
    });
  });

  describe('closing', () => {
    const types = () => sent().map((m) => m.type);

    it('closes at once without changes', async () => {
      init(NORTON);
      sent();
      store.requestClose();
      expect(types()).toEqual(['end']);
      await settle();
      expect(relay.studioOpen).toBe(false);
    });

    it('asks with changes; "keep editing" lets the next attempt ask again', async () => {
      init(NORTON);
      store.setColor(BG, '#000001', 'commit');
      sent();
      relay.askClose(true);
      expect(store.confirming()).toBe(true);
      store.keepEditing();
      expect(store.confirming()).toBe(false);
      expect(types()).toEqual(['keepOpen']);
      expect(relay.studioOpen).toBe(true);
      relay.askClose(false);
      expect(store.confirming()).toBe(true);
      store.discard();
      expect(types()).toEqual(['end']);
      await settle();
      expect(relay.studioOpen).toBe(false);
    });

    it('closes after saving, but stays open when that failed', async () => {
      init(NORTON);
      store.setColor(BG, '#000001', 'commit');
      relay.askClose(true);
      store.saveAndClose();
      relay.toStudio({ type: 'saveFailed', requestId: 1, message: 'no' });
      expect(relay.studioOpen).toBe(true);
      expect(store.confirming()).toBe(true);
      store.saveAndClose();
      sent();
      relay.toStudio({ type: 'saved', requestId: 2, id: 'user-x', name: 'Norton (2)' });
      expect(types()).toEqual(['end']);
      await settle();
      expect(relay.studioOpen).toBe(false);
    });
  });

  it('follows the language of the main window', () => {
    init(NORTON, { language: 'de' });
    expect(language()).toBe('de');
    relay.toStudio({ type: 'language', language: 'fr' });
    expect(language()).toBe('fr');
  });

  describe('keys', () => {
    const press = (key: string, opts: KeyboardEventInit = {}, target: Element = document.body) => {
      const e = new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true, ...opts });
      Object.defineProperty(e, 'target', { value: target });
      return store.handleKey(e);
    };
    const meta = { metaKey: true };

    it('undo, redo, save, search, close', () => {
      init(NORTON);
      store.setColor(BG, '#000001', 'commit');
      expect(press('z', { ...meta, code: 'KeyZ' })).toBe(true);
      expect(store.dirty()).toBe(false);
      expect(press('Z', { ...meta, shiftKey: true, code: 'KeyZ' })).toBe(true);
      expect(store.dirty()).toBe(true);
      sent();
      expect(press('s', { ...meta, code: 'KeyS' })).toBe(true);
      expect(sent().map((m) => m.type)).toEqual(['save']);
      const before = store.searchRequest();
      expect(press('f', { ...meta, code: 'KeyF' })).toBe(true);
      expect(store.searchRequest()).toBe(before + 1);
      expect(press('w', { ...meta, code: 'KeyW' })).toBe(true);
      expect(store.confirming()).toBe(true);
      expect(press('Escape', { code: 'Escape' })).toBe(true);
      expect(store.confirming()).toBe(false);
    });

    it('leave undo to a text field and everything else alone', () => {
      init(NORTON);
      store.setColor(BG, '#000001', 'commit');
      const field = document.createElement('input');
      expect(press('z', { ...meta, code: 'KeyZ' }, field)).toBe(false);
      expect(store.dirty()).toBe(true);
      expect(press('v', { ...meta, code: 'KeyV' }, field)).toBe(false);
      expect(press('Enter', { code: 'Enter' }, field)).toBe(false);
      expect(press('Escape', { code: 'Escape' })).toBe(false);
    });

    it('the shortcut of the main window switches the pointer, if there is one', () => {
      init(NORTON);
      sent();
      const e = { ...meta, shiftKey: true, code: 'KeyE' };
      expect(press('E', e)).toBe(true);
      expect(sent()).toEqual([{ type: 'pick', mode: 'token', delayMs: 0 }]);
      init(NORTON, { pickShortcut: null });
      sent();
      expect(press('E', e)).toBe(false);
      expect(sent()).toEqual([]);
    });
  });
});
