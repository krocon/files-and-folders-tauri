import type { PartialTranslation } from '../../core/i18n/i18n';
import type { CS_EN } from '../../features/checksum/checksum-texts';

function ru(n: number, one: string, few: string, many: string): string {
  const abs = Math.abs(n);
  const mod10 = abs % 10;
  const mod100 = abs % 100;
  if (mod10 === 1 && mod100 !== 11) return `${n} ${one}`;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return `${n} ${few}`;
  return `${n} ${many}`;
}

const files = (n: number) => ru(n, 'файл', 'файла', 'файлов');
const filesGen = (n: number) =>
  Math.abs(n) % 10 === 1 && Math.abs(n) % 100 !== 11 ? `${n} файла` : `${n} файлов`;

function ruWrittenPerFile(n: number): string {
  const abs = Math.abs(n);
  const mod10 = abs % 10;
  const mod100 = abs % 100;
  if (mod10 === 1 && mod100 !== 11) return `Записан ${n} файл контрольных сумм`;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) {
    return `Записано ${n} файла контрольных сумм`;
  }
  return `Записано ${n} файлов контрольных сумм`;
}

function ruMarked(n: number): string {
  const abs = Math.abs(n);
  const mod10 = abs % 10;
  const mod100 = abs % 100;
  if (mod10 === 1 && mod100 !== 11) return `Отмечен ${n} файл`;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return `Отмечено ${n} файла`;
  return `Отмечено ${n} файлов`;
}

/** Русские тексты контрольных сумм (design 039). */
export const checksum: PartialTranslation<typeof CS_EN> = {
  title: (n) => `Создать контрольные суммы – ${ru(n, 'элемент', 'элемента', 'элементов')}`,
  algo: 'Алгоритм',
  output: 'Запись',
  outputList: 'Один файл контрольных сумм для всех',
  outputPerFile: 'Отдельный файл контрольной суммы рядом с каждым файлом',
  name: 'Имя файла',
  inFolder: 'В папке',
  exists: 'Файл уже существует – заменить',
  perFileHelp: 'Существующие файлы контрольных сумм сохраняются.',
  foldersHelp: 'Папки включаются со всеми файлами внутри; ссылки пропускаются.',
  cancel: 'Отмена',
  create: 'Создать',
  close: 'Закрыть',
  noFolder: 'Эта панель не отображает папку',
  nothingSelected: 'Ничего не выбрано',
  noFile: 'Курсор не находится на файле',
  noChecksumFile:
    'Курсор не находится на файле контрольных сумм (.md5, .sha1, .sha256, .sha512, *SUMS)',
  written: (n, file) => `Контрольные суммы ${filesGen(n)} записаны в ${file}`,
  writtenPerFile: (n, skipped) =>
    ruWrittenPerFile(n) + (skipped > 0 ? `, сохранено ${skipped}` : ''),
  copied: (algo, name) => `${algo} для ${name} скопирована`,
  failed: (reason) => `Ошибка контрольных сумм: ${reason}`,
  resultTitle: (name) => `Контрольные суммы: ${name}`,
  resultOk: (n) => `${files(n)} OK`,
  resultAllOk: (n) => (n === 1 ? 'Файл в порядке.' : `Все файлы (${n}) в порядке.`),
  resultProblems: (n) => ru(n, 'проблема', 'проблемы', 'проблем'),
  moreProblems: (n) => `… и ещё ${n} (не показаны)`,
  colName: 'Имя',
  colStatus: 'Статус',
  status: {
    mismatch: 'изменён',
    missing: 'отсутствует',
    unreadable: 'нечитаем',
    invalid: 'не строка контрольной суммы',
    refused: 'за пределами папки – не прочитан',
  },
  markChanged: 'Отметить изменённые файлы',
  marked: (n) => ruMarked(n),
  cancelled: 'Проверка контрольных сумм отменена',
};
