import type { ConfigFileId, CONFIG_EN } from '../../features/config/config-texts';
import type { ModifierSet } from '../../features/workspace/button-bar/button-config';
import type { Platform } from '../../core/actions/platform';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted } from './words';

const symbols = counted('символ', 'символи', 'символів');

/** Nominative and accusative are the same. */
const WHAT: Readonly<Record<ConfigFileId, string>> = {
  buttons: 'налаштування кнопок',
  fileTypes: 'типи файлів',
};

/** Texts of design 022 (button and file type configuration). */
export const config: PartialTranslation<typeof CONFIG_EN> = {
  what: WHAT,
  loadFailed: (what: ConfigFileId, reason: string) =>
    `Не вдалося завантажити ${WHAT[what]}: ${reason}`,
  brokenKept: (file: string, bad: string) =>
    `Файл ${file} був недійсним; використовуються типові значення. Старий файл збережено як ${bad}.`,
  brokenStayed: (file: string) =>
    `Файл ${file} був недійсним; використовуються типові значення, зміни в цьому сеансі не зберігаються.`,
  unreadable: (file: string) =>
    `Не вдалося прочитати ${file}; використовуються типові значення, зміни в цьому сеансі не зберігаються.`,
  unknownIds: (ids: string) => `У buttons.json є невідомі дії; їх пропущено: ${ids}`,
  saveFailed: (reason: string) => `Не вдалося зберегти: ${reason}`,
  fullscreenFailed: (reason: string) => `Не вдалося перемкнути повноекранний режим: ${reason}`,
  cancel: 'Скасувати',
  save: 'Зберегти',
  moveUp: 'Перемістити вгору',
  moveDown: 'Перемістити вниз',
  remove: 'Вилучити',
  add: 'Додати',
  // button configuration
  buttonsTitle: 'Налаштування кнопок',
  buttonsIntro:
    'Функціональні кнопки нижнього рядка, по одному набору для кожної утримуваної клавіші-модифікатора. Ваші зміни зберігаються в buttons.json.',
  setsLabel: 'Набори за модифікаторами',
  setName: (set: ModifierSet, platform: Platform) =>
    ({
      default: 'Без модифікатора',
      shift: 'Із Shift',
      ctrl: 'Із Ctrl',
      alt: platform === 'macos' ? 'Із ⌥ Option' : 'Із Alt',
      cmd: 'Із ⌘ Command',
    })[set],
  changed: 'змінено',
  preview: 'Попередній перегляд',
  slots: 'Кнопки цього набору',
  slotsHelp: 'Клавіші зі стрілками вибирають, Alt+↑/↓ переміщує, Delete вилучає.',
  noSlots: 'У цьому наборі немає кнопок.',
  action: 'Дія',
  actionPlaceholder: 'Знайти дію…',
  noMatch: 'Дію не знайдено',
  replace: 'Замінити',
  problemNone: 'Спочатку виберіть дію.',
  problemFull: (max: number) =>
    `Щонайбільше ${counted('кнопка', 'кнопки', 'кнопок')(max)} на набір.`,
  problemPresent: 'Ця дія вже є в наборі.',
  resetSet: 'Скинути цей набір',
  resetAll: 'Скинути всі набори',
  unknownNotice: (ids: string) => `Невідомі дії в buttons.json пропущено: ${ids}`,
  // file types
  typesTitle: 'Типи файлів',
  typesIntro:
    'Категорії розширень файлів: піктограма й колір у списку файлів та готові маски для позначення за типом. Для розширення діє перша категорія. Ваші зміни зберігаються в filetypes.json.',
  categories: 'Категорії',
  categoriesHelp: 'Клавіші зі стрілками вибирають, Alt+↑/↓ переміщує.',
  name: 'Назва',
  extensions: 'Розширення',
  extensionsHelp: 'Через пробіл, кому або з нового рядка, напр. .cbz .cbr',
  icon: 'Піктограма',
  color: 'Колір',
  noColor: 'Немає (колір тексту)',
  newType: 'Новий тип',
  extensionCount: (n: number) => counted('розширення', 'розширення', 'розширень')(n),
  labelMissing: 'Немає назви.',
  labelTooLong: (max: number) => `Назва задовга (макс. ${symbols(max)}).`,
  labelTaken: 'Інша категорія вже має таку назву.',
  tooManyExtensions: (max: number) => `Забагато розширень (макс. ${max}).`,
  invalidExtensions: (list: string) => `Не є розширенням: ${list}`,
  fixProblems: 'Спочатку виправте позначені категорії.',
  resetDefaults: 'Повернути типові значення',
  everything: 'Усе',
  builtInLabels: {
    movies: 'Фільми',
    audio: 'Аудіо',
    images: 'Зображення',
    documents: 'Документи',
    archives: 'Архіви',
    code: 'Вихідний код',
    executables: 'Програми',
    fonts: 'Шрифти',
    ebooks: 'Електронні книги',
    design: 'Файли дизайну',
    '3d': '3D-моделі',
  } as Readonly<Record<string, string>>,
  colorNames: {
    folder: 'Папка',
    document: 'Документ',
    image: 'Зображення',
    video: 'Відео',
    audio: 'Музика',
    archive: 'Архів',
    code: 'Вихідний код',
    executable: 'Програма',
  } as Readonly<Record<string, string>>,
  iconNames: {
    'fa-file-o': 'Файл',
    'fa-file-text-o': 'Текстовий файл',
    'fa-file-video-o': 'Відеофайл',
    'fa-file-audio-o': 'Аудіофайл',
    'fa-file-image-o': 'Файл зображення',
    'fa-file-archive-o': 'Файл архіву',
    'fa-file-code-o': 'Файл коду',
    'fa-file-pdf-o': 'Файл PDF',
    'fa-file-word-o': 'Файл Word',
    'fa-file-excel-o': 'Електронна таблиця',
    'fa-file-powerpoint-o': 'Презентація',
    'fa-cogs': 'Шестерні',
    'fa-font': 'Шрифт',
    'fa-book': 'Книга',
    'fa-paint-brush': 'Пензель',
    'fa-cube': 'Куб',
    'fa-database': 'База даних',
    'fa-music': 'Нота',
    'fa-film': 'Кіноплівка',
    'fa-picture-o': 'Картинка',
    'fa-terminal': 'Термінал',
    'fa-envelope-o': 'Конверт',
    'fa-globe': 'Глобус',
    'fa-lock': 'Замок',
    'fa-gamepad': 'Геймпад',
    'fa-camera': 'Фотоапарат',
    'fa-table': 'Таблиця',
    'fa-key': 'Ключ',
    'fa-calendar-o': 'Календар',
    'fa-certificate': 'Сертифікат',
  } as Readonly<Record<string, string>>,
};
