import type { PartialTranslation } from '../../core/i18n/i18n';
import type { UPDATE_EN } from '../../features/update/update-texts';

/** Polskie teksty sprawdzania aktualizacji (075). */
export const update: PartialTranslation<typeof UPDATE_EN> = {
  title: 'Sprawdź aktualizacje',
  checking: 'Pobieranie informacji o najnowszej wersji z GitHub…',
  upToDate: (v) => `Masz najnowszą wersję (${v}).`,
  available: (v) => `Dostępna jest wersja ${v}.`,
  yours: (v) => `Twoja wersja to ${v}.`,
  published: (date) => `Opublikowano ${date}.`,
  notes: 'Informacje o wydaniu',
  notesCut: '(skrócone – pełny opis znajduje się na stronie wydania)',
  skipped: 'Pominięto tę wersję.',
  failed: 'Sprawdzanie nie powiodło się.',
  privacy: 'Jedno zapytanie do GitHub, bez danych osobowych.',
  openPage: 'Otwórz stronę wydania',
  skip: 'Pomiń tę wersję',
  unskip: 'Przypomnij ponownie',
  retry: 'Spróbuj ponownie',
  close: 'Zamknij',
  hint: (v) => `Dostępna jest wersja Files and Folders ${v}.`,
  details: 'Szczegóły…',
  dismiss: 'Zamknij',
  aboutCheck: 'Sprawdź aktualizacje',
};
