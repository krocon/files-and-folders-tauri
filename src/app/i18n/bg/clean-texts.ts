import type { CL_EN } from '../../features/cleanfolders/clean-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { dirs, entries, files, form, links } from './words';

export const cleanfolders: PartialTranslation<typeof CL_EN> = {
  title: (where: string) => `Почистване на папки – ${where}`,
  folders: (n: number) => dirs(n),
  foldersIn: (n: number, where: string) => `${dirs(n)} в ${where}`,
  profile: 'Профил',
  profiles: {
    empty: 'Само празни папки',
    release: 'Остатъци от релийз',
    custom: 'По избор',
  },
  profileHelp: {
    empty: 'Папки, в които няма нищо – или само .DS_Store, Thumbs.db, desktop.ini.',
    release:
      'Папка, в която има само остатъци от релийз (.nfo, .sfv, откъси …), се изтрива цялата. Всичко останало е съдържание и остава.',
    custom: 'Ваши собствени имена и маски.',
  },
  rules: 'Правила',
  extras: (names: string) => `Придружаващи файлове: ${names}`,
  samples: (shapes: string, endings: string) => `Откъси: ${shapes} – само видео (${endings})`,
  loosened: 'по-широко от стойностите по подразбиране',
  junkMax: 'Придружаващи файлове по маска до (MiB)',
  sampleMax: 'Откъси до (MiB)',
  junkDirs: 'И папки само с придружаващи файлове до съдържание (Sample/ до филма)',
  emptyDirs: 'Изтриване на празните папки',
  junk: 'Папките се смятат за празни, ако съдържат само',
  junkField: 'Имена на ненужни файлове или маски като *.nfo (разделени с ;)',
  patterns: 'Изтриване на файловете, съвпадащи с',
  patternsField: 'Маски за имена на файлове (* и ?, разделени с ;)',
  listLabel: 'Папки',
  colFolder: 'Папка',
  colVerdict: 'Оценка',
  colRemoves: 'Изтрива',
  colKeeps: 'Остава',
  verdict: {
    residue: 'остатък',
    partial: 'частично',
    keep: 'остава',
  },
  counts: (d: number, f: number, size: string) => `${dirs(d)} · ${files(f)} · ${size}`,
  filesSize: (n: number, size: string) => `${files(n)} · ${size}`,
  sampleTooLarge: (n: number, limit: string) =>
    n === 1 ? `откъс, по-голям от ${limit}` : `${n} откъса, по-големи от ${limit}`,
  tooLarge: (n: number, limit: string) =>
    n === 1
      ? `1 придружаващ файл, по-голям от ${limit}`
      : `${n} придружаващи файла, по-големи от ${limit}`,
  hiddenFiles: (n: number) => `${n} ${form(n, { one: 'скрит елемент', other: 'скрити елемента' })}`,
  links: (n: number) => links(n),
  blocked: (n: number) =>
    n === 1
      ? '1 елемент, който не може да се провери'
      : `${n} елемента, които не могат да се проверят`,
  junkKept: (n: number) =>
    n === 1
      ? '1 придружаващ файл остава до съдържанието'
      : `${n} придружаващи файла остават до съдържанието`,
  onlyExtras: (n: number) => (n === 1 ? 'само 1 придружаващ файл' : `само ${n} придружаващи файла`),
  danger: {
    root: 'коренът на устройство или том никога не се изтрива',
    home: 'домашната ви папка никога не се изтрива',
    system: 'системна папка никога не се изтрива',
  },
  linkedRoot: 'достигната през връзка – никога не се изтрива цялата',
  ownFolder: 'самата папка на панела остава',
  incomplete: 'не е претърсена докрай',
  empty: 'празна',
  details: (name: string) => `Подробности – ${name}`,
  detailsNone: 'Подробности',
  colWhat: 'Какво',
  colEntry: 'Елемент',
  colInfo: 'Защо',
  goes: 'изтрива се',
  stays: 'остава',
  wholeFolder: '(самата папка)',
  kindDir: 'папка',
  kindFile: 'файл',
  emptyDir: 'празна папка',
  matchesPattern: 'съвпада с маската за изтриване',
  junkInside: (n: number, size: string) =>
    n === 1 ? `с 1 придружаващ файл (${size})` : `с ${n} придружаващи файла (${size})`,
  keepReason: {
    content: 'съдържание',
    tooLarge: (limit: string) => `придружаващ файл, по-голям от ${limit}`,
    sampleTooLarge: (limit: string) => `откъс, по-голям от ${limit}`,
    hidden: 'скрит – никога не се пипа',
    link: 'връзка – никога не се следва',
    unreadable: 'не може да се прочете',
    otherFs: 'друга файлова система',
    special: 'специален файл',
    package: 'пакет – никога не се отваря',
  },
  moreKept: (n: number) => `… и още ${entries(n)}`,
  keysHelp: 'Интервал избира папката или отменя избора · ↑ ↓ придвижване · Enter почиства',
  activeRow: (name: string, verdict: string, selected: boolean) =>
    `${name}: ${verdict}${selected ? ', избрана' : ''}`,
  scanning: 'Търсене…',
  sum: (roots: number, d: number, f: number, size: string) =>
    `${form(roots, { one: 'Почиства се', other: 'Почистват се' })} ${dirs(roots)} · ${dirs(d)}, ${files(f)} · ${size}`,
  ignoredFiles: (n: number) =>
    n === 1 ? '1 маркиран файл се пренебрегва' : `${n} маркирани файла се пренебрегват`,
  unreadable: (n: number) =>
    n === 1 ? '1 папка не може да се прочете' : `${n} папки не могат да се прочетат`,
  truncated: 'Търсенето спря на ограничението си – за останалото изберете по-малка папка',
  nothing: 'Няма нищо за изтриване',
  noneSelected: 'Не е избрана папка',
  tryRelease:
    'Папките не са празни. Ако в тях има само остатъци като файлове .nfo или откъси, опитайте профила „Остатъци от релийз“.',
  tryReleaseButton: 'Остатъци от релийз',
  mode: 'Изтриване',
  trash: 'в кошчето',
  permanent: 'окончателно',
  cancel: 'Отказ',
  delete: 'Почистване',
  deletePermanent: 'Окончателно изтриване',
  noFolder: 'Тази страна не показва папка',
  failed: (msg: string) => `Почистването е неуспешно: ${msg}`,
  withErrors: (n: number) =>
    `Почистването приключи – ${entries(n)} ${form(n, { one: 'е оставен', other: 'са оставени' })} на място`,
  doneTrash: (n: number, size: string) =>
    `${form(n, { one: 'Почистен е', other: 'Почистени са' })} ${entries(n)} – ${size} преместени в кошчето`,
  donePermanent: (n: number, size: string) =>
    `${form(n, { one: 'Почистен е', other: 'Почистени са' })} ${entries(n)} – освободени ${size}`,
};
