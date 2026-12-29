import type { CS_EN } from '../../features/checksum/checksum-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted, entries, files, filesGen, form, problems } from './words';

/** Texts of the checksum dialogs and reports (design 039). */
export const checksum: PartialTranslation<typeof CS_EN> = {
  title: (n: number) => `Стварыць кантрольныя сумы – ${entries(n)}`,
  algo: 'Алгарытм',
  output: 'Запісаць',
  outputList: 'Адзін файл кантрольных сум для ўсіх',
  outputPerFile: 'Асобны файл кантрольнай сумы побач з кожным файлам',
  name: 'Назва файла',
  inFolder: 'У папцы',
  exists: 'Файл існуе – замяніць яго',
  perFileHelp: 'Наяўныя файлы кантрольных сум захоўваюцца.',
  foldersHelp: 'Папкі ўключаюцца з усімі файламі ўнутры; спасылкі прапускаюцца.',
  cancel: 'Скасаваць',
  create: 'Стварыць',
  close: 'Закрыць',
  noFolder: 'На гэтай панэлі няма адкрытай папкі',
  nothingSelected: 'Нічога не выбрана',
  noFile: 'Курсор стаіць не на файле',
  noChecksumFile:
    'Курсор стаіць не на файле кантрольных сум (.md5, .sha1, .sha256, .sha512, *SUMS)',
  written: (n: number, file: string) => `Кантрольныя сумы ${filesGen(n)} запісаны ў ${file}`,
  writtenPerFile: (n: number, skipped: number) =>
    `${form(n, { one: 'Запісаны', few: 'Запісаны', other: 'Запісана' })} ${counted(
      'файл кантрольнай сумы',
      'файлы кантрольных сум',
      'файлаў кантрольных сум',
    )(n)}` + (skipped > 0 ? `, захавана наяўных: ${skipped}` : ''),
  copied: (algo: string, name: string) => `${algo} файла ${name} скапіявана`,
  failed: (reason: string) => `Не ўдалося апрацаваць кантрольныя сумы: ${reason}`,
  // verify
  resultTitle: (name: string) => `Кантрольныя сумы: ${name}`,
  resultOk: (n: number) => `${files(n)} без памылак`,
  resultAllOk: (n: number) => `Усё супадае: ${files(n)}.`,
  resultProblems: (n: number) => problems(n),
  moreProblems: (n: number) => `… і яшчэ ${n} (не паказаны)`,
  colName: 'Назва',
  colStatus: 'Стан',
  status: {
    mismatch: 'зменены',
    missing: 'адсутнічае',
    unreadable: 'не чытаецца',
    invalid: 'не радок кантрольнай сумы',
    refused: 'па-за папкай – не прачытаны',
  },
  markChanged: 'Пазначыць змененыя файлы',
  marked: (n: number) =>
    `${form(n, { one: 'Пазначаны', few: 'Пазначаны', other: 'Пазначана' })} ${files(n)}`,
  cancelled: 'Праверка кантрольных сум скасавана',
};
