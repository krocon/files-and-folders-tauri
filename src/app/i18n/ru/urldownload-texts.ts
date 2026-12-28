import type { PartialTranslation } from '../../core/i18n/i18n';
import type { URL_DOWNLOAD_EN } from '../../features/urldownload/urldownload-texts';

function ru(n: number, one: string, few: string, many: string): string {
  const a = Math.abs(n);
  const m10 = a % 10;
  const m100 = a % 100;
  if (m10 === 1 && m100 !== 11) return one;
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return few;
  return many;
}

/** Русские тексты диалога «Скачать по URL» (078). */
export const urlDownload: PartialTranslation<typeof URL_DOWNLOAD_EN> = {
  title: 'Скачать по URL',
  searching: 'Поиск yt-dlp, ffmpeg и среды выполнения JavaScript…',
  target: 'Назначение',
  left: 'Слева',
  right: 'Справа',
  activePanel: 'активная панель',
  targetEntry: (side, path) => `${side} · ${path}`,
  targetBlocked: (side, reason) => `${side} · ${reason}`,
  blocked: {
    noFolder: 'нет папки',
    result: 'вкладка результатов – не папка',
    archive: 'внутри архива – невозможно',
    server: 'на сервере – невозможно',
  },
  noTarget: 'Ни одна из сторон не показывает локальную папку.',
  urls: 'URL-адреса (по одному в строке)',
  paste: 'Вставить из буфера обмена',
  pasted: (n) =>
    n === 0
      ? 'В буфере обмена нет новых адресов http(s).'
      : `${ru(n, 'Добавлен', 'Добавлено', 'Добавлено')} ${n} ${ru(n, 'адрес', 'адреса', 'адресов')} из буфера обмена.`,
  pasteFailed: 'Не удалось прочитать буфер обмена – вставьте прямо в поле.',
  startHint: (key) => `Enter начинает новую строку здесь; ${key} запускает загрузку.`,
  count: (n) => `${n} URL`,
  invalid: (n) => `${n} ${ru(n, 'некорректный', 'некорректных', 'некорректных')}`,
  duplicates: (n) => `${n} ${ru(n, 'повтор', 'повтора', 'повторов')}`,
  tooMany: (max) => `больше ${max} – остальные пропущены`,
  line: (n, reason) => `строка ${n}: ${reason}`,
  moreLines: (n) => `и ещё ${n}`,
  urlReason: {
    invalid: 'не является адресом',
    scheme: 'только http и https',
    noHost: 'нет имени хоста',
    credentials: 'имя пользователя или пароль в адресе',
    tooLong: 'слишком длинный',
  },
  preset: 'Пресет',
  presets: {
    best: 'Лучшее видео',
    video1080mp4: 'Видео до 1080p (mp4)',
    audioMp3: 'Только аудио (mp3)',
    audioBest: 'Только аудио (оригинал, m4a/opus)',
  },
  presetCustom: '(свой выбор)',
  ownPreset: (label) => `${label} (url-download.json)`,
  ownPresetNote: 'Этот пресет сам задаёт формат и качество.',
  presetGone: 'Этого пресета больше нет в url-download.json.',
  presetProblems: (n, file) =>
    `${ru(n, 'Отклонён', 'Отклонено', 'Отклонено')} ${n} ${ru(n, 'пресет', 'пресета', 'пресетов')} в ${file}:`,
  presetReason: (id, reason, option) => `${id || '?'}: ${reason}${option ? ` (${option})` : ''}`,
  presetReasons: {
    id: 'недопустимый id',
    label: 'нет названия',
    duplicate: 'id используется дважды',
    tooManyArgs: 'слишком много аргументов',
    notAllowed: 'параметр не разрешён',
    missingValue: 'отсутствует значение',
    badValue: 'недопустимое значение',
    unexpectedValue: 'не принимает значение',
  },
  presetFileBroken: 'Не удалось прочитать url-download.json; файл отложен в сторону.',
  content: 'Содержимое',
  video: 'Видео',
  audioOnly: 'только аудио',
  maxHeight: 'Не выше',
  anyHeight: 'любое',
  height: (h) => `${h}p`,
  container: 'Контейнер',
  containerAuto: 'как отдаётся',
  containerPrefer: (name) => `${name} (предпочтительно)`,
  audio: 'Аудио',
  audioBest: 'оригинал',
  template: 'Имя файла',
  templateFields: 'Поля для имени',
  templateHelp:
    'Поля: %(title)s, %(id)s, %(uploader)s, %(upload_date>%Y-%m-%d)s, %(playlist_index)02d, %(ext)s. Длинное название можно обрезать через %(title).100B.',
  example: (name) => `напр. «${name}»`,
  templateReason: {
    empty: 'Шаблон пуст.',
    tooLong: 'Шаблон слишком длинный.',
    separator: 'Без «/» и «\\» – файлы всегда сохраняются в папку назначения.',
    escape: 'Без «..», «~», «$», «:» и ведущего «-» – файл должен оставаться в папке назначения.',
    character: 'Символ, недопустимый в именах файлов.',
    field: 'Символ «%», который не является полем вроде %(title)s.',
    extension: 'Шаблон должен заканчиваться на .%(ext)s (и иметь имя перед ним).',
  },
  playlist: 'Плейлист',
  playlistNo: 'только видео по URL',
  playlistYes: 'весь плейлист',
  playlistSubfolder: 'отдельная папка на плейлист',
  extras: 'Дополнительно',
  subtitles: 'Субтитры',
  subLangs: 'Языки субтитров',
  subLangsBad: 'Языки, например «en» или «ru,en».',
  embedThumbnail: 'Встроить обложку',
  embedMetadata: 'Встроить метаданные',
  overwrite: 'Перезаписывать существующие файлы',
  login: 'Вход',
  cookies: 'Файлы cookie из браузера',
  cookiesNone: 'нет',
  cookiesHint:
    'yt-dlp читает cookie этого браузера, чтобы скачать контент, требующий входа. Система может запросить доступ к связке ключей.',
  needsFfmpeg: 'требуется ffmpeg',
  noFfmpeg: 'ffmpeg не найден: «только аудио», mp4/mkv и встраивание отключены.',
  noJsRuntime: 'Среда выполнения JavaScript (deno или node) не найдена – она нужна для YouTube.',
  jsTooOld: (name, version) =>
    `${name} ${version} слишком старая версия для yt-dlp – для YouTube нужна более новая.`,
  outdated: (version) =>
    `yt-dlp ${version} старше 90 дней – сайты меняются, обновите его через менеджер пакетов.`,
  toolState: {
    ok: 'найден',
    missing: 'не найден',
    tooOld: 'устарел',
    failed: 'не запускается',
  },
  tool: (name, version, state) =>
    version ? `${name} ${version} – ${state}` : `${name} – ${state}`,
  jsRuntime: 'Среда JavaScript',
  rescan: 'Искать снова',
  copyCommand: 'Копировать команду',
  commandCopied: (shell) => `Команда для ${shell} скопирована в буфер обмена.`,
  commandNotForShell:
    'cmd.exe не может безопасно выполнить эту команду (он раскрывает «%…%» даже внутри кавычек). Выберите PowerShell в Настройки → Оболочка и скопируйте снова – ничего не скопировано.',
  yourShell: 'вашей оболочки (sh, zsh, bash)',
  targetByMcp: (client) =>
    `«${client}» открыл эту папку через MCP – проверьте назначение перед загрузкой.`,
  missingTitle: 'yt-dlp не найден',
  missingIntro:
    'Этот диалог использует программу yt-dlp, которая не входит в Files and Folders. Установите её и нажмите «Искать снова»:',
  missingFailed: (path) => `yt-dlp найден, но не запускается: ${path}`,
  missingConfigured: 'Путь к yt-dlp, заданный в настройках, не указывает на программу.',
  installMac: 'macOS (Homebrew)',
  installWindows: 'Windows (winget)',
  installLinux: 'Linux / любая система (pipx)',
  projectPage: 'Страница проекта',
  missingSetting:
    'Установлено в другом месте? Укажите полный путь в Настройки → Инструменты → «yt-dlp (Скачать по URL)».',
  rights: 'Вы сами несёте ответственность за право скачивать этот контент.',
  cancel: 'Отмена',
  start: 'Скачать',
  started: (n) => `Загрузка ${n} URL запущена.`,
  done: (files, present) =>
    `Загрузка завершена: ${files} ${ru(files, 'файл', 'файла', 'файлов')}${
      present > 0 ? ` (${present} уже на месте)` : ''
    }.`,
  doneWithErrors: (failed) => `Загрузка завершена – ошибок URL: ${failed} (см. Задачи).`,
  failed: (reason) => `Ошибка загрузки: ${reason}`,
  cancelled:
    'Загрузка отменена – начатые файлы останутся как .part и будут продолжены в следующий раз.',
};
