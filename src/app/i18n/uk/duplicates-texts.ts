import { formatCount } from '../../shared/format';
import { DUP_TEXTS, type DUP_EN } from '../../features/duplicates/duplicates-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted, files, folders } from './words';

const groupWords = counted('група', 'групи', 'груп');
const groupsGen = counted('групи', 'груп', 'груп');
const copies = counted('копія', 'копії', 'копій');
const copiesAcc = counted('копію', 'копії', 'копій');
const undecidedGroups = (n: number) =>
  counted('група без рішення', 'групи без рішення', 'груп без рішення')(n, formatCount(n));
const groupsWithoutKeep = (n: number) =>
  `${groupWords(n, formatCount(n))} без файлу, який залишиться`;

/** Texts of the duplicate search (design 016 E6). */
export const duplicates: PartialTranslation<typeof DUP_EN> = {
  title: 'Знайти дублікати',
  searchIn: 'Шукати в',
  markedFolders: (n: number) =>
    counted('позначена папка', 'позначені папки', 'позначених папок')(n),
  folders: (n: number) => folders(n),
  compare: 'Однакові – це',
  compareContent: 'той самий вміст (розмір, потім SHA-256)',
  compareSize: 'лише той самий розмір (швидко, тільки підказка)',
  sameName: 'і та сама назва',
  minSize: 'Пропускати файли, менші за',
  hidden: 'Приховані елементи',
  excludes: 'Виключити',
  maxFiles: 'Макс. файлів для порівняння',
  find: 'Знайти',
  cancel: 'Скасувати',
  invalidNumber: 'Введіть число.',
  tooLarge: (max: number) => `Щонайбільше ${formatCount(max)}.`,
  noFolder: 'Немає папки, у якій можна шукати.',
  // result tab
  header: 'Дублікати',
  summary: (groups: number, f: number, redundant: string) =>
    `${groupWords(groups, formatCount(groups))}, ${files(f, formatCount(f))}, зайвого: ${redundant}`,
  scanning: (f: number) => `сканування… ${files(f, formatCount(f))}`,
  hashing: (done: string, total: string) => `порівняння вмісту… ${done} з ${total}`,
  keep: 'Залишити:',
  keepNewest: 'найновіший',
  keepOldest: 'найстаріший',
  keepFirst: 'перший',
  keepTitle:
    'Позначає в кожній групі всі файли, крім одного – видаліть позначені клавішею F8 (до смітника)',
  groupColumn: 'Група',
  sizeOnlyHeader: 'лише той самий розмір – вміст не порівняно, без помічників вибору',
  sizeOnlyDelete:
    'У цих файлів однаковий лише розмір – їхній вміст не порівнювався, він цілком може бути різним.',
  wholeGroups: (n: number) =>
    `Позначено всі файли ${groupsGen(n)} дублікатів – не залишиться жодної копії.`,
  // design 042: modes, filter, rules
  mode: 'Шукати',
  modeExact: 'точні дублікати (той самий вміст)',
  modeImages: 'схожі зображення',
  modeComics: 'схожі комікси (.cbz, .cbr, .cb7)',
  names: 'Маски назв файлів',
  namesHint: 'напр. *.jpg;*.png – порожньо = усі',
  paranoid: 'порівнювати також побайтово (повільніше)',
  similarity: 'Схожість',
  strict: 'суворо',
  loose: 'вільно',
  thresholdValue: (n: number) => `може відрізнятися ${n} з 64 бітів`,
  formats: 'JPEG, PNG, GIF, WebP, BMP, TIFF – HEIC і AVIF не підтримуються',
  ruleSet: 'Потім позначити за',
  ruleSetHint: 'лише позначає – нічого не видаляється, доки ви не підтвердите',
  noRules: 'без правил (нічого не позначати)',
  builtIn: {
    copyNamesThenOldest: 'Копії за назвою видалити, інакше залишити найстаріший',
    oldest: 'Залишити найстаріший',
    newest: 'Залишити найновіший',
    shortestPath: 'Залишити найкоротший шлях',
    resolution: 'Залишити найвищу роздільність, потім найбільший файл',
  } as Record<string, string>,
  // result tab
  modeLabel: (mode: string) =>
    mode === 'similarImages' ? 'схожі зображення' : mode === 'comics' ? 'схожі комікси' : 'точні',
  toDelete: (f: number, bytes: string) =>
    f === 0 ? 'нічого не позначено' : `видалити ${files(f, formatCount(f))}, звільниться ${bytes}`,
  undecided: undecidedGroups,
  withoutKeep: groupsWithoutKeep,
  imaging: (done: number, total: number) =>
    `читання зображень… ${formatCount(done)} з ${formatCount(total)}`,
  unsupported: (n: number) => `пропущено HEIC/AVIF: ${formatCount(n)}`,
  apply: 'Застосувати',
  applyTitle: 'Позначити копії за вибраними правилами (замінює позначки)',
  rulesButton: 'Правила…',
  deleteButton: 'Видалити…',
  deleteTitle: 'Видалити позначені копії – спершу потрібне ваше підтвердження (F8)',
  ruleSetLabel: 'Набір правил',
  replaceManual: 'Застосувати правила й замінити ваші власні позначки?',
  // decisions (column and group view)
  decisionColumn: 'Рішення',
  decision: {
    keep: 'залишити',
    delete: 'видалити',
    same: 'той самий файл',
    spare: 'жорстке посилання',
    undecided: 'без рішення',
  } as Record<string, string>,
  decisionTitle: {
    same: 'Інша назва (жорстке посилання) файлу з цієї групи – той самий файл, ніколи не видаляється',
    spare:
      'Цей файл має інші назви (жорсткі посилання) – видалення цієї назви нічого не звільнило б',
    undecided: 'Жодне правило не розрізнило ці файли – нічого не позначено',
  } as Record<string, string>,
  reasonManual: 'вами',
  reasonLinks: 'має жорсткі посилання',
  sameFileNoMark:
    'Це той самий файл, що й інший у групі (жорстке посилання) – його видалення нічого не звільнить.',
  resolutionColumn: 'Пікселі',
  pages: (n: number) => counted('сторінка', 'сторінки', 'сторінок')(n, formatCount(n)),
  distance: (n: number) =>
    n === 0
      ? 'однаковий вигляд'
      : counted('біт відрізняється', 'біти відрізняються', 'бітів відрізняється')(n),
  // group view (other side)
  groupOf: (g: number, n: number) => `Група ${formatCount(g)} з ${formatCount(n)}`,
  groupRegion: 'Файли групи дублікатів під курсором',
  keepThis: 'Залишити цей (Enter)',
  noGroup: 'Поставте курсор на дублікат, щоб побачити тут його групу.',
  // rules
  rule: {
    oldest: 'найстаріший файл (змінено)',
    newest: 'найновіший файл (змінено)',
    shortestName: 'найкоротша назва',
    longestName: 'найдовша назва',
    shortestPath: 'найкоротший шлях',
    longestPath: 'найдовший шлях',
    pathPattern: 'шлях відповідає масці',
    inFolder: 'лежить у папці',
    noCopySuffix: 'назва без «copy» (Kopie, copy, (1) …)',
    largerResolution: 'вища роздільність',
    largerFile: 'більший файл',
    firstFound: 'знайдено першим',
  } as Record<string, string>,
  ruleShort: {
    oldest: 'найстаріший',
    newest: 'найновіший',
    shortestName: 'найкоротша назва',
    longestName: 'найдовша назва',
    shortestPath: 'найкоротший шлях',
    longestPath: 'найдовший шлях',
    pathPattern: 'маска',
    inFolder: 'папка',
    noCopySuffix: 'не назва копії',
    largerResolution: 'роздільність',
    largerFile: 'більший файл',
    firstFound: 'знайдено першим',
  } as Record<string, string>,
  preferKeep: 'ці залишити',
  preferDelete: 'ці видалити',
  glob: 'Glob',
  regex: 'Регулярний вираз',
  caseSensitive: 'Зважати на регістр',
  pattern: 'Маска',
  folder: 'Папка',
  folderFromOther: 'Папка іншої панелі',
  ruleErrors: {
    emptyPattern: 'Правило {n}: введіть маску.',
    badRegex: 'Правило {n}: недійсний регулярний вираз.',
    noFolder: 'Правило {n}: виберіть папку.',
  } as Record<string, string>,
  ruleError: (reason: string, n: number) =>
    (DUP_TEXTS.ruleErrors[reason] ?? 'Правило {n} недійсне.').replace('{n}', String(n)),
  // rules dialog
  rulesTitle: 'Який файл залишиться?',
  rulesIntro:
    'Правила діють по черзі: вирішує перше, яке розрізняє файли групи, наступні розв’язують нічию. Якщо жодне не розрізняє, група залишається непозначеною.',
  addRule: 'Додати правило',
  removeRule: 'Вилучити',
  moveUp: 'Вгору',
  moveDown: 'Вниз',
  rulesPreview: (decided: number, undecided: number) =>
    `Груп із рішенням: ${formatCount(decided)}, без рішення: ${formatCount(undecided)}`,
  presetName: 'Зберегти як',
  save: 'Зберегти',
  deletePreset: 'Видалити набір',
  applyAndClose: 'Застосувати',
  close: 'Закрити',
  rulesList: 'Правила',
  // delete confirmation
  dedupeTitle: 'Видалити дублікати',
  dedupeSummary: (f: number, groups: number, bytes: string) =>
    `${copies(f, formatCount(f))} з ${groupsGen(groups, formatCount(groups))} · звільниться ${bytes}`,
  dedupeSkipped: (undecided: number, withoutKeep: number) =>
    [
      undecided > 0 ? undecidedGroups(undecided) : '',
      withoutKeep > 0 ? `${groupsWithoutKeep(withoutKeep)} – з них нічого не видаляється` : '',
    ]
      .filter((s) => s !== '')
      .join(' · '),
  action: 'Що станеться з копіями',
  actionTrash: 'До смітника',
  actionPermanent: 'Видалити остаточно',
  actionMove: 'Перемістити в папку',
  moveTarget: (path: string) => `До: ${path}`,
  noMoveTarget: 'На іншій панелі немає відкритої папки.',
  verifyContent:
    'Безпосередньо перед цим кожна копія побайтово порівнюється з файлом, який залишається.',
  verifyUnchanged:
    'Безпосередньо перед цим перевіряється, чи не змінився кожен файл після пошуку. Схожі файли – не однакові: перегляньте зображення.',
  groupsTitle: 'Групи',
  groupPage: (from: number, to: number, n: number) => `${from}–${to} з ${n}`,
  previous: 'Назад',
  next: 'Далі',
  stays: 'залишається',
  goes: 'видаляється',
  confirm: (n: number) => `Видалити ${copiesAcc(n, formatCount(n))}`,
  confirmMove: (n: number) => `Перемістити ${copiesAcc(n, formatCount(n))}`,
  confirmPermanent: 'Справді видалити остаточно?',
  nothingMarked: 'Жодної копії не позначено – спочатку застосуйте правила або позначте копії.',
  dedupeFinished: (title: string, n: number) =>
    `${title}: ${files(n, formatCount(n))} залишено без змін – див. «Завдання».`,
};
