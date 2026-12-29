import type { PartialTranslation } from '../../core/i18n/i18n';
import type { CONFIG_EN } from '../../features/config/config-texts';

function ru(n: number, one: string, few: string, many: string): string {
  const abs = Math.abs(n);
  const mod10 = abs % 10;
  const mod100 = abs % 100;
  if (mod10 === 1 && mod100 !== 11) return `${n} ${one}`;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return `${n} ${few}`;
  return `${n} ${many}`;
}

/** Русские тексты дизайна 022 (кнопки и типы файлов). */
export const config: PartialTranslation<typeof CONFIG_EN> = {
  what: { buttons: 'конфигурация кнопок', fileTypes: 'типы файлов' },
  loadFailed: (what, reason) =>
    what === 'buttons'
      ? `Не удалось загрузить конфигурацию кнопок: ${reason}`
      : `Не удалось загрузить типы файлов: ${reason}`,
  brokenKept: (file, bad) =>
    `Файл ${file} некорректен; используются значения по умолчанию. Старый файл сохранён как ${bad}.`,
  brokenStayed: (file) =>
    `Файл ${file} некорректен; используются значения по умолчанию, изменения в этой сессии не сохраняются.`,
  unreadable: (file) =>
    `Не удалось прочитать ${file}; используются значения по умолчанию, изменения в этой сессии не сохраняются.`,
  unknownIds: (ids) => `В buttons.json указаны неизвестные действия; они пропущены: ${ids}`,
  saveFailed: (reason) => `Ошибка сохранения: ${reason}`,
  fullscreenFailed: (reason) => `Не удалось переключить полноэкранный режим: ${reason}`,
  cancel: 'Отмена',
  save: 'Сохранить',
  moveUp: 'Вверх',
  moveDown: 'Вниз',
  remove: 'Удалить',
  add: 'Добавить',
  buttonsTitle: 'Настройка кнопок',
  buttonsIntro:
    'Функциональные кнопки нижней панели, по одному набору для каждой удерживаемой клавиши-модификатора. Изменения сохраняются в buttons.json.',
  setsLabel: 'Наборы модификаторов',
  setName: (set, platform) =>
    ({
      default: 'Без модификатора',
      shift: 'С Shift',
      ctrl: 'С Ctrl',
      alt: platform === 'macos' ? 'С ⌥ Option' : 'С Alt',
      cmd: 'С ⌘ Command',
    })[set],
  changed: 'изменено',
  preview: 'Предпросмотр',
  slots: 'Кнопки этого набора',
  slotsHelp: 'Стрелки выбирают, Alt+стрелка вверх/вниз перемещает, Delete удаляет.',
  noSlots: 'В этом наборе нет кнопок.',
  action: 'Действие',
  actionPlaceholder: 'Поиск действия…',
  noMatch: 'Действие не найдено',
  replace: 'Заменить',
  problemNone: 'Сначала выберите действие.',
  problemFull: (max) =>
    `Не более ${max} ${Math.abs(max) % 10 === 1 && Math.abs(max) % 100 !== 11 ? 'кнопки' : 'кнопок'} в наборе.`,
  problemPresent: 'Это действие уже есть в наборе.',
  resetSet: 'Сбросить этот набор',
  resetAll: 'Сбросить все наборы',
  unknownNotice: (ids) => `Неизвестные действия из buttons.json были пропущены: ${ids}`,
  typesTitle: 'Типы файлов',
  typesIntro:
    'Категории расширений файлов: значок и цвет в списке файлов, а также заготовки для выделения по типу. Для расширения действует первая подходящая категория. Изменения сохраняются в filetypes.json.',
  categories: 'Категории',
  categoriesHelp: 'Стрелки выбирают, Alt+стрелка вверх/вниз перемещает.',
  name: 'Имя',
  extensions: 'Расширения',
  extensionsHelp: 'Через пробел, запятую или с новой строки, напр. .cbz .cbr',
  icon: 'Значок',
  color: 'Цвет',
  noColor: 'Нет (цвет текста)',
  newType: 'Новый тип',
  extensionCount: (n) => ru(n, 'расширение', 'расширения', 'расширений'),
  labelMissing: 'Не указано имя.',
  labelTooLong: (max) => `Имя слишком длинное (макс. ${ru(max, 'символ', 'символа', 'символов')}).`,
  labelTaken: 'Другая категория уже имеет это имя.',
  tooManyExtensions: (max) => `Слишком много расширений (макс. ${max}).`,
  invalidExtensions: (list) => `Не является расширением: ${list}`,
  fixProblems: 'Сначала исправьте отмеченные категории.',
  resetDefaults: 'Сбросить по умолчанию',
  everything: 'Всё',
  builtInLabels: {
    movies: 'Фильмы',
    audio: 'Аудио',
    images: 'Изображения',
    documents: 'Документы',
    archives: 'Архивы',
    code: 'Исходный код',
    executables: 'Программы',
    fonts: 'Шрифты',
    ebooks: 'Электронные книги',
    design: 'Файлы дизайна',
    '3d': '3D-модели',
  },
  colorNames: {
    folder: 'Папка',
    document: 'Документ',
    image: 'Изображение',
    video: 'Видео',
    audio: 'Музыка',
    archive: 'Архив',
    code: 'Исходный код',
    executable: 'Программа',
  },
  iconNames: {
    'fa-file-o': 'Файл',
    'fa-file-text-o': 'Текстовый файл',
    'fa-file-video-o': 'Видеофайл',
    'fa-file-audio-o': 'Аудиофайл',
    'fa-file-image-o': 'Файл изображения',
    'fa-file-archive-o': 'Файл архива',
    'fa-file-code-o': 'Файл кода',
    'fa-file-pdf-o': 'Файл PDF',
    'fa-file-word-o': 'Файл Word',
    'fa-file-excel-o': 'Таблица',
    'fa-file-powerpoint-o': 'Презентация',
    'fa-cogs': 'Шестерёнки',
    'fa-font': 'Шрифт',
    'fa-book': 'Книга',
    'fa-paint-brush': 'Кисть',
    'fa-cube': 'Куб',
    'fa-database': 'База данных',
    'fa-music': 'Нота',
    'fa-film': 'Киноплёнка',
    'fa-picture-o': 'Картинка',
    'fa-terminal': 'Терминал',
    'fa-envelope-o': 'Конверт',
    'fa-globe': 'Глобус',
    'fa-lock': 'Замок',
    'fa-gamepad': 'Геймпад',
    'fa-camera': 'Камера',
    'fa-table': 'Таблица',
    'fa-key': 'Ключ',
    'fa-calendar-o': 'Календарь',
    'fa-certificate': 'Сертификат',
  },
};
