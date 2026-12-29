import type { CS_EN } from '../../features/checksum/checksum-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted, entries, files, form } from './words';

export const checksum: PartialTranslation<typeof CS_EN> = {
  title: (n: number) => `Creează sume de control – ${entries(n)}`,
  algo: 'Algoritm',
  output: 'Scrie',
  outputList: 'Un singur fișier de sume de control pentru toate',
  outputPerFile: 'Câte un fișier de sumă de control lângă fiecare fișier',
  name: 'Numele fișierului',
  inFolder: 'În',
  exists: 'Fișierul există – înlocuiește-l',
  perFileHelp: 'Fișierele de sume de control existente se păstrează.',
  foldersHelp: 'Dosarele sunt incluse cu toate fișierele din ele; legăturile sunt omise.',
  cancel: 'Anulează',
  create: 'Creează',
  close: 'Închide',
  noFolder: 'Acest panou nu afișează niciun dosar',
  nothingSelected: 'Nimic selectat',
  noFile: 'Cursorul nu este pe un fișier',
  noChecksumFile:
    'Cursorul nu este pe un fișier de sume de control (.md5, .sha1, .sha256, .sha512, *SUMS)',
  written: (n: number, file: string) =>
    `Sumele de control pentru ${files(n)} au fost scrise în ${file}`,
  writtenPerFile: (n: number, skipped: number) =>
    counted('fișier de sumă de control scris', 'fișiere de sume de control scrise')(n) +
    (skipped > 0 ? `, ${skipped} ${form(skipped, { one: 'păstrat', other: 'păstrate' })}` : ''),
  copied: (algo: string, name: string) => `${algo} pentru ${name} a fost copiat`,
  failed: (reason: string) => `Sumele de control au eșuat: ${reason}`,
  resultTitle: (name: string) => `Sumele de control din ${name}`,
  resultOk: (n: number) => `${files(n)} OK`,
  resultAllOk: (n: number) =>
    n === 1 ? 'Singurul fișier este OK.' : `Toate cele ${files(n)} sunt OK.`,
  resultProblems: (n: number) => counted('problemă', 'probleme')(n),
  moreProblems: (n: number) =>
    `… și încă ${n} (${form(n, { one: 'neafișată', other: 'neafișate' })})`,
  colName: 'Nume',
  colStatus: 'Stare',
  status: {
    mismatch: 'modificat',
    missing: 'lipsește',
    unreadable: 'necitibil',
    invalid: 'nu este o linie cu sumă de control',
    refused: 'în afara dosarului – necitit',
  },
  markChanged: 'Selectează fișierele modificate',
  marked: (n: number) => counted('fișier selectat', 'fișiere selectate')(n),
  cancelled: 'Verificarea sumelor de control a fost anulată',
};
