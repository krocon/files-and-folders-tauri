import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { realProbeDom, removeProbe } from './probe-dom';
import { markerOf } from './token-probe';

const TOKENS = ['--color-bg', '--color-text', '--color-border'];

describe('realProbeDom', () => {
  const root = document.documentElement;
  let el: HTMLElement;

  beforeEach(() => {
    document.body.innerHTML = '<div class="row"><span class="name">docs</span> </div>';
    el = document.querySelector('.name')!;
    root.style.setProperty('--color-bg', '#123456');
  });
  afterEach(() => {
    root.removeAttribute('style');
    root.removeAttribute('class');
    removeProbe(document);
  });

  const state = () => [root.className, root.getAttribute('style'), root.hasAttribute('class')];

  it('stops transitions as long as the pointer is on: none may start from a marker', () => {
    const dom = realProbeDom(document, TOKENS);
    dom.withMarkers(() => 1);
    expect(root.className).toBe('fnf-still');
    // … but no animation: it would start anew after every look
    expect(document.querySelector('#fnf-probe')!.textContent).not.toContain('animation');
    removeProbe(document);
    expect(root.hasAttribute('class')).toBe(false);
  });

  it('marks all tokens for one read and leaves nothing behind', () => {
    const dom = realProbeDom(document, TOKENS);
    dom.withMarkers(() => 1);
    const before = state();
    expect(dom.withMarkers(() => root.className)).toBe('fnf-still fnf-probing');
    expect(dom.withMarkers(() => 1)).toBe(1);
    expect(state()).toEqual(before);
    expect(document.querySelectorAll('#fnf-probe').length).toBe(1);
    expect(document.querySelector('#fnf-probe')!.textContent).toContain(markerOf(2));
    expect(() =>
      dom.withMarkers(() => {
        throw new Error('x');
      }),
    ).toThrow('x');
    expect(state()).toEqual(before);
    removeProbe(document);
    expect(document.querySelector('#fnf-probe')).toBeNull();
  });

  it('marks some tokens and gives them their values back, also after an error', () => {
    const dom = realProbeDom(document, TOKENS);
    dom.withMarkers(() => 1);
    const before = state();
    const seen = dom.withSubset(['--color-bg', '--color-border'], () => [
      root.style.getPropertyValue('--color-bg'),
      root.style.getPropertyPriority('--color-bg'),
      root.style.getPropertyValue('--color-text'),
      root.style.getPropertyValue('--color-border'),
    ]);
    expect(seen).toEqual([markerOf(0), 'important', '', markerOf(2)]);
    expect(state()).toEqual(before);
    expect(() =>
      dom.withSubset(TOKENS, () => {
        throw new Error('x');
      }),
    ).toThrow('x');
    expect(state()).toEqual(before);
  });

  it('knows the own text of an element, not that of its children', () => {
    const dom = realProbeDom(document, TOKENS);
    expect(dom.hasText(el)).toBe(true);
    expect(dom.hasText(el.parentElement!)).toBe(false);
    const field = document.createElement('input');
    expect(dom.hasText(field)).toBe(false);
    field.placeholder = 'Search';
    expect(dom.hasText(field)).toBe(true);
  });

  it('finds the bar of a scrolling area, but takes no border for one', () => {
    const dom = realProbeDom(document, TOKENS);
    const box = (client: number, overflow: string) => {
      const d = document.createElement('div');
      d.style.overflowY = overflow;
      document.body.append(d);
      d.getBoundingClientRect = () => new DOMRect(0, 0, 100, 100);
      Object.defineProperties(d, {
        clientWidth: { value: client },
        clientHeight: { value: 100 },
      });
      return d;
    };
    expect(dom.inScrollbar(box(88, 'auto'), 95, 50)).toBe(true);
    expect(dom.inScrollbar(box(88, 'auto'), 50, 50)).toBe(false);
    expect(dom.inScrollbar(box(98, 'auto'), 99, 50)).toBe(false);
    expect(dom.inScrollbar(box(88, 'hidden'), 95, 50)).toBe(false);
  });
});
