import { formatCount } from '../../shared/format';
import { DUP_TEXTS, type DUP_EN } from '../../features/duplicates/duplicates-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted, files as countFiles, folders, form, groups as countGroups } from './words';

const copies = counted('копію', 'копіі', 'копій');

/** Texts of the duplicate search (design 016 E6). */
export const duplicates: PartialTranslation<typeof DUP_EN> = {
  title: 'Пошук дублікатаў',
  searchIn: 'Шукаць у',
  markedFolders: (n: number) =>
    counted('пазначаная папка', 'пазначаныя папкі', 'пазначаных папак')(n),
  folders: (n: number) => folders(n),
  compare: 'Аднолькавыя – гэта',
  compareContent: 'аднолькавае змесціва (памер, потым SHA-256)',
  compareSize: 'толькі аднолькавы памер (хутка, але гэта толькі падказка)',
  sameName: 'і аднолькавая назва',
  minSize: 'Ігнараваць файлы, меншыя за',
  hidden: 'Схаваныя элементы',
  excludes: 'Выключыць',
  maxFiles: 'Макс. файлаў для параўнання',
  find: 'Знайсці',
  cancel: 'Скасаваць',
  invalidNumber: 'Увядзіце лік.',
  tooLarge: (max: number) => `Не больш за ${formatCount(max)}.`,
  noFolder: 'Няма папкі для пошуку.',
  // result tab
  header: 'Дублікаты',
  summary: (groups: number, files: number, redundant: string) =>
    `${countGroups(groups, formatCount(groups))}, ${countFiles(files, formatCount(files))}, лішняе: ${redundant}`,
  scanning: (files: number) => `сканаванне… ${countFiles(files, formatCount(files))}`,
  hashing: (done: string, total: string) => `параўнанне змесціва… ${done} з ${total}`,
  keep: 'Пакінуць:',
  keepNewest: 'найноўшы',
  keepOldest: 'найстарэйшы',
  keepFirst: 'першы',
  keepTitle:
    'Пазначае ўсе файлы кожнай групы, акрамя аднаго – пазначаныя выдаляюцца праз F8 (у сметніцу)',
  groupColumn: 'Група',
  sizeOnlyHeader:
    'толькі аднолькавы памер – змесціва не параўноўвалася, без падказак, што пакінуць',
  sizeOnlyDelete:
    'У гэтых файлаў аднолькавы толькі памер – іх змесціва не параўноўвалася, яны цалкам могуць адрознівацца.',
  wholeGroups: (n: number) =>
    `Пазначаны ўсе файлы ${counted('групы', 'груп', 'груп')(n)} дублікатаў – ніводнай іх копіі не застанецца.`,
  // design 042: modes, filter, rules
  mode: 'Шукаць',
  modeExact: 'дакладныя дублікаты (аднолькавае змесціва)',
  modeImages: 'падобныя выявы',
  modeComics: 'падобныя коміксы (.cbz, .cbr, .cb7)',
  names: 'Маскі назваў файлаў',
  namesHint: 'напр. *.jpg;*.png – пуста = усе',
  paranoid: 'дадаткова параўноўваць байт у байт (павольней)',
  similarity: 'Падабенства',
  strict: 'строга',
  loose: 'нястрога',
  thresholdValue: (n: number) => `можа адрознівацца ${counted('біт', 'біты', 'бітаў')(n)} з 64`,
  formats: 'JPEG, PNG, GIF, WebP, BMP, TIFF – HEIC і AVIF не падтрымліваюцца',
  ruleSet: 'Потым пазначыць паводле',
  ruleSetHint: 'толькі пазначае – без вашага пацвярджэння нічога не выдаляецца',
  noRules: 'без правіл (нічога не пазначаць)',
  builtIn: {
    copyNamesThenOldest: 'Выдаліць файлы з назвай копіі, інакш пакінуць найстарэйшы',
    oldest: 'Пакінуць найстарэйшы',
    newest: 'Пакінуць найноўшы',
    shortestPath: 'Пакінуць найкарацейшы шлях',
    resolution: 'Пакінуць найбольшую раздзяляльнасць, потым найбольшы файл',
  } as Record<string, string>,
  // result tab
  modeLabel: (mode: string) =>
    mode === 'similarImages'
      ? 'падобныя выявы'
      : mode === 'comics'
        ? 'падобныя коміксы'
        : 'дакладныя',
  toDelete: (files: number, bytes: string) =>
    files === 0
      ? 'нічога не пазначана'
      : `выдаліць ${countFiles(files, formatCount(files))}, вызваліцца ${bytes}`,
  undecided: (n: number) => `${countGroups(n, formatCount(n))} без рашэння`,
  withoutKeep: (n: number) => `${countGroups(n, formatCount(n))} без файла, які трэба пакінуць`,
  imaging: (done: number, total: number) =>
    `чытанне выяў… ${formatCount(done)} з ${formatCount(total)}`,
  unsupported: (n: number) => `прапушчана HEIC/AVIF: ${formatCount(n)}`,
  apply: 'Ужыць',
  applyTitle: 'Пазначыць копіі паводле выбраных правіл (замяняе пазнакі)',
  rulesButton: 'Правілы…',
  deleteButton: 'Выдаліць…',
  deleteTitle: 'Выдаліць пазначаныя копіі – спачатку спатрэбіцца пацвярджэнне (F8)',
  ruleSetLabel: 'Набор правіл',
  replaceManual: 'Ужыць правілы і замяніць вашы ўласныя пазнакі?',
  // decisions (column and group view)
  decisionColumn: 'Рашэнне',
  decision: {
    keep: 'пакінуць',
    delete: 'выдаліць',
    same: 'той жа файл',
    spare: 'жорсткая спасылка',
    undecided: 'без рашэння',
  } as Record<string, string>,
  decisionTitle: {
    same: 'Іншая назва (жорсткая спасылка) файла з гэтай групы – той жа файл, ніколі не выдаляецца',
    spare: 'Гэты файл мае іншыя назвы (жорсткія спасылкі) – яго выдаленне нічога не вызваліць',
    undecided: 'Ніводнае правіла не адрозніла гэтыя файлы – нічога не пазначана',
  } as Record<string, string>,
  reasonManual: 'выбрана вамі',
  reasonLinks: 'мае жорсткія спасылкі',
  sameFileNoMark:
    'Той жа файл, што і іншы ў групе (жорсткая спасылка) – яго выдаленне нічога не вызваліць.',
  resolutionColumn: 'Пікселі',
  pages: (n: number) => counted('старонка', 'старонкі', 'старонак')(n, formatCount(n)),
  distance: (n: number) =>
    n === 0
      ? 'выглядае аднолькава'
      : `${form(n, { one: 'адрозніваецца', few: 'адрозніваюцца', other: 'адрозніваецца' })} ${counted('біт', 'біты', 'бітаў')(n)}`,
  // group view (other side)
  groupOf: (g: number, n: number) => `Група ${formatCount(g)} з ${formatCount(n)}`,
  groupRegion: 'Файлы групы дублікатаў пад курсорам',
  keepThis: 'Пакінуць гэты (Enter)',
  noGroup: 'Пастаўце курсор на дублікат, каб убачыць тут яго групу.',
  // rules
  rule: {
    oldest: 'найстарэйшы файл (дата змянення)',
    newest: 'найноўшы файл (дата змянення)',
    shortestName: 'найкарацейшая назва',
    longestName: 'найдаўжэйшая назва',
    shortestPath: 'найкарацейшы шлях',
    longestPath: 'найдаўжэйшы шлях',
    pathPattern: 'шлях адпавядае масцы',
    inFolder: 'ляжыць у папцы',
    noCopySuffix: 'назва без «copy» (Kopie, copy, (1) …)',
    largerResolution: 'большая раздзяляльнасць',
    largerFile: 'большы файл',
    firstFound: 'знойдзены першым',
  } as Record<string, string>,
  ruleShort: {
    oldest: 'найстарэйшы',
    newest: 'найноўшы',
    shortestName: 'найкарацейшая назва',
    longestName: 'найдаўжэйшая назва',
    shortestPath: 'найкарацейшы шлях',
    longestPath: 'найдаўжэйшы шлях',
    pathPattern: 'маска',
    inFolder: 'папка',
    noCopySuffix: 'назва не копіі',
    largerResolution: 'раздзяляльнасць',
    largerFile: 'большы файл',
    firstFound: 'знойдзены першым',
  } as Record<string, string>,
  preferKeep: 'пакідаць такія',
  preferDelete: 'выдаляць такія',
  glob: 'Glob',
  regex: 'Рэгулярны выраз',
  caseSensitive: 'Улічваць рэгістр',
  pattern: 'Маска',
  folder: 'Папка',
  folderFromOther: 'Папка іншай панэлі',
  ruleErrors: {
    emptyPattern: 'Правіла {n}: увядзіце маску.',
    badRegex: 'Правіла {n}: рэгулярны выраз несапраўдны.',
    noFolder: 'Правіла {n}: выберыце папку.',
  } as Record<string, string>,
  ruleError: (reason: string, n: number) =>
    (DUP_TEXTS.ruleErrors[reason] ?? 'Правіла {n} несапраўднае.').replace('{n}', String(n)),
  // rules dialog
  rulesTitle: 'Які файл застаецца?',
  rulesIntro:
    'Правілы выконваюцца па чарзе; вырашае першае, якое адрознівае файлы групы, а наступныя дзейнічаюць пры роўнасці. Калі не адрозніла ніводнае, група застаецца без пазнак.',
  addRule: 'Дадаць правіла',
  removeRule: 'Прыбраць',
  moveUp: 'Уверх',
  moveDown: 'Уніз',
  rulesPreview: (decided: number, undecided: number) =>
    `${countGroups(decided, formatCount(decided))} з рашэннем, ${formatCount(undecided)} без рашэння`,
  presetName: 'Захаваць як',
  save: 'Захаваць',
  deletePreset: 'Выдаліць набор',
  applyAndClose: 'Ужыць',
  close: 'Закрыць',
  rulesList: 'Правілы',
  // delete confirmation
  dedupeTitle: 'Выдаленне дублікатаў',
  dedupeSummary: (files: number, groups: number, bytes: string) =>
    `${counted('копія', 'копіі', 'копій')(files, formatCount(files))} з ${counted('групы', 'груп', 'груп')(groups, formatCount(groups))} · вызваліцца ${bytes}`,
  dedupeSkipped: (undecided: number, withoutKeep: number) =>
    [
      undecided > 0 ? DUP_TEXTS.undecided(undecided) : '',
      withoutKeep > 0 ? `${DUP_TEXTS.withoutKeep(withoutKeep)} – з іх нічога не выдаляецца` : '',
    ]
      .filter((s) => s !== '')
      .join(' · '),
  action: 'Што зрабіць з копіямі',
  actionTrash: 'У сметніцу',
  actionPermanent: 'Выдаліць назаўсёды',
  actionMove: 'Перамясціць у папку',
  moveTarget: (path: string) => `Куды: ${path}`,
  noMoveTarget: 'На іншай панэлі няма адкрытай папкі.',
  verifyContent:
    'Непасрэдна перад гэтым кожная копія параўноўваецца байт у байт з файлам, які застаецца.',
  verifyUnchanged:
    'Непасрэдна перад гэтым правяраецца, ці не змяніўся кожны файл пасля пошуку. Падобныя файлы – не аднолькавыя: паглядзіце на выявы.',
  groupsTitle: 'Групы',
  groupPage: (from: number, to: number, n: number) => `${from}–${to} з ${n}`,
  previous: 'Папярэднія',
  next: 'Наступныя',
  stays: 'застаецца',
  goes: 'прыбіраецца',
  confirm: (n: number) => `Выдаліць ${copies(n, formatCount(n))}`,
  confirmMove: (n: number) => `Перамясціць ${copies(n, formatCount(n))}`,
  confirmPermanent: 'Сапраўды выдаліць назаўсёды?',
  nothingMarked: 'Копіі не пазначаны – спачатку ўжыйце правілы або пазначце копіі.',
  dedupeFinished: (title: string, n: number) =>
    `${title}: ${countFiles(n, formatCount(n))} не ${form(n, { one: 'зменены', few: 'зменены', other: 'зменена' })} – гл. «Задачы».`,
};
