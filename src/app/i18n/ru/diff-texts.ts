import type { PartialTranslation } from '../../core/i18n/i18n';
import type { DIFF_EN } from '../../features/diff/diff-texts';

function ru(n: number, one: string, few: string, many: string): string {
  const abs = Math.abs(n);
  const mod10 = abs % 10;
  const mod100 = abs % 100;
  if (mod10 === 1 && mod100 !== 11) return `${n} ${one}`;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return `${n} ${few}`;
  return `${n} ${many}`;
}

/** Русские тексты окна «Сравнить файлы» (design 037). */
export const diff: PartialTranslation<typeof DIFF_EN> = {
  title: (left, right) => `Сравнение: ${left} ↔ ${right}`,
  loading: 'Сравнение…',
  ignoreWhitespace: 'Игнорировать пробелы',
  ignoreCase: 'Игнорировать регистр',
  wholeFile: 'Весь файл',
  previous: 'Предыдущее',
  next: 'Следующее',
  external: (tool) => `Открыть в ${tool}`,
  close: 'Закрыть',
  colLine: '№',
  identical: 'Содержимое совпадает.',
  identicalWith: 'Содержимое совпадает (с выбранными параметрами).',
  changes: (n) => ru(n, 'отличие', 'отличия', 'отличий'),
  position: (i, n) => `отличие ${i} из ${n}`,
  skipped: (n) => `… ${ru(n, 'одинаковая строка', 'одинаковые строки', 'одинаковых строк')} …`,
  truncated: 'Просмотр обрезан – для остального используйте внешний инструмент.',
  side: (size, encoding, eol) =>
    [size, encoding, eol ? eol.toUpperCase() : null].filter(Boolean).join(' · '),
  binaryIdentical: 'Файлы идентичны (побайтово).',
  binaryDiffer: (bytes, ranges) =>
    `${ru(bytes, 'байт отличается', 'байта отличаются', 'байтов отличаются')} в ${
      Math.abs(ranges) % 10 === 1 && Math.abs(ranges) % 100 !== 11
        ? `${ranges} диапазоне`
        : `${ranges} диапазонах`
    }`,
  binarySizes: 'Размеры различаются.',
  firstAt: (offset) => `Первое отличие по смещению ${offset}`,
  needTwo: 'Отметьте ровно два файла или наведите курсор на файл в каждой панели',
  noOtherFile: 'На другой панели под курсором нет файла',
  notFiles: 'Сравнивать можно только файлы',
  same: 'Это один и тот же файл',
};
