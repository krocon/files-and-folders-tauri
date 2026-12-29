import type { TargetBlock, BuiltinPresetId } from '../../features/urldownload/url-download-logic';
import type {
  UrlReason,
  TemplateReason,
  ToolState,
} from '../../core/urldownload/url-download.models';
import type { URL_DOWNLOAD_EN } from '../../features/urldownload/urldownload-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { files, form, templateWord } from './words';

export const urlDownload: PartialTranslation<typeof URL_DOWNLOAD_EN> = {
  title: 'Lawrlwytho o URLau',
  searching: 'Yn chwilio am yt-dlp, ffmpeg ac amgylchedd rhedeg JavaScript…',
  target: 'Targed',
  left: 'Chwith',
  right: 'De',
  activePanel: 'panel gweithredol',
  targetEntry: (side: string, path: string) => `${side} · ${path}`,
  targetBlocked: (side: string, reason: string) => `${side} · ${reason}`,
  blocked: {
    noFolder: 'dim ffolder',
    result: 'tab canlyniadau – nid ffolder',
    archive: 'y tu mewn i archif – nid yw’n bosibl',
    server: 'ar weinydd – nid yw’n bosibl',
  } satisfies Record<TargetBlock, string>,
  noTarget: 'Nid yw’r naill ochr na’r llall yn dangos ffolder leol.',
  urls: 'URLau (un i bob llinell)',
  paste: 'Gludo o’r clipfwrdd',
  pasted: (n: number) =>
    n === 0
      ? 'Nid oes cyfeiriad http(s) newydd yn y clipfwrdd.'
      : `Ychwanegwyd ${n} ${form(n, { two: 'gyfeiriad', few: 'chyfeiriad', many: 'chyfeiriad', other: 'cyfeiriad' })} o’r clipfwrdd.`,
  pasteFailed: 'Methwyd darllen y clipfwrdd – gludwch i’r maes yn lle hynny.',
  startHint: (key: string) =>
    `Mae Enter yn dechrau llinell newydd yma; mae ${key} yn cychwyn y lawrlwytho.`,
  count: (n: number) => `${n} URL`,
  invalid: (n: number) => `${n} annilys`,
  duplicates: (n: number) => `${n} wedi’${n === 1 ? 'i' : 'u'} hailadrodd`,
  tooMany: (max: number) => `mwy na ${max} – hepgorir y gweddill`,
  line: (n: number, reason: string) => `llinell ${n}: ${reason}`,
  moreLines: (n: number) => `a ${n} arall`,
  urlReason: {
    invalid: 'nid cyfeiriad',
    scheme: 'http a https yn unig',
    noHost: 'dim enw gwesteiwr',
    credentials: 'enw defnyddiwr neu gyfrinair yn y cyfeiriad',
    tooLong: 'rhy hir',
  } satisfies Record<UrlReason, string>,
  preset: 'Templed',
  presets: {
    best: 'Fideo gorau',
    video1080mp4: 'Fideo hyd at 1080p (mp4)',
    audioMp3: 'Sain yn unig (mp3)',
    audioBest: 'Sain yn unig (gwreiddiol, m4a/opus)',
  } satisfies Record<BuiltinPresetId, string>,
  presetCustom: '(eich dewis eich hun)',
  ownPreset: (label: string) => `${label} (url-download.json)`,
  ownPresetNote: 'Mae’r templed hwn yn gosod y fformat a’r ansawdd ei hun.',
  presetGone: 'Nid yw’r templed yn url-download.json mwyach.',
  presetProblems: (n: number, file: string) => `Gwrthodwyd ${n} ${templateWord(n)} yn ${file}:`,
  presetReason: (id: string, reason: string, option: string) =>
    `${id || '?'}: ${reason}${option ? ` (${option})` : ''}`,
  presetReasons: {
    id: 'id annilys',
    label: 'dim label',
    duplicate: 'defnyddiwyd yr id ddwywaith',
    tooManyArgs: 'gormod o argumentau',
    notAllowed: 'ni chaniateir yr opsiwn',
    missingValue: 'gwerth ar goll',
    badValue: 'ni chaniateir y gwerth',
    unexpectedValue: 'nid yw’n derbyn gwerth',
  } as Readonly<Record<string, string>>,
  presetFileBroken: 'Methwyd darllen url-download.json; fe’i rhoddwyd o’r neilltu.',
  content: 'Cynnwys',
  video: 'Fideo',
  audioOnly: 'sain yn unig',
  maxHeight: 'Ar y mwyaf',
  anyHeight: 'unrhyw un',
  height: (h: number) => `${h}p`,
  container: 'Cynhwysydd',
  containerAuto: 'fel y’i darperir',
  containerPrefer: (name: string) => `${name} (dewis cyntaf)`,
  audio: 'Sain',
  audioBest: 'gwreiddiol',
  template: 'Enw’r ffeil',
  templateFields: 'Meysydd ar gyfer yr enw',
  templateHelp:
    'Meysydd: %(title)s, %(id)s, %(uploader)s, %(upload_date>%Y-%m-%d)s, %(playlist_index)02d, %(ext)s. Torrwch deitl hir â %(title).100B.',
  example: (name: string) => `e.e. “${name}”`,
  templateReason: {
    empty: 'Mae’r templed yn wag.',
    tooLong: 'Mae’r templed yn rhy hir.',
    separator: 'Dim “/” na “\\” – mae ffeiliau bob amser yn mynd i’r ffolder darged.',
    escape:
      'Dim “..”, “~”, “$”, “:” na “-” ar y dechrau – rhaid i’r ffeil aros yn y ffolder darged.',
    character: 'Nod na all enwau ffeiliau ei gynnwys.',
    field: '“%” nad yw’n faes megis %(title)s.',
    extension: 'Rhaid i’r templed orffen â .%(ext)s (a chael enw o’i flaen).',
  } satisfies Record<TemplateReason, string>,
  playlist: 'Rhestr chwarae',
  playlistNo: 'dim ond fideo’r URL',
  playlistYes: 'y rhestr chwarae gyfan',
  playlistSubfolder: 'ffolder i bob rhestr chwarae',
  extras: 'Ychwanegol',
  subtitles: 'Is-deitlau',
  subLangs: 'Ieithoedd is-deitlau',
  subLangsBad: 'Ieithoedd megis “en” neu “de,en”.',
  embedThumbnail: 'Mewnblannu mân-lun',
  embedMetadata: 'Mewnblannu metadata',
  overwrite: 'Trosysgrifo ffeiliau sy’n bodoli',
  login: 'Mewngofnodi',
  cookies: 'Cwcis o’r porwr',
  cookiesNone: 'dim',
  cookiesHint:
    'Mae yt-dlp yn darllen cwcis y porwr hwn i lwytho’r hyn y mae angen i chi fewngofnodi ar ei gyfer. Gall y system ofyn am fynediad i’r cylch allweddi.',
  needsFfmpeg: 'mae angen ffmpeg',
  noFfmpeg: 'Ni chanfuwyd ffmpeg: mae sain yn unig, mp4/mkv a mewnblannu wedi’u diffodd.',
  noJsRuntime:
    'Ni chanfuwyd amgylchedd rhedeg JavaScript (deno neu node) – mae angen un ar YouTube.',
  jsTooOld: (name: string, version: string) =>
    `Mae ${name} ${version} yn rhy hen i yt-dlp – mae angen un mwy newydd ar YouTube.`,
  outdated: (version: string) =>
    `Mae yt-dlp ${version} yn fwy na 90 diwrnod oed – mae gwefannau’n newid, felly diweddarwch ef â’ch rheolwr pecynnau.`,
  toolState: {
    ok: 'wedi’i ganfod',
    missing: 'heb ei ganfod',
    tooOld: 'rhy hen',
    failed: 'ddim yn cychwyn',
  } satisfies Record<ToolState, string>,
  tool: (name: string, version: string, state: string) =>
    version ? `${name} ${version} – ${state}` : `${name} – ${state}`,
  jsRuntime: 'Amgylchedd rhedeg JavaScript',
  rescan: 'Chwilio eto',
  copyCommand: 'Copïo’r gorchymyn',
  commandCopied: (shell: string) => `Mae’r gorchymyn ar gyfer ${shell} yn y clipfwrdd.`,
  commandNotForShell:
    'Ni all cmd.exe gymryd y gorchymyn hwn yn ddiogel (mae’n ehangu “%…%” hyd yn oed y tu mewn i ddyfynodau). Dewiswch PowerShell o dan Gosodiadau → Cragen a chopïwch eto – ni chopïwyd dim.',
  yourShell: 'eich cragen (sh, zsh, bash)',
  targetByMcp: (client: string) =>
    `Agorodd “${client}” y ffolder hon dros MCP – gwiriwch y targed cyn lawrlwytho.`,
  missingTitle: 'Ni chanfuwyd yt-dlp',
  missingIntro:
    'Mae’r deialog hwn yn defnyddio’r rhaglen yt-dlp, nad yw’n rhan o Files and Folders. Gosodwch hi a dewiswch “Chwilio eto”:',
  missingFailed: (path: string) => `Canfuwyd yt-dlp ond nid yw’n cychwyn: ${path}`,
  missingConfigured:
    'Nid yw’r llwybr a osodwyd ar gyfer yt-dlp yn y gosodiadau’n arwain at raglen.',
  installMac: 'macOS (Homebrew)',
  installWindows: 'Windows (winget)',
  installLinux: 'Linux / unrhyw system (pipx)',
  projectPage: 'Tudalen y prosiect',
  missingSetting:
    'Wedi’i gosod yn rhywle arall? Gosodwch y llwybr llawn o dan Gosodiadau → Offer → “yt-dlp (Lawrlwytho o URLau)”.',
  rights: 'Chi sy’n gyfrifol am sicrhau bod gennych yr hawl i lawrlwytho’r cynnwys.',
  cancel: 'Canslo',
  start: 'Lawrlwytho',
  started: (n: number) => `Dechreuwyd lawrlwytho ${n} URL.`,
  done: (f: number, present: number) =>
    `Gorffennwyd lawrlwytho: ${files(f)}${present > 0 ? ` (${present} yno eisoes)` : ''}.`,
  doneWithErrors: (failed: number) =>
    `Gorffennwyd lawrlwytho – methodd ${failed} URL (gweler Tasgau).`,
  failed: (reason: string) => `Methodd y lawrlwytho: ${reason}`,
  cancelled:
    'Canslwyd y lawrlwytho – mae ffeiliau a ddechreuwyd yn aros fel .part a byddant yn parhau y tro nesaf.',
};
