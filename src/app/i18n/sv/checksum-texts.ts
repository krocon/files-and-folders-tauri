import type { CS_EN } from '../../features/checksum/checksum-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texts of the checksum dialogs and reports (design 039). */
export const checksum: PartialTranslation<typeof CS_EN> = {
  title: (n: number) => `Skapa kontrollsummor – ${n} objekt`,
  algo: 'Algoritm',
  output: 'Skriv',
  outputList: 'En kontrollsummefil för alla',
  outputPerFile: 'En kontrollsummefil bredvid varje fil',
  name: 'Filnamn',
  inFolder: 'I',
  exists: 'Filen finns redan – ersätt den',
  perFileHelp: 'Befintliga kontrollsummefiler behålls.',
  foldersHelp: 'Mappar tas med med alla filer i dem; länkar hoppas över.',
  cancel: 'Avbryt',
  create: 'Skapa',
  close: 'Stäng',
  noFolder: 'Den här sidan visar ingen mapp',
  nothingSelected: 'Inget är valt',
  noFile: 'Markören står inte på en fil',
  noChecksumFile:
    'Markören står inte på en kontrollsummefil (.md5, .sha1, .sha256, .sha512, *SUMS)',
  written: (n: number, file: string) =>
    `Kontrollsummor för ${n === 1 ? '1 fil' : `${n} filer`} har skrivits till ${file}`,
  writtenPerFile: (n: number, skipped: number) =>
    `${n === 1 ? '1 kontrollsummefil' : `${n} kontrollsummefiler`} har skrivits` +
    (skipped > 0 ? `, ${skipped} har behållits` : ''),
  copied: (algo: string, name: string) => `${algo} för ${name} har kopierats`,
  failed: (reason: string) => `Kontrollsummorna misslyckades: ${reason}`,
  // verify
  resultTitle: (name: string) => `Kontrollsummor i ${name}`,
  resultOk: (n: number) => (n === 1 ? '1 fil OK' : `${n} filer OK`),
  resultAllOk: (n: number) => (n === 1 ? 'Filen är OK (1 fil).' : `Alla ${n} filer är OK.`),
  resultProblems: (n: number) => `${n} problem`,
  moreProblems: (n: number) => `… och ${n} till (visas inte)`,
  colName: 'Namn',
  colStatus: 'Status',
  status: {
    mismatch: 'ändrad',
    missing: 'saknas',
    unreadable: 'går inte att läsa',
    invalid: 'ingen kontrollsummerad',
    refused: 'utanför mappen – lästes inte',
  },
  markChanged: 'Markera ändrade filer',
  marked: (n: number) => (n === 1 ? '1 fil markerad' : `${n} filer markerade`),
  cancelled: 'Kontrollen av kontrollsummorna avbröts',
};
