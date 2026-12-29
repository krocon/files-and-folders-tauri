import { formatSize, formatCount } from '../../shared/format';
import type { PV_EN } from '../../features/preview/preview-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted, filesLoc, foldersLoc } from './words';

const bytes = (n: number) => counted('байт', 'байти', 'байтів')(n, formatCount(n));

/** Texts of the viewer, quick view and properties (central, i18n in 015). */
export const preview: PartialTranslation<typeof PV_EN> = {
  viewTitle: (name: string) => `Перегляд – ${name}`,
  propertiesTitle: (name: string) => `Властивості – ${name}`,
  position: (i: number, n: number) => `${i} / ${n}`,
  previous: 'Попередній файл (←)',
  next: 'Наступний файл (→)',
  encoding: 'Кодування',
  auto: (detected: string | null) => (detected ? `Авто (${detected})` : 'Авто'),
  mode: 'Показати як',
  modes: { auto: 'Автоматично', text: 'Текст', hex: 'Hex' } as const,
  wrap: 'Переносити рядки',
  find: 'Знайти',
  findPlaceholder: 'Знайти в тексті',
  findPrev: 'Попередній збіг (Shift+Enter)',
  findNext: 'Наступний збіг (Enter)',
  matches: (current: number, count: number, capped: boolean) =>
    count === 0 ? 'Немає збігів' : `${current} / ${count}${capped ? '+' : ''}`,
  fit: 'Умістити',
  actual: '100 %',
  zoomIn: 'Збільшити (+)',
  zoomOut: 'Зменшити (−)',
  close: 'Закрити',
  copy: 'Копіювати',
  copied: 'Скопійовано в буфер обміну.',
  loading: 'Завантаження…',
  noFile: 'Поставте курсор на файл, щоб переглянути його.',
  noFolder: 'Папки не можна переглянути – скористайтеся властивостями (Alt+Enter).',
  folder: 'Папка',
  other: 'Спеціальний файл (пристрій, канал або сокет) – не відкрито.',
  quickViewLabel: 'Швидкий перегляд',
  quickViewEmpty: 'Під курсором немає файлу.',
  quickViewClose: 'Закрити швидкий перегляд',
  mismatch: (label: string, ext: string | null) =>
    ext ? `Вміст – ${label}, хоча розширення вказує на .${ext}` : `Вміст – ${label}`,
  truncated: (shown: number, total: number) =>
    `Показано перші ${formatSize(shown)} з ${formatSize(total)}`,
  lossy: 'Деякі байти недійсні в цьому кодуванні (показано як �).',
  imageSize: (w: number, h: number) => `${w} × ${h} пкс`,
  imageFailed: 'Не вдалося показати зображення.',
  // metadata (design 083 E-m)
  metaPane: 'Метадані',
  tabGeneral: 'Загальне',
  tabMetadata: 'Метадані',
  metaTable: 'Метадані',
  metaFilter: 'Фільтрувати метадані',
  metaOrderFile: 'Порядок: як у файлі',
  metaOrderName: 'Порядок: тег A–Z',
  metaGroup: 'Група',
  metaTag: 'Тег',
  metaValue: 'Значення',
  metaBinary: '(двійкове)',
  metaCut: (value: string) => `${value} … (скорочено)`,
  metaNone: 'У цьому файлі немає метаданих.',
  metaUnreadable: 'Не вдалося прочитати метадані цього файлу.',
  metaUnavailable: 'Метадані тут недоступні.',
  metaCopyValue: 'Копіювати значення',
  metaCopyPlaceholder: (placeholder: string | null) =>
    placeholder ? `Копіювати як заповнювач: ${placeholder}` : 'Копіювати як заповнювач',
  // properties
  name: 'Назва',
  path: 'Шлях',
  type: 'Тип',
  size: 'Розмір',
  bytes,
  created: 'Створено',
  modified: 'Змінено',
  accessed: 'Останній доступ',
  permissions: 'Права доступу',
  owner: 'Власник',
  attributes: 'Атрибути',
  linkTarget: 'Ціль посилання',
  dangling: '(цілі не існує)',
  readonly: 'Лише для читання',
  hidden: 'Прихований',
  system: 'Системний',
  archive: 'Архівний',
  yes: 'так',
  no: 'ні',
  unknown: '–',
  calcSize: 'Обчислити',
  calculating: 'Обчислення…',
  cancel: 'Скасувати',
  dirSizeSoFar: (size: number, files: number, dirs: number) =>
    `${formatSize(size)}\nу ${filesLoc(files, formatCount(files))}, ${foldersLoc(dirs, formatCount(dirs))} …`,
  dirSize: (size: number, files: number, dirs: number, unreadable: number) =>
    `${formatSize(size)} (${bytes(size)})\n` +
    `у ${filesLoc(files, formatCount(files))}, ${foldersLoc(dirs, formatCount(dirs))}` +
    (unreadable ? `, не читається: ${formatCount(unreadable)}` : ''),
  kinds: {
    file: 'Файл',
    directory: 'Папка',
    symlink: 'Символічне посилання',
    unknown: 'Невідомо',
  } as const,
  changeAttributes: 'Змінити…',
  changeAttributesHint: 'Змінити права доступу, атрибути й час (design 024)',
};
