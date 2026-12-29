import type { CS_EN } from '../../features/checksum/checksum-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries, files } from './words';

/** Texts of the checksum dialogs and reports (design 039). */
export const checksum: PartialTranslation<typeof CS_EN> = {
  title: (n: number) => `Préifzommen erstellen – ${entries(n)}`,
  algo: 'Algorithmus',
  output: 'Schreiwen',
  outputList: 'Ee Fichier mat alle Préifzommen',
  outputPerFile: 'E Fichier mat der Préifzomm nieft all Fichier',
  name: 'Fichiersnumm',
  inFolder: 'Am Dossier',
  exists: 'De Fichier existéiert – ersetzen',
  perFileHelp: 'Fichiere mat Préifzommen, déi et scho gëtt, bleiwen erhalen.',
  foldersHelp: 'Dossiere gi mat alle Fichieren dran opgeholl; Linke ginn iwwersprongen.',
  cancel: 'Ofbriechen',
  create: 'Erstellen',
  close: 'Zoumaachen',
  noFolder: 'Dës Säit weist keen Dossier',
  nothingSelected: 'Näischt ausgewielt',
  noFile: 'De Cursor steet net op engem Fichier',
  noChecksumFile:
    'De Cursor steet net op engem Fichier mat Préifzommen (.md5, .sha1, .sha256, .sha512, *SUMS)',
  written: (n: number, file: string) => `Préifzomme vun ${files(n)} an ${file} geschriwwen`,
  writtenPerFile: (n: number, skipped: number) =>
    (n === 1
      ? '1 Fichier mat enger Préifzomm geschriwwen'
      : `${n} Fichiere mat Préifzomme geschriwwen`) + (skipped > 0 ? `, ${skipped} behalen` : ''),
  copied: (algo: string, name: string) => `${algo} vun ${name} kopéiert`,
  failed: (reason: string) => `Feeler bei de Préifzommen: ${reason}`,
  // verify
  resultTitle: (name: string) => `Préifzomme vun ${name}`,
  resultOk: (n: number) => (n === 1 ? '1 Fichier OK' : `${n} Fichieren OK`),
  resultAllOk: (n: number) => (n === 1 ? '1 Fichier, alles OK.' : `All ${n} Fichieren OK.`),
  resultProblems: (n: number) => (n === 1 ? '1 Problem' : `${n} Problemer`),
  moreProblems: (n: number) => `… an nach ${n} (net an der Lëscht)`,
  colName: 'Numm',
  colStatus: 'Status',
  status: {
    mismatch: 'geännert',
    missing: 'feelt',
    unreadable: 'net liesbar',
    invalid: 'keng Zeil mat enger Préifzomm',
    refused: 'ausserhalb vum Dossier – net gelies',
  },
  markChanged: 'Geännert Fichiere markéieren',
  marked: (n: number) => (n === 1 ? '1 Fichier markéiert' : `${n} Fichiere markéiert`),
  cancelled: 'D’Kontroll vun de Préifzomme gouf ofgebrach',
};
