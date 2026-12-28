import type { CS_EN } from '../../features/checksum/checksum-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries, files, markedF, problemWord } from './words';

export const checksum: PartialTranslation<typeof CS_EN> = {
  title: (n: number) => `Creu symiau gwirio – ${entries(n)}`,
  algo: 'Algorithm',
  output: 'Ysgrifennu',
  outputList: 'Un ffeil symiau gwirio i bopeth',
  outputPerFile: 'Ffeil swm gwirio wrth ochr pob ffeil',
  name: 'Enw’r ffeil',
  inFolder: 'Yn',
  exists: 'Mae’r ffeil yn bodoli – ei hamnewid',
  perFileHelp: 'Cedwir ffeiliau symiau gwirio sy’n bodoli eisoes.',
  foldersHelp: 'Cynhwysir ffolderi gyda’r holl ffeiliau ynddynt; hepgorir dolenni.',
  cancel: 'Canslo',
  create: 'Creu',
  close: 'Cau',
  noFolder: 'Nid yw’r ochr hon yn dangos ffolder',
  nothingSelected: 'Dim byd wedi’i ddewis',
  noFile: 'Nid yw’r cyrchwr ar ffeil',
  noChecksumFile: 'Nid yw’r cyrchwr ar ffeil symiau gwirio (.md5, .sha1, .sha256, .sha512, *SUMS)',
  written: (n: number, file: string) => `Ysgrifennwyd symiau gwirio ${files(n)} i ${file}`,
  writtenPerFile: (n: number, skipped: number) =>
    `Ysgrifennwyd ${files(n)} swm gwirio` + (skipped > 0 ? `, cadwyd ${skipped}` : ''),
  copied: (algo: string, name: string) => `Copïwyd ${algo} ar gyfer ${name}`,
  failed: (reason: string) => `Methodd y symiau gwirio: ${reason}`,
  // verify
  resultTitle: (name: string) => `Symiau gwirio ${name}`,
  resultOk: (n: number) => `${files(n)} yn iawn`,
  resultAllOk: (n: number) =>
    n === 1 ? 'Mae’r 1 ffeil yn iawn.' : `Mae pob un o’r ${files(n)} yn iawn.`,
  resultProblems: (n: number) => `${n} ${problemWord(n)}`,
  moreProblems: (n: number) => `… a ${n} arall (heb eu rhestru)`,
  colName: 'Enw',
  colStatus: 'Statws',
  status: {
    mismatch: 'wedi newid',
    missing: 'ar goll',
    unreadable: 'annarllenadwy',
    invalid: 'nid llinell swm gwirio',
    refused: 'y tu allan i’r ffolder – heb ei darllen',
  },
  markChanged: 'Marcio ffeiliau sydd wedi newid',
  marked: (n: number) => `${files(n)} ${markedF(n)}`,
  cancelled: 'Canslwyd dilysu’r symiau gwirio',
};
