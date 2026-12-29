import type { OS_EN } from '../../features/osintegration/os-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted } from './words';

const names = counted('назву', 'назви', 'назв');
const paths = counted('шлях', 'шляхи', 'шляхів');
const items = counted('елемента', 'елементів', 'елементів');
const tools = counted('інструмент', 'інструменти', 'інструментів');
const times = counted('раз', 'рази', 'разів');

/** Texts of design 011 (central for prompt 015). */
export const os: PartialTranslation<typeof OS_EN> = {
  drives: 'Диски',
  readingDrives: 'Читання дисків…',
  noDrives: '(не знайдено)',
  notReachable: 'недоступний',
  nothingSelected: 'Нічого не вибрано – позначте елементи або поставте курсор на один із них.',
  noFolder: 'На цій панелі немає відкритої папки.',
  noEditTool: 'Інструмент «edit» не налаштовано (tools.json).',
  copied: (n: number, what: 'names' | 'paths', json: boolean) =>
    `Скопійовано ${what === 'names' ? names(n) : paths(n)}${json ? ' як JSON' : ''}.`,
  pasteNoFiles: 'У буфері обміну немає файлів – спочатку скопіюйте їх у файловому менеджері.',
  pasteGone: 'Файлів із буфера обміну не існує (або вже не існує).',
  pasteSameFolder: 'Файли з буфера обміну вже лежать у цій папці.',
  pasteMissing: (n: number) =>
    `${items(n)} з буфера обміну не існує, ${n === 1 ? 'його' : 'їх'} пропущено.`,
  toolStarted: (label: string, n: number) =>
    n === 1 ? `Запущено: ${label}.` : `Запущено: ${label} (${times(n)}).`,
  toolsHeading: 'Інструменти',
  toolsPalette: 'Відкрити інструментом',
  configTitle: 'Налаштування інструментів',
  configIntro:
    'Інструменти налаштовуються у файлі JSON (програма + список аргументів, заповнювачі {file}, {files}, {name}, {stem}, {ext}, {dir}, {targetDir} в окремих аргументах; нічого не проходить через оболонку). Записи у старому форматі files-and-folders (cmd, para, $file, $dir) перетворюються під час завантаження.',
  configFile: 'Файл',
  configNoFile: '(папка конфігурації застосунку недоступна)',
  openFile: 'Відкрити tools.json',
  reload: 'Перечитати',
  close: 'Закрити',
  warnings: 'Проблеми',
  perFile: (limit: number) => `окремий запуск для кожного елемента, щонайбільше ${limit}`,
  allFiles: (limit: number) => `усі елементи одним запуском, щонайбільше ${limit}`,
  noFiles: 'елементи не потрібні',
  reloaded: (n: number) => `Завантажено ${tools(n)}.`,
  freeOf: (free: string, total: string) => `вільно ${free} з ${total}`,
};
