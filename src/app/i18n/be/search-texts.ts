import { formatCount } from '../../shared/format';
import type { SEARCH_EN } from '../../features/search/search-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import {
  counted,
  filesGen,
  folders as countFolders,
  foldersGen,
  foldersLoc,
  form,
  hits as countHits,
} from './words';

/** Texts of the search (design 009), in one place for prompt 015 (i18n). */
export const search: PartialTranslation<typeof SEARCH_EN> = {
  header: (label: string) => `Пошук: «${label}»`,
  headerTitle: 'Двайная пстрычка: змяніць пошук',
  inRoots: (roots: readonly string[]) =>
    roots.length === 1 ? `у ${roots[0]}` : `у ${foldersLoc(roots.length)}`,
  hits: (n: number) => countHits(n, formatCount(n)),
  searching: 'Пошук…',
  scanned: (dirs: number, ms: number) =>
    `${countFolders(dirs, formatCount(dirs))} · ${(ms / 1000).toFixed(1)} с`,
  truncated: (n: number) =>
    `спынена пасля ${counted('выніку', 'вынікаў', 'вынікаў')(n, formatCount(n))}`,
  unreadable: (n: number) =>
    `${countFolders(n)} не ${form(n, { one: 'чытаецца', few: 'чытаюцца', other: 'чытаецца' })}`,
  cancelled: 'спынена',
  stop: 'Спыніць',
  again: 'Шукаць зноў',
  gotoFile: 'Перайсці да файла',
  finished: (hits: number, unreadable: number) =>
    `Пошук завершаны: ${countHits(hits)}` +
    (unreadable > 0 ? `, папак, якія не чытаюцца: ${unreadable}` : ''),
  failed: (msg: string) => `Пошук не ўдаўся: ${msg}`,
  // find dialog
  title: 'Пошук файлаў',
  searchIn: 'Шукаць у',
  currentFolder: 'Бягучая папка',
  markedFolders: (n: number) =>
    counted('пазначаная папка', 'пазначаныя папкі', 'пазначаных папак')(n),
  name: 'Назва',
  namePlaceholder: '*.mp3;*.flac  (пуста = усе)',
  mode: 'Маска',
  modes: { glob: 'Glob', regex: 'Рэгулярны выраз', text: 'Тэкст' } as Record<string, string>,
  template: 'Шаблон',
  templateNone: '– шаблон –',
  caseSensitive: 'Улічваць рэгістр',
  wholeName: 'Назва цалкам',
  kinds: 'Віды',
  files: 'Файлы',
  folders: 'Папкі',
  links: 'Спасылкі',
  size: 'Памер',
  min: 'мін.',
  max: 'макс.',
  modified: 'Зменена',
  anyTime: 'у любы час',
  lastDays: 'за апошнія',
  days: 'дзён',
  between: 'паміж',
  and: 'і',
  content: 'Змяшчае тэкст',
  contentPlaceholder: 'тэкст у файле (неабавязкова)',
  maxFileSize: 'макс. памер файла (МБ)',
  hidden: 'Схаваныя элементы',
  followLinks: 'Пераходзіць па спасылках',
  depth: 'Макс. глыбіня',
  depthPlaceholder: 'усе',
  excludes: 'Выключыць',
  maxHits: 'Макс. вынікаў',
  newTab: 'Адкрыць у новай укладцы',
  saveTemplate: 'Захаваць як шаблон…',
  templateName: 'Назва шаблона',
  deleteTemplate: (label: string) => `Выдаліць шаблон «${label}»`,
  templatesFull: (max: number) =>
    `Не больш за ${counted('уласны шаблон', 'уласныя шаблоны', 'уласных шаблонаў')(max)} – спачатку выдаліце адзін.`,
  templateSaved: (label: string) => `Шаблон «${label}» захаваны.`,
  recent: 'Нядаўнія пошукі',
  find: 'Знайсці',
  cancel: 'Скасаваць',
  noFolder: 'Няма папкі для пошуку.',
  tooManyTabs: 'Адкрыта занадта шмат укладак – спачатку закрыйце некалькі.',
  invalidNumber: 'Увядзіце лік.',
  tooLarge: (max: number) => `Не больш за ${formatCount(max)}.`,
  noKind: 'Выберыце прынамсі адзін від.',
  // folder finder
  finderTitle: (root: string) => `Знайсці папку – ${root}`,
  filter: 'Фільтр',
  filterPlaceholder: 'уводзьце для адбору (недакладны пошук)',
  folderColumn: 'Папка',
  open: 'Адкрыць',
  finderCount: (shown: number, all: number) =>
    shown === all
      ? countFolders(all, formatCount(all))
      : `${formatCount(shown)} з ${foldersGen(all, formatCount(all))}`,
  depthAll: '∞',
  own: 'Уласныя',
  metaSection: 'Метаданыя (ExifTool)',
  metaTag: 'Тэг',
  metaOperator: 'Аператар',
  metaValue: 'Значэнне',
  metaOperators: {
    exists: 'ёсць',
    missing: 'адсутнічае',
    equals: 'роўна',
    contains: 'змяшчае',
    regex: 'адпавядае (рэгулярны выраз)',
    gt: 'больш за',
    lt: 'менш за',
    before: 'раней за',
    after: 'пазней за',
  } as Record<string, string>,
  metaDatePlaceholder: 'ГГГГ-ММ-ДД',
  metaHelp: 'Адпавядаць могуць толькі файлы. Радок без тэга не выкарыстоўваецца.',
  metaBlocked: 'Для гэтых умоў патрэбен ExifTool. Усталюйце яго або прыбярыце ўмовы.',
  metaClear: 'Прыбраць умовы',
  metaSeeSection: 'Гл. «Метаданыя (ExifTool)» вышэй.',
  metaProblems: {
    invalidKey: 'Увядзіце тэг, напрыклад Artist, EXIF:Model або @taken.',
    barredGroup: 'Гэтую групу нельга выкарыстоўваць ва ўмове.',
    emptyValue: 'Увядзіце значэнне.',
    metaNumber: 'Увядзіце лік.',
    invalidDate: 'Увядзіце сапраўдную дату ў фармаце ГГГГ-ММ-ДД.',
  },
  metaChecked: (n: number) => `метаданыя правераны ў файлах: ${formatCount(n)}`,
  metaLimit: (max: number) =>
    `спынена пасля праверкі метаданых ${filesGen(max, formatCount(max))} – звузьце пошук`,
};
