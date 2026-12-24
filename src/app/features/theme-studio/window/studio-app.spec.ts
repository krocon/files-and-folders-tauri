import { TestBed } from '@angular/core/testing';
import { expect, it } from 'vitest';
import { FakeStudioRelay } from '../../../../testing/fake-theme-studio-api';
import { LIGHT } from '../../../core/theme/builtin-themes';
import { ThemeStudioApi } from '../../../core/themestudio/theme-studio-api';
import { StudioApp } from './studio-app';
import { StudioStore } from './studio.store';

it('keeps the focus in the editor when the pressed button goes away', async () => {
  const relay = new FakeStudioRelay();
  TestBed.configureTestingModule({
    providers: [{ provide: ThemeStudioApi, useValue: relay.studio }],
  });
  const fixture = TestBed.createComponent(StudioApp);
  const el = fixture.nativeElement as HTMLElement;
  document.body.append(el);
  await fixture.whenStable();
  relay.toStudio({
    type: 'init',
    scheme: { id: 'light', name: 'Light', dark: false, builtIn: true, tokens: LIGHT.tokens },
    takenNames: [],
    language: 'en',
    platform: 'macos',
    pickShortcut: null,
  });
  const store = TestBed.inject(StudioStore);
  store.edit('--color-accent');
  store.setColor('--color-accent', '#010203', 'commit');
  fixture.detectChanges();
  const undo = el.querySelector<HTMLButtonElement>('[data-id=undo]')!;
  undo.focus();
  undo.click();
  fixture.detectChanges();
  expect(undo.disabled).toBe(true);
  expect(document.activeElement).toBe(el.querySelector('app-sv-area'));
});

it('offers no menu of the WebView (it could load the page again) except in text fields', async () => {
  const relay = new FakeStudioRelay();
  TestBed.configureTestingModule({
    providers: [{ provide: ThemeStudioApi, useValue: relay.studio }],
  });
  const fixture = TestBed.createComponent(StudioApp);
  const el = fixture.nativeElement as HTMLElement;
  document.body.append(el);
  await fixture.whenStable();
  const input = document.createElement('input');
  el.append(input);
  const prevented = (target: Element) =>
    !target.dispatchEvent(new MouseEvent('contextmenu', { bubbles: true, cancelable: true }));
  expect(prevented(el)).toBe(true);
  expect(prevented(input)).toBe(false);
});
