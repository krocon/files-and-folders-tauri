import { formatSize, formatCount } from '../../shared/format';
import type { PV_EN } from '../../features/preview/preview-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { dirs, files, form } from './words';

const bytes = (n: number) => `${formatCount(n)} ${form(n, { one: 'байт', other: 'байта' })}`;

export const preview: PartialTranslation<typeof PV_EN> = {
  viewTitle: (name: string) => `Преглед – ${name}`,
  propertiesTitle: (name: string) => `Свойства – ${name}`,
  position: (i: number, n: number) => `${i} / ${n}`,
  previous: 'Предишен файл (←)',
  next: 'Следващ файл (→)',
  encoding: 'Кодиране',
  auto: (detected: string | null) => (detected ? `Авто (${detected})` : 'Авто'),
  mode: 'Показване като',
  modes: { auto: 'Автоматично', text: 'Текст', hex: 'Hex' } as const,
  wrap: 'Пренасяне на редовете',
  find: 'Търсене',
  findPlaceholder: 'Търсене в текста',
  findPrev: 'Предишно съвпадение (Shift+Enter)',
  findNext: 'Следващо съвпадение (Enter)',
  matches: (current: number, count: number, capped: boolean) =>
    count === 0 ? 'Няма съвпадения' : `${current} / ${count}${capped ? '+' : ''}`,
  fit: 'Побиране',
  actual: '100 %',
  zoomIn: 'Увеличаване (+)',
  zoomOut: 'Намаляване (−)',
  close: 'Затваряне',
  copy: 'Копиране',
  copied: 'Копирано в клипборда.',
  loading: 'Зареждане…',
  noFile: 'Поставете курсора върху файл, за да го прегледате.',
  noFolder: 'Папките не могат да се преглеждат – използвайте „Свойства“ (Alt+Enter).',
  folder: 'Папка',
  other: 'Специален файл (устройство, канал или сокет) – не е отворен.',
  quickViewLabel: 'Бърз преглед',
  quickViewEmpty: 'Под курсора няма файл.',
  quickViewClose: 'Затваряне на бързия преглед',
  mismatch: (label: string, ext: string | null) =>
    ext ? `Съдържанието е ${label}, макар че разширението е .${ext}` : `Съдържанието е ${label}`,
  truncated: (shown: number, total: number) =>
    `Показани са първите ${formatSize(shown)} от ${formatSize(total)}`,
  lossy: 'Някои байтове не са валидни в това кодиране (показват се като �).',
  imageSize: (w: number, h: number) => `${w} × ${h} px`,
  imageFailed: 'Изображението не можа да се покаже.',
  // metadata (design 083 E-m)
  metaPane: 'Метаданни',
  tabGeneral: 'Общи',
  tabMetadata: 'Метаданни',
  metaTable: 'Метаданни',
  metaFilter: 'Филтриране на метаданните',
  metaOrderFile: 'Подредба: както във файла',
  metaOrderName: 'Подредба: таг A–Z',
  metaGroup: 'Група',
  metaTag: 'Таг',
  metaValue: 'Стойност',
  metaBinary: '(двоични данни)',
  metaCut: (value: string) => `${value} … (съкратено)`,
  metaNone: 'Този файл няма метаданни.',
  metaUnreadable: 'Метаданните на този файл не можаха да се прочетат.',
  metaUnavailable: 'Тук няма достъп до метаданни.',
  metaCopyValue: 'Копиране на стойността',
  metaCopyPlaceholder: (placeholder: string | null) =>
    placeholder ? `Копиране като заместител: ${placeholder}` : 'Копиране като заместител',
  // properties
  name: 'Име',
  path: 'Път',
  type: 'Тип',
  size: 'Размер',
  bytes: (n: number) => bytes(n),
  created: 'Създаден',
  modified: 'Променен',
  accessed: 'Последен достъп',
  permissions: 'Права за достъп',
  owner: 'Собственик',
  attributes: 'Атрибути',
  linkTarget: 'Цел на връзката',
  dangling: '(целта липсва)',
  readonly: 'Само за четене',
  hidden: 'Скрит',
  system: 'Системен',
  archive: 'Архивен',
  yes: 'да',
  no: 'не',
  unknown: '–',
  calcSize: 'Изчисляване',
  calculating: 'Изчисляване…',
  cancel: 'Отказ',
  dirSizeSoFar: (size: number, f: number, d: number) =>
    `${formatSize(size)}\nв ${files(f, formatCount(f))}, ${dirs(d, formatCount(d))} …`,
  dirSize: (size: number, f: number, d: number, unreadable: number) =>
    `${formatSize(size)} (${bytes(size)})\n` +
    `в ${files(f, formatCount(f))}, ${dirs(d, formatCount(d))}` +
    (unreadable
      ? `, ${formatCount(unreadable)} ${form(unreadable, { one: 'не може да се прочете', other: 'не могат да се прочетат' })}`
      : ''),
  kinds: {
    file: 'Файл',
    directory: 'Папка',
    symlink: 'Символна връзка',
    unknown: 'Неизвестен',
  } as const,
  changeAttributes: 'Промяна…',
  changeAttributesHint: 'Промяна на правата, атрибутите, датата и часа (design 024)',
};
