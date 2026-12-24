import { TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { FakeStudioRelay } from '../../../../../testing/fake-theme-studio-api';
import { LIGHT } from '../../../../core/theme/builtin-themes';
import { ThemeStudioApi } from '../../../../core/themestudio/theme-studio-api';
import { StudioStore } from '../studio.store';
import { ColorEditor } from './color-editor';

const ACCENT = '--color-accent';
const TAB = '--color-tab-selected-bg'; // follows the list background
const LIST = '--color-list-bg'; // follows the surface

describe('ColorEditor', () => {
  let relay: FakeStudioRelay;
  let store: StudioStore;
  let el: HTMLElement;
  let render: () => void;

  beforeEach(async () => {
    relay = new FakeStudioRelay();
    TestBed.configureTestingModule({
      providers: [{ provide: ThemeStudioApi, useValue: relay.studio }],
    });
    store = TestBed.inject(StudioStore);
    await store.connect();
    relay.toStudio({
      type: 'init',
      scheme: {
        id: 'light',
        name: 'Light',
        dark: false,
        builtIn: true,
        tokens: { ...LIGHT.tokens, [ACCENT]: '#2f6fde' },
      },
      takenNames: [],
      language: 'en',
      platform: 'linux',
      pickShortcut: null,
    });
    const fixture = TestBed.createComponent(ColorEditor);
    el = fixture.nativeElement as HTMLElement;
    document.body.append(el);
    render = () => fixture.detectChanges();
    render();
  });

  const edit = (token: string) => {
    store.edit(token);
    render();
  };
  const value = (token = ACCENT) => store.draft().tokens[token];
  const slider = (label: string) => el.querySelector<HTMLElement>(`[aria-label="${label}"]`)!;
  const button = (label: string) =>
    [...el.querySelectorAll<HTMLButtonElement>('button')].find(
      (b) => b.textContent?.trim() === label,
    )!;
  const hex = () => el.querySelector<HTMLInputElement>('input.hex')!;
  const type = (field: HTMLInputElement, text: string) => {
    field.value = text;
    field.dispatchEvent(new Event('input'));
    field.dispatchEvent(new Event('change'));
    render();
  };
  const key = (target: HTMLElement, k: string, more: KeyboardEventInit = {}) => {
    target.dispatchEvent(
      new KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true, ...more }),
    );
    render();
  };
  const pointer = (target: HTMLElement, type: string, x: number, y = 0) => {
    target.getBoundingClientRect = () => new DOMRect(0, 0, 200, 100);
    target.dispatchEvent(
      new PointerEvent(type, { bubbles: true, cancelable: true, clientX: x, clientY: y }),
    );
    render();
  };
  const undoSteps = () => {
    let n = 0;
    while (store.canUndo()) {
      store.undo();
      n++;
    }
    return n;
  };

  it('invites to choose a colour first', () => {
    expect(el.textContent).toContain('Point at a colour');
    expect(el.querySelector('[role=slider]')).toBeNull();
  });

  it('drags through the area: every move is live, the drag is one step', () => {
    edit(ACCENT);
    relay.sent.toMain.length = 0;
    const area = slider('Saturation and brightness');
    pointer(area, 'pointerdown', 100, 50);
    pointer(area, 'pointermove', 150, 20);
    pointer(area, 'pointermove', 200, 0);
    pointer(area, 'pointerup', 200, 0);
    const sent = relay.sent.toMain.filter((m) => m.type === 'patch');
    expect(sent.length).toBe(4);
    expect(value()).toBe('#005dff'); // the hue of the accent, full saturation and brightness
    expect(area.getAttribute('aria-valuetext')).toBe('Saturation 100 %, brightness 100 %');
    expect(undoSteps()).toBe(1);
  });

  it('keeps the hue on the way through grey and black', () => {
    edit(ACCENT);
    const hue = slider('Hue').getAttribute('aria-valuenow');
    const area = slider('Saturation and brightness');
    for (const [x, y] of [
      [0, 50],
      [0, 100],
      [200, 0],
    ]) {
      pointer(area, 'pointerdown', x, y);
      pointer(area, 'pointerup', x, y);
    }
    expect(slider('Hue').getAttribute('aria-valuenow')).toBe(hue);
    expect(value()).toBe('#005dff');
  });

  it('works with the keyboard alone', () => {
    edit(ACCENT);
    key(slider('Hue'), 'Home');
    expect(slider('Hue').getAttribute('aria-valuenow')).toBe('0');
    key(slider('Hue'), 'ArrowRight', { shiftKey: true });
    key(slider('Hue'), 'ArrowRight');
    expect(slider('Hue').getAttribute('aria-valuenow')).toBe('11');
    key(slider('Opacity'), 'ArrowLeft', { shiftKey: true });
    expect(value()).toMatch(/^rgb\(\d+ \d+ \d+ \/ 0\.9\)$/);
    const area = slider('Saturation and brightness');
    key(area, 'End');
    key(area, 'ArrowDown');
    expect(area.getAttribute('aria-valuetext')).toBe('Saturation 100 %, brightness 86 %');
  });

  it('holding a key is one step after the first', () => {
    edit(ACCENT);
    const hue = slider('Hue');
    key(hue, 'ArrowRight');
    for (let i = 0; i < 20; i++) {
      key(hue, 'ArrowRight', { repeat: true });
    }
    expect(undoSteps()).toBe(2);
  });

  it('takes every notation, and says what is wrong with a value', () => {
    edit(ACCENT);
    type(hex(), 'hsl(240 100% 50%)');
    expect(value()).toBe('#0000ff');
    expect(hex().value).toBe('#0000ff');
    type(hex(), 'bluish');
    expect(value()).toBe('#0000ff');
    expect(hex().getAttribute('aria-invalid')).toBe('true');
    expect(el.querySelector('[role=alert]')?.textContent).toContain('Not a colour');
    // another colour starts without the old error and the old text
    edit(LIST);
    expect(hex().getAttribute('aria-invalid')).toBeNull();
    expect(el.querySelector('[role=alert]')).toBeNull();
    expect(hex().value).toBe('#ffffff');
  });

  it('takes a typed value that was not entered yet when saving', () => {
    edit(ACCENT);
    hex().value = '#010203';
    hex().dispatchEvent(new Event('input'));
    store.save(false);
    expect(value()).toBe('#010203');
  });

  it('has red, green, blue and hue, saturation, lightness, too', () => {
    edit(ACCENT);
    button('RGB').click();
    render();
    expect(['Red', 'Green', 'Blue'].map((l) => slider(l).getAttribute('aria-valuenow'))).toEqual([
      '47',
      '111',
      '222',
    ]);
    key(slider('Red'), 'End');
    expect(value()).toBe('#ff6fde');
    const field = el.querySelector<HTMLInputElement>('input[data-channel="1"]')!;
    type(field, '0');
    expect(value()).toBe('#ff00de');
    type(field, 'x');
    expect(field.value).toBe('0');
    button('HSL').click();
    render();
    key(slider('Lightness'), 'Home');
    expect(value()).toBe('#000000');
    key(slider('Lightness'), 'End');
    expect(value()).toBe('#ffffff');
  });

  it('shows before and now; "before" brings the first colour back', () => {
    edit(ACCENT);
    const old = el.querySelector<HTMLButtonElement>('[data-id=old]')!;
    expect(old.disabled).toBe(true);
    type(hex(), '#111111');
    expect(old.disabled).toBe(false);
    old.click();
    expect(value()).toBe('#2f6fde');
  });

  it('offers the colours of the scheme, the most used first', () => {
    edit(ACCENT);
    const used = [...el.querySelectorAll<HTMLButtonElement>('app-used-colours button')];
    expect(used.length).toBeGreaterThan(10);
    expect(used[0].getAttribute('aria-label')).toMatch(/^#ffffff, used by .+ \+ \d+$/);
    expect(el.querySelectorAll('app-used-colours [tabindex="0"]').length).toBe(1);
    used[0].focus();
    key(used[0], 'ArrowRight');
    expect(document.activeElement).toBe(used[1]);
    used[0].click();
    render();
    expect(value()).toBe('#ffffff');
    expect(undoSteps()).toBe(1);
  });

  it('shows what a colour follows; goes there, or unlinks it', () => {
    edit(TAB);
    expect(value(TAB)).toBe('var(--color-list-bg)');
    expect(el.textContent).toContain('follows “Background” (File list)');
    button('Unlink').click();
    render();
    expect(value(TAB)).toBe('#ffffff');
    expect(el.textContent).not.toContain('follows “');
    store.undo();
    render();
    expect(value(TAB)).toBe('var(--color-list-bg)');
    button('Edit source').click();
    render();
    expect(store.editing()).toBe(LIST);
  });

  it('a slider unlinks by itself and says so; undo brings the link back', () => {
    edit(TAB);
    const area = slider('Saturation and brightness');
    pointer(area, 'pointerdown', 50, 50);
    pointer(area, 'pointermove', 60, 50);
    pointer(area, 'pointerup', 60, 50);
    expect(value(TAB)).toMatch(/^#/);
    expect(store.message()).toEqual({
      kind: 'info',
      text: 'The colour no longer follows another one.',
    });
    while (store.canUndo()) {
      store.undo();
    }
    expect(value(TAB)).toBe('var(--color-list-bg)');
  });

  it('says how many colours follow this one', () => {
    edit('--color-surface');
    expect(el.textContent).toMatch(/\d+ colours follow this one/);
  });

  it('shows the contrast as text, the worst first, rounded down', () => {
    edit('--color-list-text');
    const rows = () => [...el.querySelectorAll('app-contrast-rows li')].map((r) => r.textContent!);
    expect(rows()[0]).toMatch(/\d+\.\d : 1.*passes \(min\. 4\.5\)/);
    edit('--color-dialog-danger-text');
    type(hex(), '#777777'); // 4.48 : 1 on white
    expect(rows().length).toBe(1);
    expect(rows()[0]).toMatch(/4\.4 : 1.*too low \(min\. 4\.5\)/);
    expect(store.canSave()).toBe(true);
    edit('--color-splitter');
    expect(el.querySelector('app-contrast-rows li')).toBeNull();
  });

  it('resets the one colour', () => {
    edit(ACCENT);
    expect(button('Reset').disabled).toBe(true);
    type(hex(), '#111111');
    button('Reset').click();
    expect(value()).toBe('#2f6fde');
  });

  describe('eyedropper (087)', () => {
    afterEach(() => Reflect.deleteProperty(window, 'EyeDropper'));

    it('from the window; pressed while it is on', () => {
      edit(ACCENT);
      const b = button('From the main window');
      expect(b.getAttribute('aria-pressed')).toBe('false');
      b.click();
      expect(relay.sent.toMain.at(-1)).toEqual({ type: 'pick', mode: 'color', delayMs: 0 });
      relay.toStudio({ type: 'pickState', mode: 'color', countdownMs: 0 });
      render();
      expect(b.getAttribute('aria-pressed')).toBe('true');
    });

    it('from the screen only where the system has one', async () => {
      edit(ACCENT);
      expect(button('From the screen')).toBeUndefined();
      store.platform.set('macos');
      render();
      relay.screenColor = '#0080ff';
      button('From the screen').click();
      render();
      expect(button('From the screen').disabled).toBe(true);
      await new Promise((ok) => setTimeout(ok));
      render();
      expect(value()).toBe('#0080ff');
      expect(hex().value).toBe('#0080ff');
    });

    it('uses the one of the web view on Windows; Esc there is no error', async () => {
      let answer: () => Promise<{ sRGBHex: string }> = () =>
        Promise.resolve({ sRGBHex: '#0A0b0c' });
      (window as unknown as Record<string, unknown>)['EyeDropper'] = class {
        open = () => answer();
      };
      store.platform.set('windows');
      edit(ACCENT);
      await store.pickFromScreen();
      expect(value()).toBe('#0a0b0c');
      answer = () => Promise.reject(new DOMException('cancelled', 'AbortError'));
      await store.pickFromScreen();
      expect(value()).toBe('#0a0b0c');
      expect(store.message()?.kind).not.toBe('error');
    });
  });
});
