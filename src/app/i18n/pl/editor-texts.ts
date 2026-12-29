import type { PartialTranslation } from '../../core/i18n/i18n';
import type { EDITOR_EN } from '../../features/editor/editor-texts';

/** Polskie teksty wbudowanego edytora (design 090). */
export const editor: PartialTranslation<typeof EDITOR_EN> = {
  text: 'Tekst pliku',
  opening: 'Otwieranie edytora…',
  retry: 'Spróbuj ponownie',
  save: 'Zapisz',
  saving: 'Zapisywanie…',
  readOnly: 'Tylko do odczytu',
  lossy: (encoding) =>
    `Niektóre bajty tego pliku nic nie znaczą w kodowaniu ${encoding}. Zapis by je utracił, dlatego plik jest tylko do odczytu – wybierz kodowanie, w którym został zapisany.`,
  changed: 'Inny program zmienił ten plik.',
  gone: 'Ten plik już nie istnieje.',
  reload: 'Wczytaj ponownie',
  keepMine: 'Zachowaj mój tekst',
  dismiss: 'Ukryj komunikat',
  saveAsUtf8: 'Zapisz jako UTF-8',
  position: (line, column) => `W ${line}, K ${column}`,
  selected: (chars) => `Zaznaczono: ${chars}`,
  encoding: (name) => `Kodowanie: ${name}`,
  readAs: 'Odczytaj ponownie jako',
  saveAs: 'Zapisz jako',
  lineEnding: 'Końce wierszy',
  mixed: (kind) => `${kind} (mieszane)`,
  wrap: 'Zawijaj wiersze',
  closeTitle: 'Zapisać zmiany?',
  closeMessage: (name) => `Plik „${name}” ma niezapisane zmiany.`,
  dontSave: 'Nie zapisuj',
  keepEditing: 'Edytuj dalej',
  conflictTitle: 'Plik się zmienił',
  conflictMessage: (name) =>
    `Inny program zmienił lub usunął plik „${name}” po jego otwarciu. Nadpisanie zastąpi jego wersję Twoją; ponowne wczytanie odrzuci Twoje zmiany.`,
  overwrite: 'Nadpisz',
  reloadTitle: 'Odrzucić zmiany?',
  reloadMessage: (name) => `Ponowne odczytanie pliku „${name}” odrzuci niezapisane zmiany.`,
};
