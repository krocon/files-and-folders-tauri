import type { PartialTranslation } from '../../core/i18n/i18n';
import { formatCount } from '../../shared/format';
import { DUP_TEXTS, type DUP_EN } from '../../features/duplicates/duplicates-texts';

function pl(n: number, one: string, few: string, many: string): string {
  const a = Math.abs(n);
  if (a === 1) {
    return one;
  }
  const mod10 = a % 10;
  const mod100 = a % 100;
  return mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14) ? few : many;
}

const counted = (n: number, one: string, few: string, many: string) =>
  `${formatCount(n)} ${pl(n, one, few, many)}`;
const raw = (n: number, one: string, few: string, many: string) => `${n} ${pl(n, one, few, many)}`;

/** Polskie teksty wyszukiwania duplikatów (design 016 E6, 015, 042). */
export const duplicates: PartialTranslation<typeof DUP_EN> = {
  title: 'Znajdź duplikaty',
  searchIn: 'Szukaj w',
  markedFolders: (n) => raw(n, 'zaznaczony folder', 'zaznaczone foldery', 'zaznaczonych folderów'),
  folders: (n) => raw(n, 'folder', 'foldery', 'folderów'),
  compare: 'Równe oznacza',
  compareContent: 'tę samą zawartość (rozmiar, potem SHA-256)',
  compareSize: 'tylko ten sam rozmiar (szybkie, orientacyjne)',
  sameName: 'i tę samą nazwę',
  minSize: 'Ignoruj pliki mniejsze niż',
  hidden: 'Ukryte elementy',
  excludes: 'Wyklucz',
  maxFiles: 'Maks. plików do porównania',
  find: 'Szukaj',
  cancel: 'Anuluj',
  invalidNumber: 'Wpisz liczbę.',
  tooLarge: (max) => `Co najwyżej ${formatCount(max)}.`,
  noFolder: 'Brak folderu do przeszukania.',
  header: 'Duplikaty',
  summary: (groups, files, redundant) =>
    `${counted(groups, 'grupa', 'grupy', 'grup')}, ${counted(files, 'plik', 'pliki', 'plików')}, ${redundant} nadmiarowych`,
  scanning: (files) => `skanowanie… ${counted(files, 'plik', 'pliki', 'plików')}`,
  hashing: (done, total) => `porównywanie zawartości… ${done} z ${total}`,
  keep: 'Zachowaj:',
  keepNewest: 'najnowszy',
  keepOldest: 'najstarszy',
  keepFirst: 'pierwszy',
  keepTitle:
    'Zaznacza wszystkie pliki z każdej grupy oprócz jednego – usuń zaznaczone klawiszem F8 (kosz)',
  groupColumn: 'Grupa',
  sizeOnlyHeader: 'tylko ten sam rozmiar – zawartość nieporównana, brak pomocników zachowania',
  sizeOnlyDelete:
    'Te pliki mają tylko ten sam rozmiar – ich zawartość nie była porównywana, mogą się różnić.',
  wholeGroups: (n) =>
    n === 1
      ? 'Zaznaczono każdy plik z 1 grupy duplikatów – nie zostałaby żadna jej kopia.'
      : `Zaznaczono każdy plik z ${raw(n, 'grupy', 'grup', 'grup')} duplikatów – nie zostałaby żadna ich kopia.`,
  mode: 'Szukaj',
  modeExact: 'dokładnych duplikatów (ta sama zawartość)',
  modeImages: 'podobnych obrazów',
  modeComics: 'podobnych komiksów (.cbz, .cbr, .cb7)',
  names: 'Wzorce nazw plików',
  namesHint: 'np. *.jpg;*.png – puste = wszystkie',
  paranoid: 'porównuj dodatkowo bajt po bajcie (wolniej)',
  similarity: 'Podobieństwo',
  strict: 'ścisłe',
  loose: 'luźne',
  thresholdValue: (n) => `${n} z 64 bitów może się różnić`,
  formats: 'JPEG, PNG, GIF, WebP, BMP, TIFF – formaty HEIC i AVIF nie są obsługiwane',
  ruleSet: 'Następnie zaznacz według',
  ruleSetHint: 'tylko zaznacza – nic nie zostanie usunięte bez potwierdzenia',
  noRules: 'bez reguł (nic nie zaznaczaj)',
  builtIn: {
    copyNamesThenOldest: 'Usuń nazwy kopii, w przeciwnym razie zachowaj najstarszy',
    oldest: 'Zachowaj najstarszy',
    newest: 'Zachowaj najnowszy',
    shortestPath: 'Zachowaj najkrótszą ścieżkę',
    resolution: 'Zachowaj najwyższą rozdzielczość, potem największy plik',
  },
  modeLabel: (mode) =>
    mode === 'similarImages'
      ? 'podobne obrazy'
      : mode === 'comics'
        ? 'podobne komiksy'
        : 'dokładne',
  toDelete: (files, bytes) =>
    files === 0
      ? 'nic nie zaznaczono'
      : `usuń ${counted(files, 'plik', 'pliki', 'plików')}, zwolni się ${bytes}`,
  undecided: (n) =>
    counted(n, 'grupa nierozstrzygnięta', 'grupy nierozstrzygnięte', 'grup nierozstrzygniętych'),
  withoutKeep: (n) => `${counted(n, 'grupa', 'grupy', 'grup')} bez pliku do zachowania`,
  imaging: (done, total) => `odczyt obrazów… ${formatCount(done)} z ${formatCount(total)}`,
  unsupported: (n) => `${formatCount(n)} HEIC/AVIF pominięto`,
  apply: 'Zastosuj',
  applyTitle: 'Zaznacz kopie według wybranych reguł (zastępuje zaznaczenia)',
  rulesButton: 'Reguły…',
  deleteButton: 'Usuń…',
  deleteTitle: 'Usuń zaznaczone kopie – najpierw potwierdzisz (F8)',
  ruleSetLabel: 'Zestaw reguł',
  replaceManual: 'Zastosować reguły i zastąpić własne zaznaczenia?',
  decisionColumn: 'Decyzja',
  decision: {
    keep: 'zachowaj',
    delete: 'usuń',
    same: 'ten sam plik',
    spare: 'dowiązanie twarde',
    undecided: 'nierozstrzygnięte',
  },
  decisionTitle: {
    same: 'Inna nazwa (dowiązanie twarde) pliku z tej grupy – ten sam plik, nigdy nie jest usuwany',
    spare: 'Ten plik ma inne nazwy (dowiązania twarde) – jego usunięcie nie zwolni miejsca',
    undecided: 'Żadna reguła nie rozróżniła tych plików – nic nie jest zaznaczone',
  },
  reasonManual: 'ręcznie',
  reasonLinks: 'ma dowiązania twarde',
  sameFileNoMark:
    'Ten sam plik co inny w grupie (dowiązanie twarde) – usunięcie go nie zwolni miejsca.',
  resolutionColumn: 'Piksele',
  pages: (n) => counted(n, 'strona', 'strony', 'stron'),
  distance: (n) => (n === 0 ? 'identyczny wygląd' : `różni się ${raw(n, 'bit', 'bity', 'bitów')}`),
  groupOf: (g, n) => `Grupa ${formatCount(g)} z ${formatCount(n)}`,
  groupRegion: 'Pliki grupy duplikatów pod kursorem',
  keepThis: 'Zachowaj ten (Enter)',
  noGroup: 'Ustaw kursor na duplikacie, aby zobaczyć tutaj jego grupę.',
  rule: {
    oldest: 'najstarszy plik (zmodyfikowany)',
    newest: 'najnowszy plik (zmodyfikowany)',
    shortestName: 'najkrótsza nazwa',
    longestName: 'najdłuższa nazwa',
    shortestPath: 'najkrótsza ścieżka',
    longestPath: 'najdłuższa ścieżka',
    pathPattern: 'ścieżka pasuje do wzorca',
    inFolder: 'leży w folderze',
    noCopySuffix: 'nazwa bez „kopia” (kopia, Kopie, copy, (1) …)',
    largerResolution: 'wyższa rozdzielczość',
    largerFile: 'większy plik',
    firstFound: 'znaleziony jako pierwszy',
  },
  ruleShort: {
    oldest: 'najstarszy',
    newest: 'najnowszy',
    shortestName: 'najkrótsza nazwa',
    longestName: 'najdłuższa nazwa',
    shortestPath: 'najkrótsza ścieżka',
    longestPath: 'najdłuższa ścieżka',
    pathPattern: 'wzorzec',
    inFolder: 'folder',
    noCopySuffix: 'bez nazwy kopii',
    largerResolution: 'rozdzielczość',
    largerFile: 'większy plik',
    firstFound: 'pierwszy znaleziony',
  },
  preferKeep: 'zachowaj te',
  preferDelete: 'usuń te',
  glob: 'Glob',
  regex: 'Wyrażenie regularne',
  caseSensitive: 'Uwzględniaj wielkość liter',
  pattern: 'Wzorzec',
  folder: 'Folder',
  folderFromOther: 'Folder po drugiej stronie',
  ruleErrors: {
    emptyPattern: 'Reguła {n}: wpisz wzorzec.',
    badRegex: 'Reguła {n}: wyrażenie regularne jest nieprawidłowe.',
    noFolder: 'Reguła {n}: wybierz folder.',
  },
  ruleError: (reason, n) =>
    (DUP_TEXTS.ruleErrors[reason] ?? 'Reguła {n} jest nieprawidłowa.').replace('{n}', String(n)),
  rulesTitle: 'Który plik zostaje?',
  rulesIntro:
    'Reguły działają po kolei; pierwsza, która odróżnia pliki w grupie, decyduje, a kolejne rozstrzygają remisy. Jeśli żadna nie rozstrzygnie, grupa pozostaje niezaznaczona.',
  addRule: 'Dodaj regułę',
  removeRule: 'Usuń',
  moveUp: 'W górę',
  moveDown: 'W dół',
  rulesPreview: (decided, undecided) =>
    `${counted(decided, 'grupa rozstrzygnięta', 'grupy rozstrzygnięte', 'grup rozstrzygniętych')}, ${counted(undecided, 'nierozstrzygnięta', 'nierozstrzygnięte', 'nierozstrzygniętych')}`,
  presetName: 'Zapisz jako',
  save: 'Zapisz',
  deletePreset: 'Usuń zestaw',
  applyAndClose: 'Zastosuj',
  close: 'Zamknij',
  rulesList: 'Reguły',
  dedupeTitle: 'Usuń duplikaty',
  dedupeSummary: (files, groups, bytes) =>
    `${counted(files, 'kopia', 'kopie', 'kopii')} z ${counted(groups, 'grupy', 'grup', 'grup')} · zwolni się ${bytes}`,
  dedupeSkipped: (undecided, withoutKeep) =>
    [
      undecided > 0 ? DUP_TEXTS.undecided(undecided) : '',
      withoutKeep > 0
        ? `${DUP_TEXTS.withoutKeep(withoutKeep)} – nic z nich nie zostanie usunięte`
        : '',
    ]
      .filter((s) => s !== '')
      .join(' · '),
  action: 'Co zrobić z kopiami',
  actionTrash: 'Do kosza',
  actionPermanent: 'Usuń trwale',
  actionMove: 'Przenieś do folderu',
  moveTarget: (path) => `Do: ${path}`,
  noMoveTarget: 'Po drugiej stronie nie wyświetlono żadnego folderu.',
  verifyContent:
    'Tuż przed usunięciem każda kopia jest porównywana bajt po bajcie z plikiem, który zostaje.',
  verifyUnchanged:
    'Tuż przed usunięciem sprawdzane jest, czy pliki nie zmieniły się od czasu skanowania. Podobne pliki nie są identyczne – obejrzyj obrazy.',
  groupsTitle: 'Grupy',
  groupPage: (from, to, n) => `${from}–${to} z ${n}`,
  previous: 'Poprzednia',
  next: 'Następna',
  stays: 'zostaje',
  goes: 'do usunięcia',
  confirm: (n) => `Usuń ${counted(n, 'kopię', 'kopie', 'kopii')}`,
  confirmMove: (n) => `Przenieś ${counted(n, 'kopię', 'kopie', 'kopii')}`,
  confirmPermanent: 'Na pewno usunąć trwale?',
  nothingMarked: 'Nie zaznaczono żadnych kopii – najpierw zastosuj reguły lub zaznacz kopie.',
  dedupeFinished: (title, n) =>
    `${title}: ${counted(n, 'plik pozostał nietknięty', 'pliki pozostały nietknięte', 'plików pozostało nietkniętych')} – zobacz Zadania.`,
};
