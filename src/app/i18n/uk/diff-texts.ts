import type { DIFF_EN } from '../../features/diff/diff-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted } from './words';

/** Texts of "Compare files" (design 037). */
export const diff: PartialTranslation<typeof DIFF_EN> = {
  title: (left: string, right: string) => `Порівняння: ${left} ↔ ${right}`,
  loading: 'Порівняння …',
  ignoreWhitespace: 'Не зважати на пробіли',
  ignoreCase: 'Не зважати на регістр',
  wholeFile: 'Весь файл',
  previous: 'Попередня',
  next: 'Наступна',
  external: (tool: string) => `Відкрити в ${tool}`,
  close: 'Закрити',
  colLine: '#',
  identical: 'Вміст однаковий.',
  identicalWith: 'Вміст однаковий (з вибраними параметрами).',
  changes: (n: number) => counted('відмінність', 'відмінності', 'відмінностей')(n),
  position: (i: number, n: number) => `відмінність ${i} з ${n}`,
  skipped: (n: number) =>
    `… ${counted('однаковий рядок', 'однакові рядки', 'однакових рядків')(n)} …`,
  truncated: 'Показано не все – решту дивіться у зовнішньому інструменті.',
  side: (size: string, encoding: string | null, eol: string | null) =>
    [size, encoding, eol ? eol.toUpperCase() : null].filter(Boolean).join(' · '),
  binaryIdentical: 'Файли однакові (побайтово).',
  binaryDiffer: (bytes: number, ranges: number) =>
    `${counted('байт відрізняється', 'байти відрізняються', 'байтів відрізняється')(bytes)} у ${counted('діапазоні', 'діапазонах', 'діапазонах')(ranges)}`,
  binarySizes: 'Розміри відрізняються.',
  firstAt: (offset: string) => `Перша відмінність зі зміщенням ${offset}`,
  needTwo: 'Позначте рівно два файли або поставте курсор на файл на кожній панелі',
  noOtherFile: 'На іншій панелі під курсором немає файлу',
  notFiles: 'Порівнювати можна лише файли',
  same: 'Це той самий файл',
};
