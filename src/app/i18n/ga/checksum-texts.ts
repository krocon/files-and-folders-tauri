import type { CS_EN } from '../../features/checksum/checksum-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries, files, noun, problems } from './words';

const sumFiles = noun(
  'chomhad suime seiceála',
  'chomhad suime seiceála',
  'gcomhad suime seiceála',
  'comhad suime seiceála',
);

export const checksum: PartialTranslation<typeof CS_EN> = {
  title: (n: number) => `Cruthaigh suimeanna seiceála – ${entries(n)}`,
  algo: 'Algartam',
  output: 'Scríobh',
  outputList: 'Comhad suime seiceála amháin do gach ceann',
  outputPerFile: 'Comhad suime seiceála amháin in aice le gach comhad',
  name: 'Ainm an chomhaid',
  inFolder: 'I bhfillteán',
  exists: 'Tá an comhad ann cheana – cuir an ceann nua ina ionad',
  perFileHelp: 'Coinnítear comhaid suime seiceála atá ann cheana.',
  foldersHelp: 'Cuirtear fillteáin san áireamh leis na comhaid go léir iontu; scipeáiltear naisc.',
  cancel: 'Cealaigh',
  create: 'Cruthaigh',
  close: 'Dún',
  noFolder: 'Níl fillteán ar taispeáint ar an taobh seo',
  nothingSelected: 'Níl aon rud roghnaithe',
  noFile: 'Níl an cúrsóir ar chomhad',
  noChecksumFile: 'Níl an cúrsóir ar chomhad suime seiceála (.md5, .sha1, .sha256, .sha512, *SUMS)',
  written: (n: number, file: string) =>
    `Scríobhadh suimeanna seiceála le haghaidh ${files(n)} chuig ${file}`,
  writtenPerFile: (n: number, skipped: number) =>
    `Scríobhadh ${sumFiles(n)}` + (skipped > 0 ? `, coinníodh ${skipped}` : ''),
  copied: (algo: string, name: string) => `Cóipeáladh ${algo} de ${name}`,
  failed: (reason: string) => `Theip ar na suimeanna seiceála: ${reason}`,
  resultTitle: (name: string) => `Suimeanna seiceála: ${name}`,
  resultOk: (n: number) => `${files(n)} OK`,
  resultAllOk: (n: number) => `Gach rud i gceart: ${files(n)} OK.`,
  resultProblems: (n: number) => problems(n),
  moreProblems: (n: number) => `… agus ${n} eile (nach bhfuil ar an liosta)`,
  colName: 'Ainm',
  colStatus: 'Stádas',
  status: {
    mismatch: 'athraithe',
    missing: 'ar iarraidh',
    unreadable: 'doléite',
    invalid: 'ní líne suime seiceála í',
    refused: 'lasmuigh den fhillteán – níor léadh é',
  },
  markChanged: 'Marcáil comhaid athraithe',
  marked: (n: number) => `Marcáladh ${files(n)}`,
  cancelled: 'Cealaíodh seiceáil na suimeanna seiceála',
};
