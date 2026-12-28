import type { PartialTranslation } from '../../core/i18n/i18n';
import { num, type OPS_EN } from '../../features/ops/ops-texts';

const plForm = (n: number, one: string, few: string, many: string): string => {
  const abs = Math.abs(n);
  const mod10 = abs % 10;
  const mod100 = abs % 100;
  if (abs === 1) return one;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
  return many;
};

/** Polskie teksty operacji na plikach (design 015). */
export const ops: PartialTranslation<typeof OPS_EN> = {
  copy: 'Kopiuj',
  move: 'Przenieś',
  entries: (n) => `${n} ${plForm(n, 'wpis', 'wpisy', 'wpisów')}`,
  counting: 'liczenie…',
  counted: (files, dirs, size) =>
    `${files} ${plForm(files, 'plik', 'pliki', 'plików')}, ${dirs} ${plForm(dirs, 'folder', 'foldery', 'folderów')}, ${size}`,
  unreadable: (n) => ` (${n} ${plForm(n, 'nieczytelny', 'nieczytelne', 'nieczytelnych')})`,
  to: 'Do folderu',
  suggestions: 'Propozycje',
  newName: 'Nazwa w folderze docelowym',
  ifExists: 'Jeśli plik już istnieje',
  conflictDefaults: {
    ask: 'Pytaj',
    overwrite: 'Nadpisz',
    skip: 'Pomiń',
    overwriteIfNewer: 'Nadpisz, jeśli nowszy',
    rename: 'Zachowaj oba (nowa nazwa)',
  },
  background: 'Uruchom w tle (obok innych zadań)',
  sameNames: (names) =>
    `Wpisy z różnych folderów mają tę samą nazwę (${names.slice(0, 5).join(', ')}${names.length > 5 ? ', …' : ''}) – spotkają się w folderze docelowym.`,
  sameNamesOverwrite:
    'Przy opcji „Nadpisz” późniejszy wpis zastąpi wcześniejszy o tej samej nazwie bez pytania.',
  cancel: 'Anuluj',
  ctrlEnter: 'Ctrl/⌘+Enter uruchamia · Esc anuluje',
  targetIsFile: 'Cel jest plikiem – wybierz folder.',
  sameFolder: 'Folder źródłowy i docelowy są takie same – wybierz inny folder lub nową nazwę.',
  sameFolderMulti: 'Folder źródłowy i docelowy są takie same – wybierz inny folder.',
  emptyTarget: 'Podaj folder docelowy.',
  deleteTitle: 'Usuń',
  deletePermanentTitle: 'Usuń trwale',
  deleteTrashMessage: (n) => `Przenieść ${n} ${plForm(n, 'wpis', 'wpisy', 'wpisów')} do Kosza?`,
  deletePermanentMessage: (n, detail = '') =>
    `Usunąć trwale ${n === 1 ? '1 wpis' : `${num(n)} ${plForm(n, 'wpis', 'wpisy', 'wpisów')}`}${detail ? ` (${detail})` : ''}? Tej operacji nie można cofnąć.`,
  filesAndSize: (files, size) =>
    `${num(files)} ${plForm(files, 'plik', 'pliki', 'plików')}, ${size}`,
  sizeUnknown: 'nieznany – nie udało się policzyć',
  noCountInArchive: 'nie jest zliczane wewnątrz archiwów',
  trashHint: (n) =>
    n === 1 ? 'Możesz przywrócić ten wpis z Kosza.' : 'Możesz przywrócić te wpisy z Kosza.',
  moreEntries: (n) => `… i jeszcze ${n}`,
  deleteSize: 'Rozmiar',
  sizeAtLeast: (size) => `co najmniej ${size}`,
  countedSoFar: (n) =>
    `policzono dotąd ${n} ${plForm(n, 'wpis', 'wpisy', 'wpisów')} – liczenie trwa, mimo to można usunąć`,
  filesAndDirs: (files, dirs) =>
    `${num(files)} ${plForm(files, 'plik', 'pliki', 'plików')}, ${num(dirs)} ${plForm(dirs, 'folder', 'foldery', 'folderów')}`,
  toTrash: 'Przenieś do Kosza',
  deletePermanent: 'Usuń trwale',
  dangerTitle: 'Uwaga',
  danger: (d) =>
    d === 'root'
      ? 'katalog główny dysku lub woluminu'
      : d === 'home'
        ? 'Twój folder domowy'
        : 'folder systemowy',
  dangerConfirm: 'Wiem, co robię – uwzględnij te ścieżki',
  mkdirTitle: 'Utwórz folder',
  mkdirLabel: 'Nazwa folderu',
  mkdirHelp: 'a/b/c tworzy zagnieżdżone foldery.',
  mkdirConfirm: 'Utwórz',
  createFileTitle: 'Utwórz plik',
  createFileLabel: 'Nazwa pliku',
  createFileConfirm: 'Utwórz',
  renameTitle: 'Zmień nazwę',
  renameLabel: 'Nowa nazwa',
  renameConfirm: 'Zmień nazwę',
  renameAnyway: 'Zmień mimo to',
  currentName: 'Obecna nazwa',
  emptyName: 'Podaj nazwę.',
  nothingSelected: 'Nic nie wybrano – zaznacz wpisy lub ustaw kursor na jednym z nich.',
  noFolder: 'Ten panel nie pokazuje żadnego folderu.',
  oneEntry: 'Zmiana nazwy wymaga dokładnie jednego wpisu.',
  finishedWithErrors: (title, n) =>
    `${title}: ${n} ${plForm(n, 'błąd', 'błędy', 'błędów')} – szczegóły w Zadaniach.`,
  failed: (title, message) => `${title} nie powiodło się: ${message}`,
  otherPanel: 'Drugi panel',
  thisPanel: 'Ten panel',
  tabGroup: 'Karta',
  favouriteGroup: 'Ulubiony',
  recentGroup: 'Ostatnie',
  link: 'Utwórz dowiązanie',
  linkConfirm: 'Utwórz dowiązanie',
  linkName: 'Nazwa dowiązania',
  relative: 'Dowiązanie względne (pozostaje ważne po wspólnym przeniesieniu źródła i dowiązania)',
  ifLinkExists: 'Jeśli nazwa już istnieje',
  linkExists: {
    fail: 'Zgłoś błąd (nigdy nie zastępuj)',
    keepBoth: 'Zachowaj oba (nowa nazwa)',
  },
  linkFromArchive: 'Nie można tworzyć dowiązań do wpisów w archiwum – najpierw je rozpakuj.',
};
