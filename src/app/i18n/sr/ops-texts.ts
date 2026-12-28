import { num, type OPS_EN } from '../../features/ops/ops-texts';
import type { Danger } from '../../core/fs/fs.models';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { dirs, entries, entriesAcc, errors, files } from './words';

export const ops: PartialTranslation<typeof OPS_EN> = {
  copy: 'Копирај',
  move: 'Премести',
  entries: (n: number) => entries(n),
  counting: 'бројање…',
  counted: (f: number, d: number, size: string) => `${files(f)}, ${dirs(d)}, ${size}`,
  unreadable: (n: number) => ` (није читљиво: ${n})`,
  to: 'У фасциклу',
  suggestions: 'Предлози',
  newName: 'Име у одредишној фасцикли',
  ifExists: 'Ако датотека постоји',
  conflictDefaults: {
    ask: 'Питај',
    overwrite: 'Замени',
    skip: 'Прескочи',
    overwriteIfNewer: 'Замени ако је новија',
    rename: 'Задржи обе (ново име)',
  },
  background: 'Покрени у позадини (поред других задатака)',
  sameNames: (names: readonly string[]) =>
    `Ставке из различитих фасцикли имају исто име (${names.slice(0, 5).join(', ')}${names.length > 5 ? ', …' : ''}) – у одредишној фасцикли ће доћи до сукоба.`,
  sameNamesOverwrite: 'Уз „Замени“ каснија ставка без питања замењује ранију са истим именом.',
  cancel: 'Откажи',
  ctrlEnter: 'Ctrl/⌘+Enter покреће · Esc отказује',
  targetIsFile: 'Одредиште је датотека – изаберите фасциклу.',
  sameFolder: 'Изворна и одредишна фасцикла су исте – изаберите другу фасциклу или ново име.',
  sameFolderMulti: 'Изворна и одредишна фасцикла су исте – изаберите другу фасциклу.',
  emptyTarget: 'Унесите одредишну фасциклу.',

  deleteTitle: 'Избриши',
  deletePermanentTitle: 'Трајно избриши',
  deleteTrashMessage: (n: number) => `Преместити ${entriesAcc(n)} у корпу за отпатке?`,
  deletePermanentMessage: (n: number, detail = '') =>
    `Трајно избрисати ${entriesAcc(n, num(n))}${detail ? ` (${detail})` : ''}? Ово не може да се опозове.`,
  filesAndSize: (f: number, size: string) => `${files(f, num(f))}, ${size}`,
  sizeUnknown: 'непознато – бројање није успело',
  noCountInArchive: 'не броји се унутар архива',
  trashHint: (n: number) =>
    n === 1
      ? 'Можете да је вратите из корпе за отпатке.'
      : 'Можете да их вратите из корпе за отпатке.',
  moreEntries: (n: number) => `… и још ${n}`,
  deleteSize: 'Величина',
  sizeAtLeast: (size: string) => `најмање ${size}`,
  countedSoFar: (n: number) =>
    `до сада избројано: ${entries(n)} – бројање још траје, али већ можете да избришете`,
  filesAndDirs: (f: number, d: number) => `${files(f, num(f))}, ${dirs(d, num(d))}`,
  toTrash: 'Премести у корпу за отпатке',
  deletePermanent: 'Трајно избриши',

  dangerTitle: 'Опрез',
  danger: (d: Danger) =>
    d === 'root'
      ? 'корен диска или волумена'
      : d === 'home'
        ? 'ваша лична фасцикла'
        : 'системска фасцикла',
  dangerConfirm: 'Знам шта радим – укључи и ове путање',

  mkdirTitle: 'Направи фасциклу',
  mkdirLabel: 'Име фасцикле',
  mkdirHelp: 'a/b/c прави угнежђене фасцикле.',
  mkdirConfirm: 'Направи',
  createFileTitle: 'Направи датотеку',
  createFileLabel: 'Име датотеке',
  createFileConfirm: 'Направи',
  renameTitle: 'Преименуј',
  renameLabel: 'Ново име',
  renameConfirm: 'Преименуј',
  renameAnyway: 'Ипак преименуј',
  currentName: 'Тренутно име',
  emptyName: 'Унесите име.',

  nothingSelected: 'Ништа није изабрано – означите ставке или поставите курсор на неку.',
  noFolder: 'Овај панел не приказује фасциклу.',
  oneEntry: 'За преименовање је потребна тачно једна ставка.',
  finishedWithErrors: (title: string, n: number) =>
    `${title}: ${errors(n)} – детаљи су у „Задаци“.`,
  failed: (title: string, message: string) => `${title} – није успело: ${message}`,
  otherPanel: 'Други панел',
  thisPanel: 'Овај панел',
  tabGroup: 'Картица',
  favouriteGroup: 'Омиљено',
  recentGroup: 'Недавно',
  link: 'Направи везу',
  linkConfirm: 'Направи везу',
  linkName: 'Име везе',
  relative: 'Релативна веза (остаје исправна када се извор и веза премештају заједно)',
  ifLinkExists: 'Ако име постоји',
  linkExists: {
    fail: 'Пријави грешку (никада не замењуј)',
    keepBoth: 'Задржи обе (ново име)',
  },
  linkFromArchive: 'За ставке унутар архиве не могу да се праве везе – најпре их распакујте.',
};
