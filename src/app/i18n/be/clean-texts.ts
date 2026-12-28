import type { CL_EN } from '../../features/cleanfolders/clean-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted, entries, files, folders, form } from './words';

const extras = counted('дадатковы файл', 'дадатковыя файлы', 'дадатковых файлаў');

/** Texts of the clean-folders dialog (design 008, 077; central for prompt 015). */
export const cleanfolders: PartialTranslation<typeof CL_EN> = {
  title: (where: string) => `Прыбраць у папках – ${where}`,
  folders: (n: number) => folders(n),
  foldersIn: (n: number, where: string) => `${folders(n)} у ${where}`,
  profile: 'Профіль',
  profiles: {
    empty: 'Толькі пустыя папкі',
    release: 'Рэшткі рэлізаў',
    custom: 'Уласны',
  },
  profileHelp: {
    empty: 'Папкі, у якіх нічога няма – або толькі .DS_Store, Thumbs.db, desktop.ini.',
    release:
      'Папка, у якой няма нічога, акрамя рэшткаў рэлізу (.nfo, .sfv, сэмплы …), выдаляецца цалкам. Усё астатняе – змесціва, яно застаецца.',
    custom: 'Вашы ўласныя назвы і маскі.',
  },
  rules: 'Правілы',
  extras: (names: string) => `Дадатковыя файлы: ${names}`,
  samples: (shapes: string, endings: string) => `Сэмплы: ${shapes} – толькі відэа (${endings})`,
  loosened: 'шырэй за прадвызначаныя значэнні',
  junkMax: 'Дадатковыя файлы паводле маскі да (МіБ)',
  sampleMax: 'Сэмплы да (МіБ)',
  junkDirs:
    'Таксама папкі, у якіх ёсць толькі дадатковыя файлы, побач са змесцівам (Sample/ каля фільма)',
  emptyDirs: 'Выдаляць пустыя папкі',
  junk: 'Лічыць пустымі папкі, у якіх ёсць толькі',
  junkField: 'Назвы або маскі непатрэбных файлаў, напрыклад *.nfo (праз ;)',
  patterns: 'Выдаляць файлы, якія адпавядаюць',
  patternsField: 'Маскі назваў файлаў (* і ?, праз ;)',
  listLabel: 'Папкі',
  colFolder: 'Папка',
  colVerdict: 'Выснова',
  colRemoves: 'Выдаляецца',
  colKeeps: 'Застаецца',
  verdict: {
    residue: 'рэшткі',
    partial: 'часткова',
    keep: 'застаецца',
  },
  counts: (d: number, f: number, size: string) => `${folders(d)} · ${files(f)} · ${size}`,
  filesSize: (n: number, size: string) => `${files(n)} · ${size}`,
  sampleTooLarge: (n: number, limit: string) =>
    n === 1
      ? `сэмпл, большы за ${limit}`
      : `${counted('сэмпл, большы', 'сэмплы, большыя', 'сэмплаў, большых')(n)} за ${limit}`,
  tooLarge: (n: number, limit: string) =>
    `${counted('дадатковы файл, большы', 'дадатковыя файлы, большыя', 'дадатковых файлаў, большых')(n)} за ${limit}`,
  hiddenFiles: (n: number) =>
    counted('схаваны элемент', 'схаваныя элементы', 'схаваных элементаў')(n),
  links: (n: number) => counted('спасылка', 'спасылкі', 'спасылак')(n),
  blocked: (n: number) =>
    `${counted('элемент, які', 'элементы, якія', 'элементаў, якія')(n)} немагчыма праверыць`,
  junkKept: (n: number) =>
    `${extras(n)} ${form(n, { one: 'застаецца', few: 'застаюцца', other: 'застаецца' })} побач са змесцівам`,
  onlyExtras: (n: number) => `толькі ${extras(n)}`,
  danger: {
    root: 'корань дыска або тома ніколі не выдаляецца',
    home: 'ваша хатняя папка ніколі не выдаляецца',
    system: 'сістэмная папка ніколі не выдаляецца',
  },
  linkedRoot: 'адкрыта праз спасылку – ніколі не выдаляецца цалкам',
  ownFolder: 'сама папка панэлі застаецца',
  incomplete: 'прагледжана не цалкам',
  empty: 'пустая',
  details: (name: string) => `Падрабязнасці – ${name}`,
  detailsNone: 'Падрабязнасці',
  colWhat: 'Што',
  colEntry: 'Элемент',
  colInfo: 'Чаму',
  goes: 'выдаляецца',
  stays: 'застаецца',
  wholeFolder: '(сама папка)',
  kindDir: 'папка',
  kindFile: 'файл',
  emptyDir: 'пустая папка',
  matchesPattern: 'адпавядае масцы выдалення',
  junkInside: (n: number, size: string) =>
    `${n === 1 ? 'з 1 дадатковым файлам' : `з дадатковымі файламі: ${n}`} (${size})`,
  keepReason: {
    content: 'змесціва',
    tooLarge: (limit: string) => `дадатковы файл, большы за ${limit}`,
    sampleTooLarge: (limit: string) => `сэмпл, большы за ${limit}`,
    hidden: 'схаваны – ніколі не чапаецца',
    link: 'спасылка – пераход па ёй ніколі не выконваецца',
    unreadable: 'не чытаецца',
    otherFs: 'іншая файлавая сістэма',
    special: 'спецыяльны файл',
    package: 'пакет – ніколі не адкрываецца',
  },
  moreKept: (n: number) => `… і яшчэ ${entries(n)}`,
  keysHelp: 'Прабел выбірае папку або здымае выбар · ↑ ↓ перамяшчаюць · Enter прыбірае',
  activeRow: (name: string, verdict: string, selected: boolean) =>
    `${name}: ${verdict}${selected ? ', выбрана' : ''}`,
  scanning: 'Пошук…',
  sum: (roots: number, d: number, f: number, size: string) =>
    `Будзе прыбрана ў папках: ${roots} · ${folders(d)}, ${files(f)} · ${size}`,
  ignoredFiles: (n: number) =>
    `${counted('пазначаны файл', 'пазначаныя файлы', 'пазначаных файлаў')(n)} ${form(n, { one: 'ігнаруецца', few: 'ігнаруюцца', other: 'ігнаруецца' })}`,
  unreadable: (n: number) =>
    `${folders(n)} не ${form(n, { one: 'чытаецца', few: 'чытаюцца', other: 'чытаецца' })}`,
  truncated: 'Пошук спыніўся на мяжы – для астатняга выберыце меншую папку',
  nothing: 'Няма чаго выдаляць',
  noneSelected: 'Не выбрана ніводнай папкі',
  tryRelease:
    'Папкі не пустыя. Калі ў іх толькі рэшткі, напрыклад файлы .nfo або сэмплы, паспрабуйце профіль «Рэшткі рэлізаў».',
  tryReleaseButton: 'Рэшткі рэлізаў',
  mode: 'Выдаліць',
  trash: 'у сметніцу',
  permanent: 'назаўсёды',
  cancel: 'Скасаваць',
  delete: 'Прыбраць',
  deletePermanent: 'Выдаліць назаўсёды',
  noFolder: 'На гэтай панэлі няма адкрытай папкі',
  failed: (msg: string) => `Не ўдалося прыбраць: ${msg}`,
  withErrors: (n: number) =>
    `Прыбіранне завершана – ${entries(n)} ${form(n, { one: 'застаўся', few: 'засталіся', other: 'засталося' })} на месцы`,
  doneTrash: (n: number, size: string) =>
    `Прыбрана: ${entries(n)} – ${size} перамешчана ў сметніцу`,
  donePermanent: (n: number, size: string) => `Прыбрана: ${entries(n)} – вызвалена ${size}`,
};
