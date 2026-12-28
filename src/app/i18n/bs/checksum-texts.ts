import type { CS_EN } from '../../features/checksum/checksum-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries, files, form } from './words';

export const checksum: PartialTranslation<typeof CS_EN> = {
  title: (n: number) => `Kreiranje kontrolnih suma – ${entries(n)}`,
  algo: 'Algoritam',
  output: 'Zapiši',
  outputList: 'Jednu datoteku s kontrolnim sumama za sve',
  outputPerFile: 'Po jednu datoteku s kontrolnom sumom uz svaku datoteku',
  name: 'Ime datoteke',
  inFolder: 'U',
  exists: 'Datoteka postoji – zamijeni je',
  perFileHelp: 'Postojeće datoteke s kontrolnim sumama se zadržavaju.',
  foldersHelp: 'Fascikle se uključuju sa svim datotekama u njima; linkovi se preskaču.',
  cancel: 'Otkaži',
  create: 'Kreiraj',
  close: 'Zatvori',
  noFolder: 'Ova strana ne prikazuje fasciklu',
  nothingSelected: 'Ništa nije izabrano',
  noFile: 'Kursor nije na datoteci',
  noChecksumFile:
    'Kursor nije na datoteci s kontrolnim sumama (.md5, .sha1, .sha256, .sha512, *SUMS)',
  written: (n: number, file: string) => `Kontrolne sume (${files(n)}) zapisane su u ${file}`,
  writtenPerFile: (n: number, skipped: number) =>
    `Zapisano datoteka s kontrolnom sumom: ${n}` + (skipped > 0 ? `, zadržano: ${skipped}` : ''),
  copied: (algo: string, name: string) => `Kopirano: ${algo} za ${name}`,
  failed: (reason: string) => `Kontrolne sume nisu uspjele: ${reason}`,
  // verify
  resultTitle: (name: string) => `Kontrolne sume iz ${name}`,
  resultOk: (n: number) =>
    `${files(n)} ${form(n, { one: 'ispravna', few: 'ispravne', other: 'ispravno' })}`,
  resultAllOk: (n: number) => `Sve je ispravno (${files(n)}).`,
  resultProblems: (n: number) =>
    `${n} ${form(n, { one: 'problem', few: 'problema', other: 'problema' })}`,
  moreProblems: (n: number) => `… i još ${n} (nije navedeno)`,
  colName: 'Ime',
  colStatus: 'Stanje',
  status: {
    mismatch: 'izmijenjeno',
    missing: 'nedostaje',
    unreadable: 'nije čitljivo',
    invalid: 'nije red s kontrolnom sumom',
    refused: 'izvan fascikle – nije čitano',
  },
  markChanged: 'Označi izmijenjene datoteke',
  marked: (n: number) =>
    `${files(n)} ${form(n, { one: 'označena', few: 'označene', other: 'označeno' })}`,
  cancelled: 'Provjera kontrolnih suma je otkazana',
};
