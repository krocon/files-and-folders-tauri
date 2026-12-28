import type { TargetBlock, BuiltinPresetId } from '../../features/urldownload/url-download-logic';
import type {
  UrlReason,
  TemplateReason,
  ToolState,
} from '../../core/urldownload/url-download.models';
import type { URL_DOWNLOAD_EN } from '../../features/urldownload/urldownload-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const urlDownload: PartialTranslation<typeof URL_DOWNLOAD_EN> = {
  title: 'Last ned fra URL-er',
  searching: 'Leter etter yt-dlp, ffmpeg og et JavaScript-kjøremiljø…',
  target: 'Mål',
  left: 'Venstre',
  right: 'Høyre',
  activePanel: 'aktivt panel',
  targetEntry: (side: string, path: string) => `${side} · ${path}`,
  targetBlocked: (side: string, reason: string) => `${side} · ${reason}`,
  blocked: {
    noFolder: 'ingen mappe',
    result: 'en resultatfane – ikke en mappe',
    archive: 'inne i et arkiv – ikke mulig',
    server: 'på en server – ikke mulig',
  } satisfies Record<TargetBlock, string>,
  noTarget: 'Ingen av sidene viser en lokal mappe.',
  urls: 'URL-er (én per linje)',
  paste: 'Lim inn fra utklippstavlen',
  pasted: (n: number) =>
    n === 0
      ? 'Utklippstavlen inneholder ingen ny http(s)-adresse.'
      : n === 1
        ? '1 adresse er lagt til fra utklippstavlen.'
        : `${n} adresser er lagt til fra utklippstavlen.`,
  pasteFailed: 'Utklippstavlen kunne ikke leses – lim inn i feltet i stedet.',
  startHint: (key: string) => `Enter starter en ny linje her; ${key} starter nedlastingen.`,
  count: (n: number) => (n === 1 ? '1 URL' : `${n} URL-er`),
  invalid: (n: number) => (n === 1 ? '1 ugyldig' : `${n} ugyldige`),
  duplicates: (n: number) => (n === 1 ? '1 gjentatt' : `${n} gjentatte`),
  tooMany: (max: number) => `mer enn ${max} – resten utelates`,
  line: (n: number, reason: string) => `linje ${n}: ${reason}`,
  moreLines: (n: number) => `og ${n} til`,
  urlReason: {
    invalid: 'ikke en adresse',
    scheme: 'bare http og https',
    noHost: 'ikke noe vertsnavn',
    credentials: 'brukernavn eller passord i adressen',
    tooLong: 'for lang',
  } satisfies Record<UrlReason, string>,
  preset: 'Forhåndsvalg',
  presets: {
    best: 'Beste video',
    video1080mp4: 'Video opptil 1080p (mp4)',
    audioMp3: 'Bare lyd (mp3)',
    audioBest: 'Bare lyd (original, m4a/opus)',
  } satisfies Record<BuiltinPresetId, string>,
  presetCustom: '(eget valg)',
  ownPreset: (label: string) => `${label} (url-download.json)`,
  ownPresetNote: 'Dette forhåndsvalget bestemmer selv format og kvalitet.',
  presetGone: 'Forhåndsvalget finnes ikke lenger i url-download.json.',
  presetProblems: (n: number, file: string) =>
    n === 1 ? `1 forhåndsvalg i ${file} ble avvist:` : `${n} forhåndsvalg i ${file} ble avvist:`,
  presetReason: (id: string, reason: string, option: string) =>
    `${id || '?'}: ${reason}${option ? ` (${option})` : ''}`,
  presetReasons: {
    id: 'ugyldig ID',
    label: 'ikke noe navn',
    duplicate: 'ID-en er brukt to ganger',
    tooManyArgs: 'for mange argumenter',
    notAllowed: 'alternativet er ikke tillatt',
    missingValue: 'verdien mangler',
    badValue: 'verdien er ikke tillatt',
    unexpectedValue: 'tar ingen verdi',
  } as Readonly<Record<string, string>>,
  presetFileBroken: 'url-download.json kunne ikke leses; filen er lagt til side.',
  content: 'Innhold',
  video: 'Video',
  audioOnly: 'bare lyd',
  maxHeight: 'Høyst',
  anyHeight: 'alle',
  height: (h: number) => `${h}p`,
  container: 'Container',
  containerAuto: 'som levert',
  containerPrefer: (name: string) => `${name} (foretrukket)`,
  audio: 'Lyd',
  audioBest: 'original',
  template: 'Filnavn',
  templateFields: 'Felter for navnet',
  templateHelp:
    'Felter: %(title)s, %(id)s, %(uploader)s, %(upload_date>%Y-%m-%d)s, %(playlist_index)02d, %(ext)s. Kort ned en lang tittel med %(title).100B.',
  example: (name: string) => `f.eks. «${name}»`,
  templateReason: {
    empty: 'Malen er tom.',
    tooLong: 'Malen er for lang.',
    separator: 'Ingen «/» eller «\\» – filer legges alltid i målmappen.',
    escape: 'Ingen «..», «~», «$», «:» eller «-» først – filen må bli i målmappen.',
    character: 'Et tegn som filnavn ikke kan inneholde.',
    field: 'Et «%» som ikke er et felt som %(title)s.',
    extension: 'Malen må slutte med .%(ext)s (og ha et navn foran).',
  } satisfies Record<TemplateReason, string>,
  playlist: 'Spilleliste',
  playlistNo: 'bare videoen i URL-en',
  playlistYes: 'hele spillelisten',
  playlistSubfolder: 'en mappe per spilleliste',
  extras: 'Ekstra',
  subtitles: 'Undertekster',
  subLangs: 'Språk for undertekster',
  subLangsBad: 'Språk som «en» eller «de,en».',
  embedThumbnail: 'Bygg inn miniatyrbilde',
  embedMetadata: 'Bygg inn metadata',
  overwrite: 'Overskriv eksisterende filer',
  login: 'Innlogging',
  cookies: 'Informasjonskapsler fra nettleser',
  cookiesNone: 'ingen',
  cookiesHint:
    'yt-dlp leser informasjonskapslene i denne nettleseren for å laste ned det som krever at du er logget inn. Systemet kan be om tilgang til nøkkelringen.',
  needsFfmpeg: 'krever ffmpeg',
  noFfmpeg: 'ffmpeg ble ikke funnet: bare lyd, mp4/mkv og innbygging er slått av.',
  noJsRuntime: 'Ikke noe JavaScript-kjøremiljø (deno eller node) ble funnet – YouTube trenger et.',
  jsTooOld: (name: string, version: string) =>
    `${name} ${version} er for gammelt for yt-dlp – YouTube trenger en nyere versjon.`,
  outdated: (version: string) =>
    `yt-dlp ${version} er mer enn 90 dager gammelt – nettsteder endrer seg, så oppdater med pakkebehandleren din.`,
  toolState: {
    ok: 'funnet',
    missing: 'ikke funnet',
    tooOld: 'for gammel versjon',
    failed: 'starter ikke',
  } satisfies Record<ToolState, string>,
  tool: (name: string, version: string, state: string) =>
    version ? `${name} ${version} – ${state}` : `${name} – ${state}`,
  jsRuntime: 'JavaScript-kjøremiljø',
  rescan: 'Søk på nytt',
  copyCommand: 'Kopier kommandoen',
  commandCopied: (shell: string) => `Kommandoen for ${shell} ligger på utklippstavlen.`,
  commandNotForShell:
    'cmd.exe kan ikke ta imot denne kommandoen på en trygg måte (det utvider «%…%» selv inne i anførselstegn). Velg PowerShell under Innstillinger → Skall og kopier på nytt – ingenting ble kopiert.',
  yourShell: 'skallet ditt (sh, zsh, bash)',
  targetByMcp: (client: string) =>
    `«${client}» åpnet denne mappen via MCP – kontroller målet før du laster ned.`,
  missingTitle: 'yt-dlp ble ikke funnet',
  missingIntro:
    'Denne dialogen bruker programmet yt-dlp, som ikke er en del av Files and Folders. Installer det og velg «Søk på nytt»:',
  missingFailed: (path: string) => `yt-dlp ble funnet, men starter ikke: ${path}`,
  missingConfigured: 'Banen som er angitt for yt-dlp i innstillingene, fører ikke til et program.',
  installMac: 'macOS (Homebrew)',
  installWindows: 'Windows (winget)',
  installLinux: 'Linux / alle systemer (pipx)',
  projectPage: 'Prosjektside',
  missingSetting:
    'Installert et annet sted? Angi den fullstendige banen under Innstillinger → Verktøy → «yt-dlp (Last ned fra URL-er)».',
  rights: 'Du er selv ansvarlig for at du har rett til å laste ned innholdet.',
  cancel: 'Avbryt',
  start: 'Last ned',
  started: (n: number) =>
    n === 1 ? 'Nedlastingen av 1 URL er startet.' : `Nedlastingen av ${n} URL-er er startet.`,
  done: (files: number, present: number) =>
    `Nedlastingen er ferdig: ${files === 1 ? '1 fil' : `${files} filer`}${
      present > 0 ? ` (${present} fantes allerede)` : ''
    }.`,
  doneWithErrors: (failed: number) =>
    failed === 1
      ? 'Nedlastingen er ferdig – 1 URL mislyktes (se Oppgaver).'
      : `Nedlastingen er ferdig – ${failed} URL-er mislyktes (se Oppgaver).`,
  failed: (reason: string) => `Nedlastingen mislyktes: ${reason}`,
  cancelled:
    'Nedlastingen er avbrutt – påbegynte filer beholdes som .part og fortsettes neste gang.',
};
