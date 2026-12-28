import type { CancelKind, JOB_EN } from '../../features/jobs/job-format';
import type { JobState } from '../../core/jobs/jobs.models';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted, entries, errors, folders, form, inAfter, urls } from './words';

const CANCEL_NOUNS: Readonly<Record<CancelKind, string>> = {
  copy: 'капіяванне',
  move: 'перамяшчэнне',
  delete: 'выдаленне',
  extract: 'распакаванне',
  pack: 'пакаванне',
};

/** Texts of the job UI (central for prompt 015). */
export const jobs: PartialTranslation<typeof JOB_EN> = {
  tasks: 'Задачы',
  jobsTitle: 'Задачы',
  noJobs: 'Задач няма.',
  pause: 'Прыпыніць',
  resume: 'Працягнуць',
  cancel: 'Скасаваць',
  answer: 'Адказаць…',
  clearFinished: 'Прыбраць завершаныя',
  details: 'Падрабязнасці',
  colStatus: 'Стан',
  colProgress: 'Ход',
  colBar: 'Гатова',
  colAction: 'Задача',
  colButtons: 'Дзеянні',
  detailsOf: (title: string) => `Падрабязнасці: ${title}`,
  selectHint: 'Пстрыкніце задачу, каб убачыць падрабязнасці.',
  close: 'Закрыць',
  errors: (n: number) => errors(n),
  moreErrors: (n: number) => `… і яшчэ ${n}`,
  copyError: 'Пстрыкніце, каб скапіяваць памылку',
  errorCopied: 'Памылка скапіявана ў буфер абмену',
  conflictTitle: 'Файл ужо існуе',
  conflictIntro: 'У папцы прызначэння ўжо ёсць файл з такой назвай.',
  readOnlyTitle: 'Абаронена ад запісу',
  readOnlyIntro: 'Гэты элемент абаронены ад запісу. Усё роўна выдаліць яго?',
  entry: 'Элемент',
  source: 'Новы',
  target: 'Наяўны',
  overwrite: 'Перазапісаць',
  skip: 'Прапусціць',
  rename: 'Перайменаваць',
  newer: 'Перазапісаць, калі навейшы',
  cancelJob: 'Скасаваць капіяванне',
  applyToAll: 'Ужыць да ўсіх наступных канфліктаў',
  newName: 'Новая назва',
  later: 'Пазней',
  diskFullHint: 'Вызваліце месца і націсніце «Працягнуць» – або скасуйце.',
  copyTitle: 'Капіяваць',
  copyMessage: (n: number) => `Капіяваць ${entries(n)} у`,
  copyConfirm: 'Капіяваць',
  nothingToCopy: 'Няма чаго капіяваць – пазначце элементы або пастаўце курсор на адзін з іх.',
  noTarget: 'На іншай панэлі няма адкрытай папкі.',
  quitTitle: 'Выконваюцца задачы',
  quitMessage: (n: number) =>
    n === 1
      ? 'Яшчэ выконваецца 1 задача. Скасаваць яе і выйсці?'
      : `Яшчэ ${form(n, { one: 'выконваецца', few: 'выконваюцца', other: 'выконваецца' })} ${counted('задача', 'задачы', 'задач')(n)}. Скасаваць іх і выйсці?`,
  quitConfirm: 'Скасаваць задачы і выйсці',
  startNow: 'Пачаць зараз',
  startNowTitle: 'Пачаць зараз?',
  startNowMessage: (n: number) =>
    n === 1
      ? 'Гэтая задача працуе з тымі ж файламі або папкамі, што і іншая незавершаная задача:'
      : `Гэтая задача працуе з тымі ж файламі або папкамі, што і ${counted('іншая незавершаная задача', 'іншыя незавершаныя задачы', 'іншых незавершаных задач')(n)}:`,
  startNowDetail:
    'Адначасовае выкананне можа перашкаджаць адно аднаму – напрыклад, файл можа быць перамешчаны падчас капіявання.',
  startNowConfirm: 'Усё роўна пачаць',
  undo: 'Адрабіць',
  undoLabel: (title: string) => `Адрабіць: ${title}`,
  retry: 'Паўтарыць',
  retryLabel: (title: string) => `Паўтарыць: ${title}`,
  /** Detail area of a task that ended with errors: only the failed entries run again. */
  retryFailed: 'Паўтарыць для няўдалых',
  retryFailedLabel: (title: string) => `Паўтарыць для няўдалых элементаў: ${title}`,
  retryRefused: (reason: string) => `Не ўдалося паўтарыць задачу: ${reason}`,
  of: (done: string, total: string) => `${done} з ${total}`,
  conflictHint: 'Alt+літара выбірае · Esc:',
  /** Button labels as [before, Alt letter, after] (the letter is the key). */
  conflictKeys: {
    overwrite: ['Перазапісаць (', 'O', ')'],
    skip: ['Прапусціць (', 'S', ')'],
    rename: ['Перайменаваць… (', 'R', ')'],
    newer: ['Перазапісаць, калі навейшы (', 'N', ')'],
    deleteAnyway: ['Усё роўна выдаліць (', 'D', ')'],
    /** Design 025 E8: the verb of the job (no "Cancel copying" when extracting). */
    cancel: (kind: CancelKind) => [`Скасаваць ${CANCEL_NOUNS[kind]} (`, 'C', ')'],
  },
  summary: (done: number, skipped: number, failed: number) =>
    `гатова: ${done} · прапушчана: ${skipped} · з памылкай: ${failed}`,
  left: (time: string) => `засталося ${time}`,
  /** Job `download` (design 078): the URL being loaded, and yt-dlp's post-processing. */
  urlOf: (n: number, total: number) => `URL ${n} з ${total}`,
  processing: 'апрацоўка (ffmpeg)',
  /** The summary in the table: two lines. */
  doneCount: (done: number) => `гатова: ${done}`,
  skippedFailed: (skipped: number, failed: number) =>
    `прапушчана: ${skipped} · з памылкай: ${failed}`,
  states: {
    queued: 'Чакае',
    planning: 'Падрыхтоўка',
    running: 'Выконваецца',
    paused: 'Прыпынена',
    waitingForDecision: 'Чакае вашага адказу',
    done: 'Гатова',
    doneWithErrors: 'Гатова з памылкамі',
    failed: 'Не ўдалося',
    cancelled: 'Скасавана',
  } satisfies Record<JobState, string>,
  titles: {
    entries: (n: number) => entries(n),
    folders: (n: number) => folders(n),
    transfer: (kind: 'copy' | 'move', what: string, target: string, renameTo: string | null) =>
      `${kind === 'copy' ? 'Капіяваць' : 'Перамясціць'} ${what} → ${target}${renameTo ? ` як ${renameTo}` : ''}`,
    delete: (what: string, trash: boolean) =>
      trash ? `Перамясціць у сметніцу ${what}` : `Выдаліць ${what} назаўсёды`,
    rename: (what: string, undo: boolean) =>
      undo ? `Адрабіць перайменаванне: ${what}` : `Перайменаваць ${what}`,
    group: (transfer: 'copy' | 'move', what: string, root: string) =>
      `Згрупаваць файлы: ${transfer === 'copy' ? 'капіяваць' : 'перамясціць'} ${what} → ${root}`,
    clean: (where: string, n: number, trash: boolean) =>
      `Прыбраць у ${where}: ${trash ? `перамясціць ${entries(n)} ${inAfter(n)} сметніцу` : `выдаліць ${entries(n)} назаўсёды`}`,
    search: (name: string, where: string) => `Пошук «${name}» у ${where}`,
    extract: (what: string, target: string) => `Распакаваць ${what} → ${target}`,
    entriesOf: (n: number, archive: string) => `${entries(n)} з ${archive}`,
    pack: (what: string, target: string, name: string) =>
      `Запакаваць ${what} → ${target} / ${name}`,
    link: (what: string, target: string, renameTo: string | null) =>
      `Спасылка: ${what} → ${target}${renameTo ? ` як ${renameTo}` : ''}`,
    duplicates: (where: string) => `Знайсці дублікаты ў ${where}`,
    dedupe: (n: number, action: 'trash' | 'permanent' | 'move', target: string) =>
      `${action === 'permanent' ? 'Выдаліць' : 'Перамясціць'} ${counted('дублікат', 'дублікаты', 'дублікатаў')(n)} ${
        action === 'trash'
          ? `${inAfter(n)} сметніцу`
          : action === 'permanent'
            ? 'назаўсёды'
            : `→ ${target}`
      }`,
    checksum: (what: string, algo: string) => `Кантрольныя сумы ${algo}: ${what}`,
    verifyChecksums: (file: string) => `Праверыць кантрольныя сумы: ${file}`,
    compare: (left: string, right: string) => `Параўнаць ${left} ↔ ${right}`,
    sync: (left: string, right: string, n: number) =>
      `Сінхранізаваць ${left} ↔ ${right} (${counted('аперацыя', 'аперацыі', 'аперацый')(n)})`,
    count: (what: string) => `Падлічыць ${what}`,
    dirSize: (path: string) => `Памер папкі: ${path}`,
    diskUsage: (what: string, rescan: boolean) =>
      rescan ? `Выкарыстанне дыска: сканаваць зноў` : `Выкарыстанне дыска: ${what}`,
    volumeOf: (path: string) => `дыск з ${path}`,
    simulate: (n: number) => `Тэставая задача (${counted('крок', 'крокі', 'крокаў')(n)})`,
    shell: (command: string, cwd: string) => `Абалонка: ${command} (у ${cwd})`,
    viewEntry: (path: string) => `Адкрыць з архіва: ${path}`,
    archiveAdd: (what: string, target: string, move: boolean) =>
      `${move ? 'Перамясціць' : 'Капіяваць'} ${what} у ${target}`,
    archiveDelete: (what: string) => `Выдаліць ${what} з архіва`,
    archiveMkdir: (name: string, parent: string) => `Стварыць папку ${name} у ${parent}`,
    attributes: (what: string, recursive: boolean) =>
      `Змяніць атрыбуты: ${what}${recursive ? ' разам са змесцівам' : ''}`,
    download: (n: number, target: string) => `Спампаваць ${urls(n)} → ${target}`,
    fetchImage: (target: string) => `Захаваць выяву з браўзера → ${target}`,
    metadata: (what: string) => `Прачытаць метаданыя: ${what}`,
    molePreview: 'Mole: папярэдні прагляд',
    moleClean: 'Mole: ачыстка',
    moleInstall: 'Усталяваць Mole (Homebrew)',
    metadataInstall: 'Усталяваць ExifTool (Homebrew)',
  },
};
