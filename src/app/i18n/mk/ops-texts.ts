import { num, type OPS_EN } from '../../features/ops/ops-texts';
import type { Danger } from '../../core/fs/fs.models';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { dirs as folders, entries, errors, files as fileCount, form } from './words';

const numFiles = (n: number) => `${num(n)} ${form(n, { one: 'датотека', other: 'датотеки' })}`;

export const ops: PartialTranslation<typeof OPS_EN> = {
  copy: 'Копирај',
  move: 'Премести',
  entries,
  counting: 'се брои…',
  counted: (files: number, dirs: number, size: string) =>
    `${fileCount(files)}, ${folders(dirs)}, ${size}`,
  unreadable: (n: number) => ` (${n} ${form(n, { one: 'нечитлива', other: 'нечитливи' })})`,
  to: 'Во папка',
  suggestions: 'Предлози',
  newName: 'Име во целната папка',
  ifExists: 'Ако датотеката постои',
  conflictDefaults: {
    ask: 'Прашај',
    overwrite: 'Презапиши',
    skip: 'Прескокни',
    overwriteIfNewer: 'Презапиши ако е понова',
    rename: 'Задржи ги двете (ново име)',
  },
  background: 'Изврши во заднина (покрај други задачи)',
  sameNames: (names: readonly string[]) =>
    `Ставки од различни папки имаат исто име (${names.slice(0, 5).join(', ')}${names.length > 5 ? ', …' : ''}) – во целната папка тие се судираат.`,
  sameNamesOverwrite:
    'Со „Презапиши“, подоцнежна ставка заменува претходна со исто име без прашање.',
  cancel: 'Откажи',
  ctrlEnter: 'Ctrl/⌘+Enter започнува · Esc откажува',
  targetIsFile: 'Целта е датотека – изберете папка.',
  sameFolder: 'Изворната и целната папка се исти – изберете друга папка или ново име.',
  sameFolderMulti: 'Изворната и целната папка се исти – изберете друга папка.',
  emptyTarget: 'Внесете целна папка.',

  deleteTitle: 'Избриши',
  deletePermanentTitle: 'Избриши трајно',
  deleteTrashMessage: (n: number) =>
    `Да ${form(n, { one: 'се премести', other: 'се преместат' })} ${entries(n)} во корпата за отпадоци?`,
  deletePermanentMessage: (n: number, detail = '') =>
    `Да ${form(n, { one: 'се избрише', other: 'се избришат' })} трајно ${num(n)} ${form(n, { one: 'ставка', other: 'ставки' })}${detail ? ` (${detail})` : ''}? Ова не може да се врати.`,
  filesAndSize: (files: number, size: string) => `${numFiles(files)}, ${size}`,
  sizeUnknown: 'непознато – броењето не успеа',
  noCountInArchive: 'не се брои во архиви',
  trashHint: (n: number) =>
    form(n, {
      one: 'Можете да ја вратите од корпата за отпадоци.',
      other: 'Можете да ги вратите од корпата за отпадоци.',
    }),
  moreEntries: (n: number) => `… и уште ${n}`,
  deleteSize: 'Големина',
  sizeAtLeast: (size: string) => `најмалку ${size}`,
  countedSoFar: (n: number) =>
    `Досега ${form(n, { one: 'е избројана', other: 'се избројани' })} ${entries(n)} – броењето продолжува, но сепак можете да бришете`,
  filesAndDirs: (files: number, dirs: number) =>
    `${numFiles(files)}, ${num(dirs)} ${form(dirs, { one: 'папка', other: 'папки' })}`,
  toTrash: 'Премести во корпата за отпадоци',
  deletePermanent: 'Избриши трајно',

  dangerTitle: 'Внимание',
  danger: (d: Danger) =>
    d === 'root'
      ? 'корен на диск или волумен'
      : d === 'home'
        ? 'вашата домашна папка'
        : 'системска папка',
  dangerConfirm: 'Знам што правам – вклучи ги овие патеки',

  mkdirTitle: 'Создај папка',
  mkdirLabel: 'Име на папка',
  mkdirHelp: 'a/b/c создава вгнездени папки.',
  mkdirConfirm: 'Создај',
  createFileTitle: 'Создај датотека',
  createFileLabel: 'Име на датотека',
  createFileConfirm: 'Создај',
  renameTitle: 'Преименувај',
  renameLabel: 'Ново име',
  renameConfirm: 'Преименувај',
  renameAnyway: 'Сепак преименувај',
  currentName: 'Тековно име',
  emptyName: 'Внесете име.',

  nothingSelected: 'Ништо не е избрано – означете ставки или поставете го курсорот на некоја.',
  noFolder: 'Овој панел не прикажува папка.',
  oneEntry: 'За преименување е потребна точно една ставка.',
  finishedWithErrors: (title: string, n: number) => `${title}: ${errors(n)} – детали во Задачи.`,
  failed: (title: string, message: string) => `${title} – не успеа: ${message}`,
  otherPanel: 'Другиот панел',
  thisPanel: 'Овој панел',
  tabGroup: 'Картичка',
  favouriteGroup: 'Омилена',
  recentGroup: 'Неодамнешна',
  link: 'Создај врска',
  linkConfirm: 'Создај врска',
  linkName: 'Име на врската',
  relative: 'Релативна врска (останува важечка кога изворот и врската се преместуваат заедно)',
  ifLinkExists: 'Ако името постои',
  linkExists: {
    fail: 'Пријави грешка (никогаш не заменувај)',
    keepBoth: 'Задржи ги двете (ново име)',
  },
  linkFromArchive: 'Кон ставки во архива не може да се создаваат врски – прво отпакувајте ги.',
};
