import type { PartialTranslation } from '../../core/i18n/i18n';
import type { MM_EN } from '../../features/multimkdir/multimkdir-texts';

const plForm = (n: number, one: string, few: string, many: string): string => {
  const abs = Math.abs(n);
  const mod10 = abs % 10;
  const mod100 = abs % 100;
  if (abs === 1) return one;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
  return many;
};

const folders = (n: number) => `${n} ${plForm(n, 'folder', 'foldery', 'folderów')}`;

/** Polskie teksty okna „Utwórz wiele folderów” (design 015). */
export const multimkdir: PartialTranslation<typeof MM_EN> = {
  title: (n) => `Utwórz wiele folderów – ${folders(n)}`,
  template: 'Nazwa folderu',
  templateHelp: '[C] licznik · [L] litera (a, b, …) · [P] [Q] [R] foldery nadrzędne',
  start: 'Od',
  end: 'Do',
  step: 'Krok',
  digits: 'Cyfry',
  letterCase: 'Wielkość liter',
  cases: { none: 'bez zmian', upper: 'WIELKIE LITERY', lower: 'małe litery' },
  preview: 'Podgląd',
  colNr: 'Nr',
  colName: 'Nazwa',
  colInfo: 'Info',
  ok: 'OK',
  inFolder: 'W',
  cancel: 'Anuluj',
  create: 'Utwórz',
  noFolder: 'Ten panel nie pokazuje żadnego folderu',
  notCreated: (list) => `Nie utworzono: ${list}`,
  created: (n) => `Utworzono ${folders(n)}`,
  errWhole: 'Początek, koniec, krok i liczba cyfr muszą być liczbami całkowitymi, krok > 0',
  errEnd: 'Koniec jest mniejszy niż początek',
  errMax: (max) => `Maksymalnie ${folders(max)} naraz`,
  errToken: 'Szablon wymaga [C] lub [L] dla więcej niż jednego folderu',
  errEmpty: 'pusta nazwa',
  errTwice: 'powtarza się na liście',
};
