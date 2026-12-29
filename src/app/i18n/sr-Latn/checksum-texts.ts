// Made from ../sr/checksum-texts.ts by `pnpm i18n:sr-latn` – change the Cyrillic text instead.
import type { CS_EN } from '../../features/checksum/checksum-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries, files, filesAcc, form } from './words';

export const checksum: PartialTranslation<typeof CS_EN> = {
  title: (n: number) => `Pravljenje kontrolnih suma – ${entries(n)}`,
  algo: 'Algoritam',
  output: 'Upiši',
  outputList: 'Jedna datoteka sa kontrolnim sumama za sve',
  outputPerFile: 'Datoteka sa kontrolnom sumom pored svake datoteke',
  name: 'Ime datoteke',
  inFolder: 'U',
  exists: 'Datoteka postoji – zameni je',
  perFileHelp: 'Postojeće datoteke sa kontrolnim sumama se zadržavaju.',
  foldersHelp: 'Fascikle se uzimaju sa svim datotekama u njima; veze se preskaču.',
  cancel: 'Otkaži',
  create: 'Napravi',
  close: 'Zatvori',
  noFolder: 'Ova strana ne prikazuje fasciklu',
  nothingSelected: 'Ništa nije izabrano',
  noFile: 'Kursor nije na datoteci',
  noChecksumFile:
    'Kursor nije na datoteci sa kontrolnim sumama (.md5, .sha1, .sha256, .sha512, *SUMS)',
  written: (n: number, file: string) => `Kontrolne sume za ${filesAcc(n)} upisane su u ${file}`,
  writtenPerFile: (n: number, skipped: number) =>
    form(n, {
      one: `Upisana je ${n} datoteka sa kontrolnom sumom`,
      few: `Upisane su ${n} datoteke sa kontrolnim sumama`,
      other: `Upisano je ${n} datoteka sa kontrolnim sumama`,
    }) + (skipped > 0 ? `, zadržano: ${skipped}` : ''),
  copied: (algo: string, name: string) => `${algo} za ${name} je kopiran`,
  failed: (reason: string) => `Pravljenje kontrolnih suma nije uspelo: ${reason}`,
  resultTitle: (name: string) => `Kontrolne sume iz ${name}`,
  resultOk: (n: number) => `${files(n)} u redu`,
  resultAllOk: (n: number) => `Sve je u redu (${files(n)}).`,
  resultProblems: (n: number) =>
    `${n} ${form(n, { one: 'problem', few: 'problema', other: 'problema' })}`,
  moreProblems: (n: number) => `… i još ${n} (nije navedeno)`,
  colName: 'Ime',
  colStatus: 'Status',
  status: {
    mismatch: 'izmenjeno',
    missing: 'nedostaje',
    unreadable: 'nije čitljivo',
    invalid: 'nije red sa kontrolnom sumom',
    refused: 'izvan fascikle – nije pročitano',
  },
  markChanged: 'Označi izmenjene datoteke',
  marked: (n: number) =>
    form(n, {
      one: `Označena je ${n} datoteka`,
      few: `Označene su ${n} datoteke`,
      other: `Označeno je ${n} datoteka`,
    }),
  cancelled: 'Provera kontrolnih suma je otkazana',
};
