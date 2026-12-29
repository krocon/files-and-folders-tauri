import { formatSize, formatCount } from '../../shared/format';
import type { PV_EN } from '../../features/preview/preview-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted, filesLoc, foldersLoc } from './words';

const countBytes = counted('байт', 'байты', 'байтаў');

/** Texts of the viewer, quick view and properties (central, i18n in 015). */
export const preview: PartialTranslation<typeof PV_EN> = {
  viewTitle: (name: string) => `Прагляд – ${name}`,
  propertiesTitle: (name: string) => `Уласцівасці – ${name}`,
  position: (i: number, n: number) => `${i} / ${n}`,
  previous: 'Папярэдні файл (←)',
  next: 'Наступны файл (→)',
  encoding: 'Кадзіроўка',
  auto: (detected: string | null) => (detected ? `Аўта (${detected})` : 'Аўта'),
  mode: 'Паказаць як',
  modes: { auto: 'Аўтаматычна', text: 'Тэкст', hex: 'Hex' } as const,
  wrap: 'Пераносіць радкі',
  find: 'Знайсці',
  findPlaceholder: 'Знайсці ў тэксце',
  findPrev: 'Папярэдняе супадзенне (Shift+Enter)',
  findNext: 'Наступнае супадзенне (Enter)',
  matches: (current: number, count: number, capped: boolean) =>
    count === 0 ? 'Супадзенняў няма' : `${current} / ${count}${capped ? '+' : ''}`,
  fit: 'Па памеры акна',
  actual: '100 %',
  zoomIn: 'Павялічыць (+)',
  zoomOut: 'Паменшыць (−)',
  close: 'Закрыць',
  copy: 'Капіяваць',
  copied: 'Скапіявана ў буфер абмену.',
  loading: 'Загрузка…',
  noFile: 'Пастаўце курсор на файл, каб прагледзець яго.',
  noFolder: 'Папкі нельга прагледзець – скарыстайцеся «Уласцівасцямі» (Alt+Enter).',
  folder: 'Папка',
  other: 'Спецыяльны файл (прылада, канал або сокет) – не адкрыты.',
  quickViewLabel: 'Хуткі прагляд',
  quickViewEmpty: 'Пад курсорам няма файла.',
  quickViewClose: 'Закрыць хуткі прагляд',
  mismatch: (label: string, ext: string | null) =>
    ext ? `Змесціва – ${label}, хоць пашырэнне .${ext}` : `Змесціва – ${label}`,
  truncated: (shown: number, total: number) =>
    `Паказаны першыя ${formatSize(shown)} з ${formatSize(total)}`,
  lossy: 'Некаторыя байты несапраўдныя ў гэтай кадзіроўцы (паказаны як �).',
  imageSize: (w: number, h: number) => `${w} × ${h} пкс`,
  imageFailed: 'Не ўдалося паказаць выяву.',
  // metadata (design 083 E-m)
  metaPane: 'Метаданыя',
  tabGeneral: 'Агульныя',
  tabMetadata: 'Метаданыя',
  metaTable: 'Метаданыя',
  metaFilter: 'Фільтр метаданых',
  metaOrderFile: 'Парадак: як у файле',
  metaOrderName: 'Парадак: тэг A–Z',
  metaGroup: 'Група',
  metaTag: 'Тэг',
  metaValue: 'Значэнне',
  metaBinary: '(двайковае)',
  metaCut: (value: string) => `${value} … (скарочана)`,
  metaNone: 'У гэтым файле няма метаданых.',
  metaUnreadable: 'Не ўдалося прачытаць метаданыя гэтага файла.',
  metaUnavailable: 'Метаданыя тут недаступныя.',
  metaCopyValue: 'Капіяваць значэнне',
  metaCopyPlaceholder: (placeholder: string | null) =>
    placeholder ? `Капіяваць як падстаноўку: ${placeholder}` : 'Капіяваць як падстаноўку',
  // properties
  name: 'Назва',
  path: 'Шлях',
  type: 'Тып',
  size: 'Памер',
  bytes: (n: number) => countBytes(n, formatCount(n)),
  created: 'Створана',
  modified: 'Зменена',
  accessed: 'Апошні доступ',
  permissions: 'Правы доступу',
  owner: 'Уладальнік',
  attributes: 'Атрыбуты',
  linkTarget: 'Аб’ект спасылкі',
  dangling: '(аб’ект адсутнічае)',
  readonly: 'Толькі для чытання',
  hidden: 'Схаваны',
  system: 'Сістэмны',
  archive: 'Архіўны',
  yes: 'так',
  no: 'не',
  unknown: '–',
  calcSize: 'Вылічыць',
  calculating: 'Вылічэнне…',
  cancel: 'Скасаваць',
  dirSizeSoFar: (bytes: number, files: number, dirs: number) =>
    `${formatSize(bytes)}\nу ${filesLoc(files, formatCount(files))}, ${foldersLoc(dirs, formatCount(dirs))} …`,
  dirSize: (bytes: number, files: number, dirs: number, unreadable: number) =>
    `${formatSize(bytes)} (${countBytes(bytes, formatCount(bytes))})\n` +
    `у ${filesLoc(files, formatCount(files))}, ${foldersLoc(dirs, formatCount(dirs))}` +
    (unreadable ? `, не чытаецца: ${formatCount(unreadable)}` : ''),
  kinds: {
    file: 'Файл',
    directory: 'Папка',
    symlink: 'Сімвалічная спасылка',
    unknown: 'Невядома',
  } as const,
  changeAttributes: 'Змяніць…',
  changeAttributesHint: 'Змяніць правы доступу, атрыбуты і час',
};
