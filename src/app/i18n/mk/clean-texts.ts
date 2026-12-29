import type { CL_EN } from '../../features/cleanfolders/clean-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { dirs, entries, files, form, links } from './words';

const extras = (n: number) => `${n} ${form(n, { one: 'додаток', other: 'додатоци' })}`;

export const cleanfolders: PartialTranslation<typeof CL_EN> = {
  title: (where: string) => `Исчисти папки – ${where}`,
  folders: (n: number) => dirs(n),
  foldersIn: (n: number, where: string) => `${dirs(n)} во ${where}`,
  profile: 'Профил',
  profiles: {
    empty: 'Само празни папки',
    release: 'Остатоци од изданија',
    custom: 'По избор',
  },
  profileHelp: {
    empty: 'Папки што не содржат ништо – или само .DS_Store, Thumbs.db, desktop.ini.',
    release:
      'Папка што содржи само остатоци од издание (.nfo, .sfv, примероци …) се брише цела. Сѐ друго е содржина и останува.',
    custom: 'Ваши имиња и шаблони.',
  },
  rules: 'Правила',
  extras: (names: string) => `Додатоци: ${names}`,
  samples: (shapes: string, endings: string) => `Примероци: ${shapes} – само видеа (${endings})`,
  loosened: 'пошироко од стандардното',
  junkMax: 'Додатоци по шаблон до (MiB)',
  sampleMax: 'Примероци до (MiB)',
  junkDirs: 'И папки што содржат само додатоци, кога се до содржина (Sample/ покрај филмот)',
  emptyDirs: 'Избриши празни папки',
  junk: 'Сметај ги за празни папките што содржат само',
  junkField: 'Имиња на непотребни датотеки или шаблони како *.nfo (одделени со ;)',
  patterns: 'Избриши датотеки што одговараат на',
  patternsField: 'Шаблони за имиња на датотеки (* и ?, одделени со ;)',
  listLabel: 'Папки',
  colFolder: 'Папка',
  colVerdict: 'Оценка',
  colRemoves: 'Се брише',
  colKeeps: 'Останува',
  verdict: {
    residue: 'остаток',
    partial: 'делумно',
    keep: 'останува',
  },
  counts: (d: number, f: number, size: string) => `${dirs(d)} · ${files(f)} · ${size}`,
  filesSize: (n: number, size: string) => `${files(n)} · ${size}`,
  sampleTooLarge: (n: number, limit: string) =>
    n === 1
      ? `примерок поголем од ${limit}`
      : `${n} ${form(n, { one: 'примерок поголем', other: 'примероци поголеми' })} од ${limit}`,
  tooLarge: (n: number, limit: string) =>
    `${n} ${form(n, { one: 'додаток поголем', other: 'додатоци поголеми' })} од ${limit}`,
  hiddenFiles: (n: number) => `${n} ${form(n, { one: 'скриена ставка', other: 'скриени ставки' })}`,
  links,
  blocked: (n: number) =>
    `${n} ${form(n, { one: 'ставка што не може да се провери', other: 'ставки што не може да се проверат' })}`,
  junkKept: (n: number) =>
    `${n} ${form(n, { one: 'додаток останува', other: 'додатоци остануваат' })} до содржината`,
  onlyExtras: (n: number) => `само ${extras(n)}`,
  danger: {
    root: 'коренот на диск или волумен никогаш не се брише',
    home: 'вашата домашна папка никогаш не се брише',
    system: 'системска папка никогаш не се брише',
  },
  linkedRoot: 'достапна преку врска – никогаш не се брише цела',
  ownFolder: 'самата папка на панелот останува',
  incomplete: 'не е целосно пребарана',
  empty: 'празна',
  details: (name: string) => `Детали – ${name}`,
  detailsNone: 'Детали',
  colWhat: 'Што',
  colEntry: 'Ставка',
  colInfo: 'Зошто',
  goes: 'се брише',
  stays: 'останува',
  wholeFolder: '(самата папка)',
  kindDir: 'папка',
  kindFile: 'датотека',
  emptyDir: 'празна папка',
  matchesPattern: 'одговара на шаблонот за бришење',
  junkInside: (n: number, size: string) => `со ${extras(n)} (${size})`,
  keepReason: {
    content: 'содржина',
    tooLarge: (limit: string) => `додаток поголем од ${limit}`,
    sampleTooLarge: (limit: string) => `примерок поголем од ${limit}`,
    hidden: 'скриена – никогаш не се допира',
    link: 'врска – никогаш не се следи',
    unreadable: 'нечитлива',
    otherFs: 'друг датотечен систем',
    special: 'специјална датотека',
    package: 'пакет – никогаш не се отвора',
  },
  moreKept: (n: number) => `… и уште ${entries(n)}`,
  keysHelp: 'Space ја избира папката или го поништува изборот · ↑ ↓ движење · Enter чисти',
  activeRow: (name: string, verdict: string, selected: boolean) =>
    `${name}: ${verdict}${selected ? ', избрана' : ''}`,
  scanning: 'Се пребарува…',
  sum: (roots: number, d: number, f: number, size: string) =>
    `${roots} ${form(roots, { one: 'папка се чисти', other: 'папки се чистат' })} · ${dirs(d)}, ${files(f)} · ${size}`,
  ignoredFiles: (n: number) =>
    `${n} ${form(n, { one: 'означена датотека се игнорира', other: 'означени датотеки се игнорираат' })}`,
  unreadable: (n: number) =>
    `${n} ${form(n, { one: 'нечитлива папка', other: 'нечитливи папки' })}`,
  truncated: 'Пребарувањето застана на својата граница – изберете помала папка за остатокот',
  nothing: 'Нема ништо за бришење',
  noneSelected: 'Не е избрана папка',
  tryRelease:
    'Папките не се празни. Ако внатре има само остатоци како датотеки .nfo или примероци, пробајте го профилот „Остатоци од изданија“.',
  tryReleaseButton: 'Остатоци од изданија',
  mode: 'Бришење',
  trash: 'во корпата за отпадоци',
  permanent: 'трајно',
  cancel: 'Откажи',
  delete: 'Исчисти',
  deletePermanent: 'Избриши трајно',
  noFolder: 'Оваа страна не прикажува папка',
  failed: (msg: string) => `Чистењето не успеа: ${msg}`,
  withErrors: (n: number) =>
    `Чистењето заврши – ${entries(n)} ${form(n, { one: 'остана на своето место', other: 'останаа на своето место' })}`,
  doneTrash: (n: number, size: string) =>
    `${form(n, { one: 'Исчистена е', other: 'Исчистени се' })} ${entries(n)} – ${size} преместени во корпата за отпадоци`,
  donePermanent: (n: number, size: string) =>
    `${form(n, { one: 'Исчистена е', other: 'Исчистени се' })} ${entries(n)} – ослободени ${size}`,
};
