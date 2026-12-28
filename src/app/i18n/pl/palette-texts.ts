import type { PartialTranslation } from '../../core/i18n/i18n';
import type { PALETTE_EN } from '../../features/palette/palette-texts';

const plForm = (n: number, one: string, few: string, many: string): string => {
  const abs = Math.abs(n);
  const mod10 = abs % 10;
  const mod100 = abs % 100;
  if (abs === 1) return one;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
  return many;
};

/** Polskie teksty uniwersalnej palety (design 043). */
export const palette: PartialTranslation<typeof PALETTE_EN> = {
  placeholder: 'Pliki, foldery, akcje… (> tylko akcje, ~/ ścieżka, ext:pdf, in:, size>, modified:)',
  placeholderGo: 'Pliki i foldery… (~/ ścieżka, ext:pdf, in:, size>, modified:)',
  groupActions: 'Akcje',
  groupFolders: 'Foldery',
  groupFiles: 'Pliki',
  groupEntries: 'W tym folderze',
  more: (n) => `jeszcze ${n}…`,
  goTo: (path) => `Przejdź do ${path}`,
  counted: (shown, total) =>
    total > shown ? `${shown} z ${total.toLocaleString('pl-PL')}` : `${shown}`,
  searching: 'Wyszukiwanie…',
  results: (n) => `${n} ${plForm(n, 'wynik', 'wyniki', 'wyników')}`,
  took: (ms) => `${ms} ms`,
  noHits: 'Nic nie znaleziono',
  marked: (n) => `${n} ${plForm(n, 'zaznaczony', 'zaznaczone', 'zaznaczonych')}`,
  hitActions: 'Akcje dla wyniku',
  hitActionsFor: (name) => `Akcje dla ${name}`,
  hitActionsHint: 'Tab lub → pokazuje, co możesz zrobić z tym wynikiem',
  previewTitle: 'Podgląd',
  previewNone: 'Brak podglądu dla tego wpisu',
  previewHint: 'F3: podgląd',
  index: {
    off: 'Indeks wyłączony',
    waiting: 'Indeks wkrótce się uruchomi',
    building: 'Trwa budowanie indeksu – foldery są przeszukiwane bezpośrednio',
    ready: (entries) =>
      `Indeks: ${entries.toLocaleString('pl-PL')} ${plForm(entries, 'wpis', 'wpisy', 'wpisów')}`,
    truncated: 'Indeks jest pełny (limit pamięci) – reszta jest przeszukiwana bezpośrednio',
  },
  sources: {
    index: 'Indeks',
    live: 'Folder',
    system: 'Wyszukiwanie systemowe',
    path: 'Ścieżka',
  },
  noFolder: 'Ten wpis nie znajduje się w folderze, który można wyświetlić',
  oneOnly: 'Tylko dla jednego wyniku',
  resultLabel: (text) => `Paleta: ${text}`,
  similarLabel: (name) => `Podobne do ${name}`,
};
