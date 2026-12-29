import type { TargetBlock, BuiltinPresetId } from '../../features/urldownload/url-download-logic';
import type {
  UrlReason,
  TemplateReason,
  ToolState,
} from '../../core/urldownload/url-download.models';
import type { URL_DOWNLOAD_EN } from '../../features/urldownload/urldownload-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const urlDownload: PartialTranslation<typeof URL_DOWNLOAD_EN> = {
  title: 'Downloaden van URL’s',
  searching: 'yt-dlp, ffmpeg en een JavaScript-runtime zoeken…',
  target: 'Doel',
  left: 'Links',
  right: 'Rechts',
  activePanel: 'actief paneel',
  targetEntry: (side: string, path: string) => `${side} · ${path}`,
  targetBlocked: (side: string, reason: string) => `${side} · ${reason}`,
  blocked: {
    noFolder: 'geen map',
    result: 'een resultatentabblad – geen map',
    archive: 'in een archief – niet mogelijk',
    server: 'op een server – niet mogelijk',
  } satisfies Record<TargetBlock, string>,
  noTarget: 'Geen van beide panelen toont een lokale map.',
  urls: 'URL’s (één per regel)',
  paste: 'Van klembord plakken',
  pasted: (n: number) =>
    n === 0
      ? 'Het klembord bevat geen nieuw http(s)-adres.'
      : n === 1
        ? '1 adres van het klembord toegevoegd.'
        : `${n} adressen van het klembord toegevoegd.`,
  pasteFailed: 'Het klembord kan niet worden gelezen – plak in plaats daarvan in het veld.',
  startHint: (key: string) => `Enter begint hier een nieuwe regel; ${key} start de download.`,
  count: (n: number) => (n === 1 ? '1 URL' : `${n} URL’s`),
  invalid: (n: number) => `${n} ongeldig`,
  duplicates: (n: number) => (n === 1 ? '1 dubbel' : `${n} dubbel`),
  tooMany: (max: number) => `meer dan ${max} – de rest wordt weggelaten`,
  line: (n: number, reason: string) => `regel ${n}: ${reason}`,
  moreLines: (n: number) => `en nog ${n}`,
  urlReason: {
    invalid: 'geen adres',
    scheme: 'alleen http en https',
    noHost: 'geen hostnaam',
    credentials: 'gebruikersnaam of wachtwoord in het adres',
    tooLong: 'te lang',
  } satisfies Record<UrlReason, string>,
  preset: 'Voorinstelling',
  presets: {
    best: 'Beste video',
    video1080mp4: 'Video tot 1080p (mp4)',
    audioMp3: 'Alleen audio (mp3)',
    audioBest: 'Alleen audio (origineel, m4a/opus)',
  } satisfies Record<BuiltinPresetId, string>,
  presetCustom: '(eigen keuze)',
  ownPreset: (label: string) => `${label} (url-download.json)`,
  ownPresetNote: 'Deze voorinstelling bepaalt zelf indeling en kwaliteit.',
  presetGone: 'De voorinstelling staat niet meer in url-download.json.',
  presetProblems: (n: number, file: string) =>
    n === 1
      ? `1 voorinstelling in ${file} is geweigerd:`
      : `${n} voorinstellingen in ${file} zijn geweigerd:`,
  presetReason: (id: string, reason: string, option: string) =>
    `${id || '?'}: ${reason}${option ? ` (${option})` : ''}`,
  presetReasons: {
    id: 'ongeldige id',
    label: 'geen label',
    duplicate: 'id twee keer gebruikt',
    tooManyArgs: 'te veel argumenten',
    notAllowed: 'optie niet toegestaan',
    missingValue: 'waarde ontbreekt',
    badValue: 'waarde niet toegestaan',
    unexpectedValue: 'accepteert geen waarde',
  } as Readonly<Record<string, string>>,
  presetFileBroken: 'url-download.json kan niet worden gelezen; het bestand is opzijgezet.',
  content: 'Inhoud',
  video: 'Video',
  audioOnly: 'alleen audio',
  maxHeight: 'Hoogstens',
  anyHeight: 'geen limiet',
  height: (h: number) => `${h}p`,
  container: 'Container',
  containerAuto: 'zoals geleverd',
  containerPrefer: (name: string) => `${name} (voorkeur)`,
  audio: 'Audio',
  audioBest: 'origineel',
  template: 'Bestandsnaam',
  templateFields: 'Velden voor de naam',
  templateHelp:
    'Velden: %(title)s, %(id)s, %(uploader)s, %(upload_date>%Y-%m-%d)s, %(playlist_index)02d, %(ext)s. Kort een lange titel in met %(title).100B.',
  example: (name: string) => `bijv. “${name}”`,
  templateReason: {
    empty: 'Het sjabloon is leeg.',
    tooLong: 'Het sjabloon is te lang.',
    separator: 'Geen “/” of “\\” – bestanden komen altijd in de doelmap.',
    escape:
      'Geen “..”, “~”, “$”, “:” of een “-” aan het begin – het bestand moet in de doelmap blijven.',
    character: 'Een teken dat niet in bestandsnamen mag voorkomen.',
    field: 'Een “%” die geen veld zoals %(title)s is.',
    extension: 'Het sjabloon moet eindigen op .%(ext)s (met een naam ervoor).',
  } satisfies Record<TemplateReason, string>,
  playlist: 'Afspeellijst',
  playlistNo: 'alleen de video van de URL',
  playlistYes: 'de hele afspeellijst',
  playlistSubfolder: 'een map per afspeellijst',
  extras: 'Extra’s',
  subtitles: 'Ondertitels',
  subLangs: 'Talen van ondertitels',
  subLangsBad: 'Talen zoals “en” of “de,en”.',
  embedThumbnail: 'Miniatuur insluiten',
  embedMetadata: 'Metagegevens insluiten',
  overwrite: 'Bestaande bestanden overschrijven',
  login: 'Aanmelding',
  cookies: 'Cookies uit browser',
  cookiesNone: 'geen',
  cookiesHint:
    'yt-dlp leest de cookies van deze browser om te laden waarvoor je aangemeld moet zijn. Het systeem kan om toegang tot de sleutelhanger vragen.',
  needsFfmpeg: 'vereist ffmpeg',
  noFfmpeg: 'ffmpeg is niet gevonden: alleen audio, mp4/mkv en insluiten zijn uitgeschakeld.',
  noJsRuntime:
    'Er is geen JavaScript-runtime (deno of node) gevonden – YouTube heeft er een nodig.',
  jsTooOld: (name: string, version: string) =>
    `${name} ${version} is te oud voor yt-dlp – YouTube heeft een nieuwere nodig.`,
  outdated: (version: string) =>
    `yt-dlp ${version} is meer dan 90 dagen oud – sites veranderen, werk het bij met je pakketbeheerder.`,
  toolState: {
    ok: 'gevonden',
    missing: 'niet gevonden',
    tooOld: 'te oud',
    failed: 'start niet',
  } satisfies Record<ToolState, string>,
  tool: (name: string, version: string, state: string) =>
    version ? `${name} ${version} – ${state}` : `${name} – ${state}`,
  jsRuntime: 'JavaScript-runtime',
  rescan: 'Opnieuw zoeken',
  copyCommand: 'Opdracht kopiëren',
  commandCopied: (shell: string) => `De opdracht voor ${shell} staat op het klembord.`,
  commandNotForShell:
    'cmd.exe kan deze opdracht niet veilig verwerken (het vervangt “%…%” zelfs tussen aanhalingstekens). Kies PowerShell via Instellingen → Shell en kopieer opnieuw – er is niets gekopieerd.',
  yourShell: 'je shell (sh, zsh, bash)',
  targetByMcp: (client: string) =>
    `“${client}” heeft deze map via MCP geopend – controleer het doel voordat je downloadt.`,
  missingTitle: 'yt-dlp is niet gevonden',
  missingIntro:
    'Dit dialoogvenster gebruikt het programma yt-dlp, dat geen deel uitmaakt van Files and Folders. Installeer het en kies “Opnieuw zoeken”:',
  missingFailed: (path: string) => `yt-dlp is gevonden maar start niet: ${path}`,
  missingConfigured:
    'Het pad dat in de instellingen voor yt-dlp is ingesteld, leidt niet naar een programma.',
  installMac: 'macOS (Homebrew)',
  installWindows: 'Windows (winget)',
  installLinux: 'Linux / elk systeem (pipx)',
  projectPage: 'Projectpagina',
  missingSetting:
    'Ergens anders geïnstalleerd? Stel het volledige pad in via Instellingen → Hulpprogramma’s → “yt-dlp (Downloaden van URL’s)”.',
  rights: 'Je bent er zelf verantwoordelijk voor dat je de inhoud mag downloaden.',
  cancel: 'Annuleren',
  start: 'Downloaden',
  started: (n: number) =>
    n === 1 ? 'Download van 1 URL gestart.' : `Download van ${n} URL’s gestart.`,
  done: (files: number, present: number) =>
    `Download voltooid: ${files === 1 ? '1 bestand' : `${files} bestanden`}${
      present > 0 ? ` (${present} al aanwezig)` : ''
    }.`,
  doneWithErrors: (failed: number) =>
    failed === 1
      ? 'Download voltooid – 1 URL mislukt (zie Taken).'
      : `Download voltooid – ${failed} URL’s mislukt (zie Taken).`,
  failed: (reason: string) => `Download mislukt: ${reason}`,
  cancelled:
    'Download geannuleerd – begonnen bestanden blijven als .part staan en worden de volgende keer hervat.',
};
