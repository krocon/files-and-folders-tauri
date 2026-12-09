import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import { TIP_DELAY_MS, Tips } from './tips';

@Component({
  imports: [Tips],
  template: `
    <div class="host" appTips>
      <span class="a" data-tip="Move 2 entries → /z&#10;/a/x&#10;/a/y">Move 2 entries → /z</span>
      <span class="b" data-tip="Other">B</span>
      <span class="same" data-tip="Same">Same</span>
      <span class="html" data-tip="&lt;b&gt;bold&lt;/b&gt;">x</span>
      <span class="none">no tip</span>
      <button class="btn" type="button" data-tip="Copies">Copy</button>
    </div>
  `,
})
class Host {}

describe('Tips', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  function setup() {
    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;
    const host = el.querySelector<HTMLElement>('.host')!;
    const q = (sel: string) => el.querySelector<HTMLElement>(sel)!;
    const move = (target: Element, x = 10, y = 10) =>
      target.dispatchEvent(
        new MouseEvent('pointermove', { bubbles: true, clientX: x, clientY: y }),
      );
    const tip = () => document.querySelector<HTMLElement>('.fnf-tip');
    const rest = () => vi.advanceTimersByTime(TIP_DELAY_MS);
    return { fixture, host, q, move, tip, rest };
  }

  it('shows the tooltip after the pointer rested, heading and body apart', () => {
    const { q, move, tip, rest } = setup();
    move(q('.a'), 40, 50);
    expect(tip()).toBeNull();
    rest();
    expect(tip()?.getAttribute('role')).toBe('tooltip');
    expect(tip()?.querySelector('.fnf-tip-head')?.textContent).toBe('Move 2 entries → /z');
    expect(tip()?.querySelector('.fnf-tip-body')?.textContent).toBe('/a/x\n/a/y');
    expect(tip()?.style.left).toBe('40px');
    expect(tip()?.style.top).toBe('68px'); // below the pointer
    expect(q('.a').getAttribute('aria-describedby')).toBe(tip()?.id);
  });

  it('shows text as text, never as markup', () => {
    const { q, move, tip, rest } = setup();
    move(q('.html'));
    rest();
    expect(tip()?.textContent).toBe('<b>bold</b>');
    expect(tip()?.querySelector('b')).toBeNull();
  });

  it('has nothing to say where the element shows the text in full', () => {
    const { q, move, tip, rest } = setup();
    move(q('.same'));
    rest();
    expect(tip()).toBeNull();
    // cut off: now the tooltip is the only place to read it
    vi.spyOn(q('.same'), 'scrollWidth', 'get').mockReturnValue(200);
    vi.spyOn(q('.same'), 'clientWidth', 'get').mockReturnValue(80);
    move(q('.same'));
    rest();
    expect(tip()?.textContent).toBe('Same');
  });

  it('follows the pointer to another element at once and leaves with it', () => {
    const { host, q, move, tip, rest } = setup();
    move(q('.a'));
    rest();
    move(q('.b'), 70, 10);
    expect(tip()?.textContent).toBe('Other');
    expect(tip()?.style.left).toBe('70px');
    expect(q('.a').hasAttribute('aria-describedby')).toBe(false);
    move(q('.none'));
    expect(tip()).toBeNull();
    move(q('.b'));
    rest();
    host.dispatchEvent(new Event('pointerleave'));
    expect(tip()).toBeNull();
  });

  it('stays away after a press until the pointer has been somewhere else', () => {
    const { q, move, tip, rest } = setup();
    move(q('.a'));
    rest();
    q('.a').dispatchEvent(new Event('pointerdown', { bubbles: true }));
    expect(tip()).toBeNull();
    move(q('.a'));
    rest();
    expect(tip()).toBeNull();
    move(q('.none'));
    move(q('.a'));
    rest();
    expect(tip()).not.toBeNull();
  });

  it('closes on Escape, scrolling and when the window loses the focus', () => {
    const { q, move, tip, rest } = setup();
    for (const close of [
      () => q('.a').dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })),
      () => window.dispatchEvent(new Event('scroll')),
      () => window.dispatchEvent(new Event('blur')),
    ]) {
      move(q('.none'));
      move(q('.a'));
      rest();
      expect(tip()).not.toBeNull();
      close();
      expect(tip()).toBeNull();
    }
  });

  it('survives a repaint that replaces the element under the pointer', async () => {
    const { host, q, move, tip, rest } = setup();
    move(q('.b'), 5, 5);
    rest();
    const shown = tip();
    // what a table repaint does: the same cell, a new element (here with a new text)
    const again = document.createElement('span');
    again.setAttribute('data-tip', 'Other, later');
    again.textContent = 'B';
    (document as { elementFromPoint?: unknown }).elementFromPoint = () => again;
    try {
      host.replaceChild(again, q('.b'));
      await vi.advanceTimersByTimeAsync(0); // the MutationObserver reports in a microtask
      expect(tip()).toBe(shown);
      expect(tip()?.textContent).toBe('Other, later');
      // and gone with the element
      (document as { elementFromPoint?: unknown }).elementFromPoint = () => null;
      again.remove();
      await vi.advanceTimersByTimeAsync(0);
      expect(tip()).toBeNull();
    } finally {
      delete (document as { elementFromPoint?: unknown }).elementFromPoint;
    }
  });

  it('shows at once for the keyboard focus, below the element', () => {
    const { q, tip } = setup();
    const btn = q('.btn');
    vi.spyOn(btn, 'matches').mockImplementation((sel) => sel === ':focus-visible');
    vi.spyOn(btn, 'getBoundingClientRect').mockReturnValue({
      left: 30,
      top: 100,
      bottom: 120,
    } as DOMRect);
    btn.dispatchEvent(new FocusEvent('focusin', { bubbles: true }));
    expect(tip()?.textContent).toBe('Copies');
    expect(tip()?.style.left).toBe('30px');
    expect(tip()?.style.top).toBe('126px');
    btn.dispatchEvent(new FocusEvent('focusout', { bubbles: true }));
    expect(tip()).toBeNull();
  });

  it('takes the tooltip along when the host goes', () => {
    const { fixture, q, move, tip, rest } = setup();
    move(q('.a'));
    rest();
    expect(tip()).not.toBeNull();
    fixture.destroy();
    expect(tip()).toBeNull();
  });
});
