import type { TargetBlock, BuiltinPresetId } from '../../features/urldownload/url-download-logic';
import type {
  UrlReason,
  TemplateReason,
  ToolState,
} from '../../core/urldownload/url-download.models';
import type { URL_DOWNLOAD_EN } from '../../features/urldownload/urldownload-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { files as fileCount, form } from './words';

const urls = (n: number) => `${n} ${form(n, { one: 'URL-адреса', other: 'URL-адреси' })}`;

export const urlDownload: PartialTranslation<typeof URL_DOWNLOAD_EN> = {
  title: 'Преземи од URL-адреси',
  searching: 'Се бараат yt-dlp, ffmpeg и JavaScript-околина…',
  target: 'Цел',
  left: 'Лево',
  right: 'Десно',
  activePanel: 'активен панел',
  targetEntry: (side: string, path: string) => `${side} · ${path}`,
  targetBlocked: (side: string, reason: string) => `${side} · ${reason}`,
  blocked: {
    noFolder: 'нема папка',
    result: 'картичка со резултати – не е папка',
    archive: 'во архива – не е можно',
    server: 'на сервер – не е можно',
  } satisfies Record<TargetBlock, string>,
  noTarget: 'Ниту една страна не прикажува локална папка.',
  urls: 'URL-адреси (по една во ред)',
  paste: 'Залепи од таблата со исечоци',
  pasted: (n: number) =>
    n === 0
      ? 'Во таблата со исечоци нема нова http(s)-адреса.'
      : form(n, {
          one: `Додадена е ${n} адреса од таблата со исечоци.`,
          other: `Додадени се ${n} адреси од таблата со исечоци.`,
        }),
  pasteFailed: 'Таблата со исечоци не можеше да се прочита – наместо тоа залепете во полето.',
  startHint: (key: string) => `Enter тука почнува нов ред; ${key} го започнува преземањето.`,
  count: urls,
  invalid: (n: number) => `${n} ${form(n, { one: 'неважечка', other: 'неважечки' })}`,
  duplicates: (n: number) => `${n} ${form(n, { one: 'повторена', other: 'повторени' })}`,
  tooMany: (max: number) => `повеќе од ${max} – остатокот е изоставен`,
  line: (n: number, reason: string) => `ред ${n}: ${reason}`,
  moreLines: (n: number) => `и уште ${n}`,
  urlReason: {
    invalid: 'не е адреса',
    scheme: 'само http и https',
    noHost: 'нема име на сервер',
    credentials: 'корисничко име или лозинка во адресата',
    tooLong: 'предолга',
  } satisfies Record<UrlReason, string>,
  preset: 'Образец',
  presets: {
    best: 'Најдобро видео',
    video1080mp4: 'Видео до 1080p (mp4)',
    audioMp3: 'Само аудио (mp3)',
    audioBest: 'Само аудио (оригинал, m4a/opus)',
  } satisfies Record<BuiltinPresetId, string>,
  presetCustom: '(сопствен избор)',
  ownPreset: (label: string) => `${label} (url-download.json)`,
  ownPresetNote: 'Овој образец самиот ги одредува форматот и квалитетот.',
  presetGone: 'Образецот веќе не е во url-download.json.',
  presetProblems: (n: number, file: string) =>
    form(n, {
      one: `Одбиен е ${n} образец во ${file}:`,
      other: `Одбиени се ${n} обрасци во ${file}:`,
    }),
  presetReason: (id: string, reason: string, option: string) =>
    `${id || '?'}: ${reason}${option ? ` (${option})` : ''}`,
  presetReasons: {
    id: 'неважечки ID',
    label: 'нема натпис',
    duplicate: 'ID е користен двапати',
    tooManyArgs: 'премногу аргументи',
    notAllowed: 'опцијата не е дозволена',
    missingValue: 'недостасува вредност',
    badValue: 'вредноста не е дозволена',
    unexpectedValue: 'не прима вредност',
  } as Readonly<Record<string, string>>,
  presetFileBroken: 'url-download.json не можеше да се прочита; датотеката е ставена настрана.',
  content: 'Содржина',
  video: 'Видео',
  audioOnly: 'само аудио',
  maxHeight: 'Најмногу',
  anyHeight: 'која било',
  height: (h: number) => `${h}p`,
  container: 'Контејнер',
  containerAuto: 'како што е испорачано',
  containerPrefer: (name: string) => `${name} (претпочитано)`,
  audio: 'Аудио',
  audioBest: 'оригинал',
  template: 'Име на датотека',
  templateFields: 'Полиња за името',
  templateHelp:
    'Полиња: %(title)s, %(id)s, %(uploader)s, %(upload_date>%Y-%m-%d)s, %(playlist_index)02d, %(ext)s. Скратете долг наслов со %(title).100B.',
  example: (name: string) => `на пр. „${name}“`,
  templateReason: {
    empty: 'Образецот е празен.',
    tooLong: 'Образецот е предолг.',
    separator: 'Без „/“ или „\\“ – датотеките секогаш одат во целната папка.',
    escape:
      'Без „..“, „~“, „$“, „:“ или „-“ на почетокот – датотеката мора да остане во целната папка.',
    character: 'Знак што не смее да го има во имиња на датотеки.',
    field: '„%“ што не е поле како %(title)s.',
    extension: 'Образецот мора да завршува со .%(ext)s (и да има име пред тоа).',
  } satisfies Record<TemplateReason, string>,
  playlist: 'Плејлиста',
  playlistNo: 'само видеото од URL-адресата',
  playlistYes: 'целата плејлиста',
  playlistSubfolder: 'посебна папка за секоја плејлиста',
  extras: 'Додатоци',
  subtitles: 'Титлови',
  subLangs: 'Јазици на титловите',
  subLangsBad: 'Јазици како „en“ или „de,en“.',
  embedThumbnail: 'Вгради минијатура',
  embedMetadata: 'Вгради метаподатоци',
  overwrite: 'Презапиши постојни датотеки',
  login: 'Најава',
  cookies: 'Колачиња од прелистувач',
  cookiesNone: 'нема',
  cookiesHint:
    'yt-dlp ги чита колачињата на овој прелистувач за да го вчита она за што е потребна вашата најава. Системот може да побара пристап до складиштето за лозинки.',
  needsFfmpeg: 'потребен е ffmpeg',
  noFfmpeg: 'ffmpeg не е најден: само аудио, mp4/mkv и вградувањето се исклучени.',
  noJsRuntime: 'Не е најдена JavaScript-околина (deno или node) – потребна е за YouTube.',
  jsTooOld: (name: string, version: string) =>
    `${name} ${version} е престар за yt-dlp – за YouTube е потребна понова верзија.`,
  outdated: (version: string) =>
    `yt-dlp ${version} е постар од 90 дена – страниците се менуваат, ажурирајте го со вашиот управувач со пакети.`,
  toolState: {
    ok: 'најден',
    missing: 'не е најден',
    tooOld: 'престар',
    failed: 'не се стартува',
  } satisfies Record<ToolState, string>,
  tool: (name: string, version: string, state: string) =>
    version ? `${name} ${version} – ${state}` : `${name} – ${state}`,
  jsRuntime: 'JavaScript-околина',
  rescan: 'Пребарај повторно',
  copyCommand: 'Копирај команда',
  commandCopied: (shell: string) => `Командата за ${shell} е во таблата со исечоци.`,
  commandNotForShell:
    'cmd.exe не може безбедно да ја прими оваа команда (го проширува „%…%“ дури и во наводници). Изберете PowerShell под Поставки → Школка и копирајте повторно – ништо не е копирано.',
  yourShell: 'вашата школка (sh, zsh, bash)',
  targetByMcp: (client: string) =>
    `„${client}“ ја отвори оваа папка преку MCP – проверете ја целта пред да преземате.`,
  missingTitle: 'yt-dlp не е најден',
  missingIntro:
    'Овој дијалог ја користи програмата yt-dlp, која не е дел од Files and Folders. Инсталирајте ја и изберете „Пребарај повторно“:',
  missingFailed: (path: string) => `yt-dlp е најден, но не се стартува: ${path}`,
  missingConfigured: 'Патеката поставена за yt-dlp во поставките не води до програма.',
  installMac: 'macOS (Homebrew)',
  installWindows: 'Windows (winget)',
  installLinux: 'Linux / кој било систем (pipx)',
  projectPage: 'Страница на проектот',
  missingSetting:
    'Инсталиран е на друго место? Поставете ја целосната патека под Поставки → Алатки → „yt-dlp (Преземи од URL-адреси)“.',
  rights: 'Вие сте одговорни да имате право да ја преземете содржината.',
  cancel: 'Откажи',
  start: 'Преземи',
  started: (n: number) => `Започна преземање на ${urls(n)}.`,
  done: (files: number, present: number) =>
    `Преземањето заврши: ${fileCount(files)}${
      present > 0
        ? ` (${present} веќе ${form(present, { one: 'беше тука', other: 'беа тука' })})`
        : ''
    }.`,
  doneWithErrors: (failed: number) =>
    `Преземањето заврши – не успеа за ${urls(failed)} (видете Задачи).`,
  failed: (reason: string) => `Преземањето не успеа: ${reason}`,
  cancelled:
    'Преземањето е откажано – започнатите датотеки остануваат како .part и следниот пат продолжуваат.',
};
