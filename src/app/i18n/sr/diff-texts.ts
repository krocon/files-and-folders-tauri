import type { DIFF_EN } from '../../features/diff/diff-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

export const diff: PartialTranslation<typeof DIFF_EN> = {
  title: (left: string, right: string) => `Упоређивање: ${left} ↔ ${right}`,
  loading: 'Упоређивање …',
  ignoreWhitespace: 'Занемари размаке',
  ignoreCase: 'Занемари разлику великих и малих слова',
  wholeFile: 'Цела датотека',
  previous: 'Претходна',
  next: 'Следећа',
  external: (tool: string) => `Отвори у: ${tool}`,
  close: 'Затвори',
  colLine: '#',
  identical: 'Садржаји су истоветни.',
  identicalWith: 'Садржаји су истоветни (уз изабране опције).',
  changes: (n: number) => `${n} ${form(n, { one: 'разлика', few: 'разлике', other: 'разлика' })}`,
  position: (i: number, n: number) => `разлика ${i} од ${n}`,
  skipped: (n: number) =>
    `… ${n} ${form(n, { one: 'једнак ред', few: 'једнака реда', other: 'једнаких редова' })} …`,
  truncated: 'Приказ је одсечен – за остатак користите спољну алатку.',
  side: (size: string, encoding: string | null, eol: string | null) =>
    [size, encoding, eol ? eol.toUpperCase() : null].filter(Boolean).join(' · '),
  binaryIdentical: 'Датотеке су истоветне (бајт по бајт).',
  binaryDiffer: (bytes: number, ranges: number) =>
    `${bytes} ${form(bytes, {
      one: 'бајт се разликује',
      few: 'бајта се разликују',
      other: 'бајтова се разликује',
    })} у ${ranges} ${form(ranges, { one: 'опсегу', few: 'опсега', other: 'опсега' })}`,
  binarySizes: 'Величине се разликују.',
  firstAt: (offset: string) => `Прва разлика је на позицији ${offset}`,
  needTwo: 'Означите тачно две датотеке или на свакој страни поставите курсор на датотеку',
  noOtherFile: 'На другој страни под курсором нема датотеке',
  notFiles: 'Могу да се упореде само датотеке',
  same: 'То је иста датотека',
};
