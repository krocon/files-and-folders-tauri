import { num, type OPS_EN } from '../../features/ops/ops-texts';
import type { Danger } from '../../core/fs/fs.models';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { dirs, entries, errors, files, form } from './words';

export const ops: PartialTranslation<typeof OPS_EN> = {
  copy: 'Копиране',
  move: 'Преместване',
  entries: (n: number) => entries(n),
  counting: 'преброяване…',
  counted: (f: number, d: number, size: string) => `${files(f)}, ${dirs(d)}, ${size}`,
  unreadable: (n: number) =>
    ` (${n} ${form(n, { one: 'не може да се прочете', other: 'не могат да се прочетат' })})`,
  to: 'В папка',
  suggestions: 'Предложения',
  newName: 'Име в целевата папка',
  ifExists: 'Ако файлът съществува',
  conflictDefaults: {
    ask: 'Питане',
    overwrite: 'Презаписване',
    skip: 'Пропускане',
    overwriteIfNewer: 'Презаписване, ако е по-нов',
    rename: 'Запазване и на двата (ново име)',
  },
  background: 'Изпълнение във фонов режим (успоредно с други задачи)',
  sameNames: (names: readonly string[]) =>
    `Елементи от различни папки имат еднакво име (${names.slice(0, 5).join(', ')}${names.length > 5 ? ', …' : ''}) – в целевата папка ще се сблъскат.`,
  sameNamesOverwrite:
    'С „Презаписване“ по-късен елемент заменя по-ранен със същото име без питане.',
  cancel: 'Отказ',
  ctrlEnter: 'Ctrl/⌘+Enter стартира · Esc отказва',
  targetIsFile: 'Целта е файл – изберете папка.',
  sameFolder:
    'Папката източник и целевата папка са една и съща – изберете друга папка или ново име.',
  sameFolderMulti: 'Папката източник и целевата папка са една и съща – изберете друга папка.',
  emptyTarget: 'Въведете целева папка.',

  deleteTitle: 'Изтриване',
  deletePermanentTitle: 'Окончателно изтриване',
  deleteTrashMessage: (n: number) =>
    `${form(n, { one: 'Да се премести ли', other: 'Да се преместят ли' })} ${entries(n)} в кошчето?`,
  /** `detail` (058): files and size once counted, e.g. "1,234 files, 4.2 GB". */
  deletePermanentMessage: (n: number, detail = '') =>
    `${form(n, { one: 'Да се изтрие ли окончателно', other: 'Да се изтрият ли окончателно' })} ${entries(n, n === 1 ? n : num(n))}${detail ? ` (${detail})` : ''}? Това не може да се отмени.`,
  filesAndSize: (f: number, size: string) => `${files(f, num(f))}, ${size}`,
  sizeUnknown: 'неизвестен – не можа да се преброи',
  noCountInArchive: 'не се брои в архиви',
  trashHint: (n: number) =>
    n === 1 ? 'Можете да го възстановите от кошчето.' : 'Можете да ги възстановите от кошчето.',
  moreEntries: (n: number) => `… и още ${n}`,
  deleteSize: 'Размер',
  sizeAtLeast: (size: string) => `поне ${size}`,
  countedSoFar: (n: number) =>
    `${form(n, { one: 'Дотук е преброен', other: 'Дотук са преброени' })} ${entries(n)} – преброяването продължава, но можете да изтриете и сега`,
  filesAndDirs: (f: number, d: number) => `${files(f, num(f))}, ${dirs(d, num(d))}`,
  toTrash: 'Преместване в кошчето',
  deletePermanent: 'Окончателно изтриване',

  dangerTitle: 'Внимание',
  danger: (d: Danger) =>
    d === 'root'
      ? 'корен на устройство или том'
      : d === 'home'
        ? 'домашната ви папка'
        : 'системна папка',
  dangerConfirm: 'Знам какво правя – да се включат и тези пътища',

  mkdirTitle: 'Създаване на папка',
  mkdirLabel: 'Име на папката',
  mkdirHelp: 'a/b/c създава вложени папки.',
  mkdirConfirm: 'Създаване',
  createFileTitle: 'Създаване на файл',
  createFileLabel: 'Име на файла',
  createFileConfirm: 'Създаване',
  renameTitle: 'Преименуване',
  renameLabel: 'Ново име',
  renameConfirm: 'Преименуване',
  renameAnyway: 'Преименуване въпреки това',
  currentName: 'Сегашно име',
  emptyName: 'Въведете име.',

  nothingSelected: 'Нищо не е избрано – маркирайте елементи или поставете курсора върху някой.',
  noFolder: 'Този панел не показва папка.',
  oneEntry: 'За преименуване е нужен точно един елемент.',
  finishedWithErrors: (title: string, n: number) =>
    `${title}: ${errors(n)} – подробности в „Задачи“.`,
  failed: (title: string, message: string) => `${title} – неуспешно: ${message}`,
  otherPanel: 'Другият панел',
  thisPanel: 'Този панел',
  tabGroup: 'Раздел',
  favouriteGroup: 'Предпочитана',
  recentGroup: 'Последна',
  /** Links (design 031 E8). */
  link: 'Създаване на връзка',
  linkConfirm: 'Създаване на връзка',
  linkName: 'Име на връзката',
  relative: 'Относителна връзка (остава валидна, ако източникът и връзката се преместят заедно)',
  ifLinkExists: 'Ако името съществува',
  linkExists: {
    fail: 'Съобщаване за грешка (без замяна)',
    keepBoth: 'Запазване и на двете (ново име)',
  },
  linkFromArchive: 'Към елементи в архив не могат да се създават връзки – първо ги разархивирайте.',
};
