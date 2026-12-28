import type { TargetBlock, BuiltinPresetId } from '../../features/urldownload/url-download-logic';
import type {
  UrlReason,
  TemplateReason,
  ToolState,
} from '../../core/urldownload/url-download.models';
import type { URL_DOWNLOAD_EN } from '../../features/urldownload/urldownload-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const urlDownload: PartialTranslation<typeof URL_DOWNLOAD_EN> = {
  title: 'Download fra URL’er',
  searching: 'Leder efter yt-dlp, ffmpeg og en JavaScript-runtime…',
  target: 'Mål',
  left: 'Venstre',
  right: 'Højre',
  activePanel: 'aktivt panel',
  targetEntry: (side: string, path: string) => `${side} · ${path}`,
  targetBlocked: (side: string, reason: string) => `${side} · ${reason}`,
  blocked: {
    noFolder: 'ingen mappe',
    result: 'en resultatfane – ikke en mappe',
    archive: 'inde i et arkiv – ikke muligt',
    server: 'på en server – ikke muligt',
  } satisfies Record<TargetBlock, string>,
  noTarget: 'Ingen af siderne viser en lokal mappe.',
  urls: 'URL’er (én pr. linje)',
  paste: 'Indsæt fra udklipsholderen',
  pasted: (n: number) =>
    n === 0
      ? 'Der er ingen ny http(s)-adresse i udklipsholderen.'
      : n === 1
        ? '1 adresse tilføjet fra udklipsholderen.'
        : `${n} adresser tilføjet fra udklipsholderen.`,
  pasteFailed: 'Udklipsholderen kunne ikke læses – indsæt i feltet i stedet.',
  startHint: (key: string) => `Enter begynder en ny linje her; ${key} starter downloaden.`,
  count: (n: number) => (n === 1 ? '1 URL' : `${n} URL’er`),
  invalid: (n: number) => (n === 1 ? '1 ugyldig' : `${n} ugyldige`),
  duplicates: (n: number) => (n === 1 ? '1 gentaget' : `${n} gentagne`),
  tooMany: (max: number) => `mere end ${max} – resten udelades`,
  line: (n: number, reason: string) => `linje ${n}: ${reason}`,
  moreLines: (n: number) => `og ${n} mere`,
  urlReason: {
    invalid: 'ikke en adresse',
    scheme: 'kun http og https',
    noHost: 'intet værtsnavn',
    credentials: 'brugernavn eller adgangskode i adressen',
    tooLong: 'for lang',
  } satisfies Record<UrlReason, string>,
  preset: 'Forudindstilling',
  presets: {
    best: 'Bedste video',
    video1080mp4: 'Video op til 1080p (mp4)',
    audioMp3: 'Kun lyd (mp3)',
    audioBest: 'Kun lyd (original, m4a/opus)',
  } satisfies Record<BuiltinPresetId, string>,
  presetCustom: '(eget valg)',
  ownPreset: (label: string) => `${label} (url-download.json)`,
  ownPresetNote: 'Denne forudindstilling bestemmer selv format og kvalitet.',
  presetGone: 'Forudindstillingen findes ikke længere i url-download.json.',
  presetProblems: (n: number, file: string) =>
    n === 1
      ? `1 forudindstilling i ${file} blev afvist:`
      : `${n} forudindstillinger i ${file} blev afvist:`,
  presetReason: (id: string, reason: string, option: string) =>
    `${id || '?'}: ${reason}${option ? ` (${option})` : ''}`,
  presetReasons: {
    id: 'ugyldigt id',
    label: 'intet navn',
    duplicate: 'id brugt to gange',
    tooManyArgs: 'for mange argumenter',
    notAllowed: 'tilvalget er ikke tilladt',
    missingValue: 'værdien mangler',
    badValue: 'værdien er ikke tilladt',
    unexpectedValue: 'tager ingen værdi',
  } as Readonly<Record<string, string>>,
  presetFileBroken: 'url-download.json kunne ikke læses; filen blev lagt til side.',
  content: 'Indhold',
  video: 'Video',
  audioOnly: 'kun lyd',
  maxHeight: 'Højst',
  anyHeight: 'vilkårlig',
  height: (h: number) => `${h}p`,
  container: 'Container',
  containerAuto: 'som leveret',
  containerPrefer: (name: string) => `${name} (foretrukket)`,
  audio: 'Lyd',
  audioBest: 'original',
  template: 'Filnavn',
  templateFields: 'Felter til navnet',
  templateHelp:
    'Felter: %(title)s, %(id)s, %(uploader)s, %(upload_date>%Y-%m-%d)s, %(playlist_index)02d, %(ext)s. Afkort en lang titel med %(title).100B.',
  example: (name: string) => `f.eks. ”${name}”`,
  templateReason: {
    empty: 'Skabelonen er tom.',
    tooLong: 'Skabelonen er for lang.',
    separator: 'Ingen ”/” eller ”\\” – filer lægges altid i målmappen.',
    escape: 'Ingen ”..”, ”~”, ”$”, ”:” eller ”-” i begyndelsen – filen skal blive i målmappen.',
    character: 'Et tegn, som filnavne ikke kan indeholde.',
    field: 'Et ”%”, der ikke er et felt som %(title)s.',
    extension: 'Skabelonen skal ende på .%(ext)s (og have et navn foran).',
  } satisfies Record<TemplateReason, string>,
  playlist: 'Playliste',
  playlistNo: 'kun videoen fra URL’en',
  playlistYes: 'hele playlisten',
  playlistSubfolder: 'en mappe pr. playliste',
  extras: 'Ekstra',
  subtitles: 'Undertekster',
  subLangs: 'Undertekstsprog',
  subLangsBad: 'Sprog som ”en” eller ”de,en”.',
  embedThumbnail: 'Indlejr miniature',
  embedMetadata: 'Indlejr metadata',
  overwrite: 'Overskriv eksisterende filer',
  login: 'Login',
  cookies: 'Cookies fra browser',
  cookiesNone: 'ingen',
  cookiesHint:
    'yt-dlp læser denne browsers cookies for at hente det, der kræver, at du er logget ind. Systemet spørger måske om adgang til nøgleringen.',
  needsFfmpeg: 'kræver ffmpeg',
  noFfmpeg: 'ffmpeg blev ikke fundet: Kun lyd, mp4/mkv og indlejring er slået fra.',
  noJsRuntime:
    'Der blev ikke fundet nogen JavaScript-runtime (deno eller node) – YouTube kræver en.',
  jsTooOld: (name: string, version: string) =>
    `${name} ${version} er for gammel til yt-dlp – YouTube kræver en nyere.`,
  outdated: (version: string) =>
    `yt-dlp ${version} er mere end 90 dage gammel – websteder ændrer sig, opdatér den med din pakkehåndtering.`,
  toolState: {
    ok: 'fundet',
    missing: 'ikke fundet',
    tooOld: 'for gammel',
    failed: 'starter ikke',
  } satisfies Record<ToolState, string>,
  tool: (name: string, version: string, state: string) =>
    version ? `${name} ${version} – ${state}` : `${name} – ${state}`,
  jsRuntime: 'JavaScript-runtime',
  rescan: 'Søg igen',
  copyCommand: 'Kopiér kommando',
  commandCopied: (shell: string) => `Kommandoen til ${shell} ligger i udklipsholderen.`,
  commandNotForShell:
    'cmd.exe kan ikke modtage denne kommando sikkert (den udfolder ”%…%” selv i anførselstegn). Vælg PowerShell under Indstillinger → Shell, og kopiér igen – intet blev kopieret.',
  yourShell: 'din shell (sh, zsh, bash)',
  targetByMcp: (client: string) =>
    `”${client}” åbnede denne mappe via MCP – kontrollér målet, før du downloader.`,
  missingTitle: 'yt-dlp blev ikke fundet',
  missingIntro:
    'Denne dialog bruger programmet yt-dlp, som ikke er en del af Files and Folders. Installér det, og vælg ”Søg igen”:',
  missingFailed: (path: string) => `yt-dlp blev fundet, men starter ikke: ${path}`,
  missingConfigured:
    'Den sti, der er angivet for yt-dlp i indstillingerne, fører ikke til et program.',
  installMac: 'macOS (Homebrew)',
  installWindows: 'Windows (winget)',
  installLinux: 'Linux / alle systemer (pipx)',
  projectPage: 'Projektside',
  missingSetting:
    'Installeret et andet sted? Angiv den fulde sti under Indstillinger → Værktøjer → ”yt-dlp (Download fra URL’er)”.',
  rights: 'Du har selv ansvaret for at have ret til at downloade indholdet.',
  cancel: 'Annullér',
  start: 'Download',
  started: (n: number) =>
    n === 1 ? 'Download af 1 URL er startet.' : `Download af ${n} URL’er er startet.`,
  done: (files: number, present: number) =>
    `Download færdig: ${files === 1 ? '1 fil' : `${files} filer`}${
      present > 0 ? ` (${present} fandtes allerede)` : ''
    }.`,
  doneWithErrors: (failed: number) =>
    failed === 1
      ? 'Download færdig – 1 URL mislykkedes (se Opgaver).'
      : `Download færdig – ${failed} URL’er mislykkedes (se Opgaver).`,
  failed: (reason: string) => `Download mislykkedes: ${reason}`,
  cancelled:
    'Download annulleret – påbegyndte filer bliver liggende som .part og genoptages næste gang.',
};
