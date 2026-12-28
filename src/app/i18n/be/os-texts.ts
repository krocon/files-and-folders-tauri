import type { OS_EN } from '../../features/osintegration/os-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted, form } from './words';

/** Texts of design 011 (central for prompt 015). */
export const os: PartialTranslation<typeof OS_EN> = {
  drives: 'Дыскі',
  readingDrives: 'Чытанне дыскаў…',
  noDrives: '(не знойдзена)',
  notReachable: 'недасяжны',
  nothingSelected: 'Нічога не выбрана – пазначце элементы або пастаўце курсор на адзін з іх.',
  noFolder: 'На гэтай панэлі няма адкрытай папкі.',
  noEditTool: 'Інструмент «edit» не настроены (tools.json).',
  copied: (n: number, what: 'names' | 'paths', json: boolean) =>
    `${
      what === 'names'
        ? `${form(n, { one: 'Скапіявана', few: 'Скапіяваны', other: 'Скапіявана' })} ${counted('назва', 'назвы', 'назваў')(n)}`
        : `${form(n, { one: 'Скапіяваны', few: 'Скапіяваны', other: 'Скапіявана' })} ${counted('шлях', 'шляхі', 'шляхоў')(n)}`
    }${json ? ' як JSON' : ''}.`,
  pasteNoFiles: 'У буферы абмену няма файлаў – спачатку скапіюйце іх у файлавым менеджары.',
  pasteGone: 'Файлаў з буфера абмену (больш) не існуе.',
  pasteSameFolder: 'Файлы з буфера абмену ўжо ляжаць у гэтай папцы.',
  pasteMissing: (n: number) =>
    `${counted('элемент', 'элементы', 'элементаў')(n)} з буфера абмену не ${form(n, { one: 'існуе і прапушчаны', few: 'існуюць і прапушчаны', other: 'існуе і прапушчана' })}.`,
  toolStarted: (label: string, n: number) =>
    n === 1
      ? `${label} – запушчана.`
      : `${label} – запушчана ${counted('раз', 'разы', 'разоў')(n)}.`,
  toolsHeading: 'Інструменты',
  toolsPalette: 'Адкрыць інструментам',
  configTitle: 'Налады інструментаў',
  configIntro:
    'Інструменты настройваюцца ў файле JSON (праграма + спіс аргументаў, падстаноўкі {file}, {files}, {name}, {stem}, {ext}, {dir}, {targetDir} у кожным аргуменце; нічога не праходзіць праз абалонку). Запісы ў старым фармаце files-and-folders (cmd, para, $file, $dir) пераўтвараюцца пры загрузцы.',
  configFile: 'Файл',
  configNoFile: '(папка канфігурацыі праграмы недаступная)',
  openFile: 'Адкрыць tools.json',
  reload: 'Перачытаць',
  close: 'Закрыць',
  warnings: 'Праблемы',
  perFile: (limit: number) => `асобны запуск для кожнага элемента, макс. ${limit}`,
  allFiles: (limit: number) => `усе элементы ў адным запуску, макс. ${limit}`,
  noFiles: 'элементы не патрэбны',
  reloaded: (n: number) =>
    `${form(n, { one: 'Загружаны', few: 'Загружаны', other: 'Загружана' })} ${counted('інструмент', 'інструменты', 'інструментаў')(n)}.`,
  freeOf: (free: string, total: string) => `вольна ${free} з ${total}`,
};
