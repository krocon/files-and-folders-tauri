import { TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';
import { FakeStudioRelay } from '../../../../testing/fake-theme-studio-api';
import { LIGHT } from '../../../core/theme/builtin-themes';
import { ThemeStudioApi } from '../../../core/themestudio/theme-studio-api';
import { StudioStore } from './studio.store';
import { TokenList } from './token-list';

describe('TokenList', () => {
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
      scheme: { id: 'light', name: 'Light', dark: false, builtIn: true, tokens: LIGHT.tokens },
      takenNames: [],
      language: 'en',
      platform: 'linux',
      pickShortcut: null,
    });
    const fixture = TestBed.createComponent(TokenList);
    el = fixture.nativeElement as HTMLElement;
    document.body.append(el);
    render = () => fixture.detectChanges();
    render();
  });

  const search = () => el.querySelector<HTMLInputElement>('input')!;
  const rows = () => [...el.querySelectorAll<HTMLButtonElement>('.token')];
  const names = () => rows().map((r) => r.dataset['key']);
  const type = (text: string) => {
    search().value = text;
    search().dispatchEvent(new Event('input'));
    render();
  };
  const key = (k: string, target: Element = document.activeElement!) => {
    target.dispatchEvent(new KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true }));
    render();
  };

  it('shows every colour and opens the chosen one in the editor', () => {
    expect(rows().length).toBeGreaterThan(130);
    const row = rows().find((r) => r.dataset['key'] === '--color-cursor-bg')!;
    row.click();
    render();
    expect(store.editing()).toBe('--color-cursor-bg');
    expect(row.getAttribute('aria-current')).toBe('true');
    expect(relay.sent.toMain.at(-1)).toEqual({ type: 'editing', token: '--color-cursor-bg' });
  });

  it('the contrast count brings the list into view every time', () => {
    let scrolled = 0;
    el.scrollIntoView = () => scrolled++;
    store.showProblems();
    render();
    store.showProblems();
    render();
    expect(store.filter()).toBe('contrast');
    expect(scrolled).toBe(2);
  });

  it('searches, filters and says when nothing matches', () => {
    type('terminal cursor');
    expect(names()).toEqual(['--color-terminal-cursor']);
    type('nothing like this');
    expect(el.textContent).toContain('No colour matches.');
    type('');
    store.setColor('--color-bg', '#123456', 'commit');
    render();
    const changed = el.querySelector<HTMLButtonElement>('[data-filter=changed]')!;
    expect(changed.textContent?.trim()).toBe('Changed 1');
    changed.click();
    render();
    expect(names()).toEqual(['--color-bg']);
    expect(rows()[0].textContent).toContain('#123456');
    expect(rows()[0].textContent).toContain('changed');
  });

  it('is one tab stop; the arrow keys walk through it, also from the search field', () => {
    const stops = () => el.querySelectorAll('.rows [tabindex="0"]').length;
    expect(stops()).toBe(1);
    key('ArrowDown', search());
    expect((document.activeElement as HTMLElement).dataset['key']).toBe('--color-bg');
    key('ArrowDown');
    expect((document.activeElement as HTMLElement).dataset['key']).toBe('--color-surface');
    key('End');
    expect(document.activeElement).toBe(rows().at(-1));
    key('Home');
    expect((document.activeElement as HTMLElement).classList.contains('group')).toBe(true);
    expect(stops()).toBe(1);
  });

  it('folds a group; a search looks into it all the same', () => {
    const count = rows().length;
    const general = el.querySelector<HTMLButtonElement>('.group')!;
    general.click();
    render();
    expect(general.getAttribute('aria-expanded')).toBe('false');
    expect(rows().length).toBeLessThan(count);
    type('window background');
    expect(names()).toContain('--color-bg');
  });

  it('gets the focus into the search field on request', () => {
    store.searchRequest.set(1);
    render();
    TestBed.tick();
    expect(document.activeElement).toBe(search());
  });
});
