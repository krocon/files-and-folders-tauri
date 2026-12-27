import { afterEach, describe, expect, it } from 'vitest';
import type { Platform } from '../app/core/actions/platform';
import { keepBrowserKeys } from './browser-keys';

/** Review 089 B #5: in a dialog these would load the page again or leave it. */
describe('keys of the browser that would lose the page', () => {
  const off: (() => void)[] = [];
  afterEach(() => {
    off.splice(0).forEach((f) => f());
    document.body.innerHTML = '';
  });

  function blocked(platform: Platform, init: KeyboardEventInit, tag = 'div'): boolean {
    off.splice(0).forEach((f) => f());
    off.push(keepBrowserKeys(window, platform));
    const el = document.createElement(tag);
    document.body.append(el);
    const evt = new KeyboardEvent('keydown', { ...init, bubbles: true, cancelable: true });
    // a table or dialog that keeps the event to itself changes nothing
    el.addEventListener('keydown', (e) => e.stopPropagation());
    el.dispatchEvent(evt);
    return evt.defaultPrevented;
  }

  it('takes "load again", everywhere', () => {
    for (const tag of ['div', 'input']) {
      expect(blocked('linux', { key: 'F5' }, tag)).toBe(true);
      expect(blocked('linux', { key: 'F5', repeat: true }, tag)).toBe(true);
      expect(blocked('windows', { key: 'r', ctrlKey: true }, tag)).toBe(true);
      expect(blocked('macos', { key: 'r', metaKey: true }, tag)).toBe(true);
    }
    // the way out stays, and so does a letter
    expect(blocked('windows', { key: 'R', ctrlKey: true, shiftKey: true })).toBe(false);
    expect(blocked('macos', { key: 'r', ctrlKey: true })).toBe(false);
    expect(blocked('linux', { key: 'r' })).toBe(false);
  });

  it('takes "back" and "forward", but not the caret of a text field', () => {
    for (const key of ['ArrowLeft', 'ArrowRight']) {
      expect(blocked('windows', { key, altKey: true })).toBe(true);
      expect(blocked('linux', { key, altKey: true }, 'input')).toBe(true);
      expect(blocked('macos', { key, metaKey: true })).toBe(true);
      expect(blocked('macos', { key, metaKey: true }, 'input')).toBe(false);
      expect(blocked('macos', { key, metaKey: true }, 'textarea')).toBe(false);
      expect(blocked('macos', { key, altKey: true }, 'input')).toBe(false);
      expect(blocked('windows', { key, ctrlKey: true }, 'input')).toBe(false);
      expect(blocked('linux', { key })).toBe(false);
    }
    expect(blocked('macos', { key: '[', metaKey: true })).toBe(true);
    expect(blocked('macos', { key: ']', metaKey: true })).toBe(true);
  });
});
