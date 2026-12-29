import type { CS_EN } from '../../features/checksum/checksum-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const checksum: PartialTranslation<typeof CS_EN> = {
  title: (n: number) => `Opprett kontrollsummer – ${n === 1 ? '1 element' : `${n} elementer`}`,
  algo: 'Algoritme',
  output: 'Skriv',
  outputList: 'Én kontrollsumfil for alle',
  outputPerFile: 'Én kontrollsumfil ved siden av hver fil',
  name: 'Filnavn',
  inFolder: 'I',
  exists: 'Filen finnes – erstatt den',
  perFileHelp: 'Eksisterende kontrollsumfiler beholdes.',
  foldersHelp: 'Mapper tas med sammen med alle filer i dem; lenker hoppes over.',
  cancel: 'Avbryt',
  create: 'Opprett',
  close: 'Lukk',
  noFolder: 'Denne siden viser ingen mappe',
  nothingSelected: 'Ingenting er valgt',
  noFile: 'Markøren står ikke på en fil',
  noChecksumFile: 'Markøren står ikke på en kontrollsumfil (.md5, .sha1, .sha256, .sha512, *SUMS)',
  written: (n: number, file: string) =>
    `Kontrollsummer for ${n === 1 ? '1 fil' : `${n} filer`} er skrevet til ${file}`,
  writtenPerFile: (n: number, skipped: number) =>
    `${n === 1 ? '1 kontrollsumfil' : `${n} kontrollsumfiler`} skrevet` +
    (skipped > 0 ? `, ${skipped} beholdt` : ''),
  copied: (algo: string, name: string) => `${algo} for ${name} er kopiert`,
  failed: (reason: string) => `Kontrollsummene mislyktes: ${reason}`,
  // verify
  resultTitle: (name: string) => `Kontrollsummer i ${name}`,
  resultOk: (n: number) => (n === 1 ? '1 fil OK' : `${n} filer OK`),
  resultAllOk: (n: number) => (n === 1 ? '1 fil er OK.' : `Alle ${n} filer er OK.`),
  resultProblems: (n: number) => (n === 1 ? '1 problem' : `${n} problemer`),
  moreProblems: (n: number) => `… og ${n} til (ikke vist)`,
  colName: 'Navn',
  colStatus: 'Status',
  status: {
    mismatch: 'endret',
    missing: 'mangler',
    unreadable: 'kan ikke leses',
    invalid: 'ikke en kontrollsumlinje',
    refused: 'utenfor mappen – ikke lest',
  },
  markChanged: 'Merk endrede filer',
  marked: (n: number) => (n === 1 ? '1 fil er merket' : `${n} filer er merket`),
  cancelled: 'Verifiseringen av kontrollsummene ble avbrutt',
};
