import type { CS_EN } from '../../features/checksum/checksum-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries, files, filesAcc, form } from './words';

/** Texts of the checksum dialogs and reports (design 039). */
export const checksum: PartialTranslation<typeof CS_EN> = {
  title: (n) => `Stvori kontrolne zbrojeve – ${entries(n)}`,
  algo: 'Algoritam',
  output: 'Zapiši',
  outputList: 'Jednu datoteku kontrolnih zbrojeva za sve',
  outputPerFile: 'Po jednu datoteku kontrolnog zbroja uz svaku datoteku',
  name: 'Naziv datoteke',
  inFolder: 'U',
  exists: 'Datoteka postoji – zamijeni je',
  perFileHelp: 'Postojeće datoteke kontrolnih zbrojeva zadržavaju se.',
  foldersHelp: 'Mape se uključuju sa svim datotekama u njima; poveznice se preskaču.',
  cancel: 'Odustani',
  create: 'Stvori',
  close: 'Zatvori',
  noFolder: 'Ova strana ne prikazuje mapu',
  nothingSelected: 'Ništa nije odabrano',
  noFile: 'Kursor nije na datoteci',
  noChecksumFile:
    'Kursor nije na datoteci kontrolnih zbrojeva (.md5, .sha1, .sha256, .sha512, *SUMS)',
  written: (n, file) => `Kontrolni zbrojevi za ${filesAcc(n)} zapisani u ${file}`,
  writtenPerFile: (n, skipped) =>
    `${n} ${form(n, { one: 'datoteka kontrolnog zbroja zapisana', few: 'datoteke kontrolnih zbrojeva zapisane', other: 'datoteka kontrolnih zbrojeva zapisano' })}` +
    (skipped > 0 ? `, zadržano: ${skipped}` : ''),
  copied: (algo, name) => `Kopirano: ${algo} za ${name}`,
  failed: (reason) => `Kontrolni zbrojevi nisu uspjeli: ${reason}`,
  // verify
  resultTitle: (name) => `Kontrolni zbrojevi iz ${name}`,
  resultOk: (n) => `${files(n)} u redu`,
  resultAllOk: (n) => `Sve je u redu (${files(n)}).`,
  resultProblems: (n) => `${n} ${form(n, { one: 'problem', few: 'problema', other: 'problema' })}`,
  moreProblems: (n) => `… i još ${n} (nije navedeno)`,
  colName: 'Naziv',
  colStatus: 'Stanje',
  status: {
    mismatch: 'izmijenjeno',
    missing: 'nedostaje',
    unreadable: 'nečitljivo',
    invalid: 'nije redak s kontrolnim zbrojem',
    refused: 'izvan mape – nije pročitano',
  },
  markChanged: 'Označi izmijenjene datoteke',
  marked: (n) =>
    `${n} ${form(n, { one: 'datoteka označena', few: 'datoteke označene', other: 'datoteka označeno' })}`,
  cancelled: 'Provjera kontrolnih zbrojeva je prekinuta',
};
