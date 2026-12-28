import type { CS_EN } from '../../features/checksum/checksum-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted, entries, files, filesGen, problems } from './words';

const checksumFiles = counted(
  'файл контрольних сум',
  'файли контрольних сум',
  'файлів контрольних сум',
);

/** Texts of the checksum dialogs and reports (design 039). */
export const checksum: PartialTranslation<typeof CS_EN> = {
  title: (n: number) => `Створити контрольні суми – ${entries(n)}`,
  algo: 'Алгоритм',
  output: 'Записати',
  outputList: 'Один файл контрольних сум для всіх',
  outputPerFile: 'Окремий файл контрольної суми поруч із кожним файлом',
  name: 'Назва файлу',
  inFolder: 'У папці',
  exists: 'Файл уже існує – замінити його',
  perFileHelp: 'Наявні файли контрольних сум залишаться без змін.',
  foldersHelp: 'Папки враховуються з усіма файлами в них; посилання пропускаються.',
  cancel: 'Скасувати',
  create: 'Створити',
  close: 'Закрити',
  noFolder: 'На цій панелі немає відкритої папки',
  nothingSelected: 'Нічого не вибрано',
  noFile: 'Курсор стоїть не на файлі',
  noChecksumFile:
    'Курсор стоїть не на файлі контрольних сум (.md5, .sha1, .sha256, .sha512, *SUMS)',
  written: (n: number, file: string) => `Контрольні суми ${filesGen(n)} записано у ${file}`,
  writtenPerFile: (n: number, skipped: number) =>
    `Записано ${checksumFiles(n)}` + (skipped > 0 ? `, залишено без змін: ${skipped}` : ''),
  copied: (algo: string, name: string) => `Скопійовано ${algo} файлу ${name}`,
  failed: (reason: string) => `Помилка контрольних сум: ${reason}`,
  // verify
  resultTitle: (name: string) => `Контрольні суми з ${name}`,
  resultOk: (n: number) => `${files(n)} – OK`,
  resultAllOk: (n: number) => (n === 1 ? '1 файл – OK.' : `Усі ${files(n)} – OK.`),
  resultProblems: (n: number) => problems(n),
  moreProblems: (n: number) => `… і ще ${n} (не показано)`,
  colName: 'Назва',
  colStatus: 'Стан',
  status: {
    mismatch: 'змінено',
    missing: 'немає',
    unreadable: 'не читається',
    invalid: 'не рядок контрольної суми',
    refused: 'поза папкою – не прочитано',
  },
  markChanged: 'Позначити змінені файли',
  marked: (n: number) => `Позначено ${files(n)}`,
  cancelled: 'Перевірку контрольних сум скасовано',
};
