import type { CL_EN } from '../../features/cleanfolders/clean-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { dirs, entries, files, form } from './words';

export const cleanfolders: PartialTranslation<typeof CL_EN> = {
  title: (where: string) => `Чишћење фасцикли – ${where}`,
  folders: (n: number) => dirs(n),
  foldersIn: (n: number, where: string) => `${dirs(n)} у ${where}`,
  profile: 'Профил',
  profiles: {
    empty: 'Само празне фасцикле',
    release: 'Остаци издања',
    custom: 'Прилагођено',
  },
  profileHelp: {
    empty: 'Фасцикле у којима нема ничега – или само .DS_Store, Thumbs.db, desktop.ini.',
    release:
      'Фасцикла у којој нема ничега осим остатака издања (.nfo, .sfv, узорци …) брише се цела. Све остало је садржај и остаје.',
    custom: 'Ваша имена и обрасци.',
  },
  rules: 'Правила',
  extras: (names: string) => `Додаци: ${names}`,
  samples: (shapes: string, endings: string) =>
    `Узорци: ${shapes} – само видео-снимци (${endings})`,
  loosened: 'шире од подразумеваног',
  junkMax: 'Додаци по обрасцу до (MiB)',
  sampleMax: 'Узорци до (MiB)',
  junkDirs: 'И фасцикле које садрже само додатке, а налазе се поред садржаја (Sample/ поред филма)',
  emptyDirs: 'Избриши празне фасцикле',
  junk: 'Сматрај празним и фасцикле које садрже само',
  junkField: 'Имена непотребних датотека или обрасци као *.nfo (раздвојени знаком ;)',
  patterns: 'Избриши датотеке које одговарају обрасцу',
  patternsField: 'Обрасци имена датотека (* и ?, раздвојени знаком ;)',
  listLabel: 'Фасцикле',
  colFolder: 'Фасцикла',
  colVerdict: 'Процена',
  colRemoves: 'Брише се',
  colKeeps: 'Остаје',
  verdict: {
    residue: 'остатак',
    partial: 'делимично',
    keep: 'остаје',
  },
  counts: (d: number, f: number, size: string) => `${dirs(d)} · ${files(f)} · ${size}`,
  filesSize: (n: number, size: string) => `${files(n)} · ${size}`,
  sampleTooLarge: (n: number, limit: string) =>
    n === 1
      ? `узорак већи од ${limit}`
      : `${n} ${form(n, { one: 'узорак већи', few: 'узорка већа', other: 'узорака већих' })} од ${limit}`,
  tooLarge: (n: number, limit: string) =>
    `${n} ${form(n, { one: 'додатак већи', few: 'додатка већа', other: 'додатака већих' })} од ${limit}`,
  hiddenFiles: (n: number) =>
    `${n} ${form(n, { one: 'скривена ставка', few: 'скривене ставке', other: 'скривених ставки' })}`,
  links: (n: number) => `${n} ${form(n, { one: 'веза', few: 'везе', other: 'веза' })}`,
  blocked: (n: number) =>
    `${n} ${form(n, {
      one: 'ставка која не може да се провери',
      few: 'ставке које не могу да се провере',
      other: 'ставки које не могу да се провере',
    })}`,
  junkKept: (n: number) =>
    `${n} ${form(n, {
      one: 'додатак остаје',
      few: 'додатка остају',
      other: 'додатака остаје',
    })} поред садржаја`,
  onlyExtras: (n: number) =>
    `само ${n} ${form(n, { one: 'додатак', few: 'додатка', other: 'додатака' })}`,
  danger: {
    root: 'корен диска или волумена никада се не брише',
    home: 'ваша лична фасцикла никада се не брише',
    system: 'системска фасцикла никада се не брише',
  },
  linkedRoot: 'доступна преко везе – никада се не брише цела',
  ownFolder: 'сама фасцикла панела остаје',
  incomplete: 'није потпуно претражено',
  empty: 'празно',
  details: (name: string) => `Детаљи – ${name}`,
  detailsNone: 'Детаљи',
  colWhat: 'Шта',
  colEntry: 'Ставка',
  colInfo: 'Зашто',
  goes: 'брише се',
  stays: 'остаје',
  wholeFolder: '(сама фасцикла)',
  kindDir: 'фасцикла',
  kindFile: 'датотека',
  emptyDir: 'празна фасцикла',
  matchesPattern: 'одговара обрасцу за брисање',
  junkInside: (n: number, size: string) =>
    `са ${n} ${form(n, { one: 'додатком', few: 'додатка', other: 'додатака' })} (${size})`,
  keepReason: {
    content: 'садржај',
    tooLarge: (limit: string) => `додатак већи од ${limit}`,
    sampleTooLarge: (limit: string) => `узорак већи од ${limit}`,
    hidden: 'скривено – никада се не дира',
    link: 'веза – никада се не прати',
    unreadable: 'није читљиво',
    otherFs: 'други систем датотека',
    special: 'посебна датотека',
    package: 'пакет – никада се не отвара',
  },
  moreKept: (n: number) => `… и још ${entries(n)}`,
  keysHelp: 'Размакница бира фасциклу или поништава избор · ↑ ↓ кретање · Enter покреће чишћење',
  activeRow: (name: string, verdict: string, selected: boolean) =>
    `${name}: ${verdict}${selected ? ', изабрано' : ''}`,
  scanning: 'Претраживање…',
  sum: (roots: number, d: number, f: number, size: string) =>
    `${form(roots, {
      one: `Чисти се ${roots} фасцикла`,
      few: `Чисте се ${roots} фасцикле`,
      other: `Чисти се ${roots} фасцикли`,
    })} · ${dirs(d)}, ${files(f)} · ${size}`,
  ignoredFiles: (n: number) =>
    `${n} ${form(n, {
      one: 'означена датотека се занемарује',
      few: 'означене датотеке се занемарују',
      other: 'означених датотека се занемарује',
    })}`,
  unreadable: (n: number) =>
    `${n} ${form(n, {
      one: 'нечитљива фасцикла',
      few: 'нечитљиве фасцикле',
      other: 'нечитљивих фасцикли',
    })}`,
  truncated: 'Претрага је стала на свом ограничењу – за остатак изаберите мању фасциклу',
  nothing: 'Нема шта да се избрише',
  noneSelected: 'Ниједна фасцикла није изабрана',
  tryRelease:
    'Фасцикле нису празне. Ако су у њима само остаци као што су .nfo датотеке или узорци, пробајте профил „Остаци издања“.',
  tryReleaseButton: 'Остаци издања',
  mode: 'Брисање',
  trash: 'у корпу за отпатке',
  permanent: 'трајно',
  cancel: 'Откажи',
  delete: 'Почисти',
  deletePermanent: 'Трајно избриши',
  noFolder: 'Ова страна не приказује фасциклу',
  failed: (msg: string) => `Чишћење није успело: ${msg}`,
  withErrors: (n: number) =>
    `Чишћење је завршено – ${n} ${form(n, {
      one: 'ставка је остала',
      few: 'ставке су остале',
      other: 'ставки је остало',
    })} на месту`,
  doneTrash: (n: number, size: string) =>
    `Почишћено: ${entries(n)} – ${size} премештено у корпу за отпатке`,
  donePermanent: (n: number, size: string) => `Почишћено: ${entries(n)} – ослобођено ${size}`,
};
