import schema from '../settings/settings-schema.json';
import { forms } from './forms';
import { LANGUAGE_CODES, LANGUAGES, matchLanguage } from './languages';

describe('languages (design 091)', () => {
  it('are the 41 of the list, each with its own name', () => {
    expect(LANGUAGE_CODES).toHaveLength(41);
    expect(LANGUAGES['sr-Latn'].name).toBe('Srpski');
    expect(LANGUAGES.sr.name).toBe('Српски');
    expect(new Set(LANGUAGE_CODES.map((c) => LANGUAGES[c].name)).size).toBe(41);
  });

  it('are the values of the setting, in the same order', () => {
    expect(schema['general.language'].values).toEqual(['system', ...LANGUAGE_CODES]);
  });

  it('are found for the tags of a system', () => {
    const cases: Record<string, string | undefined> = {
      'de-AT': 'de',
      de_DE: 'de',
      'de_DE.UTF-8': 'de',
      'EN-gb': 'en',
      'pt-BR': 'pt',
      no: 'nb',
      'nn-NO': 'nb',
      mo: 'ro',
      sh: 'sr-Latn',
      'sr-RS': 'sr',
      'sr-Cyrl-RS': 'sr',
      'sr-Latn-RS': 'sr-Latn',
      'sr-ME': 'cnr',
      'sr-Latn-ME': 'cnr',
      'sr-Cyrl-ME': 'cnr',
      'bs-Latn-BA': 'bs',
      'ja-JP': undefined,
      '': undefined,
    };
    for (const [tag, lang] of Object.entries(cases)) {
      expect(matchLanguage(tag), tag).toBe(lang);
    }
    expect(matchLanguage(undefined)).toBeUndefined();
  });

  it('have dates in their own script', () => {
    const month = (code: 'sr' | 'sr-Latn' | 'cnr') =>
      new Intl.DateTimeFormat(LANGUAGES[code].locale, { month: 'long' }).format(
        new Date(2026, 11, 28),
      );
    expect(month('sr')).toBe('децембар');
    expect(month('sr-Latn')).toBe('decembar');
    expect(month('cnr')).toBe('decembar');
  });

  it('count in their own way', () => {
    const sl = forms('sl');
    const f = { one: 'datoteka', two: 'datoteki', few: 'datoteke', other: 'datotek' };
    expect([1, 2, 3, 5, 101, 102].map((n) => sl(n, f))).toEqual([
      'datoteka',
      'datoteki',
      'datoteke',
      'datotek',
      'datoteka',
      'datoteki',
    ]);
    // a form that is not given: `other`
    expect(forms('cy')(3, { other: 'ffeil' })).toBe('ffeil');
  });
});
