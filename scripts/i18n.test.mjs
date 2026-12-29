import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { dropTexts, toLatin, toLatinFile } from './i18n-lib.mjs';

const dir = (lang) => new URL(`../src/app/i18n/${lang}/`, import.meta.url);

test('Serbian Cyrillic becomes Latin, letter by letter', () => {
  assert.equal(toLatin('Премести у отпад'), 'Premesti u otpad');
  assert.equal(toLatin('ђачић жваће џем'), 'đačić žvaće džem');
  assert.equal(toLatin('Љубљана, Његош, Џеп'), 'Ljubljana, Njegoš, Džep');
  assert.equal(toLatin('ЉУБАВ, КОЊ, Њ'), 'LJUBAV, KONJ, Nj');
  assert.equal(toLatin('српски, русский, українська'), 'srpski, русский, українська');
  assert.equal(toLatin('F5 Копирај `*.txt` – ${n}…'), 'F5 Kopiraj `*.txt` – ${n}…');
});

test('plural rules and dates follow the language', () => {
  assert.match(toLatinFile("export const form = forms('sr');", 'words.ts'), /forms\('sr-Latn'\)/);
  assert.match(toLatinFile("at(localeFor('sr'));", 'x.ts'), /localeFor\('sr-Latn'\)/);
});

test('every language takes plural rules and dates of its own', () => {
  const others = [];
  for (const lang of readdirSync(new URL('../src/app/i18n/', import.meta.url))) {
    if (lang.endsWith('.json')) continue;
    for (const file of readdirSync(dir(lang))) {
      const text = readFileSync(new URL(file, dir(lang)), 'utf8');
      for (const [all, of] of text.matchAll(/\b(?:forms|localeFor)\('([^']+)'\)/g)) {
        if (of !== lang) others.push(`${lang}/${file}: ${all}`);
      }
    }
  }
  assert.deepEqual(others, []);
});

test('an outdated text is dropped, its neighbours stay', () => {
  const source = `const files = (n) => n;
export const ops: Partial<X> = {
  copy: 'Kopi',
  /** Note. */
  'del-all': (n) => files(n),
  sub: { skip: 'Hopp', ask: 'Spør' },
};
export const os = { copy: 'Kopi' };
`;
  const { text, found } = dropTexts(source, ['ops.del-all', 'ops.sub.skip', 'os.gone', 'ops']);
  assert.deepEqual(found, ['ops.del-all', 'ops.sub.skip']);
  assert.equal(
    text,
    `const files = (n) => n;
export const ops: Partial<X> = {
  copy: 'Kopi',
  sub: { ask: 'Spør' },
};
export const os = { copy: 'Kopi' };
`,
  );
});

test('Srpski is up to date (`pnpm i18n:sr-latn`)', () => {
  const ts = (lang) => readdirSync(dir(lang)).filter((f) => f.endsWith('.ts'));
  assert.deepEqual(ts('sr-Latn'), ts('sr'));
  for (const file of ts('sr')) {
    const latin = readFileSync(new URL(file, dir('sr-Latn')), 'utf8');
    // prettier wraps by width, and Latin is wider: lj, nj, dž
    const flat = (s) => s.replace(/[\s(),]/g, '');
    const made = toLatinFile(readFileSync(new URL(file, dir('sr')), 'utf8'), file);
    assert.equal(flat(latin), flat(made), file);
  }
});
