import type { CS_EN } from '../../features/checksum/checksum-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const checksum: PartialTranslation<typeof CS_EN> = {
  title: (n: number) => `Crea sumes de verificació – ${n === 1 ? '1 element' : `${n} elements`}`,
  algo: 'Algorisme',
  output: 'Escriu',
  outputList: 'Un sol fitxer de sumes per a tots',
  outputPerFile: 'Un fitxer de suma al costat de cada fitxer',
  name: 'Nom del fitxer',
  inFolder: 'A la carpeta',
  exists: 'El fitxer ja existeix: substitueix-lo',
  perFileHelp: 'Els fitxers de suma existents es conserven.',
  foldersHelp: 'Les carpetes s’inclouen amb tots els fitxers de dins; els enllaços s’ometen.',
  cancel: 'Cancel·la',
  create: 'Crea',
  close: 'Tanca',
  noFolder: 'Aquest costat no mostra cap carpeta',
  nothingSelected: 'No hi ha res seleccionat',
  noFile: 'El cursor no és en un fitxer',
  noChecksumFile:
    'El cursor no és en un fitxer de sumes de verificació (.md5, .sha1, .sha256, .sha512, *SUMS)',
  written: (n: number, file: string) =>
    `Sumes de verificació de ${n === 1 ? '1 fitxer' : `${n} fitxers`} escrites a ${file}`,
  writtenPerFile: (n: number, skipped: number) =>
    `${n === 1 ? '1 fitxer de suma escrit' : `${n} fitxers de suma escrits`}` +
    (skipped > 0 ? `, ${skipped === 1 ? '1 conservat' : `${skipped} conservats`}` : ''),
  copied: (algo: string, name: string) => `S’ha copiat la suma ${algo} de ${name}`,
  failed: (reason: string) => `Les sumes de verificació han fallat: ${reason}`,
  resultTitle: (name: string) => `Sumes de verificació de ${name}`,
  resultOk: (n: number) => (n === 1 ? '1 fitxer correcte' : `${n} fitxers correctes`),
  resultAllOk: (n: number) =>
    n === 1 ? '1 fitxer, correcte.' : `Tots els ${n} fitxers són correctes.`,
  resultProblems: (n: number) => (n === 1 ? '1 problema' : `${n} problemes`),
  moreProblems: (n: number) => `… i ${n} més (no es mostren)`,
  colName: 'Nom',
  colStatus: 'Estat',
  status: {
    mismatch: 'modificat',
    missing: 'no hi és',
    unreadable: 'no es pot llegir',
    invalid: 'no és una línia de suma de verificació',
    refused: 'fora de la carpeta – no s’ha llegit',
  },
  markChanged: 'Marca els fitxers modificats',
  marked: (n: number) => (n === 1 ? '1 fitxer marcat' : `${n} fitxers marcats`),
  cancelled: 'S’ha cancel·lat la comprovació de les sumes de verificació',
};
