import type { DIFF_EN } from '../../features/diff/diff-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

export const diff: PartialTranslation<typeof DIFF_EN> = {
  title: (left: string, right: string) => `Сравняване: ${left} ↔ ${right}`,
  loading: 'Сравняване …',
  ignoreWhitespace: 'Без разлика в интервалите',
  ignoreCase: 'Без разлика между главни и малки букви',
  wholeFile: 'Целият файл',
  previous: 'Предишна',
  next: 'Следваща',
  external: (tool: string) => `Отваряне в ${tool}`,
  close: 'Затваряне',
  colLine: '#',
  identical: 'Съдържанието е еднакво.',
  identicalWith: 'Съдържанието е еднакво (с избраните опции).',
  changes: (n: number) => `${n} ${form(n, { one: 'разлика', other: 'разлики' })}`,
  position: (i: number, n: number) => `разлика ${i} от ${n}`,
  skipped: (n: number) => `… ${n} ${form(n, { one: 'еднакъв ред', other: 'еднакви реда' })} …`,
  truncated: 'Изгледът е съкратен – за останалото използвайте външния инструмент.',
  side: (size: string, encoding: string | null, eol: string | null) =>
    [size, encoding, eol ? eol.toUpperCase() : null].filter(Boolean).join(' · '),
  binaryIdentical: 'Файловете са еднакви (байт по байт).',
  binaryDiffer: (bytes: number, ranges: number) =>
    `${bytes} ${form(bytes, { one: 'байт се различава', other: 'байта се различават' })} в ${ranges} ${form(ranges, { one: 'област', other: 'области' })}`,
  binarySizes: 'Размерите се различават.',
  firstAt: (offset: string) => `Първа разлика на отместване ${offset}`,
  needTwo: 'Маркирайте точно два файла или поставете курсора върху файл от всяка страна',
  noOtherFile: 'От другата страна няма файл под курсора',
  notFiles: 'Могат да се сравняват само файлове',
  same: 'Това е същият файл',
};
