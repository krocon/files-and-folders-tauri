import type { CancelKind, JOB_EN } from '../../features/jobs/job-format';
import type { JobState } from '../../core/jobs/jobs.models';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { dirs, entries, errors, form } from './words';

const CANCEL_NOUNS: Readonly<Record<CancelKind, string>> = {
  copy: 'копирането',
  move: 'преместването',
  delete: 'изтриването',
  extract: 'извличането',
  pack: 'архивирането',
};

export const jobs: PartialTranslation<typeof JOB_EN> = {
  tasks: 'Задачи',
  jobsTitle: 'Задачи',
  noJobs: 'Няма задачи.',
  pause: 'Пауза',
  resume: 'Продължаване',
  cancel: 'Прекратяване',
  answer: 'Отговор…',
  clearFinished: 'Премахване на приключилите',
  details: 'Подробности',
  colStatus: 'Състояние',
  colProgress: 'Напредък',
  colBar: 'Готово',
  colAction: 'Задача',
  colButtons: 'Действия',
  detailsOf: (title: string) => `Подробности: ${title}`,
  selectHint: 'Щракнете върху задача, за да видите подробностите ѝ.',
  close: 'Затваряне',
  errors: (n: number) => errors(n),
  moreErrors: (n: number) => `… и още ${n}`,
  copyError: 'Щракнете, за да копирате грешката',
  errorCopied: 'Грешката е копирана в клипборда',
  conflictTitle: 'Файлът вече съществува',
  conflictIntro: 'В целевата папка вече има файл с това име.',
  readOnlyTitle: 'Защитен от запис',
  readOnlyIntro: 'Този елемент е защитен от запис. Да се изтрие ли въпреки това?',
  entry: 'Елемент',
  source: 'Нов',
  target: 'Съществуващ',
  overwrite: 'Презаписване',
  skip: 'Пропускане',
  rename: 'Преименуване',
  newer: 'Презаписване, ако е по-нов',
  cancelJob: 'Прекратяване на копирането',
  applyToAll: 'Прилагане към всички следващи конфликти',
  newName: 'Ново име',
  later: 'По-късно',
  diskFullHint: 'Освободете място и изберете „Продължаване“ – или прекратете задачата.',
  copyTitle: 'Копиране',
  copyMessage: (n: number) => `Копиране на ${entries(n)} в`,
  copyConfirm: 'Копиране',
  nothingToCopy: 'Няма нищо за копиране – маркирайте елементи или поставете курсора върху някой.',
  noTarget: 'Другият панел не показва папка.',
  quitTitle: 'Има задачи в изпълнение',
  quitMessage: (n: number) =>
    n === 1
      ? 'Още се изпълнява 1 задача. Да се прекрати ли и да се затвори приложението?'
      : `Още се изпълняват ${n} задачи. Да се прекратят ли и да се затвори приложението?`,
  quitConfirm: 'Прекратяване на задачите и изход',
  startNow: 'Стартиране сега',
  startNowTitle: 'Да се стартира ли сега?',
  startNowMessage: (n: number) =>
    n === 1
      ? 'Тази задача работи със същите файлове или папки като друга незавършена задача:'
      : `Тази задача работи със същите файлове или папки като ${n} други незавършени задачи:`,
  startNowDetail:
    'Едновременното изпълнение може да си попречи – например файл може да бъде преместен, докато се копира.',
  startNowConfirm: 'Стартиране въпреки това',
  undo: 'Отмяна',
  undoLabel: (title: string) => `Отмяна: ${title}`,
  retry: 'Нов опит',
  retryLabel: (title: string) => `Нов опит: ${title}`,
  /** Detail area of a task that ended with errors: only the failed entries run again. */
  retryFailed: 'Нов опит за неуспешните',
  retryFailedLabel: (title: string) => `Нов опит за неуспешните елементи: ${title}`,
  retryRefused: (reason: string) => `Задачата не можа да се повтори: ${reason}`,
  of: (done: string, total: string) => `${done} от ${total}`,
  conflictHint: 'Alt+буква избира · Esc:',
  /** [before, Alt letter, after]; the dialog compares the letter with the Latin key of the keyboard. */
  conflictKeys: {
    overwrite: ['Презаписване (', 'O', ')'],
    skip: ['Пропускане (', 'S', ')'],
    rename: ['Преименуване… (', 'R', ')'],
    newer: ['Презаписване, ако е по-нов (', 'N', ')'],
    deleteAnyway: ['Изтриване въпреки това (', 'D', ')'],
    /** Design 025 E8: the verb of the job (no "Cancel copying" when extracting). */
    cancel: (kind: CancelKind) => [`Прекратяване на ${CANCEL_NOUNS[kind]} (`, 'C', ')'],
  },
  summary: (done: number, skipped: number, failed: number) =>
    `готови: ${done} · пропуснати: ${skipped} · неуспешни: ${failed}`,
  left: (time: string) => `остават ${time}`,
  /** Job `download` (design 078): the URL being loaded, and yt-dlp's post-processing. */
  urlOf: (n: number, total: number) => `URL ${n} от ${total}`,
  processing: 'обработка (ffmpeg)',
  /** The summary in the table: two lines. */
  doneCount: (done: number) => `готови: ${done}`,
  skippedFailed: (skipped: number, failed: number) =>
    `пропуснати: ${skipped} · неуспешни: ${failed}`,
  states: {
    queued: 'Изчаква',
    planning: 'Подготвя се',
    running: 'Изпълнява се',
    paused: 'На пауза',
    waitingForDecision: 'Чака вашия отговор',
    done: 'Готова',
    doneWithErrors: 'Готова с грешки',
    failed: 'Неуспешна',
    cancelled: 'Прекратена',
  } satisfies Record<JobState, string>,
  titles: {
    entries: (n: number) => entries(n),
    folders: (n: number) => dirs(n),
    transfer: (kind: 'copy' | 'move', what: string, target: string, renameTo: string | null) =>
      `${kind === 'copy' ? 'Копиране' : 'Преместване'} на ${what} → ${target}${renameTo ? ` като ${renameTo}` : ''}`,
    delete: (what: string, trash: boolean) =>
      trash ? `Преместване на ${what} в кошчето` : `Окончателно изтриване на ${what}`,
    rename: (what: string, undo: boolean) =>
      undo ? `Отмяна на преименуването на ${what}` : `Преименуване на ${what}`,
    group: (transfer: 'copy' | 'move', what: string, root: string) =>
      `Групиране на файлове: ${transfer === 'copy' ? 'копиране' : 'преместване'} на ${what} → ${root}`,
    clean: (where: string, n: number, trash: boolean) =>
      `Почистване на ${where}: ${entries(n)} ${trash ? 'в кошчето' : 'окончателно'}`,
    search: (name: string, where: string) => `Търсене на „${name}“ в ${where}`,
    extract: (what: string, target: string) => `Извличане на ${what} → ${target}`,
    entriesOf: (n: number, archive: string) => `${entries(n)} от ${archive}`,
    pack: (what: string, target: string, name: string) =>
      `Архивиране на ${what} → ${target} / ${name}`,
    link: (what: string, target: string, renameTo: string | null) =>
      `Връзка към ${what} → ${target}${renameTo ? ` като ${renameTo}` : ''}`,
    duplicates: (where: string) => `Търсене на дубликати в ${where}`,
    dedupe: (n: number, action: 'trash' | 'permanent' | 'move', target: string) =>
      `Премахване на ${n} ${form(n, { one: 'дубликат', other: 'дубликата' })} ${
        action === 'trash' ? 'в кошчето' : action === 'permanent' ? 'окончателно' : `→ ${target}`
      }`,
    checksum: (what: string, algo: string) => `Контролни суми ${algo} на ${what}`,
    verifyChecksums: (file: string) => `Проверка на контролните суми от ${file}`,
    compare: (left: string, right: string) => `Сравняване на ${left} ↔ ${right}`,
    sync: (left: string, right: string, n: number) =>
      `Синхронизиране на ${left} ↔ ${right} (${n} ${form(n, { one: 'операция', other: 'операции' })})`,
    count: (what: string) => `Преброяване на ${what}`,
    dirSize: (path: string) => `Размер на папката ${path}`,
    diskUsage: (what: string, rescan: boolean) =>
      rescan ? `Заето място: ново сканиране` : `Заето място в ${what}`,
    volumeOf: (path: string) => `устройството на ${path}`,
    simulate: (n: number) => `Тестова задача (${n} ${form(n, { one: 'стъпка', other: 'стъпки' })})`,
    shell: (command: string, cwd: string) => `Обвивка: ${command} (в ${cwd})`,
    viewEntry: (path: string) => `Отваряне от архива: ${path}`,
    archiveAdd: (what: string, target: string, move: boolean) =>
      `${move ? 'Преместване' : 'Копиране'} на ${what} в ${target}`,
    archiveDelete: (what: string) => `Премахване на ${what} от архива`,
    archiveMkdir: (name: string, parent: string) => `Създаване на папка ${name} в ${parent}`,
    attributes: (what: string, recursive: boolean) =>
      `Промяна на атрибутите на ${what}${recursive ? ' и съдържанието им' : ''}`,
    download: (n: number, target: string) =>
      `Изтегляне на ${n} ${form(n, { one: 'URL адрес', other: 'URL адреса' })} → ${target}`,
    fetchImage: (target: string) => `Записване на изображение от браузъра → ${target}`,
    metadata: (what: string) => `Прочитане на метаданните на ${what}`,
    molePreview: 'Mole: предварителен преглед',
    moleClean: 'Mole: почистване',
    moleInstall: 'Инсталиране на Mole (Homebrew)',
    metadataInstall: 'Инсталиране на ExifTool (Homebrew)',
  },
};
