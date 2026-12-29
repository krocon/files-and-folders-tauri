import type { PartialTranslation } from '../../core/i18n/i18n';
import type { CancelKind, JOB_EN } from '../../features/jobs/job-format';

const CANCEL_RU: Readonly<Record<CancelKind, string>> = {
  copy: 'копирование',
  move: 'перемещение',
  delete: 'удаление',
  extract: 'распаковку',
  pack: 'упаковку',
};

function ru(n: number, one: string, few: string, many: string): string {
  const a = Math.abs(n);
  const mod10 = a % 10;
  const mod100 = a % 100;
  if (mod10 === 1 && mod100 !== 11) {
    return one;
  }
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) {
    return few;
  }
  return many;
}

const counted = (n: number, one: string, few: string, many: string) =>
  `${n} ${ru(n, one, few, many)}`;
const entries = (n: number) => counted(n, 'элемент', 'элемента', 'элементов');

/** Русские тексты интерфейса задач (design 015). */
export const jobs: PartialTranslation<typeof JOB_EN> = {
  tasks: 'Задачи',
  jobsTitle: 'Задачи',
  noJobs: 'Задач нет.',
  pause: 'Пауза',
  resume: 'Продолжить',
  cancel: 'Отмена',
  answer: 'Ответить…',
  clearFinished: 'Убрать завершённые',
  details: 'Подробности',
  colStatus: 'Статус',
  colProgress: 'Прогресс',
  colBar: 'Готово',
  colAction: 'Задача',
  colButtons: 'Действия',
  detailsOf: (title) => `Подробности: ${title}`,
  selectHint: 'Нажмите на задачу, чтобы увидеть её подробности.',
  close: 'Закрыть',
  errors: (n) => counted(n, 'ошибка', 'ошибки', 'ошибок'),
  moreErrors: (n) => `… и ещё ${n}`,
  copyError: 'Нажмите, чтобы скопировать ошибку',
  errorCopied: 'Ошибка скопирована в буфер обмена',
  conflictTitle: 'Файл уже существует',
  conflictIntro: 'В целевой папке уже есть файл с таким именем.',
  readOnlyTitle: 'Защита от записи',
  readOnlyIntro: 'Этот элемент защищён от записи. Всё равно удалить?',
  entry: 'Элемент',
  source: 'Новый',
  target: 'Существующий',
  overwrite: 'Заменить',
  skip: 'Пропустить',
  rename: 'Переименовать',
  newer: 'Заменить, если новее',
  cancelJob: 'Отменить копирование',
  applyToAll: 'Применить ко всем дальнейшим конфликтам',
  newName: 'Новое имя',
  later: 'Позже',
  diskFullHint: 'Освободите место, затем выберите «Продолжить» – или отмените.',
  copyTitle: 'Копировать',
  copyMessage: (n) => `Копировать ${entries(n)} в`,
  copyConfirm: 'Копировать',
  nothingToCopy: 'Нечего копировать – отметьте элементы или наведите курсор на один из них.',
  noTarget: 'На другой панели не открыта папка.',
  quitTitle: 'Выполняются задачи',
  quitMessage: (n) =>
    n === 1
      ? '1 задача всё ещё выполняется. Отменить её и выйти?'
      : `${counted(n, 'задача всё ещё выполняется', 'задачи всё ещё выполняются', 'задач всё ещё выполняются')}. Отменить их и выйти?`,
  quitConfirm: 'Отменить задачи и выйти',
  startNow: 'Запустить сейчас',
  startNowTitle: 'Запустить сейчас?',
  startNowMessage: (n) =>
    n === 1
      ? 'Эта задача работает с теми же файлами или папками, что и другая незавершённая задача:'
      : `Эта задача работает с теми же файлами или папками, что и ${counted(n, 'другая незавершённая задача', 'другие незавершённые задачи', 'других незавершённых задач')}:`,
  startNowDetail:
    'Одновременный запуск может помешать друг другу – например, файл может быть перемещён во время копирования.',
  startNowConfirm: 'Всё равно запустить',
  undo: 'Отменить',
  undoLabel: (title) => `Отменить: ${title}`,
  retry: 'Повторить',
  retryLabel: (title) => `Повторить: ${title}`,
  retryFailed: 'Повторить неудачные',
  retryFailedLabel: (title) => `Повторить неудачные элементы: ${title}`,
  retryRefused: (reason) => `Не удалось повторить задачу: ${reason}`,
  of: (done, total) => `${done} из ${total}`,
  conflictHint: 'Alt+буква выбирает · Esc:',
  conflictKeys: {
    overwrite: ['Заменить (', 'O', ')'],
    skip: ['Пропустить (', 'S', ')'],
    rename: ['Переименовать… (', 'R', ')'],
    newer: ['Заменить, если новее (', 'N', ')'],
    deleteAnyway: ['Удалить всё равно (', 'D', ')'],
    cancel: (kind) => [`Отменить ${CANCEL_RU[kind]} (`, 'C', ')'],
  },
  summary: (done, skipped, failed) => `${done} готово · ${skipped} пропущено · ${failed} с ошибкой`,
  left: (time) => `осталось ${time}`,
  urlOf: (n, total) => `URL ${n} из ${total}`,
  processing: 'обработка (ffmpeg)',
  doneCount: (done) => `${done} готово`,
  skippedFailed: (skipped, failed) => `${skipped} пропущено · ${failed} с ошибкой`,
  states: {
    queued: 'Ожидает',
    planning: 'Подготовка',
    running: 'Выполняется',
    paused: 'На паузе',
    waitingForDecision: 'Ожидает вашего ответа',
    done: 'Готово',
    doneWithErrors: 'Готово с ошибками',
    failed: 'Ошибка',
    cancelled: 'Отменено',
  },
  titles: {
    entries,
    folders: (n) => counted(n, 'папка', 'папки', 'папок'),
    transfer: (kind, what, target, renameTo) =>
      `${kind === 'copy' ? 'Копировать' : 'Переместить'} ${what} → ${target}${renameTo ? ` как ${renameTo}` : ''}`,
    delete: (what, trash) =>
      trash ? `Переместить ${what} в корзину` : `Удалить ${what} безвозвратно`,
    rename: (what, undo) => (undo ? `Отменить переименование: ${what}` : `Переименовать ${what}`),
    group: (transfer, what, root) =>
      `Группировка файлов: ${transfer === 'copy' ? 'Копировать' : 'Переместить'} ${what} → ${root}`,
    clean: (where, n, trash) =>
      `Очистить ${where}: ${entries(n)} ${trash ? 'в корзину' : 'безвозвратно'}`,
    search: (name, where) => `Поиск «${name}» в ${where}`,
    extract: (what, target) => `Распаковать ${what} → ${target}`,
    entriesOf: (n, archive) => `${entries(n)} из ${archive}`,
    pack: (what, target, name) => `Упаковать ${what} → ${target} / ${name}`,
    link: (what, target, renameTo) =>
      `Ссылка: ${what} → ${target}${renameTo ? ` как ${renameTo}` : ''}`,
    duplicates: (where) => `Поиск дубликатов в ${where}`,
    dedupe: (n, action, target) =>
      `${action === 'move' ? 'Переместить' : 'Удалить'} ${counted(n, 'дубликат', 'дубликата', 'дубликатов')} ${
        action === 'trash' ? 'в корзину' : action === 'permanent' ? 'безвозвратно' : `→ ${target}`
      }`,
    checksum: (what, algo) => `Контрольные суммы ${algo}: ${what}`,
    verifyChecksums: (file) => `Проверить контрольные суммы: ${file}`,
    compare: (left, right) => `Сравнить ${left} ↔ ${right}`,
    sync: (left, right, n) =>
      `Синхронизировать ${left} ↔ ${right} (${counted(n, 'операция', 'операции', 'операций')})`,
    count: (what) => `Подсчитать ${what}`,
    dirSize: (path) => `Размер папки: ${path}`,
    diskUsage: (what, rescan) =>
      rescan ? 'Использование диска: сканировать снова' : `Использование диска: ${what}`,
    volumeOf: (path) => `диск для ${path}`,
    simulate: (n) => `Тестовая задача (${counted(n, 'шаг', 'шага', 'шагов')})`,
    shell: (command, cwd) => `Оболочка: ${command} (в ${cwd})`,
    viewEntry: (path) => `Открыть из архива: ${path}`,
    archiveAdd: (what, target, move) =>
      `${move ? 'Переместить' : 'Копировать'} ${what} в ${target}`,
    archiveDelete: (what) => `Удалить ${what} из архива`,
    archiveMkdir: (name, parent) => `Создать папку ${name} в ${parent}`,
    attributes: (what, recursive) =>
      `Изменить атрибуты: ${what}${recursive ? ' вместе с содержимым' : ''}`,
    download: (n, target) => `Скачать ${n} URL → ${target}`,
    fetchImage: (target) => `Сохранить изображение из браузера → ${target}`,
    metadata: (what) => `Чтение метаданных: ${what}`,
    molePreview: 'Mole: предпросмотр',
    moleClean: 'Mole: очистка',
    moleInstall: 'Установить Mole (Homebrew)',
    metadataInstall: 'Установить ExifTool (Homebrew)',
  },
};
