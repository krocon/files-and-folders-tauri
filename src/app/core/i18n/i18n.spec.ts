import { computed } from '@angular/core';
import { afterEach, describe, expect, it } from 'vitest';
import {
  language,
  localeFor,
  phrasebook,
  plural,
  setLanguage,
  systemLanguage,
  translatable,
  useLanguage,
} from './i18n';
import { fakeLanguage } from '../../../testing/fake-language';
import { Language, LanguagePack } from './languages';

const pack = (lang: Language, texts: LanguagePack) =>
  fakeLanguage(lang, async () => ({ default: texts }));

describe('i18n', () => {
  afterEach(() => setLanguage('en'));

  it('loads a language once and follows the language signal, functions included', async () => {
    const t = translatable('test.a', {
      hi: 'Hello',
      n: (k: number) => `${k} files`,
      sub: { x: 'X' },
    });
    const c = computed(() => t.hi);
    expect(c()).toBe('Hello');
    const load = pack('it', {
      'test.a': { hi: 'Ciao', n: (k: number) => `${k} file`, sub: { x: 'X-it' } },
    });
    pack('nl', { 'test.a': { hi: 'Hallo' } });
    await useLanguage('it');
    expect(language()).toBe('it');
    expect(document.documentElement.lang).toBe('it');
    expect(c()).toBe('Ciao');
    expect(t.n(3)).toBe('3 file');
    expect(t.sub.x).toBe('X-it');
    await useLanguage('nl');
    expect(c()).toBe('Hallo');
    // loaded already: at once
    void useLanguage('it');
    expect(c()).toBe('Ciao');
    expect(load).toHaveBeenCalledOnce();
  });

  it('shows English for what a translation lacks, also inside of objects', async () => {
    const t = translatable('test.b', {
      a: 'A',
      b: 'B',
      sub: { x: 'X', y: 'Y', deep: { z: 'Z' } },
      list: ['1', '2'],
      f: (n: number) => `${n} files`,
    });
    const other = translatable('test.b2', { q: 'Q' });
    pack('sv', { 'test.b': { a: 'Ä', sub: { y: 'Ÿ' }, list: ['ett'] } });
    await useLanguage('sv');
    expect([t.a, t.b, t.sub.x, t.sub.y, t.sub.deep.z]).toEqual(['Ä', 'B', 'X', 'Ÿ', 'Z']);
    expect(t.list).toEqual(['ett']);
    expect(t.f(2)).toBe('2 files');
    expect(other.q).toBe('Q');
  });

  it('a text named like something every object has is no translation', async () => {
    const t = translatable('test.d', { valueOf: (x: string) => `${x}: value`, a: 'A' });
    pack('nb', { 'test.d': { a: 'Å' } });
    await useLanguage('nb');
    expect(t.valueOf('x')).toBe('x: value');
    expect(phrasebook('test.d')('constructor')).toBe('constructor');
  });

  it('phrase books translate by the English text', async () => {
    const tr = phrasebook('test.c');
    pack('da', { 'test.c': { Red: 'Rød' } });
    expect(tr('Red')).toBe('Red');
    await useLanguage('da');
    expect(tr('Red')).toBe('Rød');
    expect(tr('Blue')).toBe('Blue');
  });

  it('switched twice quickly: the last choice wins, whatever arrives first', async () => {
    let arrive: (p: { default: LanguagePack }) => void = () => undefined;
    fakeLanguage('hu', () => new Promise((r) => (arrive = r)));
    pack('fi', {});
    const slow = useLanguage('hu');
    await useLanguage('fi');
    arrive({ default: {} });
    await slow;
    expect(language()).toBe('fi');
  });

  it('a language that cannot be loaded changes nothing, and can be tried again', async () => {
    const load = fakeLanguage('tr', () => Promise.reject(new Error('gone')));
    await expect(useLanguage('tr')).rejects.toThrow('gone');
    expect(language()).toBe('en');
    expect(() => setLanguage('tr')).toThrow(/not loaded/);
    load.mockResolvedValue({ default: {} });
    await useLanguage('tr');
    expect(language()).toBe('tr');
  });

  it('system language and locale', () => {
    expect(systemLanguage(['de-AT', 'en'])).toBe('de');
    expect(systemLanguage(['en-GB'])).toBe('en');
    expect(systemLanguage(['es-MX'])).toBe('es');
    expect(systemLanguage(['nn-NO'])).toBe('nb');
    expect(systemLanguage(['ja-JP', 'pl-PL'])).toBe('pl');
    expect(systemLanguage(['ja-JP'])).toBe('en');
    expect(systemLanguage([])).toBe('en');
    expect(localeFor('de', ['de-AT'])).toBe('de-AT');
    expect(localeFor('en', ['de-DE'])).toBe('en-DE');
    expect(localeFor('de', ['en-US'])).toBe('de-US');
    expect(localeFor('fr', ['fr-CA'])).toBe('fr-CA');
    expect(localeFor('pl', [])).toBe('pl-PL');
  });

  it('never takes a locale with the wrong script', () => {
    expect(localeFor('sr', ['sr-Latn-RS'])).toBe('sr-RS');
    expect(localeFor('sr-Latn', ['sr-RS'])).toBe('sr-Latn-RS');
    expect(localeFor('sr-Latn', ['de-DE'])).toBe('sr-Latn-DE');
    expect(localeFor('cnr', ['de-DE'])).toBe('sr-Latn-ME');
    expect(localeFor('cnr', ['sr-ME'])).toBe('sr-ME');
  });

  it('plural rules', async () => {
    expect(plural(1)).toBe('one');
    expect(plural(2)).toBe('other');
    await useLanguage('pl');
    expect([1, 2, 5].map(plural)).toEqual(['one', 'few', 'many']);
    await useLanguage('ru');
    expect([1, 3, 5].map(plural)).toEqual(['one', 'few', 'many']);
  });
});
