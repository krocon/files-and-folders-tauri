import type { PartialTranslation } from '../../core/i18n/i18n';
import type { GF_EN } from '../../features/groupfiles/groupfiles-texts';

function pl(n: number, one: string, few: string, many: string): string {
  const a = Math.abs(n);
  if (a === 1) {
    return one;
  }
  const mod10 = a % 10;
  const mod100 = a % 100;
  return mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14) ? few : many;
}

const entries = (n: number) => `${n} ${pl(n, 'element', 'elementy', 'elementów')}`;
const groupsOf = (n: number) => `${n} ${pl(n, 'grupa', 'grupy', 'grup')}`;

/** Polskie teksty okna dialogowego „Grupuj pliki” (design 015). */
export const groupfiles: PartialTranslation<typeof GF_EN> = {
  title: (n, groups) => `Grupuj pliki – ${entries(n)} → ${groupsOf(groups)}`,
  mode: 'Tryb',
  modes: {
    runningNumber: 'Kolejny numer',
    newFolder: 'Nowy folder (ręcznie)',
    minusSeparator: 'Myślnik jako separator',
    firstWord: 'Pierwsze słowo',
    firstLetter: 'Pierwsza litera',
    firstLetterLower: 'Pierwsza litera mała',
    firstLetterUpper: 'Pierwsza litera wielka',
    twoLetters: 'Dwie litery',
    twoLettersLower: 'Dwie litery małe',
    twoLettersUpper: 'Dwie litery wielkie',
    metadata: 'Według metadanych',
  },
  newFolder: 'Nowy folder',
  minSize: 'Min. rozmiar grupy',
  minSizeNone: 'brak',
  ignoreBrackets: 'Ignoruj [ ] i ( )',
  useSourceDir: 'Folder źródłowy jako główny',
  root: 'Folder główny',
  noOtherPanel: '(druga strona nie pokazuje żadnego folderu)',
  preview: 'Podgląd',
  colNr: 'Nr',
  colName: 'Źródło',
  colGroup: 'Grupa',
  colInfo: 'Info',
  infoOk: 'OK',
  infoNone: 'brak grupy',
  infoSmall: (min) => `grupa mniejsza niż ${min}`,
  summary: (groups, ok, rest) => `${groupsOf(groups)} · ${ok} do zgrupowania · ${rest} bez grupy`,
  cancel: 'Anuluj',
  copy: 'Kopiuj',
  move: 'Przenieś',
  noFolder: 'Ta strona nie pokazuje żadnego folderu',
  nothingSelected: 'W tym folderze nie ma nic do zgrupowania',
  failed: (msg) => `Grupowanie nie powiodło się: ${msg}`,
  withErrors: (n) =>
    `Grupowanie zakończone – błąd dla ${n} ${pl(n, 'elementu', 'elementów', 'elementów')}`,
  done: (n) => `Zgrupowano ${entries(n)}`,
  nameInvalid: 'nieprawidłowa nazwa folderu',
  nameChars: 'zawiera / \\ : * ? " < > | lub znaki sterujące',
  nameEnd: 'kończy się kropką lub spacją',
  nameLong: 'zbyt długa',
  pattern: 'Wzorzec nazwy folderu',
  insert: 'Wstaw…',
  insertLabel: 'Wstaw symbol zastępczy',
  year: 'rok',
  yearMonth: 'rok-miesiąc',
  day: 'dzień',
  patternEmpty: 'Wpisz wzorzec',
  patternNoPlaceholder: 'Wzorzec wymaga symbolu zastępczego, na przykład [=@taken;YM]',
  patternUnknown: (token) => `Nieznany symbol zastępczy: ${token}`,
  progress: (done, total) => `Metadane: odczytano ${done} z ${total}`,
  retry: 'Spróbuj ponownie',
  metaReasons: {
    unreadable: 'nie można odczytać metadanych',
    noValue: 'brak wartości',
    reading: 'odczytywanie…',
    needsTool: 'wymaga ExifTool',
    notRead: 'metadane nieodczytane',
  },
};
