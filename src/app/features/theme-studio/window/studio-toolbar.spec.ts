import { TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';
import { FakeStudioRelay } from '../../../../testing/fake-theme-studio-api';
import { LIGHT } from '../../../core/theme/builtin-themes';
import { ThemeStudioApi } from '../../../core/themestudio/theme-studio-api';
import { StudioApp } from './studio-app';
import { StudioStore } from './studio.store';

const LIST = '--color-list-bg';

describe('pointer in the studio', () => {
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
    const fixture = TestBed.createComponent(StudioApp);
    el = fixture.nativeElement as HTMLElement;
    document.body.append(el);
    render = () => fixture.detectChanges();
    render();
    await new Promise((r) => setTimeout(r));
    relay.toStudio({
      type: 'init',
      scheme: { id: 'light', name: 'Light', dark: false, builtIn: true, tokens: LIGHT.tokens },
      takenNames: [],
      language: 'en',
      platform: 'macos',
      pickShortcut: 'Mod+Shift+E',
    });
    render();
  });

  const button = (id: string) => el.querySelector<HTMLButtonElement>(`[data-id="${id}"]`)!;
  const status = () => el.querySelector('app-studio-footer [role=status]')!.textContent;
  const state = (mode: 'off' | 'token', countdownMs = 0) => {
    relay.toStudio({ type: 'pickState', mode, countdownMs });
    render();
  };

  it('has the pointer as a switch with its shortcut, and one that waits', () => {
    expect(button('pointer').textContent).toContain('⇧⌘E');
    button('pointer').click();
    button('pointer-delayed').click();
    expect(relay.sent.toMain.filter((m) => m.type === 'pick')).toEqual([
      { type: 'pick', mode: 'token', delayMs: 0 },
      { type: 'pick', mode: 'token', delayMs: 3000 },
    ]);
    state('token', 3000);
    expect(status()).toBe('Pointer in 3 …');
    state('token');
    expect(button('pointer').getAttribute('aria-pressed')).toBe('true');
    expect(status()).toContain('Esc stops');
    button('pointer').click();
    expect(relay.sent.toMain.at(-1)).toMatchObject({ type: 'pick', mode: 'off' });
    state('off');
    expect(status()).toBe('No changes');
  });

  it('gives the main window the focus when the mouse leaves with the pointer on', () => {
    const leave = () => document.documentElement.dispatchEvent(new MouseEvent('mouseleave'));
    leave();
    state('token', 2000);
    leave();
    expect(relay.focusMainCalls).toBe(0);
    state('token');
    leave();
    expect(relay.focusMainCalls).toBe(1);
  });

  it('leaves the focus with a field that is typed in, and with a drag', () => {
    const leave = (buttons = 0) =>
      document.documentElement.dispatchEvent(new MouseEvent('mouseleave', { buttons }));
    state('token');
    leave(1);
    el.querySelector<HTMLInputElement>('app-studio-header input')!.focus();
    leave();
    expect(relay.focusMainCalls).toBe(0);
    (document.activeElement as HTMLElement).blur();
    leave();
    expect(relay.focusMainCalls).toBe(1);
  });

  it('says what became of a save also while the pointer is on', () => {
    state('token');
    store.save(false);
    relay.toStudio({ type: 'saveFailed', requestId: 1, message: 'full' });
    render();
    expect(status()).toBe('Not saved: full');
    store.startPick('token');
    render();
    expect(status()).toContain('Esc stops');
  });

  it('shows the colours of the spot; their values follow the draft', () => {
    expect(el.querySelector('app-picked-list')).toBeNull();
    relay.toStudio({
      type: 'picked',
      purpose: 'token',
      items: [
        { role: 'text', token: null, value: '#123456', mixed: false },
        { role: 'background', token: LIST, value: '#ffffff', mixed: false },
      ],
      selected: 1,
    });
    render();
    const rows = () => [...el.querySelectorAll<HTMLButtonElement>('app-picked-list button')];
    expect(rows().map((r) => r.disabled)).toEqual([true, false]);
    expect(rows()[0].textContent).toContain('Not a colour of the scheme');
    expect(rows()[1].textContent).toContain('Background, File list');
    expect(rows()[1].getAttribute('aria-current')).toBe('true');
    store.setColor(LIST, '#ff0000', 'commit');
    render();
    expect(rows()[1].textContent).toContain('#ff0000');
    store.edit('--color-bg');
    render();
    expect(rows()[1].getAttribute('aria-current')).toBeNull();
    rows()[1].click();
    expect(store.editing()).toBe(LIST);
  });

  it('counts the contrast problems; a click lists the colours concerned', () => {
    expect(button('contrast')).toBeNull();
    store.setColor('--color-dialog-danger-text', '#eeeeee', 'commit');
    render();
    expect(button('contrast').textContent?.trim()).toBe('1');
    expect(button('contrast').getAttribute('aria-label')).toBe('1 contrast problem');
    button('contrast').click();
    render();
    expect(store.filter()).toBe('contrast');
    expect(
      [...el.querySelectorAll('.token')].map((r) => (r as HTMLElement).dataset['key']),
    ).toEqual(expect.arrayContaining(['--color-dialog-danger-text', '--color-dialog-bg']));
  });

  it('undoes and redoes', () => {
    expect(button('undo').disabled).toBe(true);
    store.setColor(LIST, '#ff0000', 'commit');
    render();
    button('undo').click();
    render();
    expect(store.dirty()).toBe(false);
    expect(button('redo').disabled).toBe(false);
  });
});
