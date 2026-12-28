import type { PartialTranslation } from '../../core/i18n/i18n';
import { formatCount } from '../../shared/format';
import { DUP_TEXTS, type DUP_EN } from '../../features/duplicates/duplicates-texts';

function ru(n: number, one: string, few: string, many: string): string {
  const a = Math.abs(n);
  const mod10 = a % 10;
  const mod100 = a % 100;
  if (mod10 === 1 && mod100 !== 11) {
    return one;
  }
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) {
    return few;
  }
  return many;
}

const counted = (n: number, one: string, few: string, many: string) =>
  `${formatCount(n)} ${ru(n, one, few, many)}`;
const raw = (n: number, one: string, few: string, many: string) => `${n} ${ru(n, one, few, many)}`;

/** Русские тексты поиска дубликатов (design 016 E6, 015, 042). */
export const duplicates: PartialTranslation<typeof DUP_EN> = {
  title: 'Найти дубликаты',
  searchIn: 'Искать в',
  markedFolders: (n) => raw(n, 'отмеченная папка', 'отмеченные папки', 'отмеченных папок'),
  folders: (n) => raw(n, 'папка', 'папки', 'папок'),
  compare: 'Одинаковые означают',
  compareContent: 'одинаковое содержимое (размер, затем SHA-256)',
  compareSize: 'только одинаковый размер (быстро, ориентировочно)',
  sameName: 'и одинаковое имя',
  minSize: 'Игнорировать файлы меньше',
  hidden: 'Скрытые элементы',
  excludes: 'Исключить',
  maxFiles: 'Макс. файлов для сравнения',
  find: 'Найти',
  cancel: 'Отмена',
  invalidNumber: 'Введите число.',
  tooLarge: (max) => `Не более ${formatCount(max)}.`,
  noFolder: 'Нет папки для поиска.',
  header: 'Дубликаты',
  summary: (groups, files, redundant) =>
    `${counted(groups, 'группа', 'группы', 'групп')}, ${counted(files, 'файл', 'файла', 'файлов')}, ${redundant} избыточно`,
  scanning: (files) => `сканирование… ${counted(files, 'файл', 'файла', 'файлов')}`,
  hashing: (done, total) => `сравнение содержимого… ${done} из ${total}`,
  keep: 'Оставить:',
  keepNewest: 'самый новый',
  keepOldest: 'самый старый',
  keepFirst: 'первый',
  keepTitle:
    'Отмечает все файлы в каждой группе, кроме одного – удалите отмеченные клавишей F8 (корзина)',
  groupColumn: 'Группа',
  sizeOnlyHeader: 'только одинаковый размер – содержимое не сравнивалось, нет помощников отбора',
  sizeOnlyDelete:
    'У этих файлов совпадает только размер – их содержимое не сравнивалось, они могут отличаться.',
  wholeGroups: (n) =>
    n === 1
      ? 'В 1 группе дубликатов отмечены все файлы – ни одной копии не останется.'
      : `Отмечены все файлы в ${raw(n, 'группе', 'группах', 'группах')} дубликатов – ни одной копии не останется.`,
  mode: 'Искать',
  modeExact: 'точные дубликаты (одинаковое содержимое)',
  modeImages: 'похожие изображения',
  modeComics: 'похожие комиксы (.cbz, .cbr, .cb7)',
  names: 'Шаблоны имён файлов',
  namesHint: 'напр. *.jpg;*.png – пусто = все',
  paranoid: 'дополнительно сравнивать побайтово (медленнее)',
  similarity: 'Сходство',
  strict: 'строгое',
  loose: 'свободное',
  thresholdValue: (n) => `допускается различие до ${n} из 64 бит`,
  formats: 'JPEG, PNG, GIF, WebP, BMP, TIFF – форматы HEIC и AVIF не поддерживаются',
  ruleSet: 'Затем отметить по правилам',
  ruleSetHint: 'только отмечает – ничего не удаляется до вашего подтверждения',
  noRules: 'без правил (ничего не отмечать)',
  builtIn: {
    copyNamesThenOldest: 'Убрать имена копий, иначе оставить самый старый',
    oldest: 'Оставить самый старый',
    newest: 'Оставить самый новый',
    shortestPath: 'Оставить самый короткий путь',
    resolution: 'Оставить наивысшее разрешение, затем наибольший файл',
  },
  modeLabel: (mode) =>
    mode === 'similarImages'
      ? 'похожие изображения'
      : mode === 'comics'
        ? 'похожие комиксы'
        : 'точные',
  toDelete: (files, bytes) =>
    files === 0
      ? 'ничего не отмечено'
      : `удалить ${counted(files, 'файл', 'файла', 'файлов')}, освободится ${bytes}`,
  undecided: (n) => counted(n, 'группа не решена', 'группы не решены', 'групп не решено'),
  withoutKeep: (n) => `${counted(n, 'группа', 'группы', 'групп')} без оставляемого файла`,
  imaging: (done, total) => `чтение изображений… ${formatCount(done)} из ${formatCount(total)}`,
  unsupported: (n) => `${formatCount(n)} HEIC/AVIF пропущено`,
  apply: 'Применить',
  applyTitle: 'Отметить копии по выбранным правилам (заменяет отметки)',
  rulesButton: 'Правила…',
  deleteButton: 'Удалить…',
  deleteTitle: 'Удалить отмеченные копии – сначала потребуется подтверждение (F8)',
  ruleSetLabel: 'Набор правил',
  replaceManual: 'Применить правила и заменить ваши собственные отметки?',
  decisionColumn: 'Решение',
  decision: {
    keep: 'оставить',
    delete: 'удалить',
    same: 'тот же файл',
    spare: 'жёсткая ссылка',
    undecided: 'не решено',
  },
  decisionTitle: {
    same: 'Другое имя (жёсткая ссылка) файла из этой группы – тот же файл, никогда не удаляется',
    spare: 'У этого файла есть другие имена (жёсткие ссылки) – удаление не освободит место',
    undecided: 'Ни одно правило не различило эти файлы – ничего не отмечено',
  },
  reasonManual: 'вручную',
  reasonLinks: 'есть жёсткие ссылки',
  sameFileNoMark:
    'Тот же файл, что и другой в группе (жёсткая ссылка) – его удаление не освободит место.',
  resolutionColumn: 'Пиксели',
  pages: (n) => counted(n, 'страница', 'страницы', 'страниц'),
  distance: (n) => (n === 0 ? 'идентичный вид' : `различается ${raw(n, 'бит', 'бита', 'бит')}`),
  groupOf: (g, n) => `Группа ${formatCount(g)} из ${formatCount(n)}`,
  groupRegion: 'Файлы группы дубликатов под курсором',
  keepThis: 'Оставить этот (Enter)',
  noGroup: 'Наведите курсор на дубликат, чтобы увидеть здесь его группу.',
  rule: {
    oldest: 'самый старый файл (изменён)',
    newest: 'самый новый файл (изменён)',
    shortestName: 'самое короткое имя',
    longestName: 'самое длинное имя',
    shortestPath: 'самый короткий путь',
    longestPath: 'самый длинный путь',
    pathPattern: 'путь соответствует шаблону',
    inFolder: 'находится в папке',
    noCopySuffix: 'имя без «копия» (копия, Kopie, copy, (1) …)',
    largerResolution: 'выше разрешение',
    largerFile: 'больший файл',
    firstFound: 'найден первым',
  },
  ruleShort: {
    oldest: 'самый старый',
    newest: 'самый новый',
    shortestName: 'короче имя',
    longestName: 'длиннее имя',
    shortestPath: 'короче путь',
    longestPath: 'длиннее путь',
    pathPattern: 'шаблон',
    inFolder: 'папка',
    noCopySuffix: 'без слова «копия»',
    largerResolution: 'разрешение',
    largerFile: 'больший файл',
    firstFound: 'найден первым',
  },
  preferKeep: 'оставлять эти',
  preferDelete: 'удалять эти',
  glob: 'Glob',
  regex: 'Регулярное выражение',
  caseSensitive: 'Учитывать регистр',
  pattern: 'Шаблон',
  folder: 'Папка',
  folderFromOther: 'Папка с другой стороны',
  ruleErrors: {
    emptyPattern: 'Правило {n}: введите шаблон.',
    badRegex: 'Правило {n}: некорректное регулярное выражение.',
    noFolder: 'Правило {n}: выберите папку.',
  },
  ruleError: (reason, n) =>
    (DUP_TEXTS.ruleErrors[reason] ?? 'Правило {n} некорректно.').replace('{n}', String(n)),
  rulesTitle: 'Какой файл остаётся?',
  rulesIntro:
    'Правила применяются по порядку; первое правило, различающее файлы в группе, принимает решение, последующие разрешают равенство. Если ни одно не сработало, группа остаётся без отметок.',
  addRule: 'Добавить правило',
  removeRule: 'Удалить',
  moveUp: 'Вверх',
  moveDown: 'Вниз',
  rulesPreview: (decided, undecided) =>
    `${counted(decided, 'группа решена', 'группы решены', 'групп решено')}, ${formatCount(undecided)} не решено`,
  presetName: 'Сохранить как',
  save: 'Сохранить',
  deletePreset: 'Удалить набор',
  applyAndClose: 'Применить',
  close: 'Закрыть',
  rulesList: 'Правила',
  dedupeTitle: 'Удалить дубликаты',
  dedupeSummary: (files, groups, bytes) =>
    `${counted(files, 'копия', 'копии', 'копий')} из ${counted(groups, 'группы', 'групп', 'групп')} · освободится ${bytes}`,
  dedupeSkipped: (undecided, withoutKeep) =>
    [
      undecided > 0 ? DUP_TEXTS.undecided(undecided) : '',
      withoutKeep > 0 ? `${DUP_TEXTS.withoutKeep(withoutKeep)} – из них ничего не удаляется` : '',
    ]
      .filter((s) => s !== '')
      .join(' · '),
  action: 'Что делать с копиями',
  actionTrash: 'В корзину',
  actionPermanent: 'Удалить безвозвратно',
  actionMove: 'Переместить в папку',
  moveTarget: (path) => `В: ${path}`,
  noMoveTarget: 'На другой стороне не открыта папка.',
  verifyContent:
    'Непосредственно перед удалением каждая копия побайтово сверяется с остающимся файлом.',
  verifyUnchanged:
    'Непосредственно перед удалением проверяется, что файлы не изменились с момента поиска. Похожие файлы не идентичны – просмотрите изображения.',
  groupsTitle: 'Группы',
  groupPage: (from, to, n) => `${from}–${to} из ${n}`,
  previous: 'Назад',
  next: 'Далее',
  stays: 'остаётся',
  goes: 'удаляется',
  confirm: (n) => `Удалить ${counted(n, 'копию', 'копии', 'копий')}`,
  confirmMove: (n) => `Переместить ${counted(n, 'копию', 'копии', 'копий')}`,
  confirmPermanent: 'Действительно удалить безвозвратно?',
  nothingMarked: 'Копии не отмечены – сначала примените правила или отметьте копии.',
  dedupeFinished: (title, n) =>
    `${title}: ${counted(n, 'файл остался нетронутым', 'файла остались нетронутыми', 'файлов осталось нетронутыми')} – см. Задачи.`,
};
