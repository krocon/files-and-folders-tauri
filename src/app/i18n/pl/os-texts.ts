import type { PartialTranslation } from '../../core/i18n/i18n';
import type { OS_EN } from '../../features/osintegration/os-texts';

const plForm = (n: number, one: string, few: string, many: string): string => {
  const abs = Math.abs(n);
  const mod10 = abs % 10;
  const mod100 = abs % 100;
  if (abs === 1) return one;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
  return many;
};

/** Polskie teksty integracji z systemem (design 015). */
export const os: PartialTranslation<typeof OS_EN> = {
  drives: 'Dyski',
  readingDrives: 'Odczytywanie dysków…',
  noDrives: '(nie znaleziono)',
  notReachable: 'niedostępny',
  nothingSelected: 'Nic nie wybrano – zaznacz wpisy lub ustaw kursor na jednym z nich.',
  noFolder: 'Ten panel nie pokazuje żadnego folderu.',
  noEditTool: 'Nie skonfigurowano narzędzia „edit” (tools.json).',
  copied: (n, what, json) =>
    `Skopiowano ${n} ${what === 'names' ? plForm(n, 'nazwę', 'nazwy', 'nazw') : plForm(n, 'ścieżkę', 'ścieżki', 'ścieżek')}${json ? ' jako JSON' : ''}.`,
  pasteNoFiles: 'Schowek nie zawiera żadnych plików – najpierw skopiuj je w menedżerze plików.',
  pasteGone: 'Pliki ze schowka już nie istnieją.',
  pasteSameFolder: 'Pliki ze schowka znajdują się już w tym folderze.',
  pasteMissing: (n) =>
    `${n} ${plForm(n, 'element w schowku nie istnieje i został pominięty', 'elementy w schowku nie istnieją i zostały pominięte', 'elementów w schowku nie istnieje i zostało pominiętych')}.`,
  toolStarted: (label, n) =>
    n === 1 ? `Uruchomiono ${label}.` : `Uruchomiono ${label} ${n} razy.`,
  toolsHeading: 'Narzędzia',
  toolsPalette: 'Otwórz narzędziem',
  configTitle: 'Konfiguracja narzędzi',
  configIntro:
    'Narzędzia są konfigurowane w pliku JSON (program + lista argumentów, symbole zastępcze {file}, {files}, {name}, {stem}, {ext}, {dir}, {targetDir} w każdym argumencie; nic nie przechodzi przez powłokę). Wpisy w starym formacie files-and-folders (cmd, para, $file, $dir) są konwertowane przy wczytywaniu.',
  configFile: 'Plik',
  configNoFile: '(folder konfiguracji aplikacji jest niedostępny)',
  openFile: 'Otwórz tools.json',
  reload: 'Wczytaj ponownie',
  close: 'Zamknij',
  warnings: 'Problemy',
  perFile: (limit) => `jedno uruchomienie na wpis, maks. ${limit}`,
  allFiles: (limit) => `wszystkie wpisy w jednym uruchomieniu, maks. ${limit}`,
  noFiles: 'nie wymaga wpisów',
  reloaded: (n) => `Załadowano ${n} ${plForm(n, 'narzędzie', 'narzędzia', 'narzędzi')}.`,
  freeOf: (free, total) => `${free} wolne z ${total}`,
};
