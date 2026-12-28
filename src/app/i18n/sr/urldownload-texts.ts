import type { TargetBlock, BuiltinPresetId } from '../../features/urldownload/url-download-logic';
import type {
  UrlReason,
  TemplateReason,
  ToolState,
} from '../../core/urldownload/url-download.models';
import type { URL_DOWNLOAD_EN } from '../../features/urldownload/urldownload-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { files, form } from './words';

const urls = (n: number) =>
  `${n} ${form(n, { one: 'URL адреса', few: 'URL адресе', other: 'URL адреса' })}`;

export const urlDownload: PartialTranslation<typeof URL_DOWNLOAD_EN> = {
  title: 'Преузимање са URL адреса',
  searching: 'Тражење програма yt-dlp и ffmpeg и JavaScript окружења…',
  target: 'Одредиште',
  left: 'Лево',
  right: 'Десно',
  activePanel: 'активни панел',
  targetEntry: (side: string, path: string) => `${side} · ${path}`,
  targetBlocked: (side: string, reason: string) => `${side} · ${reason}`,
  blocked: {
    noFolder: 'нема фасцикле',
    result: 'картица са резултатима – није фасцикла',
    archive: 'унутар архиве – није могуће',
    server: 'на серверу – није могуће',
  } satisfies Record<TargetBlock, string>,
  noTarget: 'Ниједна страна не приказује локалну фасциклу.',
  urls: 'URL адресе (једна по реду)',
  paste: 'Налепи из оставе',
  pasted: (n: number) =>
    n === 0
      ? 'У остави нема нових http(s) адреса.'
      : form(n, {
          one: `Из оставе је додата ${n} адреса.`,
          few: `Из оставе су додате ${n} адресе.`,
          other: `Из оставе је додато ${n} адреса.`,
        }),
  pasteFailed: 'Оставу није било могуће прочитати – уместо тога налепите у поље.',
  startHint: (key: string) => `Enter овде почиње нови ред; ${key} покреће преузимање.`,
  count: (n: number) => urls(n),
  invalid: (n: number) => `неисправно: ${n}`,
  duplicates: (n: number) => `поновљено: ${n}`,
  tooMany: (max: number) => `више од ${max} – остатак је изостављен`,
  line: (n: number, reason: string) => `ред ${n}: ${reason}`,
  moreLines: (n: number) => `и још ${n}`,
  urlReason: {
    invalid: 'није адреса',
    scheme: 'само http и https',
    noHost: 'нема имена сервера',
    credentials: 'корисничко име или лозинка у адреси',
    tooLong: 'предугачко',
  } satisfies Record<UrlReason, string>,
  preset: 'Претподешавање',
  presets: {
    best: 'Најбољи видео',
    video1080mp4: 'Видео до 1080p (mp4)',
    audioMp3: 'Само звук (mp3)',
    audioBest: 'Само звук (изворно, m4a/opus)',
  } satisfies Record<BuiltinPresetId, string>,
  presetCustom: '(сопствени избор)',
  ownPreset: (label: string) => `${label} (url-download.json)`,
  ownPresetNote: 'Ово претподешавање већ одређује формат и квалитет.',
  presetGone: 'Претподешавање више није у датотеци url-download.json.',
  presetProblems: (n: number, file: string) =>
    `${form(n, {
      one: `Одбијено је ${n} претподешавање`,
      few: `Одбијена су ${n} претподешавања`,
      other: `Одбијено је ${n} претподешавања`,
    })} из датотеке ${file}:`,
  presetReason: (id: string, reason: string, option: string) =>
    `${id || '?'}: ${reason}${option ? ` (${option})` : ''}`,
  presetReasons: {
    id: 'неисправан ИД',
    label: 'нема назива',
    duplicate: 'ИД је употребљен два пута',
    tooManyArgs: 'превише аргумената',
    notAllowed: 'опција није дозвољена',
    missingValue: 'недостаје вредност',
    badValue: 'вредност није дозвољена',
    unexpectedValue: 'не прима вредност',
  } as Readonly<Record<string, string>>,
  presetFileBroken: 'Датотеку url-download.json није било могуће прочитати; склоњена је у страну.',
  content: 'Садржај',
  video: 'Видео',
  audioOnly: 'само звук',
  maxHeight: 'Највише',
  anyHeight: 'било која',
  height: (h: number) => `${h}p`,
  container: 'Контејнер',
  containerAuto: 'како је испоручено',
  containerPrefer: (name: string) => `${name} (пожељно)`,
  audio: 'Звук',
  audioBest: 'изворно',
  template: 'Име датотеке',
  templateFields: 'Поља за име',
  templateHelp:
    'Поља: %(title)s, %(id)s, %(uploader)s, %(upload_date>%Y-%m-%d)s, %(playlist_index)02d, %(ext)s. Дугачак наслов скратите помоћу %(title).100B.',
  example: (name: string) => `нпр. „${name}“`,
  templateReason: {
    empty: 'Шаблон је празан.',
    tooLong: 'Шаблон је предугачак.',
    separator: 'Без „/“ или „\\“ – датотеке увек иду у одредишну фасциклу.',
    escape:
      'Без „..“, „~“, „$“, „:“ или „-“ на почетку – датотека мора да остане у одредишној фасцикли.',
    character: 'Знак који имена датотека не могу да садрже.',
    field: '„%“ који није поље као што је %(title)s.',
    extension: 'Шаблон мора да се завршава са .%(ext)s (и да пре тога садржи име).',
  } satisfies Record<TemplateReason, string>,
  playlist: 'Листа за репродукцију',
  playlistNo: 'само видео са URL адресе',
  playlistYes: 'цела листа за репродукцију',
  playlistSubfolder: 'посебна фасцикла за сваку листу',
  extras: 'Додаци',
  subtitles: 'Титлови',
  subLangs: 'Језици титлова',
  subLangsBad: 'Језици у облику „en“ или „de,en“.',
  embedThumbnail: 'Угради сличицу',
  embedMetadata: 'Угради метаподатке',
  overwrite: 'Замени постојеће датотеке',
  login: 'Пријава',
  cookies: 'Колачићи из прегледача',
  cookiesNone: 'ниједан',
  cookiesHint:
    'yt-dlp чита колачиће овог прегледача да би учитао оно за шта је потребна ваша пријава. Систем може да затражи приступ привеску кључева.',
  needsFfmpeg: 'потребан је ffmpeg',
  noFfmpeg: 'ffmpeg није пронађен: само звук, mp4/mkv и уграђивање су искључени.',
  noJsRuntime: 'Није пронађено JavaScript окружење (deno или node) – YouTube га захтева.',
  jsTooOld: (name: string, version: string) =>
    `${name} ${version} је престар за yt-dlp – YouTube захтева новији.`,
  outdated: (version: string) =>
    `yt-dlp ${version} је старији од 90 дана – сајтови се мењају, ажурирајте га својим менаџером пакета.`,
  toolState: {
    ok: 'пронађено',
    missing: 'није пронађено',
    tooOld: 'престаро',
    failed: 'не покреће се',
  } satisfies Record<ToolState, string>,
  tool: (name: string, version: string, state: string) =>
    version ? `${name} ${version} – ${state}` : `${name} – ${state}`,
  jsRuntime: 'JavaScript окружење',
  rescan: 'Тражи поново',
  copyCommand: 'Копирај команду',
  commandCopied: (sh: string) => `Команда за ${sh} је у остави.`,
  commandNotForShell:
    'cmd.exe не може безбедно да прими ову команду (развија „%…%“ чак и под наводницима). Изаберите PowerShell под Подешавања → Љуска и копирајте поново – ништа није копирано.',
  yourShell: 'вашу љуску (sh, zsh, bash)',
  targetByMcp: (client: string) =>
    `„${client}“ је отворио ову фасциклу преко протокола MCP – проверите одредиште пре преузимања.`,
  missingTitle: 'yt-dlp није пронађен',
  missingIntro:
    'Овај дијалог користи програм yt-dlp, који није део програма Files and Folders. Инсталирајте га и изаберите „Тражи поново“:',
  missingFailed: (path: string) => `yt-dlp је пронађен, али се не покреће: ${path}`,
  missingConfigured: 'Путања задата за yt-dlp у подешавањима не води до програма.',
  installMac: 'macOS (Homebrew)',
  installWindows: 'Windows (winget)',
  installLinux: 'Linux / било који систем (pipx)',
  projectPage: 'Страница пројекта',
  missingSetting:
    'Инсталиран је негде другде? Задајте пуну путању под Подешавања → Алатке → „yt-dlp (преузимање са URL адреса)“.',
  rights: 'Ви сте одговорни за то да имате право да преузмете садржај.',
  cancel: 'Откажи',
  start: 'Преузми',
  started: (n: number) => `Преузимање је почело: ${urls(n)}.`,
  done: (f: number, present: number) =>
    `Преузимање је завршено: ${files(f)}${present > 0 ? ` (већ постоји: ${present})` : ''}.`,
  doneWithErrors: (failed: number) =>
    `Преузимање је завршено – није успело: ${urls(failed)} (погледајте „Задаци“).`,
  failed: (reason: string) => `Преузимање није успело: ${reason}`,
  cancelled:
    'Преузимање је отказано – започете датотеке остају као .part и следећи пут се настављају.',
};
