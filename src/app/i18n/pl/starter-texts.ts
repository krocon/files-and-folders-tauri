import type { PartialTranslation } from '../../core/i18n/i18n';
import type { STARTER_EN } from '../../features/starter/starter-texts';

function pl(n: number, one: string, few: string, many: string): string {
  const a = Math.abs(n);
  if (a === 1) return one;
  const m10 = a % 10;
  const m100 = a % 100;
  return m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14) ? few : many;
}

/** Polskie teksty menu startowego (design 032). */
export const starter: PartialTranslation<typeof STARTER_EN> = {
  category: 'Menu startowe',
  title: 'Edytuj menu startowe',
  intro:
    'Twoje własne menu szybkiego uruchamiania (menu Start, Alt+S): programy i skrypty z parametrami, foldery do szybkiego przejścia oraz podmenu. Nic nie uruchamia się przez powłokę – każde słowo parametru jest osobnym argumentem.',
  entries: 'Wpisy',
  noEntries: 'Brak wpisów – dodaj wpis przyciskami poniżej.',
  listHelp: 'Alt+↑/↓ przenieś, Alt+→/← do / z podmenu powyżej, Delete usuwa.',
  kinds: {
    program: 'Program',
    folder: 'Folder',
    submenu: 'Podmenu',
    separator: 'Separator',
  },
  addFolder: 'Folder',
  addSubmenu: 'Podmenu',
  addSeparator: 'Separator',
  addCurrentFolder: 'Bieżący folder',
  addCursorFile: 'Plik pod kursorem',
  addGroup: 'Dodaj',
  arrangeGroup: 'Rozmieść',
  moveUp: 'W górę',
  moveDown: 'W dół',
  indent: 'Do podmenu',
  outdent: 'Z podmenu',
  remove: 'Usuń',
  details: 'Wpis',
  noSelection: 'Wybierz wpis po lewej lub dodaj nowy.',
  label: 'Tytuł',
  program: 'Polecenie (program lub skrypt)',
  programHelp:
    'Nazwa programu z PATH (code, notepad.exe) lub ścieżka bezwzględna; ~ to Twój folder domowy. W macOS również pakiet .app.',
  params: 'Parametry',
  paramsHelp:
    '%P%N plik pod kursorem (pełna ścieżka) · %N jego nazwa · %O nazwa bez rozszerzenia · %E rozszerzenie · %P / %T folder aktywnego / drugiego panelu · %S wszystkie zaznaczone pozycje · %% znak procentu. Cudzysłowy grupują słowa.',
  workingDir: 'Folder startowy',
  workingDirHelp: 'Puste = folder aktywnego panelu. Dozwolone są %P, %T oraz ~.',
  terminal: 'Uruchom w oknie terminala',
  terminalHelp: 'Pokazuje wyjście; okno pozostaje potem otwarte.',
  folder: 'Folder',
  folderHelp: 'Ścieżka bezwzględna lub ~/… – aktywny panel przejdzie w to miejsce.',
  shortcut: 'Skrót',
  shortcutHelp: 'Opcjonalnie, zapis skrótu np. Alt+Shift+1 lub Mod+Shift+E.',
  shortcutInvalid: 'To nie jest prawidłowy skrót klawiszowy.',
  shortcutTaken: (owner) => `Już używany przez „${owner}”.`,
  separatorInfo: 'Linia oddzielająca wpisy.',
  submenuInfo: 'Wpisy poniżej z większym wcięciem należą do tego podmenu.',
  newProgram: 'Nowy program',
  newFolder: 'Nowy folder',
  newSubmenu: 'Nowe podmenu',
  problems: {
    label: 'Tytuł jest pusty.',
    program: 'Polecenie musi być nazwą programu lub ścieżką bezwzględną, bez symboli zastępczych.',
    folder: 'Folder musi być ścieżką bezwzględną (lub zaczynać się od ~).',
    params_quote: 'Cudzysłów w parametrach nie został zamknięty.',
    params_files: '%S musi być osobnym słowem parametru.',
    working_dir:
      'Folder startowy musi być ścieżką bezwzględną (lub zaczynać się od %P, %T albo ~).',
    too_deep: 'Zbyt wiele zagnieżdżonych podmenu.',
    too_long: 'Zbyt wiele parametrów.',
  },
  problemCount: (n) =>
    `${n} ${pl(n, 'wpis wymaga poprawy', 'wpisy wymagają poprawy', 'wpisów wymaga poprawy')} przed zapisaniem.`,
  file: (path) => `Zapisano w ${path}`,
  cancel: 'Anuluj',
  save: 'Zapisz',
  saveFailed: (reason) => `Zapisywanie nie powiodło się: ${reason}`,
  loadFailed: (reason) => `Nie udało się wczytać menu startowego: ${reason}`,
  invalidEntry: (label, problem) => `${label}: ${problem}`,
  started: (label, n) => (n === 1 ? `Uruchomiono ${label}` : `Uruchomiono ${label} ${n} razy`),
  noFolder: 'Aktywny panel nie pokazuje żadnego folderu.',
  tooMany: (max) => `Maksymalnie ${max} ${pl(max, 'wpis', 'wpisy', 'wpisów')}.`,
};
