import type { DIFF_EN } from '../../features/diff/diff-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

export const diff: PartialTranslation<typeof DIFF_EN> = {
  title: (left: string, right: string) => `Спореди: ${left} ↔ ${right}`,
  loading: 'Се споредува …',
  ignoreWhitespace: 'Игнорирај празни места',
  ignoreCase: 'Игнорирај мали/големи букви',
  wholeFile: 'Цела датотека',
  previous: 'Претходна',
  next: 'Следна',
  external: (tool: string) => `Отвори во ${tool}`,
  close: 'Затвори',
  colLine: '#',
  identical: 'Содржините се исти.',
  identicalWith: 'Содржините се исти (со избраните опции).',
  changes: (n: number) => `${n} ${form(n, { one: 'разлика', other: 'разлики' })}`,
  position: (i: number, n: number) => `разлика ${i} од ${n}`,
  skipped: (n: number) => `… ${n} ${form(n, { one: 'еднаков ред', other: 'еднакви редови' })} …`,
  truncated: 'Приказот е скратен – за остатокот користете ја надворешната алатка.',
  side: (size: string, encoding: string | null, eol: string | null) =>
    [size, encoding, eol ? eol.toUpperCase() : null].filter(Boolean).join(' · '),
  binaryIdentical: 'Датотеките се идентични (бајт по бајт).',
  binaryDiffer: (bytes: number, ranges: number) =>
    `${bytes} ${form(bytes, { one: 'бајт се разликува', other: 'бајти се разликуваат' })} во ${ranges} ${form(ranges, { one: 'опсег', other: 'опсези' })}`,
  binarySizes: 'Големините се разликуваат.',
  firstAt: (offset: string) => `Прва разлика на поместување ${offset}`,
  needTwo: 'Означете точно две датотеки или поставете го курсорот на датотека на секоја страна',
  noOtherFile: 'На другата страна нема датотека под курсорот',
  notFiles: 'Може да се споредуваат само датотеки',
  same: 'Тоа е истата датотека',
};
