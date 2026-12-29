import type { CancelKind, JOB_EN } from '../../features/jobs/job-format';
import type { JobState } from '../../core/jobs/jobs.models';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted, entries, errors, folders, urlsAcc } from './words';

const CANCEL_NOUNS: Readonly<Record<CancelKind, string>> = {
  copy: 'копіювання',
  move: 'переміщення',
  delete: 'видалення',
  extract: 'розпакування',
  pack: 'пакування',
};

/** Texts of the job UI (central for prompt 015). */
export const jobs: PartialTranslation<typeof JOB_EN> = {
  tasks: 'Завдання',
  jobsTitle: 'Завдання',
  noJobs: 'Немає завдань.',
  pause: 'Призупинити',
  resume: 'Продовжити',
  cancel: 'Скасувати',
  answer: 'Відповісти…',
  clearFinished: 'Прибрати завершені',
  details: 'Подробиці',
  colStatus: 'Стан',
  colProgress: 'Перебіг',
  colBar: 'Готово',
  colAction: 'Завдання',
  colButtons: 'Дії',
  detailsOf: (title: string) => `Подробиці: ${title}`,
  selectHint: 'Клацніть завдання, щоб побачити подробиці.',
  close: 'Закрити',
  errors: (n: number) => errors(n),
  moreErrors: (n: number) => `… і ще ${n}`,
  copyError: 'Клацніть, щоб скопіювати помилку',
  errorCopied: 'Помилку скопійовано в буфер обміну',
  conflictTitle: 'Файл уже існує',
  conflictIntro: 'У цільовій папці вже є файл із такою назвою.',
  readOnlyTitle: 'Захищено від запису',
  readOnlyIntro: 'Цей елемент захищено від запису. Усе одно видалити його?',
  entry: 'Елемент',
  source: 'Новий',
  target: 'Наявний',
  overwrite: 'Перезаписати',
  skip: 'Пропустити',
  rename: 'Перейменувати',
  newer: 'Перезаписати, якщо новіший',
  cancelJob: 'Скасувати копіювання',
  applyToAll: 'Застосувати до всіх подальших конфліктів',
  newName: 'Нова назва',
  later: 'Пізніше',
  diskFullHint: 'Звільніть місце й виберіть «Продовжити» – або скасуйте.',
  copyTitle: 'Копіювати',
  copyMessage: (n: number) => `Копіювати ${entries(n)} до`,
  copyConfirm: 'Копіювати',
  nothingToCopy: 'Немає чого копіювати – позначте елементи або поставте курсор на один із них.',
  noTarget: 'На іншій панелі немає відкритої папки.',
  quitTitle: 'Виконуються завдання',
  quitMessage: (n: number) =>
    `${counted('завдання ще виконується', 'завдання ще виконуються', 'завдань ще виконується')(n)}. Скасувати ${n === 1 ? 'його' : 'їх'} і вийти?`,
  quitConfirm: 'Скасувати завдання й вийти',
  startNow: 'Запустити зараз',
  startNowTitle: 'Запустити зараз?',
  startNowMessage: (n: number) =>
    n === 1
      ? 'Це завдання працює з тими самими файлами або папками, що й інше незавершене завдання:'
      : `Це завдання працює з тими самими файлами або папками, що й ${counted(
          'інше незавершене завдання',
          'інші незавершені завдання',
          'інших незавершених завдань',
        )(n)}:`,
  startNowDetail:
    'Якщо виконувати їх одночасно, вони можуть заважати одне одному – наприклад, файл може бути переміщено саме тоді, коли він копіюється.',
  startNowConfirm: 'Усе одно запустити',
  undo: 'Відмінити',
  undoLabel: (title: string) => `Відмінити: ${title}`,
  retry: 'Повторити',
  retryLabel: (title: string) => `Повторити: ${title}`,
  /** Detail area of a task that ended with errors: only the failed entries run again. */
  retryFailed: 'Повторити невдалі',
  retryFailedLabel: (title: string) => `Повторити для невдалих елементів: ${title}`,
  retryRefused: (reason: string) => `Не вдалося повторити завдання: ${reason}`,
  of: (done: string, total: string) => `${done} з ${total}`,
  conflictHint: 'Alt+літера вибирає · Esc:',
  /** Button labels as [before, Alt letter, after] (the letter is the key). */
  conflictKeys: {
    overwrite: ['Перезаписати (', 'O', ')'],
    skip: ['Пропустити (', 'S', ')'],
    rename: ['Перейменувати… (', 'R', ')'],
    newer: ['Перезаписати, якщо новіший (', 'N', ')'],
    deleteAnyway: ['Видалити все одно (', 'D', ')'],
    /** Design 025 E8: the verb of the job (no "Cancel copying" when extracting). */
    cancel: (kind: CancelKind) => [`Скасувати ${CANCEL_NOUNS[kind]} (`, 'C', ')'],
  },
  summary: (done: number, skipped: number, failed: number) =>
    `готово: ${done} · пропущено: ${skipped} · з помилкою: ${failed}`,
  left: (time: string) => `залишилося ${time}`,
  /** Job `download` (design 078): the URL being loaded, and yt-dlp's post-processing. */
  urlOf: (n: number, total: number) => `URL ${n} з ${total}`,
  processing: 'обробка (ffmpeg)',
  /** The summary in the table: two lines. */
  doneCount: (done: number) => `готово: ${done}`,
  skippedFailed: (skipped: number, failed: number) =>
    `пропущено: ${skipped} · з помилкою: ${failed}`,
  states: {
    queued: 'Очікує',
    planning: 'Підготовка',
    running: 'Виконується',
    paused: 'Призупинено',
    waitingForDecision: 'Чекає на вашу відповідь',
    done: 'Готово',
    doneWithErrors: 'Готово з помилками',
    failed: 'Не вдалося',
    cancelled: 'Скасовано',
  } satisfies Record<JobState, string>,
  titles: {
    entries: (n: number) => entries(n),
    folders: (n: number) => folders(n),
    transfer: (kind: 'copy' | 'move', what: string, target: string, renameTo: string | null) =>
      `${kind === 'copy' ? 'Копіювати' : 'Перемістити'} ${what} → ${target}${renameTo ? ` як ${renameTo}` : ''}`,
    delete: (what: string, trash: boolean) =>
      trash ? `Перемістити ${what} до смітника` : `Видалити ${what} остаточно`,
    rename: (what: string, undo: boolean) =>
      undo ? `Відмінити перейменування: ${what}` : `Перейменувати ${what}`,
    group: (transfer: 'copy' | 'move', what: string, root: string) =>
      `Згрупувати файли: ${transfer === 'copy' ? 'копіювати' : 'перемістити'} ${what} → ${root}`,
    clean: (where: string, n: number, trash: boolean) =>
      `Прибрати в ${where}: ${trash ? `перемістити ${entries(n)} до смітника` : `видалити ${entries(n)} остаточно`}`,
    search: (name: string, where: string) => `Пошук «${name}» у ${where}`,
    extract: (what: string, target: string) => `Розпакувати ${what} → ${target}`,
    entriesOf: (n: number, archive: string) => `${entries(n)} з ${archive}`,
    pack: (what: string, target: string, name: string) =>
      `Запакувати ${what} → ${target} / ${name}`,
    link: (what: string, target: string, renameTo: string | null) =>
      `Посилання: ${what} → ${target}${renameTo ? ` як ${renameTo}` : ''}`,
    duplicates: (where: string) => `Знайти дублікати в ${where}`,
    dedupe: (n: number, action: 'trash' | 'permanent' | 'move', target: string) =>
      `${action === 'permanent' ? 'Видалити' : 'Перемістити'} ${counted('дублікат', 'дублікати', 'дублікатів')(n)} ${
        action === 'trash' ? 'до смітника' : action === 'permanent' ? 'остаточно' : `→ ${target}`
      }`,
    checksum: (what: string, algo: string) => `Контрольні суми ${algo}: ${what}`,
    verifyChecksums: (file: string) => `Перевірити контрольні суми: ${file}`,
    compare: (left: string, right: string) => `Порівняти ${left} ↔ ${right}`,
    sync: (left: string, right: string, n: number) =>
      `Синхронізувати ${left} ↔ ${right} (${counted('операція', 'операції', 'операцій')(n)})`,
    count: (what: string) => `Підрахувати ${what}`,
    dirSize: (path: string) => `Розмір папки: ${path}`,
    diskUsage: (what: string, rescan: boolean) =>
      rescan ? `Використання диска: сканувати знову` : `Використання диска: ${what}`,
    volumeOf: (path: string) => `диск із ${path}`,
    simulate: (n: number) => `Тестове завдання (${counted('крок', 'кроки', 'кроків')(n)})`,
    shell: (command: string, cwd: string) => `Оболонка: ${command} (у ${cwd})`,
    viewEntry: (path: string) => `Відкрити з архіву: ${path}`,
    archiveAdd: (what: string, target: string, move: boolean) =>
      `${move ? 'Перемістити' : 'Копіювати'} ${what} в ${target}`,
    archiveDelete: (what: string) => `Видалити ${what} з архіву`,
    archiveMkdir: (name: string, parent: string) => `Створити папку ${name} у ${parent}`,
    attributes: (what: string, recursive: boolean) =>
      `Змінити атрибути: ${what}${recursive ? ' разом із вмістом' : ''}`,
    download: (n: number, target: string) => `Завантажити ${urlsAcc(n)} → ${target}`,
    fetchImage: (target: string) => `Зберегти зображення з браузера → ${target}`,
    metadata: (what: string) => `Прочитати метадані: ${what}`,
    molePreview: 'Mole: попередній перегляд',
    moleClean: 'Mole: очищення',
    moleInstall: 'Встановити Mole (Homebrew)',
    metadataInstall: 'Встановити ExifTool (Homebrew)',
  },
};
