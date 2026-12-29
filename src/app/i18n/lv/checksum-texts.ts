import type { CS_EN } from '../../features/checksum/checksum-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries, files, filesGen, form } from './words';

export const checksum: PartialTranslation<typeof CS_EN> = {
  title: (n: number) => `Izveidot kontrolsummas – ${entries(n)}`,
  algo: 'Algoritms',
  output: 'Rakstīt',
  outputList: 'Vienu kontrolsummu failu visiem',
  outputPerFile: 'Pa vienam kontrolsummas failam blakus katram failam',
  name: 'Faila nosaukums',
  inFolder: 'Mapē',
  exists: 'Fails jau pastāv – aizstāt to',
  perFileHelp: 'Esošie kontrolsummu faili tiek paturēti.',
  foldersHelp: 'Mapes tiek iekļautas ar visiem to failiem; saites tiek izlaistas.',
  cancel: 'Atcelt',
  create: 'Izveidot',
  close: 'Aizvērt',
  noFolder: 'Šajā pusē nav parādīta mape',
  nothingSelected: 'Nekas nav izvēlēts',
  noFile: 'Kursors nav uz faila',
  noChecksumFile: 'Kursors nav uz kontrolsummu faila (.md5, .sha1, .sha256, .sha512, *SUMS)',
  written: (n: number, file: string) => `${filesGen(n)} kontrolsummas ierakstītas failā ${file}`,
  writtenPerFile: (n: number, skipped: number) =>
    form(n, {
      one: `Ierakstīts ${n} kontrolsummas fails`,
      other: `Ierakstīti ${n} kontrolsummu faili`,
    }) + (skipped > 0 ? `, paturēti: ${skipped}` : ''),
  copied: (algo: string, name: string) => `Faila ${name} ${algo} nokopēta`,
  failed: (reason: string) => `Kontrolsummas neizdevās: ${reason}`,
  // verify
  resultTitle: (name: string) => `Kontrolsummas: ${name}`,
  resultOk: (n: number) => `${files(n)} – kārtībā`,
  resultAllOk: (n: number) => `Viss kārtībā: ${files(n)}.`,
  resultProblems: (n: number) =>
    `${n} ${form(n, { zero: 'problēmu', one: 'problēma', other: 'problēmas' })}`,
  moreProblems: (n: number) => `… un vēl ${n} (sarakstā nav)`,
  colName: 'Nosaukums',
  colStatus: 'Stāvoklis',
  status: {
    mismatch: 'mainīts',
    missing: 'trūkst',
    unreadable: 'nav nolasāms',
    invalid: 'nav kontrolsummas rinda',
    refused: 'ārpus mapes – nav lasīts',
  },
  markChanged: 'Atzīmēt mainītos failus',
  marked: (n: number) => form(n, { one: `Atzīmēts ${n} fails`, other: `Atzīmēti ${n} faili` }),
  cancelled: 'Kontrolsummu pārbaude tika atcelta',
};
