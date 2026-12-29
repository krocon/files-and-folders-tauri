import type { TargetBlock, BuiltinPresetId } from '../../features/urldownload/url-download-logic';
import type {
  UrlReason,
  TemplateReason,
  ToolState,
} from '../../core/urldownload/url-download.models';
import type { URL_DOWNLOAD_EN } from '../../features/urldownload/urldownload-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted, files as filesOf, urls } from './words';

const addresses = counted('indirizz', 'indirizzi');
const presetsOf = counted('preset', 'presets');

export const urlDownload: PartialTranslation<typeof URL_DOWNLOAD_EN> = {
  title: 'Niżżel minn URLs',
  searching: 'Qed ifittex yt-dlp, ffmpeg u runtime ta’ JavaScript…',
  target: 'Destinazzjoni',
  left: 'Xellug',
  right: 'Lemin',
  activePanel: 'pannell attiv',
  targetEntry: (side: string, path: string) => `${side} · ${path}`,
  targetBlocked: (side: string, reason: string) => `${side} · ${reason}`,
  blocked: {
    noFolder: 'l-ebda folder',
    result: 'tab tar-riżultati – mhux folder',
    archive: 'ġewwa arkivju – mhux possibbli',
    server: 'fuq server – mhux possibbli',
  } satisfies Record<TargetBlock, string>,
  noTarget: 'L-ebda waħda miż-żewġ naħat ma turi folder lokali.',
  urls: 'URLs (waħda f’kull linja)',
  paste: 'Waħħal mill-clipboard',
  pasted: (n: number) =>
    n === 0
      ? 'Il-clipboard ma fih l-ebda indirizz http(s) ġdid.'
      : n === 1
        ? 'Żdied 1 indirizz mill-clipboard.'
        : `Żdiedu ${addresses(n)} mill-clipboard.`,
  pasteFailed: 'Il-clipboard ma setax jinqara – minflok, waħħal direttament fil-kamp.',
  startHint: (key: string) => `Enter jibda linja ġdida hawn; ${key} jibda t-tniżżil.`,
  count: (n: number) => urls(n),
  invalid: (n: number) => `${n} mhux validi`,
  duplicates: (n: number) => (n === 1 ? '1 ripetuta' : `${n} ripetuti`),
  tooMany: (max: number) => `aktar minn ${max} – il-bqija titħalla barra`,
  line: (n: number, reason: string) => `linja ${n}: ${reason}`,
  moreLines: (n: number) => `u ${n} oħra`,
  urlReason: {
    invalid: 'mhux indirizz',
    scheme: 'http u https biss',
    noHost: 'mingħajr isem tal-host',
    credentials: 'isem tal-utent jew password fl-indirizz',
    tooLong: 'twil wisq',
  } satisfies Record<UrlReason, string>,
  preset: 'Preset',
  presets: {
    best: 'L-aħjar vidjow',
    video1080mp4: 'Vidjow sa 1080p (mp4)',
    audioMp3: 'Awdjo biss (mp3)',
    audioBest: 'Awdjo biss (oriġinali, m4a/opus)',
  } satisfies Record<BuiltinPresetId, string>,
  presetCustom: '(għażla tiegħek)',
  ownPreset: (label: string) => `${label} (url-download.json)`,
  ownPresetNote: 'Dan il-preset jiddeċiedi l-format u l-kwalità hu stess.',
  presetGone: 'Il-preset m’għadux f’url-download.json.',
  presetProblems: (n: number, file: string) =>
    n === 1 ? `1 preset f’${file} ġie rrifjutat:` : `${presetsOf(n)} f’${file} ġew irrifjutati:`,
  presetReason: (id: string, reason: string, option: string) =>
    `${id || '?'}: ${reason}${option ? ` (${option})` : ''}`,
  presetReasons: {
    id: 'id mhux valida',
    label: 'mingħajr tikketta',
    duplicate: 'id użata darbtejn',
    tooManyArgs: 'wisq argumenti',
    notAllowed: 'għażla mhux permessa',
    missingValue: 'valur nieqes',
    badValue: 'valur mhux permess',
    unexpectedValue: 'ma tieħux valur',
  } as Readonly<Record<string, string>>,
  presetFileBroken: 'url-download.json ma setax jinqara; tpoġġa fil-ġenb.',
  content: 'Kontenut',
  video: 'Vidjow',
  audioOnly: 'awdjo biss',
  maxHeight: 'L-iktar',
  anyHeight: 'kwalunkwe',
  height: (h: number) => `${h}p`,
  container: 'Kontejner',
  containerAuto: 'kif jasal',
  containerPrefer: (name: string) => `${name} (ippreferut)`,
  audio: 'Awdjo',
  audioBest: 'oriġinali',
  template: 'Isem tal-fajl',
  templateFields: 'Kampijiet għall-isem',
  templateHelp:
    'Kampijiet: %(title)s, %(id)s, %(uploader)s, %(upload_date>%Y-%m-%d)s, %(playlist_index)02d, %(ext)s. Qassar titlu twil b’%(title).100B.',
  example: (name: string) => `eż. “${name}”`,
  templateReason: {
    empty: 'It-template huwa vojt.',
    tooLong: 'It-template huwa twil wisq.',
    separator: 'L-ebda “/” jew “\\” – il-fajls dejjem imorru fil-folder tad-destinazzjoni.',
    escape:
      'L-ebda “..”, “~”, “$”, “:” jew “-” fil-bidu – il-fajl irid jibqa’ fil-folder tad-destinazzjoni.',
    character: 'Karattru li ma jistax ikun f’isem ta’ fajl.',
    field: '“%” li mhuwiex kamp bħal %(title)s.',
    extension: 'It-template irid jispiċċa b’.%(ext)s (u jkollu isem qablu).',
  } satisfies Record<TemplateReason, string>,
  playlist: 'Playlist',
  playlistNo: 'il-vidjow tal-URL biss',
  playlistYes: 'il-playlist kollha',
  playlistSubfolder: 'folder għal kull playlist',
  extras: 'Żidiet',
  subtitles: 'Sottotitoli',
  subLangs: 'Lingwi tas-sottotitoli',
  subLangsBad: 'Lingwi bħal “en” jew “de,en”.',
  embedThumbnail: 'Inkorpora l-minjatura',
  embedMetadata: 'Inkorpora l-metadata',
  overwrite: 'Ikteb fuq il-fajls eżistenti',
  login: 'Dħul',
  cookies: 'Cookies mill-brawżer',
  cookiesNone: 'xejn',
  cookiesHint:
    'yt-dlp jaqra l-cookies ta’ dan il-brawżer biex iniżżel dak li jeħtieġ id-dħul tiegħek. Is-sistema tista’ titlob aċċess għall-keychain.',
  needsFfmpeg: 'jeħtieġ ffmpeg',
  noFfmpeg: 'ffmpeg ma nstabx: awdjo biss, mp4/mkv u l-inkorporazzjoni huma mitfija.',
  noJsRuntime: 'Ma nstab l-ebda runtime ta’ JavaScript (deno jew node) – YouTube jeħtieġ wieħed.',
  jsTooOld: (name: string, version: string) =>
    `${name} ${version} huwa qadim wisq għal yt-dlp – YouTube jeħtieġ wieħed aktar ġdid.`,
  outdated: (version: string) =>
    `yt-dlp ${version} għandu aktar minn 90 jum – is-siti jinbidlu, aġġornah bil-package manager tiegħek.`,
  toolState: {
    ok: 'instab',
    missing: 'ma nstabx',
    tooOld: 'qadim wisq',
    failed: 'ma jibdiex',
  } satisfies Record<ToolState, string>,
  tool: (name: string, version: string, state: string) =>
    version ? `${name} ${version} – ${state}` : `${name} – ${state}`,
  jsRuntime: 'Runtime ta’ JavaScript',
  rescan: 'Erġa’ fittex',
  copyCommand: 'Ikkopja l-kmand',
  commandCopied: (shell: string) => `Il-kmand għal ${shell} jinsab fil-clipboard.`,
  commandNotForShell:
    'cmd.exe ma jistax jieħu dan il-kmand b’mod sikur (jespandi “%…%” anke ġewwa l-virgoletti). Agħżel PowerShell taħt Settings → Shell u erġa’ kkopja – ma ġie kkopjat xejn.',
  yourShell: 'ix-shell tiegħek (sh, zsh, bash)',
  targetByMcp: (client: string) =>
    `“${client}” fetaħ dan il-folder permezz ta’ MCP – iċċekkja d-destinazzjoni qabel ma tniżżel.`,
  missingTitle: 'yt-dlp ma nstabx',
  missingIntro:
    'Dan id-djalogu juża l-programm yt-dlp, li mhuwiex parti minn Files and Folders. Installah u agħżel “Erġa’ fittex”:',
  missingFailed: (path: string) => `yt-dlp instab iżda ma jibdiex: ${path}`,
  missingConfigured: 'Il-mogħdija ssettjata għal yt-dlp fis-settings ma twassalx għal programm.',
  installMac: 'macOS (Homebrew)',
  installWindows: 'Windows (winget)',
  installLinux: 'Linux / kull sistema (pipx)',
  projectPage: 'Paġna tal-proġett',
  missingSetting:
    'Installat x’imkien ieħor? Issettja l-mogħdija sħiħa taħt Settings → Għodod → “yt-dlp (Niżżel minn URLs)”.',
  rights: 'Inti responsabbli li jkollok id-dritt tniżżel il-kontenut.',
  cancel: 'Ikkanċella',
  start: 'Niżżel',
  started: (n: number) => `Beda t-tniżżil ta’ ${urls(n)}.`,
  done: (files: number, present: number) =>
    `It-tniżżil lest: ${filesOf(files)}${present > 0 ? ` (${present} kienu diġà hemm)` : ''}.`,
  doneWithErrors: (failed: number) =>
    failed === 1
      ? 'It-tniżżil lest – 1 URL falliet (ara Kompiti).'
      : `It-tniżżil lest – ${urls(failed)} fallew (ara Kompiti).`,
  failed: (reason: string) => `It-tniżżil falla: ${reason}`,
  cancelled:
    'It-tniżżil ġie kkanċellat – il-fajls li nbdew jibqgħu bħala .part u jitkomplew id-darba li jmiss.',
};
