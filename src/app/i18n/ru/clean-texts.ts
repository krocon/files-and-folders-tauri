import type { PartialTranslation } from '../../core/i18n/i18n';
import type { CL_EN } from '../../features/cleanfolders/clean-texts';

function ru(n: number, one: string, few: string, many: string): string {
  const abs = Math.abs(n);
  const mod10 = abs % 10;
  const mod100 = abs % 100;
  if (mod10 === 1 && mod100 !== 11) return `${n} ${one}`;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return `${n} ${few}`;
  return `${n} ${many}`;
}

const dirs = (n: number) => ru(n, 'папка', 'папки', 'папок');
const files = (n: number) => ru(n, 'файл', 'файла', 'файлов');
const entries = (n: number) => ru(n, 'элемент', 'элемента', 'элементов');

/** Русские тексты окна «Очистить папки» (design 015, 077). */
export const cleanfolders: PartialTranslation<typeof CL_EN> = {
  title: (where) => `Очистить папки – ${where}`,
  folders: (n) => dirs(n),
  foldersIn: (n, where) => `${dirs(n)} в ${where}`,
  profile: 'Профиль',
  profiles: {
    empty: 'Только пустые папки',
    release: 'Остатки релизов',
    custom: 'Свои правила',
  },
  profileHelp: {
    empty: 'Папки, в которых ничего нет – или только .DS_Store, Thumbs.db, desktop.ini.',
    release:
      'Папка, содержащая только остатки релиза (.nfo, .sfv, сэмплы…), удаляется целиком. Всё остальное считается контентом и остаётся.',
    custom: 'Ваши собственные имена и шаблоны.',
  },
  rules: 'Правила',
  extras: (names) => `Сопутствующие файлы: ${names}`,
  samples: (shapes, endings) => `Сэмплы: ${shapes} – только видео (${endings})`,
  loosened: 'шире стандартных значений',
  junkMax: 'Сопутствующие по шаблону до (МиБ)',
  sampleMax: 'Сэмплы до (МиБ)',
  junkDirs:
    'Также папки только с сопутствующими файлами рядом с контентом (Sample/ рядом с фильмом)',
  emptyDirs: 'Удалять пустые папки',
  junk: 'Считать пустыми папки, содержащие только',
  junkField: 'Имена или шаблоны лишних файлов, напр. *.nfo (разделитель ;)',
  patterns: 'Удалять файлы, подходящие под',
  patternsField: 'Шаблоны имён файлов (* и ?, разделитель ;)',
  listLabel: 'Папки',
  colFolder: 'Папка',
  colVerdict: 'Вердикт',
  colRemoves: 'Удаляет',
  colKeeps: 'Остаётся',
  verdict: {
    residue: 'остаток',
    partial: 'частично',
    keep: 'остаётся',
  },
  counts: (d, f, size) => `${dirs(d)} · ${files(f)} · ${size}`,
  filesSize: (n, size) => `${files(n)} · ${size}`,
  sampleTooLarge: (n, limit) =>
    n === 1 ? `сэмпл больше ${limit}` : `${ru(n, 'сэмпл', 'сэмпла', 'сэмплов')} больше ${limit}`,
  tooLarge: (n, limit) =>
    `${ru(n, 'сопутствующий файл', 'сопутствующих файла', 'сопутствующих файлов')} больше ${limit}`,
  hiddenFiles: (n) => ru(n, 'скрытый элемент', 'скрытых элемента', 'скрытых элементов'),
  links: (n) => ru(n, 'ссылка', 'ссылки', 'ссылок'),
  blocked: (n) =>
    ru(
      n,
      'элемент не удалось проверить',
      'элемента не удалось проверить',
      'элементов не удалось проверить',
    ),
  junkKept: (n) =>
    ru(
      n,
      'сопутствующий файл остаётся рядом с контентом',
      'сопутствующих файла остаются рядом с контентом',
      'сопутствующих файлов остаются рядом с контентом',
    ),
  onlyExtras: (n) =>
    `только ${ru(n, 'сопутствующий файл', 'сопутствующих файла', 'сопутствующих файлов')}`,
  danger: {
    root: 'корень диска или тома никогда не удаляется',
    home: 'домашняя папка никогда не удаляется',
    system: 'системная папка никогда не удаляется',
  },
  linkedRoot: 'открыта по ссылке – никогда не удаляется целиком',
  ownFolder: 'сама папка панели остаётся на месте',
  incomplete: 'поиск не завершён полностью',
  empty: 'пусто',
  details: (name) => `Подробности – ${name}`,
  detailsNone: 'Подробности',
  colWhat: 'Действие',
  colEntry: 'Элемент',
  colInfo: 'Причина',
  goes: 'удаляется',
  stays: 'остаётся',
  wholeFolder: '(сама папка)',
  kindDir: 'папка',
  kindFile: 'файл',
  emptyDir: 'пустая папка',
  matchesPattern: 'совпадает с шаблоном удаления',
  junkInside: (n, size) =>
    `содержит ${ru(n, 'сопутствующий файл', 'сопутствующих файла', 'сопутствующих файлов')} (${size})`,
  keepReason: {
    content: 'контент',
    tooLarge: (limit) => `сопутствующий файл больше ${limit}`,
    sampleTooLarge: (limit) => `сэмпл больше ${limit}`,
    hidden: 'скрытый – никогда не затрагивается',
    link: 'ссылка – никогда не переходит по ней',
    unreadable: 'нечитаемо',
    otherFs: 'другая файловая система',
    special: 'специальный файл',
    package: 'пакет – никогда не открывается',
  },
  moreKept: (n) => `… и ещё ${entries(n)}`,
  keysHelp: 'Пробел выбирает или снимает папку · ↑ ↓ перемещение · Enter очищает',
  activeRow: (name, verdict, selected) => `${name}: ${verdict}${selected ? ', выбрана' : ''}`,
  scanning: 'Поиск…',
  sum: (roots, d, f, size) =>
    `${ru(roots, 'папка будет очищена', 'папки будут очищены', 'папок будет очищено')} · ${dirs(d)}, ${files(f)} · ${size}`,
  ignoredFiles: (n) =>
    ru(n, 'отмеченный файл пропущен', 'отмеченных файла пропущены', 'отмеченных файлов пропущено'),
  unreadable: (n) => ru(n, 'папка нечитаема', 'папки нечитаемы', 'папок нечитаемы'),
  truncated: 'Поиск достиг лимита – для остального выберите папку поменьше',
  nothing: 'Нечего удалять',
  noneSelected: 'Не выбрано ни одной папки',
  tryRelease:
    'Папки не пустые. Если внутри только остатки вроде файлов .nfo или сэмплов, попробуйте профиль «Остатки релизов».',
  tryReleaseButton: 'Остатки релизов',
  mode: 'Удалить',
  trash: 'в корзину',
  permanent: 'безвозвратно',
  cancel: 'Отмена',
  delete: 'Очистить',
  deletePermanent: 'Удалить безвозвратно',
  noFolder: 'Эта панель не отображает папку',
  failed: (msg) => `Очистка не удалась: ${msg}`,
  withErrors: (n) =>
    `Очистка завершена – ${ru(n, 'элемент остался на месте', 'элемента остались на месте', 'элементов осталось на месте')}`,
  doneTrash: (n, size) => `Очищено: ${entries(n)} – ${size} перемещено в корзину`,
  donePermanent: (n, size) => `Очищено: ${entries(n)} – освобождено ${size}`,
};
