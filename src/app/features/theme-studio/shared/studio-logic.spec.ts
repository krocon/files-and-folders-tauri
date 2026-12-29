import { afterEach, describe, expect, it } from 'vitest';
import { setLanguage, useLanguage } from '../../../core/i18n/i18n';
import { DARK, LIGHT } from '../../../core/theme/builtin-themes';
import { TOKENS } from '../../../core/theme/tokens';
import { Scheme } from '../../../core/themestudio/theme-studio.models';
import {
  applyStep,
  changedTokens,
  colourTokens,
  draftOf,
  followers,
  History,
  HISTORY_LIMIT,
  isDirty,
  linkOf,
  pairsOf,
  problemTokens,
  follows,
  sameColour,
  pushStep,
  stepBetween,
  StudioDraft,
  tokenRows,
  usedColours,
} from './studio-logic';

const scheme = (patch: Partial<Scheme> = {}): Scheme => ({
  id: 'light',
  name: 'Norton',
  dark: false,
  builtIn: true,
  tokens: LIGHT.tokens,
  ...patch,
});
const set = (d: StudioDraft, tokens: Record<string, string>): StudioDraft => ({
  ...d,
  tokens: { ...d.tokens, ...tokens },
});
const EMPTY: History = { past: [], future: [] };

afterEach(() => setLanguage('en'));

describe('draft', () => {
  it('of a built-in scheme gets the name of a copy, an own one keeps its name', () => {
    expect(draftOf(scheme(), ['Norton', 'Light']).name).toBe('Norton (2)');
    expect(draftOf(scheme(), ['Norton', 'Norton (2)']).name).toBe('Norton (3)');
    expect(draftOf(scheme({ builtIn: false }), ['Norton']).name).toBe('Norton');
  });

  it('carries every token it was given – also those the studio does not show', () => {
    const d = draftOf(scheme(), []);
    expect(d.tokens).toEqual(LIGHT.tokens);
    expect(d.tokens['--font-size-list']).toBeTruthy();
    expect(d.tokens['--shadow-popup']).toBeTruthy();
  });

  it('is dirty when colours or light/dark differ – the name counts only for an own scheme', () => {
    const builtIn = scheme();
    const own = scheme({ builtIn: false });
    const d = draftOf(builtIn, ['Norton']);
    expect(isDirty(d, builtIn)).toBe(false);
    expect(isDirty({ ...d, name: 'Mine' }, builtIn)).toBe(false);
    expect(isDirty({ ...d, dark: true }, builtIn)).toBe(true);
    const changed = set(d, { '--color-bg': '#123456' });
    expect(isDirty(changed, builtIn)).toBe(true);
    expect(changedTokens(changed, builtIn)).toEqual(['--color-bg']);
    expect(isDirty(draftOf(own, []), own)).toBe(false);
    expect(isDirty({ ...draftOf(own, []), name: 'Other' }, own)).toBe(true);
  });
});

describe('history', () => {
  const base = draftOf(scheme(), []);

  it('has no step for nothing', () => {
    expect(stepBetween(base, { ...base, name: 'x' })).toBeNull();
  });

  it('undoes and redoes colours, light/dark and a detached link', () => {
    const token = '--color-tab-selected-bg';
    expect(base.tokens[token]).toBe('var(--color-list-bg)');
    const after = { ...set(base, { [token]: '#ff0000', '--color-bg': '#010203' }), dark: true };
    const step = stepBetween(base, after)!;
    expect(applyStep(after, step, 'undo')).toEqual(base);
    expect(applyStep(base, step, 'redo')).toEqual(after);
    // the name typed meanwhile stays
    expect(applyStep({ ...after, name: 'Mine' }, step, 'undo').name).toBe('Mine');
  });

  it('forgets the undone steps after a new one and keeps the last 200', () => {
    const step = stepBetween(base, set(base, { '--color-bg': '#000001' }))!;
    let h: History = { past: [], future: [step] };
    h = pushStep(h, step);
    expect(h.future).toEqual([]);
    for (let i = 0; i < HISTORY_LIMIT + 5; i++) {
      h = pushStep(h, step);
    }
    expect(h.past.length).toBe(HISTORY_LIMIT);
    expect(pushStep(EMPTY, step).past).toEqual([step]);
  });
});

describe('colour list', () => {
  const base = scheme();
  const draft = draftOf(base, []);
  const names = (query: string, filter: 'all' | 'changed' | 'contrast' = 'all', d = draft) =>
    tokenRows(d, base, query, filter).flatMap((g) => g.rows.map((r) => r.def.name));

  it('has every colour of the catalog in groups, nothing else', () => {
    const all = TOKENS.filter((t) => t.kind === 'color').map((t) => t.name);
    expect(colourTokens().map((t) => t.name)).toEqual(all);
    expect(names('').sort()).toEqual([...all].sort());
    expect(tokenRows(draft, base, '', 'all')[0].label).toBe('General');
  });

  it('finds by label, token, value and group – in the language of the user and in English', async () => {
    expect(names('selected tab background')).toEqual(
      expect.arrayContaining(['--color-tab-selected-bg', '--color-active-panel-tab-bg']),
    );
    expect(names('--color-cursor-bg')).toEqual(['--color-cursor-bg']);
    expect(names('terminal cursor')).toEqual(['--color-terminal-cursor']);
    expect(names(LIGHT.tokens['--color-row-hover'])).toContain('--color-row-hover');
    // a resolved value finds the colours that only follow it
    expect(names('#FFFFFF')).toContain('--color-tab-selected-bg');
    expect(names('dialogs button').length).toBeGreaterThan(3);
    await useLanguage('de');
    expect(names('spaltenkopf').length).toBeGreaterThan(0);
    expect(names('column header')).toEqual(expect.arrayContaining(['--color-list-header-bg']));
    expect(names('no such colour')).toEqual([]);
  });

  it('filters the changed ones and those with low contrast', () => {
    expect(names('', 'changed')).toEqual([]);
    expect(names('', 'contrast')).toEqual([]);
    const d = set(draft, { '--color-list-text': '#fefefe' });
    expect(names('', 'changed', d)).toEqual(['--color-list-text']);
    expect(names('', 'contrast', d)).toEqual(
      expect.arrayContaining(['--color-list-text', '--color-list-bg']),
    );
    expect(problemTokens(d.tokens).has('--color-list-text')).toBe(true);
  });
});

describe('used colours', () => {
  it('joins notations and links, most used first, without invisible ones', () => {
    const used = usedColours({
      '--color-bg': '#FFF',
      '--color-surface': 'rgb(255 255 255)',
      '--color-list-bg': 'var(--color-surface)',
      '--color-text': '#000000',
      '--color-splitter': 'rgb(128 128 128 / 10%)',
      '--color-list-row-border': 'transparent',
      '--font-size-list': '14px',
      '--color-unknown': '#123456',
    });
    expect(used.map((u) => [u.value, u.tokens.length])).toEqual([
      ['#ffffff', 3],
      ['#000000', 1],
      ['rgb(128 128 128 / 0.1)', 1],
    ]);
    expect(used[2]).toMatchObject({ hex: '#808080', alpha: 0.1 });
  });
});

describe('links', () => {
  const tokens = {
    '--color-surface': '#fff',
    '--color-list-bg': 'var(--color-surface)',
    '--color-tab-selected-bg': 'var( --color-list-bg )',
    '--color-bg': 'var(--color-text)',
    '--color-text': 'var(--color-bg)',
  };

  it('knows the source and everything that follows, also over two steps', () => {
    expect(linkOf('--color-list-bg', tokens)).toBe('--color-surface');
    expect(linkOf('--color-surface', tokens)).toBeNull();
    expect(followers('--color-surface', tokens)).toEqual([
      '--color-list-bg',
      '--color-tab-selected-bg',
    ]);
    expect(followers('--color-tab-selected-bg', tokens)).toEqual([]);
  });

  it('survives a cycle', () => {
    expect(followers('--color-bg', tokens)).toEqual(['--color-text']);
  });
});

describe('same colour', () => {
  const tokens = {
    '--color-surface': '#FFF',
    '--color-list-bg': 'var(--color-surface)',
    '--color-tab-selected-bg': 'var(--color-list-bg)',
    '--color-bg': 'rgb(255 255 255)',
    '--color-text': '#000',
    '--color-splitter': 'rgb(255 255 255 / 50%)',
    '--font-size-list': '14px',
  };

  it('finds what looks the same, in any notation and through links; not another opacity', () => {
    expect([...sameColour('--color-surface', tokens)].sort()).toEqual([
      '--color-bg',
      '--color-list-bg',
      '--color-tab-selected-bg',
    ]);
    expect(sameColour('--color-text', tokens)).toEqual([]);
    expect(sameColour('--color-icon', tokens)).toEqual([]);
  });

  it('knows who changes along by a link, also through others', () => {
    const list = new Set(['--color-surface']);
    expect(follows('--color-tab-selected-bg', list, tokens)).toBe(true);
    expect(follows('--color-surface', list, tokens)).toBe(false);
    expect(follows('--color-bg', list, tokens)).toBe(false);
  });
});

describe('contrast', () => {
  it('lists the pairs of a colour, calculated on resolved values', () => {
    const pairs = pairsOf('--color-list-text', LIGHT.tokens);
    expect(pairs.some((p) => p.pair.bg === '--color-list-bg' && p.ratio! > 4.5)).toBe(true);
    expect(pairs.every((p) => [p.pair.fg, p.pair.bg].includes('--color-list-text'))).toBe(true);
    expect(pairsOf('--color-icon-video', DARK.tokens).length).toBe(1);
  });
});
