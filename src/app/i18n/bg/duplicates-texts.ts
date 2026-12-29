import { formatCount } from '../../shared/format';
import { DUP_TEXTS, type DUP_EN } from '../../features/duplicates/duplicates-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { dirs, files, form, groups } from './words';

const copies = (n: number) => `${formatCount(n)} ${form(n, { one: 'копие', other: 'копия' })}`;

export const duplicates: PartialTranslation<typeof DUP_EN> = {
  title: 'Търсене на дубликати',
  searchIn: 'Търсене в',
  markedFolders: (n: number) =>
    `${n} ${form(n, { one: 'маркирана папка', other: 'маркирани папки' })}`,
  folders: (n: number) => dirs(n),
  compare: 'Еднакви означава',
  compareContent: 'еднакво съдържание (размер, после SHA-256)',
  compareSize: 'само еднакъв размер (бързо, само ориентир)',
  sameName: 'и еднакво име',
  minSize: 'Пропускане на файлове, по-малки от',
  hidden: 'Скрити елементи',
  excludes: 'Изключване',
  maxFiles: 'Макс. брой файлове за сравняване',
  find: 'Търсене',
  cancel: 'Отказ',
  invalidNumber: 'Въведете число.',
  tooLarge: (max: number) => `Най-много ${formatCount(max)}.`,
  noFolder: 'Няма папка, в която да се търси.',
  // result tab
  header: 'Дубликати',
  summary: (g: number, f: number, redundant: string) =>
    `${groups(g, formatCount(g))}, ${files(f, formatCount(f))}, ${redundant} излишни`,
  scanning: (n: number) => `сканиране… ${files(n, formatCount(n))}`,
  hashing: (done: string, total: string) => `сравняване на съдържанието… ${done} от ${total}`,
  keep: 'Запазване на:',
  keepNewest: 'най-новия',
  keepOldest: 'най-стария',
  keepFirst: 'първия',
  keepTitle:
    'Маркира всички файлове във всяка група без един – маркираните се изтриват с F8 (в кошчето)',
  groupColumn: 'Група',
  sizeOnlyHeader:
    'само еднакъв размер – съдържанието не е сравнено, без помощ при избора какво да се запази',
  sizeOnlyDelete:
    'Тези файлове имат само еднакъв размер – съдържанието им не е сравнено и може да е различно.',
  wholeGroups: (n: number) =>
    n === 1
      ? 'Маркирани са всички файлове в 1 група дубликати – няма да остане нито едно копие.'
      : `Маркирани са всички файлове в ${n} групи дубликати – от тях няма да остане нито едно копие.`,
  // design 042: modes, filter, rules
  mode: 'Търсене на',
  modeExact: 'точни дубликати (еднакво съдържание)',
  modeImages: 'подобни изображения',
  modeComics: 'подобни комикси (.cbz, .cbr, .cb7)',
  names: 'Маски за имена на файлове',
  namesHint: 'напр. *.jpg;*.png – празно = всички',
  paranoid: 'сравняване и байт по байт (по-бавно)',
  similarity: 'Сходство',
  strict: 'строго',
  loose: 'свободно',
  thresholdValue: (n: number) =>
    `${n} от 64 бита ${form(n, { one: 'може да се различава', other: 'може да се различават' })}`,
  formats: 'JPEG, PNG, GIF, WebP, BMP, TIFF – HEIC и AVIF не се поддържат',
  ruleSet: 'После маркиране с',
  ruleSetHint: 'само маркира – нищо не се изтрива, преди да потвърдите',
  noRules: 'без правила (нищо не се маркира)',
  builtIn: {
    copyNamesThenOldest: 'Файловете с име на копие отпадат, иначе се запазва най-старият',
    oldest: 'Запазване на най-стария',
    newest: 'Запазване на най-новия',
    shortestPath: 'Запазване на най-късия път',
    resolution: 'Запазване на най-високата резолюция, после на най-големия файл',
  } as Record<string, string>,
  // result tab
  modeLabel: (mode: string) =>
    mode === 'similarImages'
      ? 'подобни изображения'
      : mode === 'comics'
        ? 'подобни комикси'
        : 'точни',
  toDelete: (n: number, bytes: string) =>
    n === 0
      ? 'нищо не е маркирано'
      : `за изтриване: ${files(n, formatCount(n))}, освобождават се ${bytes}`,
  undecided: (n: number) =>
    `${formatCount(n)} ${form(n, { one: 'нерешена група', other: 'нерешени групи' })}`,
  withoutKeep: (n: number) => `${groups(n, formatCount(n))} без файл за запазване`,
  imaging: (done: number, total: number) =>
    `четене на изображения… ${formatCount(done)} от ${formatCount(total)}`,
  unsupported: (n: number) =>
    `${formatCount(n)} HEIC/AVIF ${form(n, { one: 'пропуснат', other: 'пропуснати' })}`,
  apply: 'Прилагане',
  applyTitle: 'Маркиране на копията по избраните правила (заменя маркирането)',
  rulesButton: 'Правила…',
  deleteButton: 'Изтриване…',
  deleteTitle: 'Изтриване на маркираните копия – първо потвърждавате (F8)',
  ruleSetLabel: 'Набор правила',
  replaceManual: 'Да се приложат ли правилата и да заменят вашето маркиране?',
  // decisions (column and group view)
  decisionColumn: 'Решение',
  decision: {
    keep: 'запазване',
    delete: 'изтриване',
    same: 'същият файл',
    spare: 'твърда връзка',
    undecided: 'нерешено',
  } as Record<string, string>,
  decisionTitle: {
    same: 'Друго име (твърда връзка) на файл в тази група – същият файл, никога не се изтрива',
    spare:
      'Този файл има и други имена (твърди връзки) – изтриването на това не би освободило нищо',
    undecided: 'Никое правило не различи тези файлове – нищо не е маркирано',
  } as Record<string, string>,
  reasonManual: 'от вас',
  reasonLinks: 'има твърди връзки',
  sameFileNoMark:
    'Същият файл като друг в групата (твърда връзка) – изтриването му не освобождава нищо.',
  resolutionColumn: 'Пиксели',
  pages: (n: number) => `${formatCount(n)} ${form(n, { one: 'страница', other: 'страници' })}`,
  distance: (n: number) =>
    n === 0
      ? 'изглеждат еднакво'
      : `${n} ${form(n, { one: 'бит се различава', other: 'бита се различават' })}`,
  // group view (other side)
  groupOf: (g: number, n: number) => `Група ${formatCount(g)} от ${formatCount(n)}`,
  groupRegion: 'Файлове от групата дубликати под курсора',
  keepThis: 'Запазване на този (Enter)',
  noGroup: 'Поставете курсора върху дубликат, за да видите групата му тук.',
  // rules
  rule: {
    oldest: 'най-стар файл (дата на промяна)',
    newest: 'най-нов файл (дата на промяна)',
    shortestName: 'най-кратко име',
    longestName: 'най-дълго име',
    shortestPath: 'най-къс път',
    longestPath: 'най-дълъг път',
    pathPattern: 'пътят съвпада с маска',
    inFolder: 'намира се в папка',
    noCopySuffix: 'име без „copy“ (Kopie, copy, (1) …)',
    largerResolution: 'по-висока резолюция',
    largerFile: 'по-голям файл',
    firstFound: 'намерен пръв',
  } as Record<string, string>,
  ruleShort: {
    oldest: 'най-стар',
    newest: 'най-нов',
    shortestName: 'най-кратко име',
    longestName: 'най-дълго име',
    shortestPath: 'най-къс път',
    longestPath: 'най-дълъг път',
    pathPattern: 'маска',
    inFolder: 'папка',
    noCopySuffix: 'име без „copy“',
    largerResolution: 'резолюция',
    largerFile: 'по-голям файл',
    firstFound: 'намерен пръв',
  } as Record<string, string>,
  preferKeep: 'тези се запазват',
  preferDelete: 'тези се изтриват',
  glob: 'Glob (*, ?)',
  regex: 'Регулярен израз',
  caseSensitive: 'Разлика между главни и малки букви',
  pattern: 'Маска',
  folder: 'Папка',
  folderFromOther: 'Папката от другата страна',
  ruleErrors: {
    emptyPattern: 'Правило {n}: въведете маска.',
    badRegex: 'Правило {n}: регулярният израз е невалиден.',
    noFolder: 'Правило {n}: изберете папка.',
  } as Record<string, string>,
  ruleError: (reason: string, n: number) =>
    (DUP_TEXTS.ruleErrors[reason] ?? 'Правило {n} е невалидно.').replace('{n}', String(n)),
  // rules dialog
  rulesTitle: 'Кой файл остава?',
  rulesIntro:
    'Правилата се прилагат по ред; решава първото, което различи файловете в групата, а следващите решават при равенство. Ако никое не ги различи, групата остава немаркирана.',
  addRule: 'Добавяне на правило',
  removeRule: 'Премахване',
  moveUp: 'Нагоре',
  moveDown: 'Надолу',
  rulesPreview: (decided: number, undecided: number) =>
    `${formatCount(decided)} ${form(decided, { one: 'решена група', other: 'решени групи' })}, ${formatCount(undecided)} ${form(undecided, { one: 'нерешена', other: 'нерешени' })}`,
  presetName: 'Записване като',
  save: 'Записване',
  deletePreset: 'Изтриване на набора',
  applyAndClose: 'Прилагане',
  close: 'Затваряне',
  rulesList: 'Правила',
  // delete confirmation
  dedupeTitle: 'Изтриване на дубликати',
  dedupeSummary: (n: number, g: number, bytes: string) =>
    `${copies(n)} от ${groups(g, formatCount(g))} · освобождават се ${bytes}`,
  dedupeSkipped: (undecided: number, withoutKeep: number) =>
    [
      undecided > 0 ? DUP_TEXTS.undecided(undecided) : '',
      withoutKeep > 0 ? `${DUP_TEXTS.withoutKeep(withoutKeep)} – от тях не се изтрива нищо` : '',
    ]
      .filter((s) => s !== '')
      .join(' · '),
  action: 'Какво става с копията',
  actionTrash: 'В кошчето',
  actionPermanent: 'Окончателно изтриване',
  actionMove: 'Преместване в папка',
  moveTarget: (path: string) => `В: ${path}`,
  noMoveTarget: 'Другата страна не показва папка.',
  verifyContent:
    'Непосредствено преди това всяко копие се сравнява байт по байт с файла, който остава.',
  verifyUnchanged:
    'Непосредствено преди това се проверява дали всеки файл е непроменен от търсенето насам. Подобните файлове не са еднакви – разгледайте изображенията.',
  groupsTitle: 'Групи',
  groupPage: (from: number, to: number, n: number) => `${from}–${to} от ${n}`,
  previous: 'Предишни',
  next: 'Следващи',
  stays: 'остава',
  goes: 'отпада',
  confirm: (n: number) => `Изтриване на ${copies(n)}`,
  confirmMove: (n: number) => `Преместване на ${copies(n)}`,
  confirmPermanent: 'Наистина ли да се изтрие окончателно?',
  nothingMarked: 'Няма маркирани копия – първо приложете правила или маркирайте копия.',
  dedupeFinished: (title: string, n: number) =>
    `${title}: ${files(n, formatCount(n))} ${form(n, { one: 'беше оставен', other: 'бяха оставени' })} без промяна – вижте „Задачи“.`,
};
