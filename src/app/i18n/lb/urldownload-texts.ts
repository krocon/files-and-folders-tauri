import type { TargetBlock, BuiltinPresetId } from '../../features/urldownload/url-download-logic';
import type {
  UrlReason,
  TemplateReason,
  ToolState,
} from '../../core/urldownload/url-download.models';
import type { URL_DOWNLOAD_EN } from '../../features/urldownload/urldownload-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texts of "Download from URLs" (078). */
export const urlDownload: PartialTranslation<typeof URL_DOWNLOAD_EN> = {
  title: 'Vun URLen eroflueden',
  searching: 'yt-dlp, ffmpeg an eng JavaScript-Runtime gi gesicht…',
  target: 'Zil',
  left: 'Lénks',
  right: 'Riets',
  activePanel: 'aktiv Säit',
  targetEntry: (side: string, path: string) => `${side} · ${path}`,
  targetBlocked: (side: string, reason: string) => `${side} · ${reason}`,
  blocked: {
    noFolder: 'keen Dossier',
    result: 'e Resultat-Tab – keen Dossier',
    archive: 'an engem Archiv – net méiglech',
    server: 'op engem Server – net méiglech',
  } satisfies Record<TargetBlock, string>,
  noTarget: 'Keng vun de Säite weist e lokalen Dossier.',
  urls: 'URLen (eng pro Zeil)',
  paste: 'Aus der Zwëschenoflag asetzen',
  pasted: (n: number) =>
    n === 0
      ? 'An der Zwëschenoflag ass keng nei http(s)-Adress.'
      : n === 1
        ? '1 Adress aus der Zwëschenoflag dobäigesat.'
        : `${n} Adressen aus der Zwëschenoflag dobäigesat.`,
  pasteFailed: 'D’Zwëschenoflag konnt net gelies ginn – setzt den Text amplaz direkt an d’Feld an.',
  startHint: (key: string) => `Enter fänkt hei eng nei Zeil un; ${key} start den Download.`,
  count: (n: number) => (n === 1 ? '1 URL' : `${n} URLen`),
  invalid: (n: number) => `${n} net valabel`,
  duplicates: (n: number) => (n === 1 ? '1 duebel' : `${n} duebel`),
  tooMany: (max: number) => `méi wéi ${max} – de Rescht gëtt ewechgelooss`,
  line: (n: number, reason: string) => `Zeil ${n}: ${reason}`,
  moreLines: (n: number) => `an nach ${n}`,
  urlReason: {
    invalid: 'keng Adress',
    scheme: 'nëmmen http an https',
    noHost: 'kee Servernumm',
    credentials: 'Benotzernumm oder Passwuert an der Adress',
    tooLong: 'ze laang',
  } satisfies Record<UrlReason, string>,
  preset: 'Virlag',
  presets: {
    best: 'Bescht Video-Qualitéit',
    video1080mp4: 'Video bis 1080p (mp4)',
    audioMp3: 'Nëmmen Audio (mp3)',
    audioBest: 'Nëmmen Audio (Original, m4a/opus)',
  } satisfies Record<BuiltinPresetId, string>,
  presetCustom: '(eegen Auswiel)',
  ownPreset: (label: string) => `${label} (url-download.json)`,
  ownPresetNote: 'Dës Virlag leet d’Format an d’Qualitéit selwer fest.',
  presetGone: 'D’Virlag steet net méi an der url-download.json.',
  presetProblems: (n: number, file: string) =>
    n === 1 ? `1 Virlag an ${file} gouf refuséiert:` : `${n} Virlagen an ${file} goufe refuséiert:`,
  presetReason: (id: string, reason: string, option: string) =>
    `${id || '?'}: ${reason}${option ? ` (${option})` : ''}`,
  presetReasons: {
    id: 'net valabel ID',
    label: 'keen Titel',
    duplicate: 'ID zweemol benotzt',
    tooManyArgs: 'ze vill Argumenter',
    notAllowed: 'Optioun net erlaabt',
    missingValue: 'de Wäert feelt',
    badValue: 'Wäert net erlaabt',
    unexpectedValue: 'hëlt kee Wäert',
  } as Readonly<Record<string, string>>,
  presetFileBroken:
    'url-download.json konnt net gelies ginn; de Fichier gouf ëmbenannt a gëtt net benotzt.',
  content: 'Inhalt',
  video: 'Video',
  audioOnly: 'nëmmen Audio',
  maxHeight: 'Héchstens',
  anyHeight: 'egal',
  height: (h: number) => `${h}p`,
  container: 'Container',
  containerAuto: 'wéi geliwwert',
  containerPrefer: (name: string) => `${name} (am léifsten)`,
  audio: 'Audio',
  audioBest: 'Original',
  template: 'Fichiersnumm',
  templateFields: 'Felder fir den Numm',
  templateHelp:
    'Felder: %(title)s, %(id)s, %(uploader)s, %(upload_date>%Y-%m-%d)s, %(playlist_index)02d, %(ext)s. E laangen Titel gëtt mat %(title).100B ofgeschnidden.',
  example: (name: string) => `z. B. „${name}“`,
  templateReason: {
    empty: 'D’Virlag ass eidel.',
    tooLong: 'D’Virlag ass ze laang.',
    separator: 'Keen „/“ oder „\\“ – d’Fichiere kommen ëmmer an den Zildossier.',
    escape: 'Keen „..“, „~“, „$“, „:“ a kee „-“ um Ufank – de Fichier muss am Zildossier bleiwen.',
    character: 'En Zeechen, dat an engem Fichiersnumm net ka virkommen.',
    field: 'E „%“, dat kee Feld wéi %(title)s ass.',
    extension: 'D’Virlag muss mat .%(ext)s ophalen (an en Numm virdrun hunn).',
  } satisfies Record<TemplateReason, string>,
  playlist: 'Playlist',
  playlistNo: 'nëmmen de Video vun der URL',
  playlistYes: 'déi ganz Playlist',
  playlistSubfolder: 'en Dossier pro Playlist',
  extras: 'Extraen',
  subtitles: 'Ënnertitelen',
  subLangs: 'Sprooche vun den Ënnertitelen',
  subLangsBad: 'Sprooche wéi „en“ oder „de,en“.',
  embedThumbnail: 'Virschaubild abannen',
  embedMetadata: 'Metadaten abannen',
  overwrite: 'Fichieren, déi et scho gëtt, iwwerschreiwen',
  login: 'Login',
  cookies: 'Cookies aus dem Browser',
  cookiesNone: 'keng',
  cookiesHint:
    'yt-dlp liest d’Cookies vun dësem Browser, fir erofzelueden, wat Äre Login brauch. De System freet vläicht no Zougrëff op de Schlësselbond.',
  needsFfmpeg: 'brauch ffmpeg',
  noFfmpeg: 'ffmpeg gouf net fonnt: „nëmmen Audio“, mp4/mkv an d’Abanne ginn net.',
  noJsRuntime: 'Keng JavaScript-Runtime (deno oder node) gouf fonnt – YouTube brauch eng.',
  jsTooOld: (name: string, version: string) =>
    `${name} ${version} ass ze al fir yt-dlp – YouTube brauch eng méi nei Versioun.`,
  outdated: (version: string) =>
    `yt-dlp ${version} ass méi wéi 90 Deeg al – Websäiten ännere sech, aktualiséiert e mat Ärem Package-Manager.`,
  toolState: {
    ok: 'fonnt',
    missing: 'net fonnt',
    tooOld: 'ze al',
    failed: 'start net',
  } satisfies Record<ToolState, string>,
  tool: (name: string, version: string, state: string) =>
    version ? `${name} ${version} – ${state}` : `${name} – ${state}`,
  jsRuntime: 'JavaScript-Runtime',
  rescan: 'Nach eng Kéier sichen',
  copyCommand: 'Kommando kopéieren',
  commandCopied: (shell: string) => `De Kommando fir ${shell} ass an der Zwëschenoflag.`,
  commandNotForShell:
    'cmd.exe kann dëse Kommando net sécher iwwerhuelen (si ersetzt „%…%“ och bannent Gänseféisschen). Wielt PowerShell ënner Astellungen → Shell a kopéiert nach eng Kéier – näischt gouf kopéiert.',
  yourShell: 'Är Shell (sh, zsh, bash)',
  targetByMcp: (client: string) =>
    `„${client}“ huet dësen Dossier iwwer MCP opgemaach – kontrolléiert d’Zil, ier Dir erofluet.`,
  missingTitle: 'yt-dlp gouf net fonnt',
  missingIntro:
    'Dësen Dialog benotzt de Programm yt-dlp, deen net zu Files and Folders gehéiert. Installéiert en a wielt „Nach eng Kéier sichen“:',
  missingFailed: (path: string) => `yt-dlp gouf fonnt, start awer net: ${path}`,
  missingConfigured: 'De Pad fir yt-dlp an den Astellunge féiert net bei e Programm.',
  installMac: 'macOS (Homebrew)',
  installWindows: 'Windows (winget)',
  installLinux: 'Linux / all System (pipx)',
  projectPage: 'Projetssäit',
  missingSetting:
    'Soss anzwousch installéiert? Gitt de komplette Pad ënner Astellungen → Tools → „yt-dlp (Vun URLen eroflueden)“ an.',
  rights: 'Dir sidd selwer dofir verantwortlech, datt Dir den Inhalt eroflueden däerft.',
  cancel: 'Ofbriechen',
  start: 'Eroflueden',
  started: (n: number) =>
    n === 1 ? 'Download vun 1 URL gestart.' : `Download vun ${n} URLe gestart.`,
  done: (files: number, present: number) =>
    `Download fäerdeg: ${files === 1 ? '1 Fichier' : `${files} Fichieren`}${
      present > 0 ? ` (${present} ware schonn do)` : ''
    }.`,
  doneWithErrors: (failed: number) =>
    failed === 1
      ? 'Download fäerdeg – 1 URL ass feelgeschloen (kuckt bei „Aufgaben“).'
      : `Download fäerdeg – ${failed} URLe si feelgeschloen (kuckt bei „Aufgaben“).`,
  failed: (reason: string) => `Den Download ass feelgeschloen: ${reason}`,
  cancelled:
    'Download ofgebrach – ugefaange Fichiere bleiwen als .part a ginn d’nächst Kéier weider erofgelueden.',
};
