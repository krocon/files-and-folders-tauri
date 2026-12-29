import type { PartialTranslation } from '../../core/i18n/i18n';
import type { MR_IMPORT_EN } from '../../features/mrimport/mr-import-texts';

const plForm = (n: number, one: string, few: string, many: string): string => {
  const abs = Math.abs(n);
  const mod10 = abs % 10;
  const mod100 = abs % 100;
  if (abs === 1) return one;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
  return many;
};

/** Polskie teksty projektu 026 (import starej konfiguracji). */
export const mrImport: PartialTranslation<typeof MR_IMPORT_EN> = {
  title: 'Importuj z Files and Folders (stara wersja)',
  intro:
    'Przejmuje zmiany ze starej wersji (files-and-folders-mr): skróty klawiszowe, przyciski, typy plików, wzorce wyszukiwania, narzędzia, schematy kolorów oraz dwa ustawienia.',
  folder: 'Folder starej instalacji',
  folderHelp: 'Folder repozytorium, apps/fnf-api/src/assets lub jego podfolder assets.',
  search: 'Szukaj',
  searching: 'Wyszukiwanie…',
  found: (root) => `Znaleziono: ${root}`,
  notFound: (path) => `W ${path} nie znaleziono konfiguracji starej wersji.`,
  areasLegend: 'Co zaimportować',
  areaNames: {
    shortcuts: 'Skróty klawiszowe',
    buttons: 'Przyciski',
    fileTypes: 'Typy plików',
    search: 'Wzorce wyszukiwania',
    tools: 'Narzędzia',
    colors: 'Schematy kolorów',
    setup: 'Ustawienia',
  },
  osNames: { osx: 'macOS', windows: 'Windows', linux: 'Linux' },
  shortcutsOf: (os) => `Skróty klawiszowe (${os})`,
  toImport: (n) => `${n} do zaimportowania`,
  conflicts: (n) => `${n} ${plForm(n, 'konflikt', 'konflikty', 'konfliktów')}`,
  skipped: (n) => `${n} ${plForm(n, 'nieprzeniesiony', 'nieprzeniesione', 'nieprzeniesionych')}`,
  unchanged: (n) => `${n} bez zmian`,
  nothingNew: 'nic nowego',
  notFoundArea: 'nie znaleziono',
  details: 'Szczegóły',
  conflictsHeading: 'Konflikty',
  skippedHeading: 'Nieprzeniesione',
  shortcutConflict: (shortcut, from, to) => `${shortcut}: ${from} → ${to}`,
  replaced: (name) => `${name} – Twój własny wpis zostanie zastąpiony`,
  copied: (name) => `${name} – już istnieje, dodany jako kopia`,
  changedSetting: (name) => `${name} – Twoja własna wartość zostanie zastąpiona`,
  reasons: {
    table_navigation: 'klawisze nawigacji należą teraz do listy plików',
    no_equivalent: 'ta funkcja już nie istnieje',
    unknown_action: 'nieznana akcja',
    never_fired: 'nigdy nie działało w starej wersji',
    meta_key: 'używa klawisza Windows',
    unknown_key: 'nieznany klawisz',
    removed: 'usunięte w starej wersji – pozostaje bez zmian',
    too_many: 'zbyt wiele wpisów',
    old_script: 'używa skryptu ze starej wersji',
    invalid: 'nieprawidłowy wpis',
    not_applicable: 'niepotrzebne – okna dialogowe otwierają się w oknie głównym',
    too_big: 'plik jest za duży',
    broken: 'plik jest nieprawidłowy',
    unreadable: 'nie udało się odczytać pliku',
    invalid_shortcut: 'nieprawidłowy skrót',
    reserved: 'zarezerwowany skrót',
  },
  toolsWarning: 'Narzędzia uruchamiają programy – sprawdź je po imporcie.',
  modeLegend: 'W razie konfliktów',
  merge: 'Scal – wygrywa import',
  replace: 'Zastąp moje własne wpisy w wybranych obszarach',
  modeHelp:
    'Schematy kolorów są zawsze dodawane. Narzędzia: zastąpienie zachowuje ustawienie terminala.',
  backupsNote: 'Obok każdego zmienionego pliku zachowywana jest kopia zapasowa (.bak).',
  importButton: 'Importuj',
  close: 'Zamknij',
  confirmTitle: 'Zaimportować starą konfigurację?',
  confirmConflicts: (n) =>
    `${n} ${plForm(n, 'istniejący wpis ulegnie zmianie', 'istniejące wpisy ulegną zmianie', 'istniejących wpisów ulegnie zmianie')} (zobacz „Szczegóły”). Obok plików zostaną zachowane kopie zapasowe.`,
  confirmReplace:
    'Zastąpienie: Twoje własne wpisy w wybranych obszarach zostaną usunięte. Obok plików zostaną zachowane kopie zapasowe.',
  importing: 'Importowanie…',
  done: (areas) => `Zaimportowano: ${areas}.`,
  doneNothing: 'Nic nie zostało zaimportowane.',
  backups: (n) =>
    `Utworzono ${n} ${plForm(n, 'kopię zapasową', 'kopie zapasowe', 'kopii zapasowych')}.`,
  partFailed: (part, path) => `Nie udało się zapisać: ${part} (${path}).`,
  partSkipped: (part) =>
    `Pominięto ${part}: nie udało się odczytać istniejącego pliku lub pochodzi on z nowszej wersji.`,
  sourceChanged:
    'Narzędzia nie zostały zaimportowane: plik starej wersji zmienił się po podglądzie – wyszukaj ponownie.',
  tooManyTools:
    'Narzędzia nie zostały zaimportowane: byłoby zbyt wiele narzędzi (maksymalnie 200).',
  valueRefused: (key) =>
    `Nie zmieniono ${key}: zaimportowana wartość jest zbyt duża lub nieprawidłowa.`,
  toolShortcut: (tool, shortcut, owner) =>
    `${tool}: ${shortcut} należy do ${owner} – narzędzie nie otrzyma skrótu`,
  colorFailed: (name, reason) => `${name}: ${reason}`,
  failed: (reason) => `Import nie powiódł się: ${reason}`,
};
