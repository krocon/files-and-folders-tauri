import type { PartialTranslation } from '../../core/i18n/i18n';
import type { CancelKind, JOB_EN } from '../../features/jobs/job-format';

const CANCEL_PL: Readonly<Record<CancelKind, string>> = {
  copy: 'kopiowanie',
  move: 'przenoszenie',
  delete: 'usuwanie',
  extract: 'rozpakowywanie',
  pack: 'pakowanie',
};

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
  `${n} ${pl(n, one, few, many)}`;
const entries = (n: number) => counted(n, 'element', 'elementy', 'elementów');

/** Polskie teksty interfejsu zadań (design 015). */
export const jobs: PartialTranslation<typeof JOB_EN> = {
  tasks: 'Zadania',
  jobsTitle: 'Zadania',
  noJobs: 'Brak zadań.',
  pause: 'Wstrzymaj',
  resume: 'Wznów',
  cancel: 'Anuluj',
  answer: 'Odpowiedz…',
  clearFinished: 'Usuń zakończone',
  details: 'Szczegóły',
  colStatus: 'Status',
  colProgress: 'Postęp',
  colBar: 'Gotowe',
  colAction: 'Zadanie',
  colButtons: 'Akcje',
  detailsOf: (title) => `Szczegóły: ${title}`,
  selectHint: 'Kliknij zadanie, aby zobaczyć jego szczegóły.',
  close: 'Zamknij',
  errors: (n) => counted(n, 'błąd', 'błędy', 'błędów'),
  moreErrors: (n) => `… i jeszcze ${n}`,
  copyError: 'Kliknij, aby skopiować błąd',
  errorCopied: 'Błąd skopiowany do schowka',
  conflictTitle: 'Plik już istnieje',
  conflictIntro: 'Folder docelowy zawiera już plik o tej nazwie.',
  readOnlyTitle: 'Chroniony przed zapisem',
  readOnlyIntro: 'Ten element jest chroniony przed zapisem. Usunąć mimo to?',
  entry: 'Element',
  source: 'Nowy',
  target: 'Istniejący',
  overwrite: 'Nadpisz',
  skip: 'Pomiń',
  rename: 'Zmień nazwę',
  newer: 'Nadpisz, jeśli nowszy',
  cancelJob: 'Anuluj kopiowanie',
  applyToAll: 'Zastosuj do wszystkich kolejnych konfliktów',
  newName: 'Nowa nazwa',
  later: 'Później',
  diskFullHint: 'Zwolnij trochę miejsca, a następnie wybierz Wznów – lub anuluj.',
  copyTitle: 'Kopiuj',
  copyMessage: (n) => `Kopiuj ${entries(n)} do`,
  copyConfirm: 'Kopiuj',
  nothingToCopy: 'Nie ma nic do skopiowania – zaznacz elementy lub ustaw kursor na jednym.',
  noTarget: 'Drugi panel nie pokazuje żadnego folderu.',
  quitTitle: 'Trwają zadania',
  quitMessage: (n) =>
    n === 1
      ? '1 zadanie nadal trwa. Anulować je i zamknąć program?'
      : `${counted(n, 'zadanie nadal trwa', 'zadania nadal trwają', 'zadań nadal trwa')}. Anulować je i zamknąć program?`,
  quitConfirm: 'Anuluj zadania i zamknij',
  startNow: 'Uruchom teraz',
  startNowTitle: 'Uruchomić teraz?',
  startNowMessage: (n) =>
    n === 1
      ? 'To zadanie działa na tych samych plikach lub folderach co inne nieukończone zadanie:'
      : `To zadanie działa na tych samych plikach lub folderach co ${counted(n, 'inne nieukończone zadanie', 'inne nieukończone zadania', 'innych nieukończonych zadań')}:`,
  startNowDetail:
    'Jednoczesne uruchomienie obu zadań może powodować konflikty – na przykład plik może zostać przeniesiony w trakcie kopiowania.',
  startNowConfirm: 'Uruchom mimo to',
  undo: 'Cofnij',
  undoLabel: (title) => `Cofnij: ${title}`,
  retry: 'Ponów',
  retryLabel: (title) => `Ponów: ${title}`,
  retryFailed: 'Ponów nieudane',
  retryFailedLabel: (title) => `Ponów nieudane elementy: ${title}`,
  retryRefused: (reason) => `Nie udało się ponowić zadania: ${reason}`,
  of: (done, total) => `${done} z ${total}`,
  conflictHint: 'Alt+litera wybiera · Esc:',
  conflictKeys: {
    overwrite: ['', 'N', 'adpisz'],
    skip: ['', 'P', 'omiń'],
    rename: ['', 'Z', 'mień nazwę…'],
    newer: ['Nadpisz, jeśli no', 'w', 'szy'],
    deleteAnyway: ['', 'U', 'suń mimo to'],
    cancel: (kind) => ['', 'A', `nuluj ${CANCEL_PL[kind]}`],
  },
  summary: (done, skipped, failed) => `${done} ukończono · ${skipped} pominięto · ${failed} błędów`,
  left: (time) => `pozostało ${time}`,
  urlOf: (n, total) => `URL ${n} z ${total}`,
  processing: 'przetwarzanie (ffmpeg)',
  doneCount: (done) => `${done} ukończono`,
  skippedFailed: (skipped, failed) => `${skipped} pominięto · ${failed} błędów`,
  states: {
    queued: 'Oczekuje',
    planning: 'Przygotowywanie',
    running: 'W trakcie',
    paused: 'Wstrzymane',
    waitingForDecision: 'Oczekuje na odpowiedź',
    done: 'Zakończone',
    doneWithErrors: 'Zakończone z błędami',
    failed: 'Niepowodzenie',
    cancelled: 'Anulowane',
  },
  titles: {
    entries,
    folders: (n) => counted(n, 'folder', 'foldery', 'folderów'),
    transfer: (kind, what, target, renameTo) =>
      `${kind === 'copy' ? 'Kopiuj' : 'Przenieś'} ${what} → ${target}${renameTo ? ` jako ${renameTo}` : ''}`,
    delete: (what, trash) => (trash ? `Przenieś ${what} do kosza` : `Usuń ${what} trwale`),
    rename: (what, undo) => (undo ? `Cofnij zmianę nazwy: ${what}` : `Zmień nazwę: ${what}`),
    group: (transfer, what, root) =>
      `Grupuj pliki: ${transfer === 'copy' ? 'Kopiuj' : 'Przenieś'} ${what} → ${root}`,
    clean: (where, n, trash) => `Wyczyść ${where}: ${entries(n)} ${trash ? 'do kosza' : 'trwale'}`,
    search: (name, where) => `Szukaj „${name}” w ${where}`,
    extract: (what, target) => `Rozpakuj ${what} → ${target}`,
    entriesOf: (n, archive) => `${entries(n)} z ${archive}`,
    pack: (what, target, name) => `Spakuj ${what} → ${target} / ${name}`,
    link: (what, target, renameTo) =>
      `Dowiązanie: ${what} → ${target}${renameTo ? ` jako ${renameTo}` : ''}`,
    duplicates: (where) => `Znajdź duplikaty w ${where}`,
    dedupe: (n, action, target) =>
      `${action === 'move' ? 'Przenieś' : 'Usuń'} ${counted(n, 'duplikat', 'duplikaty', 'duplikatów')} ${
        action === 'trash' ? 'do kosza' : action === 'permanent' ? 'trwale' : `→ ${target}`
      }`,
    checksum: (what, algo) => `Sumy kontrolne ${algo}: ${what}`,
    verifyChecksums: (file) => `Sprawdź sumy kontrolne: ${file}`,
    compare: (left, right) => `Porównaj ${left} ↔ ${right}`,
    sync: (left, right, n) =>
      `Synchronizuj ${left} ↔ ${right} (${counted(n, 'operacja', 'operacje', 'operacji')})`,
    count: (what) => `Policz ${what}`,
    dirSize: (path) => `Rozmiar folderu: ${path}`,
    diskUsage: (what, rescan) =>
      rescan ? 'Użycie dysku: skanuj ponownie' : `Użycie dysku: ${what}`,
    volumeOf: (path) => `dysk dla ${path}`,
    simulate: (n) => `Zadanie testowe (${counted(n, 'krok', 'kroki', 'kroków')})`,
    shell: (command, cwd) => `Powłoka: ${command} (w ${cwd})`,
    viewEntry: (path) => `Otwórz z archiwum: ${path}`,
    archiveAdd: (what, target, move) => `${move ? 'Przenieś' : 'Kopiuj'} ${what} do ${target}`,
    archiveDelete: (what) => `Usuń ${what} z archiwum`,
    archiveMkdir: (name, parent) => `Utwórz folder ${name} w ${parent}`,
    attributes: (what, recursive) =>
      `Zmień atrybuty: ${what}${recursive ? ' wraz z zawartością' : ''}`,
    download: (n, target) =>
      `Pobierz ${counted(n, 'adres URL', 'adresy URL', 'adresów URL')} → ${target}`,
    fetchImage: (target) => `Zapisz obraz z przeglądarki → ${target}`,
    metadata: (what) => `Odczyt metadanych: ${what}`,
    molePreview: 'Mole: podgląd',
    moleClean: 'Mole: czyszczenie',
    moleInstall: 'Zainstaluj Mole (Homebrew)',
    metadataInstall: 'Zainstaluj ExifTool (Homebrew)',
  },
};
