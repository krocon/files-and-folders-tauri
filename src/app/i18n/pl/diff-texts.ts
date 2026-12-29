import type { PartialTranslation } from '../../core/i18n/i18n';
import type { DIFF_EN } from '../../features/diff/diff-texts';

function pl(n: number, one: string, few: string, many: string): string {
  if (n === 1) return `1 ${one}`;
  const mod10 = Math.abs(n) % 10;
  const mod100 = Math.abs(n) % 100;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return `${n} ${few}`;
  return `${n} ${many}`;
}

function plBytesDiffer(n: number): string {
  if (n === 1) return '1 bajt się różni';
  const mod10 = Math.abs(n) % 10;
  const mod100 = Math.abs(n) % 100;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return `${n} bajty się różnią`;
  return `${n} bajtów się różni`;
}

/** Polskie teksty okna „Porównaj pliki” (design 037). */
export const diff: PartialTranslation<typeof DIFF_EN> = {
  title: (left, right) => `Porównanie: ${left} ↔ ${right}`,
  loading: 'Porównywanie…',
  ignoreWhitespace: 'Ignoruj białe znaki',
  ignoreCase: 'Ignoruj wielkość liter',
  wholeFile: 'Cały plik',
  previous: 'Poprzednia',
  next: 'Następna',
  external: (tool) => `Otwórz w ${tool}`,
  close: 'Zamknij',
  colLine: 'Nr',
  identical: 'Zawartości są identyczne.',
  identicalWith: 'Zawartości są identyczne (przy wybranych opcjach).',
  changes: (n) => pl(n, 'różnica', 'różnice', 'różnic'),
  position: (i, n) => `różnica ${i} z ${n}`,
  skipped: (n) => `… ${pl(n, 'taka sama linia', 'takie same linie', 'takich samych linii')} …`,
  truncated: 'Widok został skrócony – użyj zewnętrznego narzędzia dla reszty.',
  side: (size, encoding, eol) =>
    [size, encoding, eol ? eol.toUpperCase() : null].filter(Boolean).join(' · '),
  binaryIdentical: 'Pliki są identyczne (bajt po bajcie).',
  binaryDiffer: (bytes, ranges) =>
    `${plBytesDiffer(bytes)} w ${ranges === 1 ? '1 zakresie' : `${ranges} zakresach`}`,
  binarySizes: 'Rozmiary się różnią.',
  firstAt: (offset) => `Pierwsza różnica pod przesunięciem ${offset}`,
  needTwo: 'Zaznacz dokładnie dwa pliki lub ustaw kursor na pliku po każdej stronie',
  noOtherFile: 'Po drugiej stronie kursor nie stoi na żadnym pliku',
  notFiles: 'Porównywać można tylko pliki',
  same: 'To ten sam plik',
};
