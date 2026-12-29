import type { CancelKind, JOB_EN } from '../../features/jobs/job-format';
import type { JobState } from '../../core/jobs/jobs.models';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { dirs, entries, entriesAcc, errors, form } from './words';

const CANCEL_VERBS: Readonly<Record<CancelKind, string>> = {
  copy: 'копирање',
  move: 'премештање',
  delete: 'брисање',
  extract: 'издвајање',
  pack: 'паковање',
};

export const jobs: PartialTranslation<typeof JOB_EN> = {
  tasks: 'Задаци',
  jobsTitle: 'Задаци',
  noJobs: 'Нема задатака.',
  pause: 'Паузирај',
  resume: 'Настави',
  cancel: 'Откажи',
  answer: 'Одговори…',
  clearFinished: 'Уклони завршене',
  details: 'Детаљи',
  colStatus: 'Статус',
  colProgress: 'Напредак',
  colBar: 'Завршено',
  colAction: 'Задатак',
  colButtons: 'Радње',
  detailsOf: (title: string) => `Детаљи: ${title}`,
  selectHint: 'Кликните на задатак да бисте видели његове детаље.',
  close: 'Затвори',
  errors: (n: number) => errors(n),
  moreErrors: (n: number) => `… и још ${n}`,
  copyError: 'Кликните да бисте копирали грешку',
  errorCopied: 'Грешка је копирана у оставу',
  conflictTitle: 'Датотека већ постоји',
  conflictIntro: 'Одредишна фасцикла већ садржи датотеку са овим именом.',
  readOnlyTitle: 'Заштићено од писања',
  readOnlyIntro: 'Ова ставка је заштићена од писања. Ипак је избрисати?',
  entry: 'Ставка',
  source: 'Нова',
  target: 'Постојећа',
  overwrite: 'Замени',
  skip: 'Прескочи',
  rename: 'Преименуј',
  newer: 'Замени ако је новија',
  cancelJob: 'Откажи копирање',
  applyToAll: 'Примени на све даље сукобе',
  newName: 'Ново име',
  later: 'Касније',
  diskFullHint: 'Ослободите простор, па изаберите „Настави“ – или откажите.',
  copyTitle: 'Копирај',
  copyMessage: (n: number) => `Копирај ${entriesAcc(n)} у`,
  copyConfirm: 'Копирај',
  nothingToCopy: 'Нема шта да се копира – означите ставке или поставите курсор на неку.',
  noTarget: 'Други панел не приказује фасциклу.',
  quitTitle: 'Задаци су у току',
  quitMessage: (n: number) =>
    n === 1
      ? '1 задатак је још у току. Отказати га и изаћи?'
      : `${n} ${form(n, {
          one: 'задатак је',
          few: 'задатка су',
          other: 'задатака је',
        })} још у току. Отказати их и изаћи?`,
  quitConfirm: 'Откажи задатке и изађи',
  startNow: 'Покрени сада',
  startNowTitle: 'Покренути сада?',
  startNowMessage: (n: number) =>
    n === 1
      ? 'Овај задатак ради са истим датотекама или фасциклама као други незавршени задатак:'
      : `Овај задатак ради са истим датотекама или фасциклама као ${n} ${form(n, {
          one: 'други незавршени задатак',
          few: 'друга незавршена задатка',
          other: 'других незавршених задатака',
        })}:`,
  startNowDetail:
    'Ако раде истовремено, могу да сметају један другом – на пример, датотека може да буде премештена док се копира.',
  startNowConfirm: 'Ипак покрени',
  undo: 'Опозови',
  undoLabel: (title: string) => `Опозови: ${title}`,
  retry: 'Покушај поново',
  retryLabel: (title: string) => `Покушај поново: ${title}`,
  retryFailed: 'Понови неуспеле',
  retryFailedLabel: (title: string) => `Понови неуспеле ставке: ${title}`,
  retryRefused: (reason: string) => `Понављање задатка није успело: ${reason}`,
  of: (done: string, total: string) => `${done} од ${total}`,
  conflictHint: 'Alt+слово бира · Esc:',
  /**
   * [before, Alt letter, after]. The dialog compares the letter with the code of the key
   * (`KeyO`), so it stays Latin and stands behind the label (no Y/Z: QWERTZ).
   */
  conflictKeys: {
    overwrite: ['Замени (', 'O', ')'],
    skip: ['Прескочи (', 'S', ')'],
    rename: ['Преименуј… (', 'R', ')'],
    newer: ['Замени ако је новија (', 'N', ')'],
    deleteAnyway: ['Ипак избриши (', 'D', ')'],
    cancel: (kind: CancelKind) => [`Откажи ${CANCEL_VERBS[kind]} (`, 'C', ')'],
  },
  summary: (done: number, skipped: number, failed: number) =>
    `завршено: ${done} · прескочено: ${skipped} · неуспело: ${failed}`,
  left: (time: string) => `преостало ${time}`,
  urlOf: (n: number, total: number) => `URL ${n} од ${total}`,
  processing: 'обрада (ffmpeg)',
  doneCount: (done: number) => `завршено: ${done}`,
  skippedFailed: (skipped: number, failed: number) =>
    `прескочено: ${skipped} · неуспело: ${failed}`,
  states: {
    queued: 'На чекању',
    planning: 'Припрема',
    running: 'У току',
    paused: 'Паузирано',
    waitingForDecision: 'Чека ваш одговор',
    done: 'Завршено',
    doneWithErrors: 'Завршено са грешкама',
    failed: 'Неуспело',
    cancelled: 'Отказано',
  } satisfies Record<JobState, string>,
  titles: {
    entries: (n: number) => entries(n),
    folders: (n: number) => dirs(n),
    transfer: (kind: 'copy' | 'move', what: string, target: string, renameTo: string | null) =>
      `${kind === 'copy' ? 'Копирање' : 'Премештање'}: ${what} → ${target}${renameTo ? ` као ${renameTo}` : ''}`,
    delete: (what: string, trash: boolean) =>
      trash ? `Премештање у корпу за отпатке: ${what}` : `Трајно брисање: ${what}`,
    rename: (what: string, undo: boolean) =>
      undo ? `Опозив преименовања: ${what}` : `Преименовање: ${what}`,
    group: (transfer: 'copy' | 'move', what: string, root: string) =>
      `Груписање датотека (${transfer === 'copy' ? 'копирање' : 'премештање'}): ${what} → ${root}`,
    clean: (where: string, n: number, trash: boolean) =>
      `Чишћење (${where}): ${trash ? 'у корпу за отпатке' : 'трајно брисање'}, ${entries(n)}`,
    search: (name: string, where: string) => `Претрага „${name}“ у ${where}`,
    extract: (what: string, target: string) => `Издвајање: ${what} → ${target}`,
    entriesOf: (n: number, archive: string) => `${entries(n)} из ${archive}`,
    pack: (what: string, target: string, name: string) => `Паковање: ${what} → ${target} / ${name}`,
    link: (what: string, target: string, renameTo: string | null) =>
      `Прављење везе: ${what} → ${target}${renameTo ? ` као ${renameTo}` : ''}`,
    duplicates: (where: string) => `Тражење дупликата у ${where}`,
    dedupe: (n: number, action: 'trash' | 'permanent' | 'move', target: string) =>
      action === 'trash'
        ? `Премештање ${n} дупликата у корпу за отпатке`
        : action === 'permanent'
          ? `Трајно брисање ${n} дупликата`
          : `Премештање ${n} дупликата → ${target}`,
    checksum: (what: string, algo: string) => `Контролне суме ${algo}: ${what}`,
    verifyChecksums: (file: string) => `Провера контролних сума: ${file}`,
    compare: (left: string, right: string) => `Упоређивање: ${left} ↔ ${right}`,
    sync: (left: string, right: string, n: number) =>
      `Синхронизација: ${left} ↔ ${right} (${n} ${form(n, {
        one: 'радња',
        few: 'радње',
        other: 'радњи',
      })})`,
    count: (what: string) => `Бројање: ${what}`,
    dirSize: (path: string) => `Величина фасцикле: ${path}`,
    diskUsage: (what: string, rescan: boolean) =>
      rescan ? `Заузеће диска: поновно скенирање` : `Заузеће диска: ${what}`,
    volumeOf: (path: string) => `диск на ком је ${path}`,
    simulate: (n: number) =>
      `Пробни задатак (${n} ${form(n, { one: 'корак', few: 'корака', other: 'корака' })})`,
    shell: (command: string, cwd: string) => `Љуска: ${command} (у ${cwd})`,
    viewEntry: (path: string) => `Отварање из архиве: ${path}`,
    archiveAdd: (what: string, target: string, move: boolean) =>
      `${move ? 'Премештање' : 'Копирање'} у архиву: ${what} → ${target}`,
    archiveDelete: (what: string) => `Уклањање из архиве: ${what}`,
    archiveMkdir: (name: string, parent: string) => `Прављење фасцикле ${name} у ${parent}`,
    attributes: (what: string, recursive: boolean) =>
      `Промена атрибута: ${what}${recursive ? ' са садржајем' : ''}`,
    download: (n: number, target: string) =>
      `Преузимање: ${n} ${form(n, {
        one: 'URL адреса',
        few: 'URL адресе',
        other: 'URL адреса',
      })} → ${target}`,
    fetchImage: (target: string) => `Чување слике из прегледача → ${target}`,
    metadata: (what: string) => `Читање метаподатака: ${what}`,
    molePreview: 'Mole: преглед',
    moleClean: 'Mole: чишћење',
    moleInstall: 'Инсталација: Mole (Homebrew)',
    metadataInstall: 'Инсталација: ExifTool (Homebrew)',
  },
};
