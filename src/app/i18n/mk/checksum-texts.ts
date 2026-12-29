import type { CS_EN } from '../../features/checksum/checksum-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries, files, form } from './words';

export const checksum: PartialTranslation<typeof CS_EN> = {
  title: (n: number) => `Создај контролни суми – ${entries(n)}`,
  algo: 'Алгоритам',
  output: 'Запиши',
  outputList: 'Една датотека со контролни суми за сите',
  outputPerFile: 'Една датотека со контролна сума до секоја датотека',
  name: 'Име на датотека',
  inFolder: 'Во',
  exists: 'Датотеката постои – замени ја',
  perFileHelp: 'Постојните датотеки со контролни суми се задржуваат.',
  foldersHelp: 'Папките се вклучени со сите датотеки во нив; врските се прескокнуваат.',
  cancel: 'Откажи',
  create: 'Создај',
  close: 'Затвори',
  noFolder: 'Оваа страна не прикажува папка',
  nothingSelected: 'Ништо не е избрано',
  noFile: 'Курсорот не е на датотека',
  noChecksumFile:
    'Курсорот не е на датотека со контролни суми (.md5, .sha1, .sha256, .sha512, *SUMS)',
  written: (n: number, file: string) => `Контролните суми на ${files(n)} се запишани во ${file}`,
  writtenPerFile: (n: number, skipped: number) =>
    form(n, {
      one: `Запишана е ${n} датотека со контролна сума`,
      other: `Запишани се ${n} датотеки со контролни суми`,
    }) +
    (skipped > 0
      ? `, ${skipped} ${form(skipped, { one: 'е задржана', other: 'се задржани' })}`
      : ''),
  copied: (algo: string, name: string) => `${algo} на ${name} е копирано`,
  failed: (reason: string) => `Контролните суми не успеаја: ${reason}`,
  resultTitle: (name: string) => `Контролни суми на ${name}`,
  resultOk: (n: number) => `${files(n)} во ред`,
  resultAllOk: (n: number) =>
    n === 1 ? 'Единствената датотека (1) е во ред.' : `Сите датотеки (${n}) се во ред.`,
  resultProblems: (n: number) => `${n} ${form(n, { one: 'проблем', other: 'проблеми' })}`,
  moreProblems: (n: number) => `… и уште ${n} (не се наведени)`,
  colName: 'Име',
  colStatus: 'Состојба',
  status: {
    mismatch: 'променета',
    missing: 'недостасува',
    unreadable: 'нечитлива',
    invalid: 'не е ред со контролна сума',
    refused: 'надвор од папката – не е прочитана',
  },
  markChanged: 'Означи ги променетите датотеки',
  marked: (n: number) =>
    `${n} ${form(n, { one: 'датотека е означена', other: 'датотеки се означени' })}`,
  cancelled: 'Проверката на контролните суми беше откажана',
};
