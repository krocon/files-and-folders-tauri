import type { CS_EN } from '../../features/checksum/checksum-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted, entries, files } from './words';

const checksumFiles = counted('fajl ta’ checksums', 'fajls ta’ checksums');
const problems = counted('problema', 'problemi');

export const checksum: PartialTranslation<typeof CS_EN> = {
  title: (n: number) => `Oħloq checksums – ${entries(n)}`,
  algo: 'Algoritmu',
  output: 'Ikteb',
  outputList: 'Fajl wieħed ta’ checksums għal kollox',
  outputPerFile: 'Fajl ta’ checksums ħdejn kull fajl',
  name: 'Isem tal-fajl',
  inFolder: 'Fi',
  exists: 'Il-fajl diġà jeżisti – issostitwih',
  perFileHelp: 'Il-fajls ta’ checksums eżistenti jinżammu.',
  foldersHelp: 'Il-folders huma inklużi bil-fajls kollha ta’ ġewwa; il-links jinqabżu.',
  cancel: 'Ikkanċella',
  create: 'Oħloq',
  close: 'Agħlaq',
  noFolder: 'Din in-naħa ma turi l-ebda folder',
  nothingSelected: 'Xejn magħżul',
  noFile: 'Il-kursur mhuwiex fuq fajl',
  noChecksumFile: 'Il-kursur mhuwiex fuq fajl ta’ checksums (.md5, .sha1, .sha256, .sha512, *SUMS)',
  written: (n: number, file: string) => `Iċ-checksums ta’ ${files(n)} inkitbu f’${file}`,
  writtenPerFile: (n: number, skipped: number) =>
    `${n === 1 ? 'Inkiteb 1 fajl ta’ checksums' : `Inkitbu ${checksumFiles(n)}`}` +
    (skipped > 0 ? `, ${skipped} inżammu` : ''),
  copied: (algo: string, name: string) => `${algo} ta’ ${name} ikkopjat`,
  failed: (reason: string) => `Iċ-checksums fallew: ${reason}`,
  // verify
  resultTitle: (name: string) => `Checksums ta’ ${name}`,
  resultOk: (n: number) => `${files(n)} OK`,
  resultAllOk: (n: number) => (n === 1 ? 'Il-fajl huwa OK.' : `Kollox OK: ${files(n)}.`),
  resultProblems: (n: number) => problems(n),
  moreProblems: (n: number) => `… u ${n} oħra (mhux elenkati)`,
  colName: 'Isem',
  colStatus: 'Stat',
  status: {
    mismatch: 'mibdul',
    missing: 'nieqes',
    unreadable: 'ma jinqarax',
    invalid: 'mhux linja ta’ checksum',
    refused: 'barra mill-folder – ma nqarax',
  },
  markChanged: 'Immarka l-fajls mibdula',
  marked: (n: number) => (n === 1 ? '1 fajl immarkat' : `${files(n)} immarkati`),
  cancelled: 'Il-verifika taċ-checksums ġiet ikkanċellata',
};
