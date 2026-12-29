import type { CS_EN } from '../../features/checksum/checksum-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries, files, form } from './words';

export const checksum: PartialTranslation<typeof CS_EN> = {
  title: (n: number) => `Създаване на контролни суми – ${entries(n)}`,
  algo: 'Алгоритъм',
  output: 'Записване',
  outputList: 'Един файл с контролни суми за всички',
  outputPerFile: 'По един файл с контролна сума до всеки файл',
  name: 'Име на файла',
  inFolder: 'В',
  exists: 'Файлът съществува – да се замени',
  perFileHelp: 'Съществуващите файлове с контролни суми се запазват.',
  foldersHelp: 'Папките се включват с всички файлове в тях; връзките се пропускат.',
  cancel: 'Отказ',
  create: 'Създаване',
  close: 'Затваряне',
  noFolder: 'Тази страна не показва папка',
  nothingSelected: 'Нищо не е избрано',
  noFile: 'Курсорът не е върху файл',
  noChecksumFile:
    'Курсорът не е върху файл с контролни суми (.md5, .sha1, .sha256, .sha512, *SUMS)',
  written: (n: number, file: string) => `Контролните суми на ${files(n)} са записани в ${file}`,
  writtenPerFile: (n: number, skipped: number) =>
    `${n} ${form(n, { one: 'файл с контролна сума е записан', other: 'файла с контролни суми са записани' })}` +
    (skipped > 0
      ? `, ${skipped} ${form(skipped, { one: 'съществуващ е запазен', other: 'съществуващи са запазени' })}`
      : ''),
  copied: (algo: string, name: string) => `${algo} на ${name} е копирана`,
  failed: (reason: string) => `Неуспех при контролните суми: ${reason}`,
  // verify
  resultTitle: (name: string) => `Контролни суми от ${name}`,
  resultOk: (n: number) => `${files(n)} OK`,
  resultAllOk: (n: number) => `Всичко е наред: ${files(n)}.`,
  resultProblems: (n: number) => `${n} ${form(n, { one: 'проблем', other: 'проблема' })}`,
  moreProblems: (n: number) => `… и още ${n} (не са показани)`,
  colName: 'Име',
  colStatus: 'Състояние',
  status: {
    mismatch: 'променен',
    missing: 'липсва',
    unreadable: 'не може да се прочете',
    invalid: 'не е ред с контролна сума',
    refused: 'извън папката – не е прочетен',
  },
  markChanged: 'Маркиране на променените файлове',
  marked: (n: number) => `${files(n)} ${form(n, { one: 'е маркиран', other: 'са маркирани' })}`,
  cancelled: 'Проверката на контролните суми беше прекратена',
};
