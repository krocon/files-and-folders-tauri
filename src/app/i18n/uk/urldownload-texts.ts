import type { TargetBlock, BuiltinPresetId } from '../../features/urldownload/url-download-logic';
import type {
  UrlReason,
  TemplateReason,
  ToolState,
} from '../../core/urldownload/url-download.models';
import type { URL_DOWNLOAD_EN } from '../../features/urldownload/urldownload-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted, files, urls, urlsGen } from './words';

/** Texts of "Download from URLs" (078). */
export const urlDownload: PartialTranslation<typeof URL_DOWNLOAD_EN> = {
  title: 'Завантаження за URL',
  searching: 'Пошук yt-dlp, ffmpeg і середовища JavaScript…',
  target: 'Призначення',
  left: 'Ліворуч',
  right: 'Праворуч',
  activePanel: 'активна панель',
  targetEntry: (side: string, path: string) => `${side} · ${path}`,
  targetBlocked: (side: string, reason: string) => `${side} · ${reason}`,
  blocked: {
    noFolder: 'немає папки',
    result: 'вкладка результатів, а не папка',
    archive: 'усередині архіву – неможливо',
    server: 'на сервері – неможливо',
  } satisfies Record<TargetBlock, string>,
  noTarget: 'На жодній панелі немає відкритої локальної папки.',
  urls: 'URL-адреси (по одній у рядку)',
  paste: 'Вставити з буфера обміну',
  pasted: (n: number) =>
    n === 0
      ? 'У буфері обміну немає нових адрес http(s).'
      : `З буфера обміну додано ${counted('адресу', 'адреси', 'адрес')(n)}.`,
  pasteFailed: 'Не вдалося прочитати буфер обміну – вставте текст у поле вручну.',
  startHint: (key: string) => `Enter тут починає новий рядок; ${key} запускає завантаження.`,
  count: (n: number) => urls(n),
  invalid: (n: number) => `недійсних: ${n}`,
  duplicates: (n: number) => `повторюються: ${n}`,
  tooMany: (max: number) => `більше ніж ${max} – решту пропущено`,
  line: (n: number, reason: string) => `рядок ${n}: ${reason}`,
  moreLines: (n: number) => `і ще ${n}`,
  urlReason: {
    invalid: 'не адреса',
    scheme: 'лише http і https',
    noHost: 'немає імені хоста',
    credentials: 'ім’я користувача або пароль в адресі',
    tooLong: 'задовга',
  } satisfies Record<UrlReason, string>,
  preset: 'Набір',
  presets: {
    best: 'Найкраще відео',
    video1080mp4: 'Відео до 1080p (mp4)',
    audioMp3: 'Лише аудіо (mp3)',
    audioBest: 'Лише аудіо (оригінал, m4a/opus)',
  } satisfies Record<BuiltinPresetId, string>,
  presetCustom: '(власний вибір)',
  ownPreset: (label: string) => `${label} (url-download.json)`,
  ownPresetNote: 'Цей набір сам визначає формат і якість.',
  presetGone: 'Цього набору більше немає в url-download.json.',
  presetProblems: (n: number, file: string) =>
    `Відхилено ${counted('набір', 'набори', 'наборів')(n)} у ${file}:`,
  presetReason: (id: string, reason: string, option: string) =>
    `${id || '?'}: ${reason}${option ? ` (${option})` : ''}`,
  presetReasons: {
    id: 'недійсний ідентифікатор',
    label: 'немає назви',
    duplicate: 'ідентифікатор використано двічі',
    tooManyArgs: 'забагато аргументів',
    notAllowed: 'параметр не дозволено',
    missingValue: 'немає значення',
    badValue: 'значення не дозволено',
    unexpectedValue: 'не приймає значення',
  } as Readonly<Record<string, string>>,
  presetFileBroken: 'Не вдалося прочитати url-download.json; файл відкладено вбік.',
  content: 'Вміст',
  video: 'Відео',
  audioOnly: 'лише аудіо',
  maxHeight: 'Щонайбільше',
  anyHeight: 'будь-яка',
  height: (h: number) => `${h}p`,
  container: 'Контейнер',
  containerAuto: 'як надано',
  containerPrefer: (name: string) => `${name} (бажано)`,
  audio: 'Аудіо',
  audioBest: 'оригінал',
  template: 'Назва файлу',
  templateFields: 'Поля для назви',
  templateHelp:
    'Поля: %(title)s, %(id)s, %(uploader)s, %(upload_date>%Y-%m-%d)s, %(playlist_index)02d, %(ext)s. Довгу назву можна скоротити: %(title).100B.',
  example: (name: string) => `напр. «${name}»`,
  templateReason: {
    empty: 'Шаблон порожній.',
    tooLong: 'Шаблон задовгий.',
    separator: 'Без «/» і «\\» – файли завжди потрапляють у цільову папку.',
    escape: 'Без «..», «~», «$», «:» і «-» на початку – файл має залишитися в цільовій папці.',
    character: 'Символ, якого не може бути в назві файлу.',
    field: 'Знак «%», що не є полем на зразок %(title)s.',
    extension: 'Шаблон має закінчуватися на .%(ext)s (а перед цим має бути назва).',
  } satisfies Record<TemplateReason, string>,
  playlist: 'Список відтворення',
  playlistNo: 'лише відео з URL-адреси',
  playlistYes: 'увесь список відтворення',
  playlistSubfolder: 'окрема папка для кожного списку',
  extras: 'Додатково',
  subtitles: 'Субтитри',
  subLangs: 'Мови субтитрів',
  subLangsBad: 'Мови на зразок «en» або «de,en».',
  embedThumbnail: 'Вбудувати мініатюру',
  embedMetadata: 'Вбудувати метадані',
  overwrite: 'Перезаписувати наявні файли',
  login: 'Вхід',
  cookies: 'Файли cookie з браузера',
  cookiesNone: 'немає',
  cookiesHint:
    'yt-dlp читає файли cookie цього браузера, щоб завантажити те, що потребує вашого входу. Система може запитати доступ до сховища паролів.',
  needsFfmpeg: 'потрібен ffmpeg',
  noFfmpeg: 'ffmpeg не знайдено: лише аудіо, mp4/mkv та вбудовування вимкнено.',
  noJsRuntime: 'Середовище JavaScript (deno або node) не знайдено – воно потрібне для YouTube.',
  jsTooOld: (name: string, version: string) =>
    `${name} ${version} застарий для yt-dlp – для YouTube потрібна новіша версія.`,
  outdated: (version: string) =>
    `yt-dlp ${version} випущено понад 90 днів тому – сайти змінюються, оновіть його своїм менеджером пакетів.`,
  toolState: {
    ok: 'знайдено',
    missing: 'не знайдено',
    tooOld: 'застарий',
    failed: 'не запускається',
  } satisfies Record<ToolState, string>,
  tool: (name: string, version: string, state: string) =>
    version ? `${name} ${version} – ${state}` : `${name} – ${state}`,
  jsRuntime: 'Середовище JavaScript',
  rescan: 'Шукати ще раз',
  copyCommand: 'Копіювати команду',
  commandCopied: (shell: string) => `Команда для ${shell} – у буфері обміну.`,
  commandNotForShell:
    'cmd.exe не може безпечно прийняти цю команду (він розгортає «%…%» навіть у лапках). Виберіть PowerShell у розділі «Налаштування» → «Оболонка» і скопіюйте знову – нічого не скопійовано.',
  yourShell: 'вашої оболонки (sh, zsh, bash)',
  targetByMcp: (client: string) =>
    `Цю папку відкрив «${client}» через MCP – перевірте призначення перед завантаженням.`,
  missingTitle: 'yt-dlp не знайдено',
  missingIntro:
    'Це вікно використовує програму yt-dlp, яка не входить до складу Files and Folders. Встановіть її та виберіть «Шукати ще раз»:',
  missingFailed: (path: string) => `yt-dlp знайдено, але він не запускається: ${path}`,
  missingConfigured: 'Шлях до yt-dlp, указаний у налаштуваннях, не веде до програми.',
  installMac: 'macOS (Homebrew)',
  installWindows: 'Windows (winget)',
  installLinux: 'Linux / будь-яка система (pipx)',
  projectPage: 'Сторінка проєкту',
  missingSetting:
    'Встановлено в іншому місці? Вкажіть повний шлях у розділі «Налаштування» → «Інструменти» → «yt-dlp (Завантаження за URL)».',
  rights: 'Ви самі відповідаєте за те, щоб мати право завантажувати цей вміст.',
  cancel: 'Скасувати',
  start: 'Завантажити',
  started: (n: number) => `Розпочато завантаження ${urlsGen(n)}.`,
  done: (f: number, present: number) =>
    `Завантаження завершено: ${files(f)}${present > 0 ? ` (уже були: ${present})` : ''}.`,
  doneWithErrors: (failed: number) =>
    `Завантаження завершено – не вдалося для ${urlsGen(failed)} (див. «Завдання»).`,
  failed: (reason: string) => `Не вдалося завантажити: ${reason}`,
  cancelled:
    'Завантаження скасовано – розпочаті файли залишаються як .part і наступного разу будуть продовжені.',
};
