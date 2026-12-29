import { formatCount } from '../../shared/format';
import type { SEARCH_EN } from '../../features/search/search-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

const count = (n: number, one: string, other: string) =>
  `${n === 1 ? '1' : formatCount(n)} ${form(n, { one, other })}`;

export const search: PartialTranslation<typeof SEARCH_EN> = {
  header: (label: string) => `Пребарување: „${label}“`,
  headerTitle: 'Двоен клик: промени го пребарувањето',
  inRoots: (roots: readonly string[]) =>
    roots.length === 1
      ? `во ${roots[0]}`
      : `во ${roots.length} ${form(roots.length, { one: 'папка', other: 'папки' })}`,
  hits: (n: number) => count(n, 'резултат', 'резултати'),
  searching: 'Се пребарува…',
  scanned: (dirs: number, ms: number) =>
    `${count(dirs, 'папка', 'папки')} · ${(ms / 1000).toFixed(1)} сек.`,
  truncated: (n: number) => `запрено на ${count(n, 'резултат', 'резултати')}`,
  unreadable: (n: number) =>
    `${n} ${form(n, { one: 'нечитлива папка', other: 'нечитливи папки' })}`,
  cancelled: 'запрено',
  stop: 'Запри',
  again: 'Пребарај повторно',
  gotoFile: 'Оди до датотеката',
  finished: (hits: number, unreadable: number) =>
    `Пребарувањето заврши: ${hits} ${form(hits, { one: 'резултат', other: 'резултати' })}` +
    (unreadable > 0
      ? `, ${unreadable} ${form(unreadable, { one: 'нечитлива папка', other: 'нечитливи папки' })}`
      : ''),
  failed: (msg: string) => `Пребарувањето не успеа: ${msg}`,
  title: 'Најди датотеки',
  searchIn: 'Пребарај во',
  currentFolder: 'Тековна папка',
  markedFolders: (n: number) =>
    `${n} ${form(n, { one: 'означена папка', other: 'означени папки' })}`,
  name: 'Име',
  namePlaceholder: '*.mp3;*.flac  (празно = сите)',
  mode: 'Шаблон',
  modes: { glob: 'Glob', regex: 'Regex', text: 'Текст' } as Record<string, string>,
  template: 'Образец',
  templateNone: '– образец –',
  caseSensitive: 'Разликувај мали/големи букви',
  wholeName: 'Цело име',
  kinds: 'Видови',
  files: 'Датотеки',
  folders: 'Папки',
  links: 'Врски',
  size: 'Големина',
  min: 'мин.',
  max: 'макс.',
  modified: 'Изменето',
  anyTime: 'кога било',
  lastDays: 'во последните',
  days: 'дена',
  between: 'помеѓу',
  and: 'и',
  content: 'Содржи текст',
  contentPlaceholder: 'текст во датотеката (незадолжително)',
  maxFileSize: 'макс. големина на датотека (MB)',
  hidden: 'Скриени ставки',
  followLinks: 'Следи врски',
  depth: 'Макс. длабочина',
  depthPlaceholder: 'сѐ',
  excludes: 'Исклучи',
  maxHits: 'Макс. резултати',
  newTab: 'Отвори во нова картичка',
  saveTemplate: 'Зачувај како образец…',
  templateName: 'Име на образецот',
  deleteTemplate: (label: string) => `Избриши го образецот „${label}“`,
  templatesFull: (max: number) => `Најмногу ${max} сопствени обрасци – прво избришете еден.`,
  templateSaved: (label: string) => `Образецот „${label}“ е зачуван.`,
  recent: 'Неодамнешни пребарувања',
  find: 'Најди',
  cancel: 'Откажи',
  noFolder: 'Нема папка во која да се пребарува.',
  tooManyTabs: 'Отворени се премногу картички – прво затворете некои.',
  invalidNumber: 'Внесете број.',
  tooLarge: (max: number) => `Најмногу ${formatCount(max)}.`,
  noKind: 'Изберете барем еден вид.',
  finderTitle: (root: string) => `Најди папка – ${root}`,
  filter: 'Филтер',
  filterPlaceholder: 'пишувајте за да филтрирате (приближно)',
  folderColumn: 'Папка',
  open: 'Отвори',
  finderCount: (shown: number, all: number) =>
    shown === all
      ? count(all, 'папка', 'папки')
      : `${formatCount(shown)} од ${count(all, 'папка', 'папки')}`,
  depthAll: '∞',
  own: 'Сопствени',
  metaSection: 'Метаподатоци (ExifTool)',
  metaTag: 'Таг',
  metaOperator: 'Оператор',
  metaValue: 'Вредност',
  metaOperators: {
    exists: 'постои',
    missing: 'недостасува',
    equals: 'е еднаков на',
    contains: 'содржи',
    regex: 'одговара на (регуларен израз)',
    gt: 'поголем од',
    lt: 'помал од',
    before: 'пред',
    after: 'по',
  } as Record<string, string>,
  metaDatePlaceholder: 'ГГГГ-ММ-ДД',
  metaHelp: 'Може да одговараат само датотеки. Ред без таг не се користи.',
  metaBlocked: 'За овие услови е потребен ExifTool. Инсталирајте го или отстранете ги условите.',
  metaClear: 'Отстрани ги условите',
  metaSeeSection: 'Видете „Метаподатоци (ExifTool)“ погоре.',
  metaProblems: {
    invalidKey: 'Внесете таг како Artist, EXIF:Model или @taken.',
    barredGroup: 'Оваа група не може да се користи во услов.',
    emptyValue: 'Внесете вредност.',
    metaNumber: 'Внесете број.',
    invalidDate: 'Внесете важечки датум како ГГГГ-ММ-ДД.',
  },
  metaChecked: (n: number) =>
    count(n, 'датотека проверена за метаподатоци', 'датотеки проверени за метаподатоци'),
  metaLimit: (max: number) =>
    `запрено по ${count(max, 'датотека проверена', 'датотеки проверени')} за метаподатоци – стеснете го пребарувањето`,
};
