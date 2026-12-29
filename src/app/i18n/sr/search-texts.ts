import { formatCount } from '../../shared/format';
import type { SEARCH_EN } from '../../features/search/search-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { dirs, files, form, hits } from './words';

/** "in 5 folders" (locative/genitive after a number). */
const inFolders = (n: number) =>
  `у ${n} ${form(n, { one: 'фасцикли', few: 'фасцикле', other: 'фасцикли' })}`;

export const search: PartialTranslation<typeof SEARCH_EN> = {
  header: (label: string) => `Претрага: „${label}“`,
  headerTitle: 'Двоклик: измени претрагу',
  inRoots: (roots: readonly string[]) =>
    roots.length === 1 ? `у ${roots[0]}` : inFolders(roots.length),
  hits: (n: number) => hits(n, formatCount(n)),
  searching: 'Претраживање…',
  scanned: (d: number, ms: number) => `${dirs(d, formatCount(d))} · ${(ms / 1000).toFixed(1)} s`,
  truncated: (n: number) => `заустављено на: ${hits(n, formatCount(n))}`,
  unreadable: (n: number) =>
    `${n} ${form(n, {
      one: 'нечитљива фасцикла',
      few: 'нечитљиве фасцикле',
      other: 'нечитљивих фасцикли',
    })}`,
  cancelled: 'заустављено',
  stop: 'Заустави',
  again: 'Тражи поново',
  gotoFile: 'Иди на датотеку',
  finished: (h: number, unreadable: number) =>
    `Претрага је завршена: ${hits(h)}` +
    (unreadable > 0 ? `, нечитљивих фасцикли: ${unreadable}` : ''),
  failed: (msg: string) => `Претрага није успела: ${msg}`,
  title: 'Пронађи датотеке',
  searchIn: 'Тражи у',
  currentFolder: 'Тренутна фасцикла',
  markedFolders: (n: number) =>
    `${n} ${form(n, {
      one: 'означена фасцикла',
      few: 'означене фасцикле',
      other: 'означених фасцикли',
    })}`,
  name: 'Име',
  namePlaceholder: '*.mp3;*.flac  (празно = све)',
  mode: 'Образац',
  modes: { glob: 'Glob', regex: 'Рег. израз', text: 'Текст' } as Record<string, string>,
  template: 'Шаблон',
  templateNone: '– шаблон –',
  caseSensitive: 'Разликуј велика и мала слова',
  wholeName: 'Цело име',
  kinds: 'Врсте',
  files: 'Датотеке',
  folders: 'Фасцикле',
  links: 'Везе',
  size: 'Величина',
  min: 'мин.',
  max: 'макс.',
  modified: 'Измењено',
  anyTime: 'било када',
  lastDays: 'у последњих',
  days: 'дана',
  between: 'између',
  and: 'и',
  content: 'Садржи текст',
  contentPlaceholder: 'текст у датотеци (опционално)',
  maxFileSize: 'највећа величина датотеке (MB)',
  hidden: 'Скривене ставке',
  followLinks: 'Прати везе',
  depth: 'Највећа дубина',
  depthPlaceholder: 'све',
  excludes: 'Изузми',
  maxHits: 'Највише погодака',
  newTab: 'Отвори у новој картици',
  saveTemplate: 'Сачувај као шаблон…',
  templateName: 'Име шаблона',
  deleteTemplate: (label: string) => `Избриши шаблон „${label}“`,
  templatesFull: (max: number) =>
    `Највише ${max} ${form(max, {
      one: 'сопствени шаблон',
      few: 'сопствена шаблона',
      other: 'сопствених шаблона',
    })} – најпре избришите неки.`,
  templateSaved: (label: string) => `Шаблон „${label}“ је сачуван.`,
  recent: 'Недавне претраге',
  find: 'Пронађи',
  cancel: 'Откажи',
  noFolder: 'Нема фасцикле у којој би се тражило.',
  tooManyTabs: 'Отворено је превише картица – најпре затворите неке.',
  invalidNumber: 'Унесите број.',
  tooLarge: (max: number) => `Највише ${formatCount(max)}.`,
  noKind: 'Изаберите бар једну врсту.',
  finderTitle: (root: string) => `Пронађи фасциклу – ${root}`,
  filter: 'Филтер',
  filterPlaceholder: 'куцајте за филтрирање (приближно)',
  folderColumn: 'Фасцикла',
  open: 'Отвори',
  finderCount: (shown: number, all: number) =>
    shown === all
      ? dirs(all, formatCount(all))
      : `${formatCount(shown)} од ${formatCount(all)} ${form(all, { one: 'фасцикле', few: 'фасцикле', other: 'фасцикли' })}`,
  depthAll: '∞',
  own: 'Сопствено',
  metaSection: 'Метаподаци (ExifTool)',
  metaTag: 'Таг',
  metaOperator: 'Оператор',
  metaValue: 'Вредност',
  metaOperators: {
    exists: 'постоји',
    missing: 'недостаје',
    equals: 'једнако је',
    contains: 'садржи',
    regex: 'одговара (регуларни израз)',
    gt: 'веће од',
    lt: 'мање од',
    before: 'пре',
    after: 'после',
  } as Record<string, string>,
  metaDatePlaceholder: 'ГГГГ-ММ-ДД',
  metaHelp: 'Само датотеке могу да одговарају. Ред без тага се не користи.',
  metaBlocked: 'За ове услове је потребан ExifTool. Инсталирајте га или уклоните услове.',
  metaClear: 'Уклони услове',
  metaSeeSection: 'Погледајте „Метаподаци (ExifTool)“ изнад.',
  metaProblems: {
    invalidKey: 'Унесите таг, на пример Artist, EXIF:Model или @taken.',
    barredGroup: 'Ова група не може да се користи у услову.',
    emptyValue: 'Унесите вредност.',
    metaNumber: 'Унесите број.',
    invalidDate: 'Унесите исправан датум у облику ГГГГ-ММ-ДД.',
  },
  metaChecked: (n: number) => `провера метаподатака: ${files(n, formatCount(n))}`,
  metaLimit: (max: number) =>
    `заустављено после провере метаподатака (${files(max, formatCount(max))}) – сузите претрагу`,
};
