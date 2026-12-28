import type { CS_EN } from '../../features/checksum/checksum-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const checksum: PartialTranslation<typeof CS_EN> = {
  title: (n: number) => `Opret kontrolsummer – ${n === 1 ? '1 element' : `${n} elementer`}`,
  algo: 'Algoritme',
  output: 'Skriv',
  outputList: 'Én kontrolsumfil til alle',
  outputPerFile: 'Én kontrolsumfil ved siden af hver fil',
  name: 'Filnavn',
  inFolder: 'I',
  exists: 'Filen findes – erstat den',
  perFileHelp: 'Eksisterende kontrolsumfiler bevares.',
  foldersHelp: 'Mapper medtages med alle filer i dem; links springes over.',
  cancel: 'Annullér',
  create: 'Opret',
  close: 'Luk',
  noFolder: 'Denne side viser ingen mappe',
  nothingSelected: 'Intet er valgt',
  noFile: 'Markøren står ikke på en fil',
  noChecksumFile: 'Markøren står ikke på en kontrolsumfil (.md5, .sha1, .sha256, .sha512, *SUMS)',
  written: (n: number, file: string) =>
    `Kontrolsummer for ${n === 1 ? '1 fil' : `${n} filer`} skrevet til ${file}`,
  writtenPerFile: (n: number, skipped: number) =>
    `${n === 1 ? '1 kontrolsumfil' : `${n} kontrolsumfiler`} skrevet` +
    (skipped > 0 ? `, ${skipped} bevaret` : ''),
  copied: (algo: string, name: string) => `${algo} for ${name} kopieret`,
  failed: (reason: string) => `Kontrolsummerne mislykkedes: ${reason}`,
  // verify
  resultTitle: (name: string) => `Kontrolsummer i ${name}`,
  resultOk: (n: number) => (n === 1 ? '1 fil OK' : `${n} filer OK`),
  resultAllOk: (n: number) => (n === 1 ? 'Alt i orden: 1 fil OK.' : `Alle ${n} filer OK.`),
  resultProblems: (n: number) => (n === 1 ? '1 problem' : `${n} problemer`),
  moreProblems: (n: number) => `… og ${n} mere (ikke vist)`,
  colName: 'Navn',
  colStatus: 'Status',
  status: {
    mismatch: 'ændret',
    missing: 'mangler',
    unreadable: 'kan ikke læses',
    invalid: 'ikke en kontrolsumlinje',
    refused: 'uden for mappen – ikke læst',
  },
  markChanged: 'Markér ændrede filer',
  marked: (n: number) => (n === 1 ? '1 fil markeret' : `${n} filer markeret`),
  cancelled: 'Verificeringen af kontrolsummerne blev annulleret',
};
