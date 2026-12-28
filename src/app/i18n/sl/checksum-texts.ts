import type { CS_EN } from '../../features/checksum/checksum-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted, entries, files, filesAcc } from './words';

export const checksum: PartialTranslation<typeof CS_EN> = {
  title: (n) => `Ustvari kontrolne vsote – ${entries(n)}`,
  algo: 'Algoritem',
  output: 'Zapiši',
  outputList: 'Ena datoteka s kontrolnimi vsotami za vse',
  outputPerFile: 'Datoteka s kontrolno vsoto poleg vsake datoteke',
  name: 'Ime datoteke',
  inFolder: 'V',
  exists: 'Datoteka obstaja – zamenjaj jo',
  perFileHelp: 'Obstoječe datoteke s kontrolnimi vsotami se ohranijo.',
  foldersHelp: 'Mape so vključene z vsemi datotekami v njih; povezave se preskočijo.',
  cancel: 'Prekliči',
  create: 'Ustvari',
  close: 'Zapri',
  noFolder: 'Ta stran ne prikazuje mape',
  nothingSelected: 'Nič ni izbrano',
  noFile: 'Kazalec ni na datoteki',
  noChecksumFile:
    'Kazalec ni na datoteki s kontrolnimi vsotami (.md5, .sha1, .sha256, .sha512, *SUMS)',
  written: (n, file) => `Kontrolne vsote za ${filesAcc(n)} so zapisane v ${file}`,
  writtenPerFile: (n, skipped) =>
    `Zapisane datoteke s kontrolnimi vsotami: ${n}` +
    (skipped > 0 ? `, ohranjene: ${skipped}` : ''),
  copied: (algo, name) => `Kopirano: ${algo} za ${name}`,
  failed: (reason) => `Kontrolne vsote niso uspele: ${reason}`,
  resultTitle: (name) => `Kontrolne vsote: ${name}`,
  resultOk: (n) => `${files(n)} v redu`,
  resultAllOk: (n) => `Vse v redu: ${files(n)}.`,
  resultProblems: (n) =>
    counted({ one: 'težava', two: 'težavi', few: 'težave', other: 'težav' })(n),
  moreProblems: (n) => `… in še ${n} (ni navedeno)`,
  colName: 'Ime',
  colStatus: 'Stanje',
  status: {
    mismatch: 'spremenjeno',
    missing: 'manjka',
    unreadable: 'ni berljivo',
    invalid: 'ni vrstica s kontrolno vsoto',
    refused: 'zunaj mape – ni prebrano',
  },
  markChanged: 'Označi spremenjene datoteke',
  marked: (n) =>
    counted({
      one: 'datoteka označena',
      two: 'datoteki označeni',
      few: 'datoteke označene',
      other: 'datotek označenih',
    })(n),
  cancelled: 'Preverjanje kontrolnih vsot je bilo preklicano',
};
