import type { PartialTranslation } from '../../core/i18n/i18n';
import type { SYNC_EN } from '../../features/sync/sync-texts';

function pl(n: number, one: string, few: string, many: string): string {
  const a = Math.abs(n);
  if (a === 1) return one;
  const m10 = a % 10;
  const m100 = a % 100;
  return m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14) ? few : many;
}

const files = (n: number) => `${n} ${pl(n, 'element', 'elementy', 'elementów')}`;

/** Polskie teksty porównywania i synchronizacji folderów (design 036). */
export const sync: PartialTranslation<typeof SYNC_EN> = {
  title: 'Synchronizuj foldery',
  left: 'Lewy',
  right: 'Prawy',
  swap: 'Zamień strony',
  recursive: 'Podfoldery',
  content: 'Porównuj zawartość',
  ignoreDate: 'Ignoruj datę',
  tolerance: 'Tolerancja (s)',
  ignoreHour: 'Ignoruj różnice o 1 godz.',
  ignoreCase: 'Ignoruj wielkość liter',
  hidden: 'Ukryte pozycje',
  filter: 'Pliki',
  filterPlaceholder: '* (wszystkie)',
  exclude: 'Pomiń',
  direction: 'Kierunek',
  modeBoth: 'W obie strony',
  modeLeftToRight: 'Lewa → prawa',
  modeRightToLeft: 'Prawa → lewa',
  mirror: 'Usuń nadmiarowe pozycje po stronie docelowej',
  compare: 'Porównaj',
  stop: 'Zatrzymaj',
  show: 'Pokaż',
  viewEqual: '= równe',
  viewLeftNewer: '→ nowsze po lewej',
  viewRightNewer: '← nowsze po prawej',
  viewDiffers: '≠ różne',
  viewOnlyLeft: 'tylko po lewej',
  viewOnlyRight: 'tylko po prawej',
  colLeft: 'Lewy',
  colSize: 'Rozmiar',
  colDate: 'Data',
  colAction: 'Akcja',
  colRight: 'Prawy',
  listLabel: 'Wynik porównania',
  running: (rows) => `Porównywanie … ${files(rows)}`,
  result: (rows, diff, shown) =>
    `${files(rows)}, ${diff} ${pl(diff, 'różnica', 'różnice', 'różnic')} · wyświetlono ${shown}`,
  truncated: 'Zbyt wiele pozycji – lista została obcięta.',
  unreadable: (n) =>
    `${n} ${pl(n, 'nieczytelny element', 'nieczytelne elementy', 'nieczytelnych elementów')}`,
  noRows: 'Foldery są identyczne.',
  deletesBlocked: 'nic nie jest usuwane wewnątrz folderów, których nie udało się odczytać',
  notCompared: 'Naciśnij Porównaj, aby porównać oba foldery.',
  allTo: 'Widoczne wiersze:',
  setRight: '→',
  setLeft: '←',
  setNone: 'nic',
  setRightLabel: 'Kopiuj wszystkie widoczne wiersze na prawo',
  setLeftLabel: 'Kopiuj wszystkie widoczne wiersze na lewo',
  setNoneLabel: 'Nic nie rób z widocznymi wierszami',
  keysHelp: '→ / ← kopiuj · Del usuń · Spacja następna akcja · = nic',
  sums: (r, rb, l, lb, dl, dr) =>
    `→ ${files(r)} (${rb}) · ← ${files(l)} (${lb}) · usuń lewa ${dl} · prawa ${dr}`,
  trash: 'Usuń do kosza',
  synchronise: 'Synchronizuj…',
  close: 'Zamknij',
  back: 'Wstecz',
  start: 'Rozpocznij',
  confirmTitle: 'Zsynchronizować teraz?',
  confirmCopyRight: (n, bytes) => `Kopiuj ${files(n)} (${bytes}) na prawo`,
  confirmCopyLeft: (n, bytes) => `Kopiuj ${files(n)} (${bytes}) na lewo`,
  confirmDelete: (n, side, trash) =>
    `Usuń ${files(n)} po ${side === 'left' ? 'lewej' : 'prawej'} stronie ${trash ? '(do kosza)' : 'trwale'}`,
  confirmNothing: 'Nic do zrobienia.',
  confirmDeleted: 'Następujące elementy zostaną usunięte:',
  confirmMore: (n) => `… i jeszcze ${n}`,
  action: {
    copyToRight: 'kopiuj na prawo',
    copyToLeft: 'kopiuj na lewo',
    deleteLeft: 'usuń po lewej',
    deleteRight: 'usuń po prawej',
    none: 'nic',
  },
  status: {
    equal: 'równe',
    leftNewer: 'nowsze po lewej',
    rightNewer: 'nowsze po prawej',
    differs: 'różne',
    onlyLeft: 'tylko po lewej',
    onlyRight: 'tylko po prawej',
    kindMismatch: 'plik kontra folder',
  },
  noFolders: 'Obie strony muszą pokazywać folder',
  notHere: 'Niemożliwe w archiwach, na serwerach ani w kartach wyników',
  quickEqual: 'Foldery są identyczne (najwyższy poziom)',
  quickMarked: (l, r) => `Zaznaczono: ${l} po lewej, ${r} po prawej`,
  synced: (done, failed) =>
    `Zsynchronizowano: ${files(done)}` + (failed > 0 ? `, niepowodzeń: ${failed}` : ''),
  syncFailed: (reason) => `Synchronizacja nie powiodła się: ${reason}`,
  compareFailed: (reason) => `Porównanie nie powiodło się: ${reason}`,
};
