import type { PartialTranslation } from '../../core/i18n/i18n';
import type { CS_EN } from '../../features/checksum/checksum-texts';

function pl(n: number, one: string, few: string, many: string): string {
  if (n === 1) return `1 ${one}`;
  const mod10 = Math.abs(n) % 10;
  const mod100 = Math.abs(n) % 100;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return `${n} ${few}`;
  return `${n} ${many}`;
}

const files = (n: number) => pl(n, 'plik', 'pliki', 'plików');
const filesGen = (n: number) => (n === 1 ? '1 pliku' : `${n} plików`);

/** Polskie teksty sum kontrolnych (design 039). */
export const checksum: PartialTranslation<typeof CS_EN> = {
  title: (n) => `Utwórz sumy kontrolne – ${pl(n, 'element', 'elementy', 'elementów')}`,
  algo: 'Algorytm',
  output: 'Zapis',
  outputList: 'Jeden plik sum kontrolnych dla wszystkich',
  outputPerFile: 'Osobny plik sumy kontrolnej obok każdego pliku',
  name: 'Nazwa pliku',
  inFolder: 'W',
  exists: 'Plik już istnieje – zastąp go',
  perFileHelp: 'Istniejące pliki sum kontrolnych zostaną zachowane.',
  foldersHelp:
    'Foldery są uwzględniane wraz ze wszystkimi plikami wewnątrz; dowiązania są pomijane.',
  cancel: 'Anuluj',
  create: 'Utwórz',
  close: 'Zamknij',
  noFolder: 'Ten panel nie pokazuje żadnego folderu',
  nothingSelected: 'Nic nie zaznaczono',
  noFile: 'Kursor nie znajduje się na pliku',
  noChecksumFile:
    'Kursor nie znajduje się na pliku sum kontrolnych (.md5, .sha1, .sha256, .sha512, *SUMS)',
  written: (n, file) => `Sumy kontrolne ${filesGen(n)} zapisano w ${file}`,
  writtenPerFile: (n, skipped) =>
    `Zapisano ${pl(n, 'plik sum kontrolnych', 'pliki sum kontrolnych', 'plików sum kontrolnych')}` +
    (skipped > 0 ? `, zachowano ${skipped}` : ''),
  copied: (algo, name) => `Skopiowano ${algo} dla ${name}`,
  failed: (reason) => `Błąd sum kontrolnych: ${reason}`,
  resultTitle: (name) => `Sumy kontrolne: ${name}`,
  resultOk: (n) => `${files(n)} OK`,
  resultAllOk: (n) => (n === 1 ? 'Plik jest poprawny.' : `Wszystkie pliki (${n}) są poprawne.`),
  resultProblems: (n) => pl(n, 'problem', 'problemy', 'problemów'),
  moreProblems: (n) => `… i jeszcze ${n} (niewymienione)`,
  colName: 'Nazwa',
  colStatus: 'Status',
  status: {
    mismatch: 'zmieniony',
    missing: 'brak',
    unreadable: 'nieczytelny',
    invalid: 'nieprawidłowy wiersz sumy kontrolnej',
    refused: 'poza folderem – nie odczytano',
  },
  markChanged: 'Zaznacz zmienione pliki',
  marked: (n) => `Zaznaczono ${files(n)}`,
  cancelled: 'Sprawdzanie sum kontrolnych zostało anulowane',
};
