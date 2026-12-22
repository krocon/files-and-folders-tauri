import type { Translation } from '../../core/i18n/i18n';
import type { MR_EN } from './multirename-texts';

const plForm = (n: number, one: string, few: string, many: string): string => {
  const abs = Math.abs(n);
  const mod10 = abs % 10;
  const mod100 = abs % 100;
  if (abs === 1) return one;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
  return many;
};

/** Polskie teksty okna wielokrotnej zmiany nazw (design 015). */
export const MR_PL: Translation<typeof MR_EN> = {
  title: (n) => `Wielokrotna zmiana nazw – ${n} ${plForm(n, 'wpis', 'wpisy', 'wpisów')}`,
  pattern: 'Nowa nazwa',
  patternHelp:
    '[N] nazwa · [E] rozszerzenie · [N2-5] fragment (od 0, koniec wyłączny) · [C] licznik · [P] [Q] [R] foldery nadrzędne · [D] data · [T] czas · [[ ]] nawiasy',
  insertToken: (t) => `Wstaw ${t}`,
  unknownTokens: (list) => `Nieznane, pozostawione jako tekst: ${list}`,
  capitalize: 'Wielkość liter',
  capitalizeModes: {
    none: 'bez zmian',
    upper: 'WIELKIE LITERY',
    lower: 'małe litery',
    firstLetter: 'Pierwsza litera wielka',
    words: 'Każde Słowo Wielką Literą',
    chicago: 'Tytuł (styl Chicago)',
  },
  counterStart: 'Licznik od',
  counterStep: 'Krok',
  counterDigits: 'Cyfry',
  protectExtension: 'Chroń rozszerzenie',
  compoundExtensions: 'Podwójne rozszerzenia (.tar.gz)',
  umlauts: 'Zamień umlauty (ä → ae)',
  riskyChars: 'Usuń ryzykowne znaki',
  spaceToUnderscore: 'Spacje → _',
  removeParent: 'Usuń nazwę folderu nadrzędnego',
  replaceEnabled: 'Znajdź i zamień',
  rowEnabled: (i) => `Zamiana ${i + 1} włączona`,
  find: (i) => `Szukaj ${i + 1}`,
  replaceWith: (i) => `Zamień ${i + 1} na`,
  regex: 'Regex',
  onlyIf: 'tylko jeśli',
  condition: (i) => `Warunek ${i + 1} (/regex/ lub tekst)`,
  macros: 'Makra',
  macrosFor: (i) => `Makra dla zamiany ${i + 1}`,
  show: 'Pokaż',
  filterAll: 'wszystkie',
  filterChanged: 'zmienione',
  filterErrors: 'błędy',
  presets: 'Ustawienie wstępne:',
  presetLast: 'Ostatnio używane',
  presetSave: 'Zapisz jako…',
  presetName: 'Nazwa ustawienia',
  presetSaveConfirm: 'Zapisz',
  presetDelete: 'Usuń ustawienie',
  presetReset: 'Resetuj',
  cancel: 'Anuluj',
  rename: 'Zmień nazwę',
  renameCount: (n) => (n > 0 ? `Zmień nazwę (${n})` : 'Zmień nazwę'),
  statusOk: 'OK',
  statusUnchanged: 'bez zmian',
  statusPending: 'sprawdzanie…',
  ruleError: 'Najpierw popraw reguły',
  summary: (ok, unchanged, errors) =>
    `${ok} do zmiany · ${unchanged} bez zmian · ${errors} ${plForm(errors, 'błąd', 'błędy', 'błędów')}`,
  checking: 'sprawdzanie…',
  preview: 'Podgląd',
  colNr: 'Nr',
  colOld: 'Stara nazwa',
  colInfo: 'Info',
  colNew: 'Nowa nazwa',
  noFolder: 'Ten panel nie pokazuje żadnego folderu.',
  nothingSelected: 'Nic nie wybrano – zaznacz wpisy lub ustaw kursor na jednym z nich.',
  done: (n) =>
    n === 1
      ? 'Zmieniono nazwę 1 wpisu – Cofnij znajduje się na liście zadań i w palecie poleceń.'
      : `Zmieniono nazwy ${n} wpisów – Cofnij znajduje się na liście zadań i w palecie poleceń.`,
  failed: (msg) => `Wielokrotna zmiana nazw nie powiodła się: ${msg}`,
  withErrors: (n) =>
    `Wielokrotna zmiana nazw zakończona z ${n} ${plForm(n, 'błędem', 'błędami', 'błędami')} – zobacz Zadania.`,
  undoFailed: (msg) => `Cofnięcie nie powiodło się: ${msg}`,
  planFailed: (msg) => `Nie udało się sprawdzić nazw: ${msg}`,
  rangeBackwards: (body) => `[${body}]: koniec zakresu wypada przed jego początkiem`,
  invalidExpression: (re) => `Nieprawidłowe wyrażenie: ${re}`,
  metaMenu: 'Metadane…',
  metaMenuLabel: 'Wstaw pole metadanych',
  metaPhoto: 'Zdjęcie',
  metaMusic: 'Muzyka',
  metaDocument: 'Dokument',
  metaFromFile: 'Z pierwszego pliku',
  metaTemplates: 'Szablony',
  metaTaken: 'data wykonania',
  metaTrack: 'numer utworu',
  templates: {
    photos: 'Zdjęcia: data wykonania + licznik',
    artistTitle: 'Muzyka: wykonawca - tytuł',
    trackTitle: 'Muzyka: nr - tytuł',
    pdfTitle: 'PDF: tytuł',
  },
  missingLegend: 'Gdy brakuje wartości',
  missingSkip: 'Pomiń plik',
  missingFileDate: 'Użyj daty pliku',
  missingUseText: 'Użyj tego tekstu',
  missingTextLabel: 'Tekst dla brakującej wartości',
  counterBy: 'Licznik według',
  counterByList: 'Kolejność listy',
  counterByTaken: 'Data wykonania',
  metaNeedsTool: 'wymaga ExifTool',
  fileDateUsed: 'użyto daty pliku',
  metaProgress: (done, total) => `Metadane: odczytano ${done} z ${total}`,
  noValue: (list) => `brak wartości: ${list}`,
  macroNames: {
    'Replace characters': 'Zamień znaki',
    'Extract words': 'Wyodrębnij słowa',
    'Reorder words': 'Zmień kolejność słów',
    'Pseudo delimiters ._- → space': 'Pseudoseparatory ._- → spacja',
    'Movies with a year': 'Filmy z rokiem',
    'first last - title → last, first - title': 'imię nazwisko - tytuł → nazwisko, imię - tytuł',
    'title - first last → last, first - title': 'tytuł - imię nazwisko → nazwisko, imię - tytuł',
    'title - last, first → last, first - title': 'tytuł - nazwisko, imię → nazwisko, imię - tytuł',
  },
};
