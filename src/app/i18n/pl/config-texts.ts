import type { PartialTranslation } from '../../core/i18n/i18n';
import type { CONFIG_EN } from '../../features/config/config-texts';

function pl(n: number, one: string, few: string, many: string): string {
  if (n === 1) return `1 ${one}`;
  const mod10 = Math.abs(n) % 10;
  const mod100 = Math.abs(n) % 100;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return `${n} ${few}`;
  return `${n} ${many}`;
}

/** Polskie teksty projektu 022 (przyciski i typy plików). */
export const config: PartialTranslation<typeof CONFIG_EN> = {
  what: { buttons: 'konfiguracja przycisków', fileTypes: 'typy plików' },
  loadFailed: (what, reason) =>
    what === 'buttons'
      ? `Nie udało się wczytać konfiguracji przycisków: ${reason}`
      : `Nie udało się wczytać typów plików: ${reason}`,
  brokenKept: (file, bad) =>
    `Plik ${file} był nieprawidłowy; używane są wartości domyślne. Poprzedni plik zachowano jako ${bad}.`,
  brokenStayed: (file) =>
    `Plik ${file} był nieprawidłowy; używane są wartości domyślne, a zmiany nie będą zapisywane w tej sesji.`,
  unreadable: (file) =>
    `Nie można odczytać pliku ${file}; używane są wartości domyślne, a zmiany nie będą zapisywane w tej sesji.`,
  unknownIds: (ids) => `Plik buttons.json zawiera nieznane akcje; zostały pominięte: ${ids}`,
  saveFailed: (reason) => `Zapisywanie nie powiodło się: ${reason}`,
  fullscreenFailed: (reason) => `Nie udało się przełączyć trybu pełnoekranowego: ${reason}`,
  cancel: 'Anuluj',
  save: 'Zapisz',
  moveUp: 'Przesuń w górę',
  moveDown: 'Przesuń w dół',
  remove: 'Usuń',
  add: 'Dodaj',
  buttonsTitle: 'Konfiguracja przycisków',
  buttonsIntro:
    'Przyciski funkcyjne dolnego paska, jeden zestaw na przytrzymany klawisz modyfikujący. Twoje zmiany są zapisywane w buttons.json.',
  setsLabel: 'Zestawy modyfikatorów',
  setName: (set, platform) =>
    ({
      default: 'Bez modyfikatora',
      shift: 'Z Shift',
      ctrl: 'Z Ctrl',
      alt: platform === 'macos' ? 'Z ⌥ Option' : 'Z Alt',
      cmd: 'Z ⌘ Command',
    })[set],
  changed: 'zmieniono',
  preview: 'Podgląd',
  slots: 'Przyciski w tym zestawie',
  slotsHelp: 'Strzałki wybierają, Alt+strzałka w górę/dół przesuwa, Delete usuwa.',
  noSlots: 'Brak przycisków w tym zestawie.',
  action: 'Akcja',
  actionPlaceholder: 'Wyszukaj akcję…',
  noMatch: 'Nie znaleziono akcji',
  replace: 'Zastąp',
  problemNone: 'Najpierw wybierz akcję.',
  problemFull: (max) => `Co najwyżej ${pl(max, 'przycisk', 'przyciski', 'przycisków')} na zestaw.`,
  problemPresent: 'Ta akcja znajduje się już w tym zestawie.',
  resetSet: 'Przywróć ten zestaw',
  resetAll: 'Przywróć wszystkie zestawy',
  unknownNotice: (ids) => `Nieznane akcje z buttons.json zostały pominięte: ${ids}`,
  typesTitle: 'Typy plików',
  typesIntro:
    'Kategorie rozszerzeń plików: ikona i kolor na liście plików oraz szablony zaznaczania według typu. Dla danego rozszerzenia decyduje pierwsza kategoria. Twoje zmiany są zapisywane w filetypes.json.',
  categories: 'Kategorie',
  categoriesHelp: 'Strzałki wybierają, Alt+strzałka w górę/dół przesuwa.',
  name: 'Nazwa',
  extensions: 'Rozszerzenia',
  extensionsHelp: 'Oddzielone spacjami, przecinkami lub nowymi liniami, np. .cbz .cbr',
  icon: 'Ikona',
  color: 'Kolor',
  noColor: 'Brak (kolor tekstu)',
  newType: 'Nowy typ',
  extensionCount: (n) => pl(n, 'rozszerzenie', 'rozszerzenia', 'rozszerzeń'),
  labelMissing: 'Brakuje nazwy.',
  labelTooLong: (max) => `Nazwa jest za długa (maks. ${pl(max, 'znak', 'znaki', 'znaków')}).`,
  labelTaken: 'Inna kategoria ma już tę nazwę.',
  tooManyExtensions: (max) => `Za dużo rozszerzeń (maks. ${max}).`,
  invalidExtensions: (list) => `To nie jest rozszerzenie: ${list}`,
  fixProblems: 'Najpierw popraw zaznaczone kategorie.',
  resetDefaults: 'Przywróć domyślne',
  everything: 'Wszystko',
  builtInLabels: {
    movies: 'Filmy',
    audio: 'Audio',
    images: 'Obrazy',
    documents: 'Dokumenty',
    archives: 'Archiwa',
    code: 'Kod źródłowy',
    executables: 'Programy',
    fonts: 'Czcionki',
    ebooks: 'E-booki',
    design: 'Pliki graficzne',
    '3d': 'Modele 3D',
  },
  colorNames: {
    folder: 'Folder',
    document: 'Dokument',
    image: 'Obraz',
    video: 'Wideo',
    audio: 'Muzyka',
    archive: 'Archiwum',
    code: 'Kod źródłowy',
    executable: 'Program',
  },
  iconNames: {
    'fa-file-o': 'Plik',
    'fa-file-text-o': 'Plik tekstowy',
    'fa-file-video-o': 'Plik wideo',
    'fa-file-audio-o': 'Plik audio',
    'fa-file-image-o': 'Plik graficzny',
    'fa-file-archive-o': 'Plik archiwum',
    'fa-file-code-o': 'Plik kodu',
    'fa-file-pdf-o': 'Plik PDF',
    'fa-file-word-o': 'Plik Word',
    'fa-file-excel-o': 'Arkusz kalkulacyjny',
    'fa-file-powerpoint-o': 'Prezentacja',
    'fa-cogs': 'Koła zębate',
    'fa-font': 'Czcionka',
    'fa-book': 'Książka',
    'fa-paint-brush': 'Pędzel',
    'fa-cube': 'Sześcian',
    'fa-database': 'Baza danych',
    'fa-music': 'Nuta',
    'fa-film': 'Taśma filmowa',
    'fa-picture-o': 'Obrazek',
    'fa-terminal': 'Terminal',
    'fa-envelope-o': 'Koperta',
    'fa-globe': 'Globus',
    'fa-lock': 'Kłódka',
    'fa-gamepad': 'Pad',
    'fa-camera': 'Aparat',
    'fa-table': 'Tabela',
    'fa-key': 'Klucz',
    'fa-calendar-o': 'Kalendarz',
    'fa-certificate': 'Certyfikat',
  },
};
