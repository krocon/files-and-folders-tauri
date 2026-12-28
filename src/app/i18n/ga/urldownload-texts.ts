import type { TargetBlock, BuiltinPresetId } from '../../features/urldownload/url-download-logic';
import type {
  UrlReason,
  TemplateReason,
  ToolState,
} from '../../core/urldownload/url-download.models';
import type { URL_DOWNLOAD_EN } from '../../features/urldownload/urldownload-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { files as countFiles, noun, templates, urls } from './words';

const addresses = noun('seoladh', 'sheoladh', 'seoladh', 'seoladh');

export const urlDownload: PartialTranslation<typeof URL_DOWNLOAD_EN> = {
  title: 'Íoslódáil ó URLanna',
  searching: 'yt-dlp, ffmpeg agus am rite JavaScript á lorg…',
  target: 'Sprioc',
  left: 'Clé',
  right: 'Deas',
  activePanel: 'painéal gníomhach',
  targetEntry: (side: string, path: string) => `${side} · ${path}`,
  targetBlocked: (side: string, reason: string) => `${side} · ${reason}`,
  blocked: {
    noFolder: 'gan fillteán',
    result: 'cluaisín torthaí – ní fillteán é',
    archive: 'taobh istigh de chartlann – ní féidir',
    server: 'ar fhreastalaí – ní féidir',
  } satisfies Record<TargetBlock, string>,
  noTarget: 'Níl fillteán logánta ar taispeáint ar cheachtar taobh.',
  urls: 'URLanna (ceann amháin in aghaidh na líne)',
  paste: 'Greamaigh ón ngearrthaisce',
  pasted: (n: number) =>
    n === 0
      ? 'Níl aon seoladh http(s) nua sa ghearrthaisce.'
      : `Cuireadh ${addresses(n)} leis ón ngearrthaisce.`,
  pasteFailed:
    'Níorbh fhéidir an ghearrthaisce a léamh – greamaigh isteach sa réimse ina ionad sin.',
  startHint: (key: string) => `Tosaíonn Enter líne nua anseo; tosaíonn ${key} an íoslódáil.`,
  count: (n: number) => urls(n),
  invalid: (n: number) => `${n} neamhbhailí`,
  duplicates: (n: number) => `${n} ann faoi dhó`,
  tooMany: (max: number) => `níos mó ná ${max} – fágtar an chuid eile ar lár`,
  line: (n: number, reason: string) => `líne ${n}: ${reason}`,
  moreLines: (n: number) => `agus ${n} eile`,
  urlReason: {
    invalid: 'ní seoladh é',
    scheme: 'http agus https amháin',
    noHost: 'gan ainm óstaigh',
    credentials: 'ainm úsáideora nó pasfhocal sa seoladh',
    tooLong: 'rófhada',
  } satisfies Record<UrlReason, string>,
  preset: 'Teimpléad',
  presets: {
    best: 'An físeán is fearr',
    video1080mp4: 'Físeán suas go 1080p (mp4)',
    audioMp3: 'Fuaim amháin (mp3)',
    audioBest: 'Fuaim amháin (bunleagan, m4a/opus)',
  } satisfies Record<BuiltinPresetId, string>,
  presetCustom: '(do rogha féin)',
  ownPreset: (label: string) => `${label} (url-download.json)`,
  ownPresetNote: 'Socraíonn an teimpléad seo formáid agus caighdeán é féin.',
  presetGone: 'Níl an teimpléad sa chomhad url-download.json a thuilleadh.',
  presetProblems: (n: number, file: string) => `Diúltaíodh do ${templates(n)} sa chomhad ${file}:`,
  presetReason: (id: string, reason: string, option: string) =>
    `${id || '?'}: ${reason}${option ? ` (${option})` : ''}`,
  presetReasons: {
    id: 'ID neamhbhailí',
    label: 'gan lipéad',
    duplicate: 'ID in úsáid faoi dhó',
    tooManyArgs: 'an iomarca argóintí',
    notAllowed: 'rogha nach gceadaítear',
    missingValue: 'luach ar iarraidh',
    badValue: 'luach nach gceadaítear',
    unexpectedValue: 'ní ghlacann sé le luach',
  } as Readonly<Record<string, string>>,
  presetFileBroken: 'Níorbh fhéidir url-download.json a léamh; cuireadh i leataobh é.',
  content: 'Ábhar',
  video: 'Físeán',
  audioOnly: 'fuaim amháin',
  maxHeight: 'Ar a mhéad',
  anyHeight: 'gan teorainn',
  height: (h: number) => `${h}p`,
  container: 'Gabhdán',
  containerAuto: 'mar a sheachadtar é',
  containerPrefer: (name: string) => `${name} (más féidir)`,
  audio: 'Fuaim',
  audioBest: 'bunleagan',
  template: 'Ainm an chomhaid',
  templateFields: 'Réimsí don ainm',
  templateHelp:
    'Réimsí: %(title)s, %(id)s, %(uploader)s, %(upload_date>%Y-%m-%d)s, %(playlist_index)02d, %(ext)s. Gearr teideal fada le %(title).100B.',
  example: (name: string) => `m.sh. “${name}”`,
  templateReason: {
    empty: 'Tá teimpléad an ainm folamh.',
    tooLong: 'Tá teimpléad an ainm rófhada.',
    separator: 'Ní cheadaítear “/” ná “\\” – téann comhaid isteach sa sprioc-fhillteán i gcónaí.',
    escape:
      'Ní cheadaítear “..”, “~”, “$”, “:” ná “-” ag an tús – caithfidh an comhad fanacht sa sprioc-fhillteán.',
    character: 'Carachtar nach féidir a bheith in ainm comhaid.',
    field: '“%” nach réimse é ar nós %(title)s.',
    extension: 'Caithfidh teimpléad an ainm críochnú le .%(ext)s (agus ainm a bheith roimhe).',
  } satisfies Record<TemplateReason, string>,
  playlist: 'Seinmliosta',
  playlistNo: 'físeán an URL amháin',
  playlistYes: 'an seinmliosta iomlán',
  playlistSubfolder: 'fillteán in aghaidh an tseinmliosta',
  extras: 'Breiseanna',
  subtitles: 'Fotheidil',
  subLangs: 'Teangacha na bhfotheideal',
  subLangsBad: 'Teangacha ar nós “en” nó “de,en”.',
  embedThumbnail: 'Leabaigh mionsamhail',
  embedMetadata: 'Leabaigh meiteashonraí',
  overwrite: 'Forscríobh comhaid atá ann cheana',
  login: 'Logáil isteach',
  cookies: 'Fianáin ón mbrabhsálaí',
  cookiesNone: 'gan fianáin',
  cookiesHint:
    'Léann yt-dlp fianáin an bhrabhsálaí seo chun ábhar a lódáil a bhfuil do logáil isteach de dhíth air. Seans go n-iarrfaidh an córas rochtain ar an bhfáinne eochracha.',
  needsFfmpeg: 'ffmpeg de dhíth',
  noFfmpeg: 'Níor aimsíodh ffmpeg: tá fuaim amháin, mp4/mkv agus leabú casta as.',
  noJsRuntime: 'Níor aimsíodh am rite JavaScript (deno nó node) – tá ceann de dhíth ar YouTube.',
  jsTooOld: (name: string, version: string) =>
    `Tá ${name} ${version} róshean do yt-dlp – tá ceann níos nuaí de dhíth ar YouTube.`,
  outdated: (version: string) =>
    `Tá yt-dlp ${version} níos mó ná 90 lá d’aois – athraíonn suíomhanna, nuashonraigh é le do bhainisteoir pacáistí.`,
  toolState: {
    ok: 'aimsithe',
    missing: 'gan aimsiú',
    tooOld: 'róshean',
    failed: 'ní thosaíonn sé',
  } satisfies Record<ToolState, string>,
  tool: (name: string, version: string, state: string) =>
    version ? `${name} ${version} – ${state}` : `${name} – ${state}`,
  jsRuntime: 'Am rite JavaScript',
  rescan: 'Cuardaigh arís',
  copyCommand: 'Cóipeáil an t-ordú',
  commandCopied: (shell: string) => `Tá an t-ordú do ${shell} sa ghearrthaisce.`,
  commandNotForShell:
    'Ní féidir le cmd.exe glacadh leis an ordú seo go sábháilte (leathnaíonn sé “%…%” fiú idir comharthaí athfhriotail). Roghnaigh PowerShell faoi Socruithe → Blaosc agus cóipeáil arís – níor cóipeáladh aon rud.',
  yourShell: 'do bhlaosc (sh, zsh, bash)',
  targetByMcp: (client: string) =>
    `D’oscail “${client}” an fillteán seo trí MCP – seiceáil an sprioc sula n-íoslódálann tú.`,
  missingTitle: 'Níor aimsíodh yt-dlp',
  missingIntro:
    'Úsáideann an dialóg seo an clár yt-dlp, nach cuid de Files and Folders é. Suiteáil é agus roghnaigh “Cuardaigh arís”:',
  missingFailed: (path: string) => `Aimsíodh yt-dlp ach ní thosaíonn sé: ${path}`,
  missingConfigured: 'Níl clár ar bith ag an gconair atá socraithe do yt-dlp sna socruithe.',
  installMac: 'macOS (Homebrew)',
  installWindows: 'Windows (winget)',
  installLinux: 'Linux / córas ar bith (pipx)',
  projectPage: 'Leathanach an tionscadail',
  missingSetting:
    'Suiteáilte in áit eile? Socraigh an chonair iomlán faoi Socruithe → Uirlisí → “yt-dlp (Íoslódáil ó URLanna)”.',
  rights: 'Is ortsa atá an fhreagracht an ceart a bheith agat an t-ábhar a íoslódáil.',
  cancel: 'Cealaigh',
  start: 'Íoslódáil',
  started: (n: number) => `Tosaíodh íoslódáil ${urls(n)}.`,
  done: (files: number, present: number) =>
    `Íoslódáil críochnaithe: ${countFiles(files)}${present > 0 ? ` (${present} ann cheana)` : ''}.`,
  doneWithErrors: (failed: number) =>
    `Íoslódáil críochnaithe – theip ar ${urls(failed)} (féach Tascanna).`,
  failed: (reason: string) => `Theip ar an íoslódáil: ${reason}`,
  cancelled:
    'Íoslódáil cealaithe – fanann comhaid a tosaíodh mar .part agus leantar leo an chéad uair eile.',
};
