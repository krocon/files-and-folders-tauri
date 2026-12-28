import { formatCount } from '../../shared/format';
import { DUP_TEXTS, type DUP_EN } from '../../features/duplicates/duplicates-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { dirs, files, form, groups } from './words';

const copies = (n: number) =>
  `${formatCount(n)} ${form(n, { one: 'копију', few: 'копије', other: 'копија' })}`;

export const duplicates: PartialTranslation<typeof DUP_EN> = {
  title: 'Пронађи дупликате',
  searchIn: 'Тражи у',
  markedFolders: (n: number) =>
    `${n} ${form(n, {
      one: 'означена фасцикла',
      few: 'означене фасцикле',
      other: 'означених фасцикли',
    })}`,
  folders: (n: number) => dirs(n),
  compare: 'Једнако значи',
  compareContent: 'исти садржај (величина, затим SHA-256)',
  compareSize: 'само иста величина (брзо, само као назнака)',
  sameName: 'и исто име',
  minSize: 'Занемари датотеке мање од',
  hidden: 'Скривене ставке',
  excludes: 'Изузми',
  maxFiles: 'Највише датотека за упоређивање',
  find: 'Пронађи',
  cancel: 'Откажи',
  invalidNumber: 'Унесите број.',
  tooLarge: (max: number) => `Највише ${formatCount(max)}.`,
  noFolder: 'Нема фасцикле у којој би се тражило.',
  header: 'Дупликати',
  summary: (g: number, f: number, redundant: string) =>
    `${groups(g, formatCount(g))}, ${files(f, formatCount(f))}, ${redundant} сувишно`,
  scanning: (f: number) => `скенирање… ${files(f, formatCount(f))}`,
  hashing: (done: string, total: string) => `упоређивање садржаја… ${done} од ${total}`,
  keep: 'Задржи:',
  keepNewest: 'најновију',
  keepOldest: 'најстарију',
  keepFirst: 'прву',
  keepTitle:
    'Означава све датотеке сваке групе осим једне – означене избришите тастером F8 (корпа за отпатке)',
  groupColumn: 'Група',
  sizeOnlyHeader:
    'само иста величина – садржаји нису упоређени, нема помоћи при избору шта се задржава',
  sizeOnlyDelete:
    'Ове датотеке имају само исту величину – њихови садржаји нису упоређени и лако могу да се разликују.',
  wholeGroups: (n: number) =>
    `Означене су све датотеке у ${n} ${form(n, {
      one: 'групи',
      few: 'групе',
      other: 'група',
    })} дупликата – не би остала ниједна њихова копија.`,
  mode: 'Пронађи',
  modeExact: 'тачне дупликате (исти садржај)',
  modeImages: 'сличне слике',
  modeComics: 'сличне стрипове (.cbz, .cbr, .cb7)',
  names: 'Обрасци имена датотека',
  namesHint: 'нпр. *.jpg;*.png – празно = све',
  paranoid: 'упореди и бајт по бајт (спорије)',
  similarity: 'Сличност',
  strict: 'строго',
  loose: 'слободно',
  thresholdValue: (n: number) => `дозвољена разлика: ${n} од 64 бита`,
  formats: 'JPEG, PNG, GIF, WebP, BMP, TIFF – HEIC и AVIF нису подржани',
  ruleSet: 'Затим означи помоћу',
  ruleSetHint: 'само означава – ништа се не брише док не потврдите',
  noRules: 'без правила (не означавај ништа)',
  builtIn: {
    copyNamesThenOldest: 'Бришу се датотеке са именом копије, иначе се задржава најстарија',
    oldest: 'Задржи најстарију',
    newest: 'Задржи најновију',
    shortestPath: 'Задржи најкраћу путању',
    resolution: 'Задржи највећу резолуцију, затим највећу датотеку',
  } as Record<string, string>,
  modeLabel: (mode: string) =>
    mode === 'similarImages' ? 'сличне слике' : mode === 'comics' ? 'слични стрипови' : 'тачни',
  toDelete: (f: number, bytes: string) =>
    f === 0
      ? 'ништа није означено'
      : `за брисање: ${files(f, formatCount(f))}, ослобађа се ${bytes}`,
  undecided: (n: number) =>
    `${formatCount(n)} ${form(n, {
      one: 'неодлучена група',
      few: 'неодлучене групе',
      other: 'неодлучених група',
    })}`,
  withoutKeep: (n: number) => `${groups(n, formatCount(n))} без датотеке која се задржава`,
  imaging: (done: number, total: number) =>
    `читање слика… ${formatCount(done)} од ${formatCount(total)}`,
  unsupported: (n: number) => `прескочено HEIC/AVIF: ${formatCount(n)}`,
  apply: 'Примени',
  applyTitle: 'Означава копије по изабраним правилима (замењује постојеће ознаке)',
  rulesButton: 'Правила…',
  deleteButton: 'Избриши…',
  deleteTitle: 'Брише означене копије – најпре потврђујете (F8)',
  ruleSetLabel: 'Скуп правила',
  replaceManual: 'Применити правила и заменити ваше ознаке?',
  decisionColumn: 'Одлука',
  decision: {
    keep: 'задржи',
    delete: 'избриши',
    same: 'иста датотека',
    spare: 'чврста веза',
    undecided: 'неодлучено',
  } as Record<string, string>,
  decisionTitle: {
    same: 'Друго име (чврста веза) датотеке из ове групе – иста датотека, никада се не брише',
    spare:
      'Ова датотека има и друга имена (чврсте везе) – брисањем овог имена ништа се не би ослободило',
    undecided: 'Ниједно правило није раздвојило ове датотеке – ништа није означено',
  } as Record<string, string>,
  reasonManual: 'ваш избор',
  reasonLinks: 'има чврсте везе',
  sameFileNoMark:
    'Иста датотека као друга у групи (чврста веза) – њеним брисањем се ништа не ослобађа.',
  resolutionColumn: 'Пиксели',
  pages: (n: number) =>
    `${formatCount(n)} ${form(n, { one: 'страница', few: 'странице', other: 'страница' })}`,
  distance: (n: number) =>
    n === 0
      ? 'истоветан изглед'
      : `${n} ${form(n, {
          one: 'бит се разликује',
          few: 'бита се разликују',
          other: 'битова се разликује',
        })}`,
  groupOf: (g: number, n: number) => `Група ${formatCount(g)} од ${formatCount(n)}`,
  groupRegion: 'Датотеке групе дупликата под курсором',
  keepThis: 'Задржи ову (Enter)',
  noGroup: 'Поставите курсор на дупликат да бисте овде видели његову групу.',
  rule: {
    oldest: 'најстарија датотека (по измени)',
    newest: 'најновија датотека (по измени)',
    shortestName: 'најкраће име',
    longestName: 'најдуже име',
    shortestPath: 'најкраћа путања',
    longestPath: 'најдужа путања',
    pathPattern: 'путања одговара обрасцу',
    inFolder: 'налази се у фасцикли',
    noCopySuffix: 'име без „copy“ (Kopie, copy, (1) …)',
    largerResolution: 'већа резолуција',
    largerFile: 'већа датотека',
    firstFound: 'прва пронађена',
  } as Record<string, string>,
  ruleShort: {
    oldest: 'најстарија',
    newest: 'најновија',
    shortestName: 'најкраће име',
    longestName: 'најдуже име',
    shortestPath: 'најкраћа путања',
    longestPath: 'најдужа путања',
    pathPattern: 'образац',
    inFolder: 'фасцикла',
    noCopySuffix: 'није име копије',
    largerResolution: 'резолуција',
    largerFile: 'већа датотека',
    firstFound: 'прва пронађена',
  } as Record<string, string>,
  preferKeep: 'задржи ове',
  preferDelete: 'избриши ове',
  glob: 'Glob',
  regex: 'Регуларни израз',
  caseSensitive: 'Разликуј велика и мала слова',
  pattern: 'Образац',
  folder: 'Фасцикла',
  folderFromOther: 'Фасцикла друге стране',
  ruleErrors: {
    emptyPattern: 'Правило {n}: унесите образац.',
    badRegex: 'Правило {n}: регуларни израз није исправан.',
    noFolder: 'Правило {n}: изаберите фасциклу.',
  } as Record<string, string>,
  ruleError: (reason: string, n: number) =>
    (DUP_TEXTS.ruleErrors[reason] ?? 'Правило {n} није исправно.').replace('{n}', String(n)),
  rulesTitle: 'Која датотека остаје?',
  rulesIntro:
    'Правила се примењују редом; одлучује прво које раздваја датотеке групе, а следећа решавају нерешено. Ако ниједно не одлучи, група остаје неозначена.',
  addRule: 'Додај правило',
  removeRule: 'Уклони',
  moveUp: 'Нагоре',
  moveDown: 'Надоле',
  rulesPreview: (decided: number, undecided: number) =>
    `${formatCount(decided)} ${form(decided, {
      one: 'група одлучена',
      few: 'групе одлучене',
      other: 'група одлучено',
    })}, неодлучено: ${formatCount(undecided)}`,
  presetName: 'Сачувај као',
  save: 'Сачувај',
  deletePreset: 'Избриши скуп',
  applyAndClose: 'Примени',
  close: 'Затвори',
  rulesList: 'Правила',
  dedupeTitle: 'Избриши дупликате',
  dedupeSummary: (f: number, g: number, bytes: string) =>
    `${formatCount(f)} ${form(f, { one: 'копија', few: 'копије', other: 'копија' })} из ${formatCount(g)} ${form(
      g,
      { one: 'групе', few: 'групе', other: 'група' },
    )} · ослобађа се ${bytes}`,
  dedupeSkipped: (undecided: number, withoutKeep: number) =>
    [
      undecided > 0 ? DUP_TEXTS.undecided(undecided) : '',
      withoutKeep > 0 ? `${DUP_TEXTS.withoutKeep(withoutKeep)} – одатле се ништа не брише` : '',
    ]
      .filter((s) => s !== '')
      .join(' · '),
  action: 'Шта се дешава са копијама',
  actionTrash: 'У корпу за отпатке',
  actionPermanent: 'Трајно избриши',
  actionMove: 'Премести у фасциклу',
  moveTarget: (path: string) => `У: ${path}`,
  noMoveTarget: 'Друга страна не приказује фасциклу.',
  verifyContent:
    'Непосредно пре тога, свака копија се бајт по бајт упоређује са датотеком која остаје.',
  verifyUnchanged:
    'Непосредно пре тога, за сваку датотеку се проверава да није измењена од претраге. Сличне датотеке нису исте – погледајте слике.',
  groupsTitle: 'Групе',
  groupPage: (from: number, to: number, n: number) => `${from}–${to} од ${n}`,
  previous: 'Претходне',
  next: 'Следеће',
  stays: 'остаје',
  goes: 'уклања се',
  confirm: (n: number) => `Избриши ${copies(n)}`,
  confirmMove: (n: number) => `Премести ${copies(n)}`,
  confirmPermanent: 'Заиста трајно избрисати?',
  nothingMarked: 'Ниједна копија није означена – најпре примените правила или означите копије.',
  dedupeFinished: (title: string, n: number) =>
    `${title}: ${formatCount(n)} ${form(n, {
      one: 'датотека није дирана',
      few: 'датотеке нису диране',
      other: 'датотека није дирано',
    })} – погледајте „Задаци“.`,
};
