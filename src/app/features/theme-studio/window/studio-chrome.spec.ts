import { describe, expect, it } from 'vitest';
import { DARK, LIGHT } from '../../../core/theme/builtin-themes';
import { applyChrome } from './studio-chrome';

describe('applyChrome', () => {
  it('puts on the plain light or dark scheme', () => {
    const doc = document.implementation.createHTMLDocument();
    const root = doc.documentElement;
    applyChrome(doc, true);
    expect(root.style.getPropertyValue('--color-dialog-text')).toBe(
      DARK.tokens['--color-dialog-text'],
    );
    expect(root.dataset['theme']).toBe('dark');
    expect(root.style.colorScheme).toBe('dark');
    applyChrome(doc, false);
    expect(root.style.getPropertyValue('--color-bg')).toBe(LIGHT.tokens['--color-bg']);
    expect(root.dataset['theme']).toBe('light');
  });
});
