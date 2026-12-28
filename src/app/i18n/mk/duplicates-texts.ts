import { formatCount } from '../../shared/format';
import { DUP_TEXTS, type DUP_EN } from '../../features/duplicates/duplicates-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { dirs, form } from './words';

const count = (n: number, one: string, other: string) =>
  `${n === 1 ? '1' : formatCount(n)} ${form(n, { one, other })}`;

export const duplicates: PartialTranslation<typeof DUP_EN> = {
  title: 'Најди дупликати',
  searchIn: 'Пребарај во',
  markedFolders: (n: number) =>
    `${n} ${form(n, { one: 'означена папка', other: 'означени папки' })}`,
  folders: (n: number) => dirs(n),
  compare: 'Еднакви значи',
  compareContent: 'иста содржина (големина, потоа SHA-256)',
  compareSize: 'само иста големина (брзо, само укажување)',
  sameName: 'и исто име',
  minSize: 'Игнорирај датотеки помали од',
  hidden: 'Скриени ставки',
  excludes: 'Исклучи',
  maxFiles: 'Најмногу датотеки за споредба',
  find: 'Најди',
  cancel: 'Откажи',
  invalidNumber: 'Внесете број.',
  tooLarge: (max: number) => `Најмногу ${formatCount(max)}.`,
  noFolder: 'Нема папка во која да се пребарува.',
  header: 'Дупликати',
  summary: (groups: number, files: number, redundant: string) =>
    `${count(groups, 'група', 'групи')}, ${count(files, 'датотека', 'датотеки')}, ${redundant} вишок`,
  scanning: (files: number) => `се скенира… ${count(files, 'датотека', 'датотеки')}`,
  hashing: (done: string, total: string) => `се споредува содржината… ${done} од ${total}`,
  keep: 'Задржи:',
  keepNewest: 'најнова',
  keepOldest: 'најстара',
  keepFirst: 'прва',
  keepTitle:
    'Ги означува сите датотеки од секоја група освен една – избришете ги означените со F8 (корпа за отпадоци)',
  groupColumn: 'Група',
  sizeOnlyHeader: 'само иста големина – содржината не е споредена, нема помош за задржување',
  sizeOnlyDelete:
    'Овие датотеки имаат само иста големина – нивната содржина не е споредена и може да биде различна.',
  wholeGroups: (n: number) =>
    form(n, {
      one: `Означени се сите датотеки од ${n} група дупликати – нема да остане ниту една нивна копија.`,
      other: `Означени се сите датотеки од ${n} групи дупликати – нема да остане ниту една нивна копија.`,
    }),
  mode: 'Најди',
  modeExact: 'точни дупликати (иста содржина)',
  modeImages: 'слични слики',
  modeComics: 'слични стрипови (.cbz, .cbr, .cb7)',
  names: 'Шаблони за имиња на датотеки',
  namesHint: 'на пр. *.jpg;*.png – празно = сите',
  paranoid: 'спореди и бајт по бајт (побавно)',
  similarity: 'Сличност',
  strict: 'строго',
  loose: 'слободно',
  thresholdValue: (n: number) => `може да се разликуваат ${n} од 64 бита`,
  formats: 'JPEG, PNG, GIF, WebP, BMP, TIFF – HEIC и AVIF не се поддржани',
  ruleSet: 'Потоа означи со',
  ruleSetHint: 'само означува – ништо не се брише пред да потврдите',
  noRules: 'без правила (не означувај ништо)',
  builtIn: {
    copyNamesThenOldest: 'Отстрани ги оние со име на копија, инаку задржи ја најстарата',
    oldest: 'Задржи ја најстарата',
    newest: 'Задржи ја најновата',
    shortestPath: 'Задржи ја најкратката патека',
    resolution: 'Задржи ја највисоката резолуција, потоа најголемата датотека',
  } as Record<string, string>,
  modeLabel: (mode: string) =>
    mode === 'similarImages' ? 'слични слики' : mode === 'comics' ? 'слични стрипови' : 'точни',
  toDelete: (files: number, bytes: string) =>
    files === 0
      ? 'ништо не е означено'
      : `за бришење: ${count(files, 'датотека', 'датотеки')}, се ослободуваат ${bytes}`,
  undecided: (n: number) => count(n, 'неодлучена група', 'неодлучени групи'),
  withoutKeep: (n: number) =>
    count(n, 'група без датотека за задржување', 'групи без датотека за задржување'),
  imaging: (done: number, total: number) =>
    `се читаат слики… ${formatCount(done)} од ${formatCount(total)}`,
  unsupported: (n: number) => `прескокнати HEIC/AVIF: ${formatCount(n)}`,
  apply: 'Примени',
  applyTitle: 'Означи ги копиите според избраните правила (ги заменува ознаките)',
  rulesButton: 'Правила…',
  deleteButton: 'Избриши…',
  deleteTitle: 'Избриши ги означените копии – прво потврдувате (F8)',
  ruleSetLabel: 'Збир правила',
  replaceManual: 'Да се применат правилата и да се заменат вашите ознаки?',
  decisionColumn: 'Одлука',
  decision: {
    keep: 'задржи',
    delete: 'избриши',
    same: 'иста датотека',
    spare: 'тврда врска',
    undecided: 'неодлучено',
  } as Record<string, string>,
  decisionTitle: {
    same: 'Друго име (тврда врска) на датотека од оваа група – истата датотека, никогаш не се брише',
    spare: 'Оваа датотека има други имиња (тврди врски) – бришењето на оваа не би ослободило ништо',
    undecided: 'Ниту едно правило не ги разликува овие датотеки – ништо не е означено',
  } as Record<string, string>,
  reasonManual: 'од вас',
  reasonLinks: 'има тврди врски',
  sameFileNoMark:
    'Истата датотека како друга во групата (тврда врска) – бришењето не ослободува ништо.',
  resolutionColumn: 'Пиксели',
  pages: (n: number) => count(n, 'страница', 'страници'),
  distance: (n: number) =>
    n === 0
      ? 'ист изглед'
      : `${n} ${form(n, { one: 'бит се разликува', other: 'бита се разликуваат' })}`,
  groupOf: (g: number, n: number) => `Група ${formatCount(g)} од ${formatCount(n)}`,
  groupRegion: 'Датотеки од групата дупликати под курсорот',
  keepThis: 'Задржи ја оваа (Enter)',
  noGroup: 'Поставете го курсорот на дупликат за да ја видите неговата група тука.',
  rule: {
    oldest: 'најстара датотека (изменета)',
    newest: 'најнова датотека (изменета)',
    shortestName: 'најкратко име',
    longestName: 'најдолго име',
    shortestPath: 'најкратка патека',
    longestPath: 'најдолга патека',
    pathPattern: 'патеката одговара на шаблон',
    inFolder: 'се наоѓа во папка',
    noCopySuffix: 'име без „копија“ (Kopie, copy, (1) …)',
    largerResolution: 'повисока резолуција',
    largerFile: 'поголема датотека',
    firstFound: 'најдена прва',
  } as Record<string, string>,
  ruleShort: {
    oldest: 'најстара',
    newest: 'најнова',
    shortestName: 'најкратко име',
    longestName: 'најдолго име',
    shortestPath: 'најкратка патека',
    longestPath: 'најдолга патека',
    pathPattern: 'шаблон',
    inFolder: 'папка',
    noCopySuffix: 'без име на копија',
    largerResolution: 'резолуција',
    largerFile: 'поголема датотека',
    firstFound: 'најдена прва',
  } as Record<string, string>,
  preferKeep: 'задржи ги овие',
  preferDelete: 'избриши ги овие',
  glob: 'Glob',
  regex: 'Регуларен израз',
  caseSensitive: 'Разликувај мали/големи букви',
  pattern: 'Шаблон',
  folder: 'Папка',
  folderFromOther: 'Папка од другата страна',
  ruleErrors: {
    emptyPattern: 'Правило {n}: внесете шаблон.',
    badRegex: 'Правило {n}: регуларниот израз е неважечки.',
    noFolder: 'Правило {n}: изберете папка.',
  } as Record<string, string>,
  ruleError: (reason: string, n: number) =>
    (DUP_TEXTS.ruleErrors[reason] ?? 'Правило {n} е неважечко.').replace('{n}', String(n)),
  rulesTitle: 'Која датотека останува?',
  rulesIntro:
    'Правилата се применуваат по ред; одлучува првото што ги разликува датотеките од групата, а следните решаваат кога е нерешено. Ако ниту едно не одлучи, групата останува неозначена.',
  addRule: 'Додај правило',
  removeRule: 'Отстрани',
  moveUp: 'Нагоре',
  moveDown: 'Надолу',
  rulesPreview: (decided: number, undecided: number) =>
    `Одлучено: ${count(decided, 'група', 'групи')}, неодлучено: ${formatCount(undecided)}`,
  presetName: 'Зачувај како',
  save: 'Зачувај',
  deletePreset: 'Избриши збир',
  applyAndClose: 'Примени',
  close: 'Затвори',
  rulesList: 'Правила',
  dedupeTitle: 'Избриши дупликати',
  dedupeSummary: (files: number, groups: number, bytes: string) =>
    `${count(files, 'копија', 'копии')} од ${count(groups, 'група', 'групи')} · се ослободуваат ${bytes}`,
  dedupeSkipped: (undecided: number, withoutKeep: number) =>
    [
      undecided > 0 ? DUP_TEXTS.undecided(undecided) : '',
      withoutKeep > 0 ? `${DUP_TEXTS.withoutKeep(withoutKeep)} – ништо од нив не се брише` : '',
    ]
      .filter((s) => s !== '')
      .join(' · '),
  action: 'Што се случува со копиите',
  actionTrash: 'Во корпата за отпадоци',
  actionPermanent: 'Избриши трајно',
  actionMove: 'Премести во папка',
  moveTarget: (path: string) => `Во: ${path}`,
  noMoveTarget: 'Другата страна не прикажува папка.',
  verifyContent:
    'Непосредно пред тоа, секоја копија се споредува бајт по бајт со датотеката што останува.',
  verifyUnchanged:
    'Непосредно пред тоа, за секоја датотека се проверува дали е непроменета од пребарувањето. Сличните датотеки не се исти – погледнете ги сликите.',
  groupsTitle: 'Групи',
  groupPage: (from: number, to: number, n: number) => `${from}–${to} од ${n}`,
  previous: 'Претходна',
  next: 'Следна',
  stays: 'останува',
  goes: 'се отстранува',
  confirm: (n: number) => `Избриши ${count(n, 'копија', 'копии')}`,
  confirmMove: (n: number) => `Премести ${count(n, 'копија', 'копии')}`,
  confirmPermanent: 'Навистина да се избрише трајно?',
  nothingMarked: 'Нема означени копии – прво применете правила или означете копии.',
  dedupeFinished: (title: string, n: number) =>
    `${title}: ${count(n, 'датотека не е допрена', 'датотеки не се допрени')} – видете Задачи.`,
};
