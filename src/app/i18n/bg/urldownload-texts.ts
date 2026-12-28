import type { TargetBlock, BuiltinPresetId } from '../../features/urldownload/url-download-logic';
import type {
  UrlReason,
  TemplateReason,
  ToolState,
} from '../../core/urldownload/url-download.models';
import type { URL_DOWNLOAD_EN } from '../../features/urldownload/urldownload-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { files, form } from './words';

const urls = (n: number) => `${n} ${form(n, { one: 'URL адрес', other: 'URL адреса' })}`;

export const urlDownload: PartialTranslation<typeof URL_DOWNLOAD_EN> = {
  title: 'Изтегляне от URL адреси',
  searching: 'Търсене на yt-dlp, ffmpeg и среда за JavaScript…',
  target: 'Цел',
  left: 'Ляво',
  right: 'Дясно',
  activePanel: 'активен панел',
  targetEntry: (side: string, path: string) => `${side} · ${path}`,
  targetBlocked: (side: string, reason: string) => `${side} · ${reason}`,
  blocked: {
    noFolder: 'няма папка',
    result: 'раздел с резултати – не е папка',
    archive: 'в архив – не е възможно',
    server: 'на сървър – не е възможно',
  } satisfies Record<TargetBlock, string>,
  noTarget: 'Никоя от страните не показва локална папка.',
  urls: 'URL адреси (по един на ред)',
  paste: 'Поставяне от клипборда',
  pasted: (n: number) =>
    n === 0
      ? 'В клипборда няма нов адрес http(s).'
      : `${form(n, { one: 'Добавен е', other: 'Добавени са' })} ${n} ${form(n, { one: 'адрес', other: 'адреса' })} от клипборда.`,
  pasteFailed: 'Клипбордът не можа да се прочете – поставете направо в полето.',
  startHint: (key: string) => `Тук Enter започва нов ред; ${key} започва изтеглянето.`,
  count: (n: number) => urls(n),
  invalid: (n: number) => `${n} ${form(n, { one: 'невалиден', other: 'невалидни' })}`,
  duplicates: (n: number) => `${n} ${form(n, { one: 'повторен', other: 'повторени' })}`,
  tooMany: (max: number) => `повече от ${max} – останалите се пропускат`,
  line: (n: number, reason: string) => `ред ${n}: ${reason}`,
  moreLines: (n: number) => `и още ${n}`,
  urlReason: {
    invalid: 'не е адрес',
    scheme: 'само http и https',
    noHost: 'няма име на хост',
    credentials: 'потребителско име или парола в адреса',
    tooLong: 'твърде дълъг',
  } satisfies Record<UrlReason, string>,
  preset: 'Готови настройки',
  presets: {
    best: 'Най-добро видео',
    video1080mp4: 'Видео до 1080p (mp4)',
    audioMp3: 'Само аудио (mp3)',
    audioBest: 'Само аудио (оригинал, m4a/opus)',
  } satisfies Record<BuiltinPresetId, string>,
  presetCustom: '(собствен избор)',
  ownPreset: (label: string) => `${label} (url-download.json)`,
  ownPresetNote: 'Тези готови настройки сами задават формата и качеството.',
  presetGone: 'Тези готови настройки вече не са в url-download.json.',
  presetProblems: (n: number, file: string) =>
    n === 1
      ? `1 запис с готови настройки в ${file} беше отказан:`
      : `${n} записа с готови настройки в ${file} бяха отказани:`,
  presetReason: (id: string, reason: string, option: string) =>
    `${id || '?'}: ${reason}${option ? ` (${option})` : ''}`,
  presetReasons: {
    id: 'невалиден идентификатор',
    label: 'няма надпис',
    duplicate: 'идентификаторът е използван два пъти',
    tooManyArgs: 'твърде много аргументи',
    notAllowed: 'опцията не е позволена',
    missingValue: 'липсва стойност',
    badValue: 'стойността не е позволена',
    unexpectedValue: 'не приема стойност',
  } as Readonly<Record<string, string>>,
  presetFileBroken: 'url-download.json не можа да се прочете; файлът беше отделен настрана.',
  content: 'Съдържание',
  video: 'Видео',
  audioOnly: 'само аудио',
  maxHeight: 'Най-много',
  anyHeight: 'без ограничение',
  height: (h: number) => `${h}p`,
  container: 'Контейнер',
  containerAuto: 'както е доставен',
  containerPrefer: (name: string) => `${name} (предпочитан)`,
  audio: 'Аудио',
  audioBest: 'оригинал',
  template: 'Име на файла',
  templateFields: 'Полета за името',
  templateHelp:
    'Полета: %(title)s, %(id)s, %(uploader)s, %(upload_date>%Y-%m-%d)s, %(playlist_index)02d, %(ext)s. Дълго заглавие се съкращава с %(title).100B.',
  example: (name: string) => `напр. „${name}“`,
  templateReason: {
    empty: 'Шаблонът е празен.',
    tooLong: 'Шаблонът е твърде дълъг.',
    separator: 'Без „/“ и „\\“ – файловете винаги отиват в целевата папка.',
    escape: 'Без „..“, „~“, „$“, „:“ и „-“ в началото – файлът трябва да остане в целевата папка.',
    character: 'Знак, който не може да има в имена на файлове.',
    field: '„%“, което не е поле като %(title)s.',
    extension: 'Шаблонът трябва да завършва с .%(ext)s (и преди това да има име).',
  } satisfies Record<TemplateReason, string>,
  playlist: 'Плейлист',
  playlistNo: 'само видеото от URL адреса',
  playlistYes: 'целия плейлист',
  playlistSubfolder: 'отделна папка за всеки плейлист',
  extras: 'Допълнения',
  subtitles: 'Субтитри',
  subLangs: 'Езици на субтитрите',
  subLangsBad: 'Езици като „en“ или „de,en“.',
  embedThumbnail: 'Вграждане на миниатюра',
  embedMetadata: 'Вграждане на метаданни',
  overwrite: 'Презаписване на съществуващите файлове',
  login: 'Вход',
  cookies: 'Бисквитки от браузър',
  cookiesNone: 'без',
  cookiesHint:
    'yt-dlp чете бисквитките на този браузър, за да зареди това, за което е нужен вашият вход. Системата може да поиска достъп до ключодържателя.',
  needsFfmpeg: 'нужен е ffmpeg',
  noFfmpeg: 'ffmpeg не е намерен: „само аудио“, mp4/mkv и вграждането са изключени.',
  noJsRuntime: 'Не е намерена среда за JavaScript (deno или node) – нужна е за YouTube.',
  jsTooOld: (name: string, version: string) =>
    `${name} ${version} е твърде стар за yt-dlp – за YouTube е нужна по-нова версия.`,
  outdated: (version: string) =>
    `yt-dlp ${version} е на повече от 90 дни – сайтовете се променят, актуализирайте го с диспечера си на пакети.`,
  toolState: {
    ok: 'намерен',
    missing: 'не е намерен',
    tooOld: 'твърде стар',
    failed: 'не се стартира',
  } satisfies Record<ToolState, string>,
  tool: (name: string, version: string, state: string) =>
    version ? `${name} ${version} – ${state}` : `${name} – ${state}`,
  jsRuntime: 'Среда за JavaScript',
  rescan: 'Повторно търсене',
  copyCommand: 'Копиране на командата',
  commandCopied: (shell: string) => `Командата за ${shell} е в клипборда.`,
  commandNotForShell:
    'cmd.exe не може да приеме безопасно тази команда (замества „%…%“ дори в кавички). Изберете PowerShell в Настройки → Обвивка и копирайте отново – нищо не е копирано.',
  yourShell: 'вашата обвивка (sh, zsh, bash)',
  targetByMcp: (client: string) =>
    `„${client}“ отвори тази папка през MCP – проверете целта, преди да изтегляте.`,
  missingTitle: 'yt-dlp не е намерен',
  missingIntro:
    'Този диалог използва програмата yt-dlp, която не е част от Files and Folders. Инсталирайте я и изберете „Повторно търсене“:',
  missingFailed: (path: string) => `yt-dlp е намерен, но не се стартира: ${path}`,
  missingConfigured: 'Зададеният в настройките път за yt-dlp не води до програма.',
  installMac: 'macOS (Homebrew)',
  installWindows: 'Windows (winget)',
  installLinux: 'Linux / всяка система (pipx)',
  projectPage: 'Страница на проекта',
  missingSetting:
    'Инсталиран е другаде? Задайте пълния път в Настройки → Инструменти → „yt-dlp (Изтегляне от URL адреси)“.',
  rights: 'Вие носите отговорност за това да имате право да изтеглите съдържанието.',
  cancel: 'Отказ',
  start: 'Изтегляне',
  started: (n: number) => `Започна изтеглянето на ${urls(n)}.`,
  done: (n: number, present: number) =>
    `Изтеглянето приключи: ${files(n)}${
      present > 0
        ? ` (${present} ${form(present, { one: 'вече е наличен', other: 'вече са налични' })})`
        : ''
    }.`,
  doneWithErrors: (failed: number) =>
    `Изтеглянето приключи – неуспешно за ${urls(failed)} (вижте „Задачи“).`,
  failed: (reason: string) => `Изтеглянето е неуспешно: ${reason}`,
  cancelled:
    'Изтеглянето е прекратено – започнатите файлове остават като .part и следващия път се продължават.',
};
