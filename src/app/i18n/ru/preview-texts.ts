import type { PartialTranslation } from '../../core/i18n/i18n';
import { formatCount, formatSize } from '../../shared/format';
import type { PV_EN } from '../../features/preview/preview-texts';

const ruForm = (n: number, one: string, few: string, many: string): string => {
  const abs = Math.abs(n);
  const mod10 = abs % 10;
  const mod100 = abs % 100;
  if (mod10 === 1 && mod100 !== 11) return one;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
  return many;
};

/** Русские тексты просмотра, быстрого просмотра и свойств (design 015). */
export const preview: PartialTranslation<typeof PV_EN> = {
  viewTitle: (name) => `Просмотр – ${name}`,
  propertiesTitle: (name) => `Свойства – ${name}`,
  position: (i, n) => `${i} / ${n}`,
  previous: 'Предыдущий файл (←)',
  next: 'Следующий файл (→)',
  encoding: 'Кодировка',
  auto: (detected) => (detected ? `Авто (${detected})` : 'Авто'),
  mode: 'Показать как',
  modes: { auto: 'Автоматически', text: 'Текст', hex: 'Hex' },
  wrap: 'Перенос строк',
  find: 'Найти',
  findPlaceholder: 'Найти в тексте',
  findPrev: 'Предыдущее совпадение (Shift+Enter)',
  findNext: 'Следующее совпадение (Enter)',
  matches: (current, count, capped) =>
    count === 0 ? 'Нет совпадений' : `${current} / ${count}${capped ? '+' : ''}`,
  fit: 'По размеру',
  actual: '100 %',
  zoomIn: 'Увеличить (+)',
  zoomOut: 'Уменьшить (−)',
  close: 'Закрыть',
  copy: 'Копировать',
  copied: 'Скопировано в буфер обмена.',
  loading: 'Загрузка…',
  noFile: 'Наведите курсор на файл, чтобы открыть его для просмотра.',
  noFolder: 'Папки нельзя просматривать – используйте Свойства (Alt+Enter).',
  folder: 'Папка',
  other: 'Специальный файл (устройство, канал или сокет) – не открыт.',
  quickViewLabel: 'Быстрый просмотр',
  quickViewEmpty: 'Под курсором нет файла.',
  quickViewClose: 'Закрыть быстрый просмотр',
  mismatch: (label, ext) =>
    ext ? `Содержимое — ${label}, хотя расширение указывает .${ext}` : `Содержимое — ${label}`,
  truncated: (shown, total) => `Показаны первые ${formatSize(shown)} из ${formatSize(total)}`,
  lossy: 'Некоторые байты недопустимы в этой кодировке (показаны как \uFFFD).',
  imageSize: (w, h) => `${w} × ${h} px`,
  imageFailed: 'Не удалось отобразить изображение.',
  metaPane: 'Метаданные',
  tabGeneral: 'Общие',
  tabMetadata: 'Метаданные',
  metaTable: 'Метаданные',
  metaFilter: 'Фильтр метаданных',
  metaOrderFile: 'Порядок: как в файле',
  metaOrderName: 'Порядок: тег A–Z',
  metaGroup: 'Группа',
  metaTag: 'Тег',
  metaValue: 'Значение',
  metaBinary: '(двоичные данные)',
  metaCut: (value) => `${value} … (сокращено)`,
  metaNone: 'В этом файле нет метаданных.',
  metaUnreadable: 'Не удалось прочитать метаданные этого файла.',
  metaUnavailable: 'Метаданные здесь недоступны.',
  metaCopyValue: 'Копировать значение',
  metaCopyPlaceholder: (placeholder) =>
    placeholder ? `Копировать как подстановку: ${placeholder}` : 'Копировать как подстановку',
  name: 'Имя',
  path: 'Путь',
  type: 'Тип',
  size: 'Размер',
  bytes: (n) => `${formatCount(n)} ${ruForm(n, 'байт', 'байта', 'байт')}`,
  created: 'Создан',
  modified: 'Изменён',
  accessed: 'Открыт',
  permissions: 'Права',
  owner: 'Владелец',
  attributes: 'Атрибуты',
  linkTarget: 'Цель ссылки',
  dangling: '(цель отсутствует)',
  readonly: 'Только чтение',
  hidden: 'Скрытый',
  system: 'Системный',
  archive: 'Архивный',
  yes: 'да',
  no: 'нет',
  unknown: '–',
  calcSize: 'Вычислить',
  calculating: 'Вычисление…',
  cancel: 'Отмена',
  dirSizeSoFar: (bytes, files, dirs) =>
    `${formatSize(bytes)}\nв ${formatCount(files)} ${ruForm(files, 'файле', 'файлах', 'файлах')}, ${formatCount(dirs)} ${ruForm(dirs, 'папке', 'папках', 'папках')} …`,
  dirSize: (bytes, files, dirs, unreadable) =>
    `${formatSize(bytes)} (${formatCount(bytes)} ${ruForm(bytes, 'байт', 'байта', 'байт')})\n` +
    `в ${formatCount(files)} ${ruForm(files, 'файле', 'файлах', 'файлах')}, ${formatCount(dirs)} ${ruForm(dirs, 'папке', 'папках', 'папках')}` +
    (unreadable ? `, не удалось прочитать: ${formatCount(unreadable)}` : ''),
  kinds: {
    file: 'Файл',
    directory: 'Папка',
    symlink: 'Символическая ссылка',
    unknown: 'Неизвестно',
  },
  changeAttributes: 'Изменить…',
  changeAttributesHint: 'Изменить права, атрибуты и время',
};
