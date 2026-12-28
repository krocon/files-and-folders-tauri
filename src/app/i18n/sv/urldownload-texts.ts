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
  title: 'Hämta från URL:er',
  searching: 'Söker efter yt-dlp, ffmpeg och en JavaScript-miljö…',
  target: 'Mål',
  left: 'Vänster',
  right: 'Höger',
  activePanel: 'aktiv panel',
  targetEntry: (side: string, path: string) => `${side} · ${path}`,
  targetBlocked: (side: string, reason: string) => `${side} · ${reason}`,
  blocked: {
    noFolder: 'ingen mapp',
    result: 'en resultatflik – ingen mapp',
    archive: 'i ett arkiv – inte möjligt',
    server: 'på en server – inte möjligt',
  } satisfies Record<TargetBlock, string>,
  noTarget: 'Ingen av sidorna visar en lokal mapp.',
  urls: 'URL:er (en per rad)',
  paste: 'Klistra in från Urklipp',
  pasted: (n: number) =>
    n === 0
      ? 'Urklipp innehåller ingen ny http(s)-adress.'
      : n === 1
        ? '1 adress har lagts till från Urklipp.'
        : `${n} adresser har lagts till från Urklipp.`,
  pasteFailed: 'Urklipp gick inte att läsa – klistra in i fältet i stället.',
  startHint: (key: string) => `Enter börjar en ny rad här; ${key} startar hämtningen.`,
  count: (n: number) => (n === 1 ? '1 URL' : `${n} URL:er`),
  invalid: (n: number) => (n === 1 ? '1 ogiltig' : `${n} ogiltiga`),
  duplicates: (n: number) => (n === 1 ? '1 upprepad' : `${n} upprepade`),
  tooMany: (max: number) => `fler än ${max} – resten utelämnas`,
  line: (n: number, reason: string) => `rad ${n}: ${reason}`,
  moreLines: (n: number) => `och ${n} till`,
  urlReason: {
    invalid: 'ingen adress',
    scheme: 'endast http och https',
    noHost: 'inget värdnamn',
    credentials: 'användarnamn eller lösenord i adressen',
    tooLong: 'för lång',
  } satisfies Record<UrlReason, string>,
  preset: 'Förinställning',
  presets: {
    best: 'Bästa video',
    video1080mp4: 'Video upp till 1080p (mp4)',
    audioMp3: 'Endast ljud (mp3)',
    audioBest: 'Endast ljud (original, m4a/opus)',
  } satisfies Record<BuiltinPresetId, string>,
  presetCustom: '(eget val)',
  ownPreset: (label: string) => `${label} (url-download.json)`,
  ownPresetNote: 'Den här förinställningen anger själv format och kvalitet.',
  presetGone: 'Förinställningen finns inte längre i url-download.json.',
  presetProblems: (n: number, file: string) =>
    n === 1
      ? `1 förinställning i ${file} avvisades:`
      : `${n} förinställningar i ${file} avvisades:`,
  presetReason: (id: string, reason: string, option: string) =>
    `${id || '?'}: ${reason}${option ? ` (${option})` : ''}`,
  presetReasons: {
    id: 'ogiltigt id',
    label: 'ingen etikett',
    duplicate: 'id används två gånger',
    tooManyArgs: 'för många argument',
    notAllowed: 'alternativet är inte tillåtet',
    missingValue: 'värde saknas',
    badValue: 'värdet är inte tillåtet',
    unexpectedValue: 'tar inget värde',
  } as Readonly<Record<string, string>>,
  presetFileBroken: 'url-download.json gick inte att läsa; filen har lagts åt sidan.',
  content: 'Innehåll',
  video: 'Video',
  audioOnly: 'endast ljud',
  maxHeight: 'Högst',
  anyHeight: 'valfri',
  height: (h: number) => `${h}p`,
  container: 'Containerformat',
  containerAuto: 'som levererat',
  containerPrefer: (name: string) => `${name} (föredras)`,
  audio: 'Ljud',
  audioBest: 'original',
  template: 'Filnamn',
  templateFields: 'Fält för namnet',
  templateHelp:
    'Fält: %(title)s, %(id)s, %(uploader)s, %(upload_date>%Y-%m-%d)s, %(playlist_index)02d, %(ext)s. Korta av en lång titel med %(title).100B.',
  example: (name: string) => `t.ex. ”${name}”`,
  templateReason: {
    empty: 'Mallen är tom.',
    tooLong: 'Mallen är för lång.',
    separator: 'Inget ”/” eller ”\\” – filer hamnar alltid i målmappen.',
    escape: 'Inget ”..”, ”~”, ”$”, ”:” eller inledande ”-” – filen måste stanna i målmappen.',
    character: 'Ett tecken som inte får finnas i filnamn.',
    field: 'Ett ”%” som inte är ett fält som %(title)s.',
    extension: 'Mallen måste sluta med .%(ext)s (och ha ett namn före det).',
  } satisfies Record<TemplateReason, string>,
  playlist: 'Spellista',
  playlistNo: 'bara videon i URL:en',
  playlistYes: 'hela spellistan',
  playlistSubfolder: 'en mapp per spellista',
  extras: 'Tillval',
  subtitles: 'Undertexter',
  subLangs: 'Undertextspråk',
  subLangsBad: 'Språk som ”en” eller ”de,en”.',
  embedThumbnail: 'Bädda in miniatyr',
  embedMetadata: 'Bädda in metadata',
  overwrite: 'Skriv över befintliga filer',
  login: 'Inloggning',
  cookies: 'Cookies från webbläsare',
  cookiesNone: 'ingen',
  cookiesHint:
    'yt-dlp läser den här webbläsarens cookies för att hämta sådant som kräver din inloggning. Systemet kan be om åtkomst till nyckelringen.',
  needsFfmpeg: 'kräver ffmpeg',
  noFfmpeg: 'ffmpeg hittades inte: endast ljud, mp4/mkv och inbäddning är avstängda.',
  noJsRuntime: 'Ingen JavaScript-miljö (deno eller node) hittades – YouTube kräver en.',
  jsTooOld: (name: string, version: string) =>
    `${name} ${version} är för gammal för yt-dlp – YouTube kräver en nyare.`,
  outdated: (version: string) =>
    `yt-dlp ${version} är mer än 90 dagar gammalt – webbplatser ändras, uppdatera det med din pakethanterare.`,
  toolState: {
    ok: 'hittades',
    missing: 'hittades inte',
    tooOld: 'för gammal version',
    failed: 'startar inte',
  } satisfies Record<ToolState, string>,
  tool: (name: string, version: string, state: string) =>
    version ? `${name} ${version} – ${state}` : `${name} – ${state}`,
  jsRuntime: 'JavaScript-miljö',
  rescan: 'Sök igen',
  copyCommand: 'Kopiera kommandot',
  commandCopied: (shell: string) => `Kommandot för ${shell} finns i Urklipp.`,
  commandNotForShell:
    'cmd.exe kan inte ta emot det här kommandot säkert (det expanderar ”%…%” även inom citattecken). Välj PowerShell under Inställningar → Skal och kopiera igen – inget har kopierats.',
  yourShell: 'ditt skal (sh, zsh, bash)',
  targetByMcp: (client: string) =>
    `”${client}” öppnade den här mappen via MCP – kontrollera målet innan du hämtar.`,
  missingTitle: 'yt-dlp hittades inte',
  missingIntro:
    'Den här dialogrutan använder programmet yt-dlp, som inte ingår i Files and Folders. Installera det och välj ”Sök igen”:',
  missingFailed: (path: string) => `yt-dlp hittades men startar inte: ${path}`,
  missingConfigured:
    'Den sökväg som har angetts för yt-dlp i inställningarna leder inte till något program.',
  installMac: 'macOS (Homebrew)',
  installWindows: 'Windows (winget)',
  installLinux: 'Linux / alla system (pipx)',
  projectPage: 'Projektsida',
  missingSetting:
    'Installerat någon annanstans? Ange den fullständiga sökvägen under Inställningar → Verktyg → ”yt-dlp (Hämta från URL:er)”.',
  rights: 'Du ansvarar för att du har rätt att hämta innehållet.',
  cancel: 'Avbryt',
  start: 'Hämta',
  started: (n: number) =>
    n === 1 ? 'Hämtningen av 1 URL har startat.' : `Hämtningen av ${n} URL:er har startat.`,
  done: (files: number, present: number) =>
    `Hämtningen är klar: ${files === 1 ? '1 fil' : `${files} filer`}${
      present > 0 ? ` (${present} fanns redan)` : ''
    }.`,
  doneWithErrors: (failed: number) =>
    failed === 1
      ? 'Hämtningen är klar – 1 URL misslyckades (se Uppgifter).'
      : `Hämtningen är klar – ${failed} URL:er misslyckades (se Uppgifter).`,
  failed: (reason: string) => `Hämtningen misslyckades: ${reason}`,
  cancelled:
    'Hämtningen avbröts – påbörjade filer ligger kvar som .part och återupptas nästa gång.',
};
