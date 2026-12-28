import { describe, expect, it } from 'vitest';
import { BUILT_IN_THEMES } from '../../../core/theme/builtin-themes';
import { blend, contrastRatio, parseColor, Rgba } from '../../../core/theme/color';
import { editorLook } from './editor-look';

const color = (v: string | undefined): Rgba => {
  const c = v === undefined ? null : parseColor(v);
  if (!c) {
    throw new Error(`not a colour: ${v}`);
  }
  return c;
};

describe('editorLook (design 090 E8)', () => {
  for (const theme of BUILT_IN_THEMES) {
    it(`${theme.name}: every colour of the text can be read`, () => {
      const look = editorLook(theme.tokens, theme.dark);
      const bg = color(look['--ed-bg']);
      const weak = Object.keys(look)
        .filter((n) => n.startsWith('--syn-') || n === '--ed-text')
        .map((n) => ({ n, ratio: contrastRatio(color(look[n]), bg) }))
        .filter((r) => r.ratio < 4.5);
      expect(weak).toEqual([]);
      expect(contrastRatio(color(look['--ed-gutter-text']), bg)).toBeGreaterThanOrEqual(3);
      expect(contrastRatio(color(look['--ed-caret']), bg)).toBeGreaterThanOrEqual(3);
      for (const under of ['--ed-current-line', '--ed-selection', '--ed-search-match']) {
        const spot = blend(color(look[under]), bg);
        expect(contrastRatio(color(look['--ed-text']), spot), under).toBeGreaterThanOrEqual(4.5);
      }
    });
  }

  it('paints on the background of the file list, whatever the scheme', () => {
    const look = editorLook({ '--color-list-bg': '#0000a8', '--color-list-text': '#55ffff' }, true);
    expect(look['--ed-bg']).toBe('#0000a8');
    expect(look['--ed-text']).toBe('#55ffff');
  });

  it('keeps a colour that is readable already, and the kinds of words apart', () => {
    const look = editorLook(
      { '--color-list-bg': '#ffffff', '--color-list-text': '#000000' },
      false,
    );
    expect(look['--syn-string']).toBe('#2f7d32');
    const kinds = ['comment', 'string', 'keyword', 'number', 'type'].map((k) => look[`--syn-${k}`]);
    expect(new Set(kinds).size).toBe(kinds.length);
  });

  it('follows references between tokens', () => {
    const look = editorLook(
      { '--color-surface': '#101010', '--color-list-bg': 'var(--color-surface)' },
      true,
    );
    expect(look['--ed-bg']).toBe('#101010');
  });

  it('never hands on a value that is no colour', () => {
    const look = editorLook({ '--color-list-bg': 'url(http://x)', '--shadow-popup': 'x' }, false);
    for (const [name, value] of Object.entries(look)) {
      expect(value, name).not.toMatch(/url|var\(|undefined|null/);
    }
  });
});
