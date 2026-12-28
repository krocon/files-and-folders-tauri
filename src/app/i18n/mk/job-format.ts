import type { CancelKind, JOB_EN } from '../../features/jobs/job-format';
import type { JobState } from '../../core/jobs/jobs.models';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { dirs, entries, errors, form } from './words';

const CANCEL_NOUNS: Readonly<Record<CancelKind, string>> = {
  copy: 'копирање',
  move: 'преместување',
  delete: 'бришење',
  extract: 'отпакување',
  pack: 'пакување',
};

const duplicates = (n: number) => `${n} ${form(n, { one: 'дупликат', other: 'дупликати' })}`;

export const jobs: PartialTranslation<typeof JOB_EN> = {
  tasks: 'Задачи',
  jobsTitle: 'Задачи',
  noJobs: 'Нема задачи.',
  pause: 'Паузирај',
  resume: 'Продолжи',
  cancel: 'Откажи',
  answer: 'Одговори…',
  clearFinished: 'Отстрани ги завршените',
  details: 'Детали',
  colStatus: 'Состојба',
  colProgress: 'Напредок',
  colBar: 'Завршено',
  colAction: 'Задача',
  colButtons: 'Дејства',
  detailsOf: (title: string) => `Детали: ${title}`,
  selectHint: 'Кликнете на задача за да ги видите нејзините детали.',
  close: 'Затвори',
  errors,
  moreErrors: (n: number) => `… и уште ${n}`,
  copyError: 'Кликнете за да ја копирате грешката',
  errorCopied: 'Грешката е копирана во таблата со исечоци',
  conflictTitle: 'Датотеката веќе постои',
  conflictIntro: 'Целната папка веќе содржи датотека со ова име.',
  readOnlyTitle: 'Заштитено од запишување',
  readOnlyIntro: 'Оваа ставка е заштитена од запишување. Сепак да се избрише?',
  entry: 'Ставка',
  source: 'Нова',
  target: 'Постојна',
  overwrite: 'Презапиши',
  skip: 'Прескокни',
  rename: 'Преименувај',
  newer: 'Презапиши ако е понова',
  cancelJob: 'Откажи копирање',
  applyToAll: 'Примени на сите понатамошни конфликти',
  newName: 'Ново име',
  later: 'Подоцна',
  diskFullHint: 'Ослободете простор, па изберете „Продолжи“ – или откажете.',
  copyTitle: 'Копирај',
  copyMessage: (n: number) => `Копирај ${entries(n)} во`,
  copyConfirm: 'Копирај',
  nothingToCopy: 'Нема што да се копира – означете ставки или поставете го курсорот на некоја.',
  noTarget: 'Другиот панел не прикажува папка.',
  quitTitle: 'Има активни задачи',
  quitMessage: (n: number) =>
    form(n, {
      one: `${n} задача сѐ уште се извршува. Да се откаже и да се излезе?`,
      other: `${n} задачи сѐ уште се извршуваат. Да се откажат и да се излезе?`,
    }),
  quitConfirm: 'Откажи ги задачите и излези',
  startNow: 'Почни сега',
  startNowTitle: 'Да почне сега?',
  startNowMessage: (n: number) =>
    n === 1
      ? 'Оваа задача работи со истите датотеки или папки како друга незавршена задача:'
      : `Оваа задача работи со истите датотеки или папки како ${n} ${form(n, { one: 'друга незавршена задача', other: 'други незавршени задачи' })}:`,
  startNowDetail:
    'Ако се извршуваат истовремено, може да си пречат – на пример, датотека може да биде преместена додека се копира.',
  startNowConfirm: 'Сепак почни',
  undo: 'Врати',
  undoLabel: (title: string) => `Врати: ${title}`,
  retry: 'Повтори',
  retryLabel: (title: string) => `Повтори: ${title}`,
  retryFailed: 'Повтори ги неуспешните',
  retryFailedLabel: (title: string) => `Повтори ги неуспешните ставки: ${title}`,
  retryRefused: (reason: string) => `Задачата не можеше да се повтори: ${reason}`,
  of: (done: string, total: string) => `${done} од ${total}`,
  conflictHint: 'Alt+буква избира · Esc:',
  conflictKeys: {
    overwrite: ['Презапиши (', 'O', ')'],
    skip: ['Прескокни (', 'S', ')'],
    rename: ['Преименувај… (', 'R', ')'],
    newer: ['Презапиши ако е понова (', 'N', ')'],
    deleteAnyway: ['Сепак избриши (', 'D', ')'],
    cancel: (kind: CancelKind) => [`Откажи ${CANCEL_NOUNS[kind]} (`, 'C', ')'],
  },
  summary: (done: number, skipped: number, failed: number) =>
    `завршени: ${done} · прескокнати: ${skipped} · неуспешни: ${failed}`,
  left: (time: string) => `уште ${time}`,
  urlOf: (n: number, total: number) => `URL ${n} од ${total}`,
  processing: 'обработка (ffmpeg)',
  doneCount: (done: number) => `завршени: ${done}`,
  skippedFailed: (skipped: number, failed: number) =>
    `прескокнати: ${skipped} · неуспешни: ${failed}`,
  states: {
    queued: 'Чека',
    planning: 'Се подготвува',
    running: 'Се извршува',
    paused: 'Паузирана',
    waitingForDecision: 'Го чека вашиот одговор',
    done: 'Завршена',
    doneWithErrors: 'Завршена со грешки',
    failed: 'Неуспешна',
    cancelled: 'Откажана',
  } satisfies Record<JobState, string>,
  titles: {
    entries,
    folders: (n: number) => dirs(n),
    transfer: (kind: 'copy' | 'move', what: string, target: string, renameTo: string | null) =>
      `${kind === 'copy' ? 'Копирај' : 'Премести'} ${what} → ${target}${renameTo ? ` како ${renameTo}` : ''}`,
    delete: (what: string, trash: boolean) =>
      trash ? `Премести ${what} во корпата за отпадоци` : `Избриши трајно ${what}`,
    rename: (what: string, undo: boolean) =>
      undo ? `Врати преименување на ${what}` : `Преименувај ${what}`,
    group: (transfer: 'copy' | 'move', what: string, root: string) =>
      `Групирај датотеки: ${transfer === 'copy' ? 'копирај' : 'премести'} ${what} → ${root}`,
    clean: (where: string, n: number, trash: boolean) =>
      `Исчисти ${where}: ${trash ? `премести ${entries(n)} во корпата за отпадоци` : `избриши трајно ${entries(n)}`}`,
    search: (name: string, where: string) => `Пребарај „${name}“ во ${where}`,
    extract: (what: string, target: string) => `Отпакувај ${what} → ${target}`,
    entriesOf: (n: number, archive: string) => `${entries(n)} од ${archive}`,
    pack: (what: string, target: string, name: string) => `Спакувај ${what} → ${target} / ${name}`,
    link: (what: string, target: string, renameTo: string | null) =>
      `Создај врска кон ${what} → ${target}${renameTo ? ` како ${renameTo}` : ''}`,
    duplicates: (where: string) => `Најди дупликати во ${where}`,
    dedupe: (n: number, action: 'trash' | 'permanent' | 'move', target: string) =>
      action === 'trash'
        ? `Премести ${duplicates(n)} во корпата за отпадоци`
        : action === 'permanent'
          ? `Избриши трајно ${duplicates(n)}`
          : `Премести ${duplicates(n)} → ${target}`,
    checksum: (what: string, algo: string) => `Контролни суми ${algo} на ${what}`,
    verifyChecksums: (file: string) => `Провери контролни суми од ${file}`,
    compare: (left: string, right: string) => `Спореди ${left} ↔ ${right}`,
    sync: (left: string, right: string, n: number) =>
      `Синхронизирај ${left} ↔ ${right} (${n} ${form(n, { one: 'операција', other: 'операции' })})`,
    count: (what: string) => `Преброј ${what}`,
    dirSize: (path: string) => `Големина на папката ${path}`,
    diskUsage: (what: string, rescan: boolean) =>
      rescan ? `Искористеност на дискот: скенирај повторно` : `Искористеност на дискот: ${what}`,
    volumeOf: (path: string) => `дискот на ${path}`,
    simulate: (n: number) => `Пробна задача (${n} ${form(n, { one: 'чекор', other: 'чекори' })})`,
    shell: (command: string, cwd: string) => `Школка: ${command} (во ${cwd})`,
    viewEntry: (path: string) => `Отвори од архивата: ${path}`,
    archiveAdd: (what: string, target: string, move: boolean) =>
      `${move ? 'Премести' : 'Копирај'} ${what} во ${target}`,
    archiveDelete: (what: string) => `Отстрани ${what} од архивата`,
    archiveMkdir: (name: string, parent: string) => `Создај папка ${name} во ${parent}`,
    attributes: (what: string, recursive: boolean) =>
      `Промени атрибути на ${what}${recursive ? ' и нивната содржина' : ''}`,
    download: (n: number, target: string) =>
      `Преземи ${n} ${form(n, { one: 'URL-адреса', other: 'URL-адреси' })} → ${target}`,
    fetchImage: (target: string) => `Зачувај слика од прелистувачот → ${target}`,
    metadata: (what: string) => `Прочитај метаподатоци на ${what}`,
    molePreview: 'Mole: преглед',
    moleClean: 'Mole: чистење',
    moleInstall: 'Инсталирај Mole (Homebrew)',
    metadataInstall: 'Инсталирај ExifTool (Homebrew)',
  },
};
