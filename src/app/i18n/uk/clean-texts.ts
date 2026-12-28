import type { CL_EN } from '../../features/cleanfolders/clean-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted, entries, files, folders, foldersAcc } from './words';

const extras = counted('супровідний файл', 'супровідні файли', 'супровідних файлів');

/** Texts of the clean-folders dialog (design 008, 077; central for prompt 015). */
export const cleanfolders: PartialTranslation<typeof CL_EN> = {
  title: (where: string) => `Прибрати в папках – ${where}`,
  folders: (n: number) => folders(n),
  foldersIn: (n: number, where: string) => `${folders(n)} у ${where}`,
  profile: 'Профіль',
  profiles: {
    empty: 'Лише порожні папки',
    release: 'Залишки релізів',
    custom: 'Власний',
  },
  profileHelp: {
    empty: 'Папки, у яких нічого немає – або лише .DS_Store, Thumbs.db, desktop.ini.',
    release:
      'Папка, у якій немає нічого, крім залишків релізу (.nfo, .sfv, семпли …), видаляється цілком. Усе інше є вмістом і залишається.',
    custom: 'Ваші власні назви й маски.',
  },
  rules: 'Правила',
  extras: (names: string) => `Супровідні файли: ${names}`,
  samples: (shapes: string, endings: string) => `Семпли: ${shapes} – лише відео (${endings})`,
  loosened: 'ширше за типові значення',
  junkMax: 'Супровідні файли за маскою до (МіБ)',
  sampleMax: 'Семпли до (МіБ)',
  junkDirs: 'Також папки, де лежать лише супровідні файли, поруч із вмістом (Sample/ біля фільму)',
  emptyDirs: 'Видаляти порожні папки',
  junk: 'Вважати порожніми папки, які містять лише',
  junkField: 'Назви або маски непотрібних файлів, як-от *.nfo (через ;)',
  patterns: 'Видаляти файли, що відповідають',
  patternsField: 'Маски назв файлів (* і ?, через ;)',
  listLabel: 'Папки',
  colFolder: 'Папка',
  colVerdict: 'Висновок',
  colRemoves: 'Видалиться',
  colKeeps: 'Залишиться',
  verdict: {
    residue: 'залишки',
    partial: 'частково',
    keep: 'залишається',
  },
  counts: (d: number, f: number, size: string) => `${folders(d)} · ${files(f)} · ${size}`,
  filesSize: (n: number, size: string) => `${files(n)} · ${size}`,
  sampleTooLarge: (n: number, limit: string) =>
    n === 1
      ? `семпл більший за ${limit}`
      : `${counted('семпл більший', 'семпли більші', 'семплів більших')(n)} за ${limit}`,
  tooLarge: (n: number, limit: string) =>
    `${counted(
      'супровідний файл більший',
      'супровідні файли більші',
      'супровідних файлів більших',
    )(n)} за ${limit}`,
  hiddenFiles: (n: number) =>
    counted('прихований елемент', 'приховані елементи', 'прихованих елементів')(n),
  links: (n: number) => counted('посилання', 'посилання', 'посилань')(n),
  blocked: (n: number) =>
    `${counted('елемент, який', 'елементи, які', 'елементів, які')(n)} не можна перевірити`,
  junkKept: (n: number) =>
    `${counted(
      'супровідний файл залишається',
      'супровідні файли залишаються',
      'супровідних файлів залишається',
    )(n)} поруч із вмістом`,
  onlyExtras: (n: number) => `лише ${extras(n)}`,
  danger: {
    root: 'корінь диска або тому ніколи не видаляється',
    home: 'ваша домашня папка ніколи не видаляється',
    system: 'системна папка ніколи не видаляється',
  },
  linkedRoot: 'доступна через посилання – ніколи не видаляється цілком',
  ownFolder: 'сама папка панелі залишається',
  incomplete: 'переглянуто не повністю',
  empty: 'порожня',
  details: (name: string) => `Подробиці – ${name}`,
  detailsNone: 'Подробиці',
  colWhat: 'Що',
  colEntry: 'Елемент',
  colInfo: 'Чому',
  goes: 'видаляється',
  stays: 'залишається',
  wholeFolder: '(сама папка)',
  kindDir: 'папка',
  kindFile: 'файл',
  emptyDir: 'порожня папка',
  matchesPattern: 'відповідає масці для видалення',
  junkInside: (n: number, size: string) =>
    `із ${counted(
      'супровідним файлом',
      'супровідними файлами',
      'супровідними файлами',
    )(n)} (${size})`,
  keepReason: {
    content: 'вміст',
    tooLarge: (limit: string) => `супровідний файл більший за ${limit}`,
    sampleTooLarge: (limit: string) => `семпл більший за ${limit}`,
    hidden: 'прихований – ніколи не змінюється',
    link: 'посилання – перехід за ним не виконується',
    unreadable: 'не читається',
    otherFs: 'інша файлова система',
    special: 'спеціальний файл',
    package: 'пакет – ніколи не відкривається',
  },
  moreKept: (n: number) => `… і ще ${entries(n)}`,
  keysHelp: 'Пробіл вибирає папку або знімає вибір · ↑ ↓ перехід · Enter прибирає',
  activeRow: (name: string, verdict: string, selected: boolean) =>
    `${name}: ${verdict}${selected ? ', вибрано' : ''}`,
  scanning: 'Пошук…',
  sum: (roots: number, d: number, f: number, size: string) =>
    `Буде прибрано в папках: ${roots} · видалиться: ${folders(d)}, ${files(f)} · ${size}`,
  ignoredFiles: (n: number) =>
    `Пропущено ${counted('позначений файл', 'позначені файли', 'позначених файлів')(n)}`,
  unreadable: (n: number) => `Не вдалося прочитати ${foldersAcc(n)}`,
  truncated: 'Пошук зупинився, досягнувши обмеження – для решти виберіть меншу папку',
  nothing: 'Немає чого видаляти',
  noneSelected: 'Папку не вибрано',
  tryRelease:
    'Папки не порожні. Якщо в них лежать лише залишки, як-от файли .nfo або семпли, спробуйте профіль «Залишки релізів».',
  tryReleaseButton: 'Залишки релізів',
  mode: 'Видалити',
  trash: 'до смітника',
  permanent: 'остаточно',
  cancel: 'Скасувати',
  delete: 'Прибрати',
  deletePermanent: 'Видалити остаточно',
  noFolder: 'На цій панелі немає відкритої папки',
  failed: (msg: string) => `Не вдалося прибрати: ${msg}`,
  withErrors: (n: number) => `Прибирання завершено – ${entries(n)} залишено на місці`,
  doneTrash: (n: number, size: string) => `Прибрано ${entries(n)} – ${size} переміщено до смітника`,
  donePermanent: (n: number, size: string) => `Прибрано ${entries(n)} – звільнено ${size}`,
};
