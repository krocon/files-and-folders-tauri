import type { TargetBlock, BuiltinPresetId } from '../../features/urldownload/url-download-logic';
import type {
  UrlReason,
  TemplateReason,
  ToolState,
} from '../../core/urldownload/url-download.models';
import type { URL_DOWNLOAD_EN } from '../../features/urldownload/urldownload-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted, files as countFiles, form, urls, urlsGen } from './words';

/** Texts of "Download from URLs" (078). */
export const urlDownload: PartialTranslation<typeof URL_DOWNLOAD_EN> = {
  title: 'Спампаваць з URL',
  searching: 'Пошук yt-dlp, ffmpeg і асяроддзя JavaScript…',
  target: 'Прызначэнне',
  left: 'Злева',
  right: 'Справа',
  activePanel: 'актыўная панэль',
  targetEntry: (side: string, path: string) => `${side} · ${path}`,
  targetBlocked: (side: string, reason: string) => `${side} · ${reason}`,
  blocked: {
    noFolder: 'няма папкі',
    result: 'укладка вынікаў – не папка',
    archive: 'унутры архіва – немагчыма',
    server: 'на серверы – немагчыма',
  } satisfies Record<TargetBlock, string>,
  noTarget: 'Ні на адной панэлі няма лакальнай папкі.',
  urls: 'URL-адрасы (па адным у радку)',
  paste: 'Уставіць з буфера абмену',
  pasted: (n: number) =>
    n === 0
      ? 'У буферы абмену няма новых адрасоў http(s).'
      : `З буфера абмену ${form(n, { one: 'дададзены', few: 'дададзены', other: 'дададзена' })} ${counted('адрас', 'адрасы', 'адрасоў')(n)}.`,
  pasteFailed: 'Не ўдалося прачытаць буфер абмену – устаўце адрасы непасрэдна ў поле.',
  startHint: (key: string) => `Enter тут пачынае новы радок; ${key} пачынае спампоўванне.`,
  count: (n: number) => urls(n),
  invalid: (n: number) => `несапраўдных: ${n}`,
  duplicates: (n: number) => `паўтораў: ${n}`,
  tooMany: (max: number) => `больш за ${max} – астатнія прапушчаны`,
  line: (n: number, reason: string) => `радок ${n}: ${reason}`,
  moreLines: (n: number) => `і яшчэ ${n}`,
  urlReason: {
    invalid: 'не адрас',
    scheme: 'толькі http і https',
    noHost: 'няма назвы хоста',
    credentials: 'імя карыстальніка або пароль у адрасе',
    tooLong: 'занадта доўгі',
  } satisfies Record<UrlReason, string>,
  preset: 'Шаблон',
  presets: {
    best: 'Найлепшае відэа',
    video1080mp4: 'Відэа да 1080p (mp4)',
    audioMp3: 'Толькі аўдыя (mp3)',
    audioBest: 'Толькі аўдыя (арыгінал, m4a/opus)',
  } satisfies Record<BuiltinPresetId, string>,
  presetCustom: '(уласны выбар)',
  ownPreset: (label: string) => `${label} (url-download.json)`,
  ownPresetNote: 'Гэты шаблон сам задае фармат і якасць.',
  presetGone: 'Гэтага шаблона больш няма ў url-download.json.',
  presetProblems: (n: number, file: string) =>
    `У ${file} ${form(n, { one: 'адхілены', few: 'адхілены', other: 'адхілена' })} ${counted('шаблон', 'шаблоны', 'шаблонаў')(n)}:`,
  presetReason: (id: string, reason: string, option: string) =>
    `${id || '?'}: ${reason}${option ? ` (${option})` : ''}`,
  presetReasons: {
    id: 'несапраўдны ідэнтыфікатар',
    label: 'няма назвы',
    duplicate: 'ідэнтыфікатар выкарыстаны двойчы',
    tooManyArgs: 'занадта шмат аргументаў',
    notAllowed: 'параметр не дазволены',
    missingValue: 'няма значэння',
    badValue: 'значэнне не дазволена',
    unexpectedValue: 'не прымае значэння',
  } as Readonly<Record<string, string>>,
  presetFileBroken: 'Не ўдалося прачытаць url-download.json; файл адкладзены ўбок.',
  content: 'Змесціва',
  video: 'Відэа',
  audioOnly: 'толькі аўдыя',
  maxHeight: 'Не больш за',
  anyHeight: 'любая',
  height: (h: number) => `${h}p`,
  container: 'Кантэйнер',
  containerAuto: 'як ёсць',
  containerPrefer: (name: string) => `${name} (пажадана)`,
  audio: 'Аўдыя',
  audioBest: 'арыгінал',
  template: 'Назва файла',
  templateFields: 'Палі для назвы',
  templateHelp:
    'Палі: %(title)s, %(id)s, %(uploader)s, %(upload_date>%Y-%m-%d)s, %(playlist_index)02d, %(ext)s. Доўгую назву можна скараціць праз %(title).100B.',
  example: (name: string) => `напр. «${name}»`,
  templateReason: {
    empty: 'Шаблон пусты.',
    tooLong: 'Шаблон занадта доўгі.',
    separator: 'Без «/» і «\\» – файлы заўсёды трапляюць у папку прызначэння.',
    escape:
      'Без «..», «~», «$», «:» і «-» на пачатку – файл павінен заставацца ў папцы прызначэння.',
    character: 'Сімвал, недапушчальны ў назвах файлаў.',
    field: '«%», якое не з’яўляецца полем накшталт %(title)s.',
    extension: 'Шаблон павінен заканчвацца на .%(ext)s (і мець назву перад ім).',
  } satisfies Record<TemplateReason, string>,
  playlist: 'Плэй-ліст',
  playlistNo: 'толькі відэа з гэтага URL',
  playlistYes: 'увесь плэй-ліст',
  playlistSubfolder: 'асобная папка для кожнага плэй-ліста',
  extras: 'Дадаткова',
  subtitles: 'Субцітры',
  subLangs: 'Мовы субцітраў',
  subLangsBad: 'Мовы ў выглядзе «en» або «de,en».',
  embedThumbnail: 'Убудаваць мініяцюру',
  embedMetadata: 'Убудаваць метаданыя',
  overwrite: 'Перазапісваць наяўныя файлы',
  login: 'Уваход',
  cookies: 'Cookies з браўзера',
  cookiesNone: 'няма',
  cookiesHint:
    'yt-dlp чытае cookies гэтага браўзера, каб спампоўваць тое, для чаго патрэбен ваш уваход. Сістэма можа запытаць доступ да звязкі ключоў.',
  needsFfmpeg: 'патрэбен ffmpeg',
  noFfmpeg: 'ffmpeg не знойдзены: «толькі аўдыя», mp4/mkv і ўбудоўванне выключаны.',
  noJsRuntime: 'Асяроддзе JavaScript (deno або node) не знойдзена – яно патрэбна для YouTube.',
  jsTooOld: (name: string, version: string) =>
    `${name} ${version} занадта стары для yt-dlp – для YouTube патрэбна навейшая версія.`,
  outdated: (version: string) =>
    `yt-dlp ${version} старэйшы за 90 дзён – сайты змяняюцца, абнавіце яго сваім менеджарам пакетаў.`,
  toolState: {
    ok: 'знойдзены',
    missing: 'не знойдзены',
    tooOld: 'занадта стары',
    failed: 'не запускаецца',
  } satisfies Record<ToolState, string>,
  tool: (name: string, version: string, state: string) =>
    version ? `${name} ${version} – ${state}` : `${name} – ${state}`,
  jsRuntime: 'Асяроддзе JavaScript',
  rescan: 'Шукаць зноў',
  copyCommand: 'Капіяваць каманду',
  commandCopied: (shell: string) => `Каманда для ${shell} скапіявана ў буфер абмену.`,
  commandNotForShell:
    'cmd.exe не можа бяспечна прыняць гэту каманду (ён разгортвае «%…%» нават у двукоссі). Выберыце PowerShell у «Налады» → «Абалонка» і скапіюйце зноў – нічога не скапіявана.',
  yourShell: 'вашай абалонкі (sh, zsh, bash)',
  targetByMcp: (client: string) =>
    `«${client}» адкрыў гэту папку праз MCP – праверце прызначэнне, перш чым спампоўваць.`,
  missingTitle: 'yt-dlp не знойдзены',
  missingIntro:
    'Гэтае акно выкарыстоўвае праграму yt-dlp, якая не ўваходзіць у Files and Folders. Усталюйце яе і націсніце «Шукаць зноў»:',
  missingFailed: (path: string) => `yt-dlp знойдзены, але не запускаецца: ${path}`,
  missingConfigured: 'Шлях да yt-dlp, зададзены ў наладах, не вядзе да праграмы.',
  installMac: 'macOS (Homebrew)',
  installWindows: 'Windows (winget)',
  installLinux: 'Linux / любая сістэма (pipx)',
  projectPage: 'Старонка праекта',
  missingSetting:
    'Усталяваны ў іншым месцы? Задайце поўны шлях: «Налады» → «Інструменты» → «yt-dlp («Спампаваць з URL»)».',
  rights: 'Вы самі адказваеце за тое, што маеце права спампоўваць гэта змесціва.',
  cancel: 'Скасаваць',
  start: 'Спампаваць',
  started: (n: number) => `Пачата спампоўванне ${urlsGen(n)}.`,
  done: (files: number, present: number) =>
    `Спампоўванне завершана: ${countFiles(files)}${present > 0 ? ` (ужо былі: ${present})` : ''}.`,
  doneWithErrors: (failed: number) =>
    `Спампоўванне завершана – з памылкай: ${urls(failed)} (гл. «Задачы»).`,
  failed: (reason: string) => `Не ўдалося спампаваць: ${reason}`,
  cancelled:
    'Спампоўванне скасавана – пачатыя файлы застаюцца як .part, і наступным разам іх спампоўванне працягнецца.',
};
