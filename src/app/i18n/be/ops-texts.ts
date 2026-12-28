import { num, type OPS_EN } from '../../features/ops/ops-texts';
import type { Danger } from '../../core/fs/fs.models';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries, errors, files as countFiles, folders, form, inAfter } from './words';

/** Texts of the file operations (central for prompt 015). */
export const ops: PartialTranslation<typeof OPS_EN> = {
  copy: 'Капіяваць',
  move: 'Перамясціць',
  entries: (n: number) => entries(n),
  counting: 'падлік…',
  counted: (files: number, dirs: number, size: string) =>
    `${countFiles(files)}, ${folders(dirs)}, ${size}`,
  unreadable: (n: number) => ` (не чытаецца: ${n})`,
  to: 'У папку',
  suggestions: 'Прапановы',
  newName: 'Назва ў папцы прызначэння',
  ifExists: 'Калі файл ужо існуе',
  conflictDefaults: {
    ask: 'Пытацца',
    overwrite: 'Перазапісаць',
    skip: 'Прапусціць',
    overwriteIfNewer: 'Перазапісаць, калі навейшы',
    rename: 'Пакінуць абодва (новая назва)',
  },
  background: 'Выконваць у фоне (побач з іншымі задачамі)',
  sameNames: (names: readonly string[]) =>
    `Элементы з розных папак маюць аднолькавую назву (${names.slice(0, 5).join(', ')}${names.length > 5 ? ', …' : ''}) – у папцы прызначэння яны сутыкнуцца.`,
  sameNamesOverwrite:
    'Калі выбрана «Перазапісаць», пазнейшы элемент без запыту заменіць ранейшы з такой жа назвай.',
  cancel: 'Скасаваць',
  ctrlEnter: 'Ctrl/⌘+Enter запускае · Esc скасоўвае',
  targetIsFile: 'Прызначэнне – гэта файл. Выберыце папку.',
  sameFolder:
    'Зыходная папка і папка прызначэння супадаюць – выберыце іншую папку або новую назву.',
  sameFolderMulti: 'Зыходная папка і папка прызначэння супадаюць – выберыце іншую папку.',
  emptyTarget: 'Увядзіце папку прызначэння.',

  deleteTitle: 'Выдаліць',
  deletePermanentTitle: 'Выдаліць назаўсёды',
  deleteTrashMessage: (n: number) => `Перамясціць ${entries(n)} ${inAfter(n)} сметніцу?`,
  /** `detail` (058): files and size once counted, e.g. "1,234 files, 4.2 GB". */
  deletePermanentMessage: (n: number, detail = '') =>
    `Выдаліць ${entries(n, num(n))} назаўсёды${detail ? ` (${detail})` : ''}? Гэтае дзеянне нельга адрабіць.`,
  filesAndSize: (files: number, size: string) => `${countFiles(files, num(files))}, ${size}`,
  sizeUnknown: 'невядома – не ўдалося падлічыць',
  noCountInArchive: 'у архівах не падлічваецца',
  trashHint: (n: number) =>
    n === 1 ? 'Яго можна аднавіць са сметніцы.' : 'Іх можна аднавіць са сметніцы.',
  moreEntries: (n: number) => `… і яшчэ ${n}`,
  deleteSize: 'Памер',
  sizeAtLeast: (size: string) => `не менш за ${size}`,
  countedSoFar: (n: number) =>
    `Пакуль ${form(n, { one: 'падлічаны', few: 'падлічаны', other: 'падлічана' })} ${entries(n)} – падлік працягваецца, але выдаліць можна ўжо цяпер`,
  filesAndDirs: (files: number, dirs: number) =>
    `${countFiles(files, num(files))}, ${folders(dirs, num(dirs))}`,
  toTrash: 'Перамясціць у сметніцу',
  deletePermanent: 'Выдаліць назаўсёды',

  dangerTitle: 'Асцярожна',
  danger: (d: Danger) =>
    d === 'root' ? 'корань дыска або тома' : d === 'home' ? 'ваша хатняя папка' : 'сістэмная папка',
  dangerConfirm: 'Я ведаю, што раблю, – уключыць гэтыя шляхі',

  mkdirTitle: 'Стварыць папку',
  mkdirLabel: 'Назва папкі',
  mkdirHelp: 'a/b/c стварае ўкладзеныя папкі.',
  mkdirConfirm: 'Стварыць',
  createFileTitle: 'Стварыць файл',
  createFileLabel: 'Назва файла',
  createFileConfirm: 'Стварыць',
  renameTitle: 'Перайменаваць',
  renameLabel: 'Новая назва',
  renameConfirm: 'Перайменаваць',
  renameAnyway: 'Усё роўна перайменаваць',
  currentName: 'Бягучая назва',
  emptyName: 'Увядзіце назву.',

  nothingSelected: 'Нічога не выбрана – пазначце элементы або пастаўце курсор на адзін з іх.',
  noFolder: 'На гэтай панэлі няма адкрытай папкі.',
  oneEntry: 'Для перайменавання патрэбен роўна адзін элемент.',
  finishedWithErrors: (title: string, n: number) =>
    `${title}: ${errors(n)} – падрабязнасці ў «Задачах».`,
  failed: (title: string, message: string) => `${title} – не ўдалося: ${message}`,
  otherPanel: 'Іншая панэль',
  thisPanel: 'Гэтая панэль',
  tabGroup: 'Укладка',
  favouriteGroup: 'Абранае',
  recentGroup: 'Нядаўнія',
  /** Links (design 031 E8). */
  link: 'Стварыць спасылку',
  linkConfirm: 'Стварыць спасылку',
  linkName: 'Назва спасылкі',
  relative: 'Адносная спасылка (застаецца сапраўднай, калі крыніца і спасылка перамяшчаюцца разам)',
  ifLinkExists: 'Калі такая назва ўжо існуе',
  linkExists: {
    fail: 'Паведаміць пра памылку (ніколі не замяняць)',
    keepBoth: 'Пакінуць абодва (новая назва)',
  },
  linkFromArchive: 'На элементы ўнутры архіва нельга стварыць спасылку – спачатку распакуйце іх.',
};
