import type { TargetBlock, BuiltinPresetId } from '../../features/urldownload/url-download-logic';
import type {
  UrlReason,
  TemplateReason,
  ToolState,
} from '../../core/urldownload/url-download.models';
import type { URL_DOWNLOAD_EN } from '../../features/urldownload/urldownload-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const urlDownload: PartialTranslation<typeof URL_DOWNLOAD_EN> = {
  title: 'Deskargatu URLetatik',
  searching: 'yt-dlp, ffmpeg eta JavaScript exekuzio-ingurune bat bilatzen…',
  target: 'Helburua',
  left: 'Ezkerra',
  right: 'Eskuina',
  activePanel: 'panel aktiboa',
  targetEntry: (side: string, path: string) => `${side} · ${path}`,
  targetBlocked: (side: string, reason: string) => `${side} · ${reason}`,
  blocked: {
    noFolder: 'karpetarik ez',
    result: 'emaitzen fitxa bat – ez da karpeta bat',
    archive: 'artxibo baten barruan – ezin da',
    server: 'zerbitzari batean – ezin da',
  } satisfies Record<TargetBlock, string>,
  noTarget: 'Alde batek ere ez du tokiko karpetarik erakusten.',
  urls: 'URLak (bat lerro bakoitzeko)',
  paste: 'Itsatsi arbeletik',
  pasted: (n: number) =>
    n === 0
      ? 'Arbelean ez dago http(s) helbide berririk.'
      : n === 1
        ? 'Helbide 1 gehitu da arbeletik.'
        : `${n} helbide gehitu dira arbeletik.`,
  pasteFailed: 'Ezin izan da arbela irakurri – itsatsi eremuan zuzenean.',
  startHint: (key: string) =>
    `Enter teklak lerro berri bat hasten du hemen; ${key} laster-teklak deskarga hasten du.`,
  count: (n: number) => (n === 1 ? 'URL 1' : `${n} URL`),
  invalid: (n: number) => `${n} baliogabe`,
  duplicates: (n: number) => (n === 1 ? '1 errepikatuta' : `${n} errepikatuta`),
  tooMany: (max: number) => `${max} baino gehiago – gainerakoak kanpoan uzten dira`,
  line: (n: number, reason: string) => `${n}. lerroa: ${reason}`,
  moreLines: (n: number) => `eta beste ${n}`,
  urlReason: {
    invalid: 'ez da helbide bat',
    scheme: 'http eta https bakarrik',
    noHost: 'ostalari-izenik gabe',
    credentials: 'erabiltzaile-izena edo pasahitza helbidean',
    tooLong: 'luzeegia',
  } satisfies Record<UrlReason, string>,
  preset: 'Aurrezarpena',
  presets: {
    best: 'Bideorik onena',
    video1080mp4: 'Bideoa, gehienez 1080p (mp4)',
    audioMp3: 'Audioa bakarrik (mp3)',
    audioBest: 'Audioa bakarrik (jatorrizkoa, m4a/opus)',
  } satisfies Record<BuiltinPresetId, string>,
  presetCustom: '(zure aukera)',
  ownPreset: (label: string) => `${label} (url-download.json)`,
  ownPresetNote: 'Aurrezarpen honek berak ezartzen ditu formatua eta kalitatea.',
  presetGone: 'Aurrezarpena ez dago jada url-download.json fitxategian.',
  presetProblems: (n: number, file: string) =>
    n === 1
      ? `${file} fitxategiko aurrezarpen 1 ukatu da:`
      : `${file} fitxategiko ${n} aurrezarpen ukatu dira:`,
  presetReason: (id: string, reason: string, option: string) =>
    `${id || '?'}: ${reason}${option ? ` (${option})` : ''}`,
  presetReasons: {
    id: 'identifikatzaile baliogabea',
    label: 'etiketarik gabe',
    duplicate: 'identifikatzailea bi aldiz erabilita',
    tooManyArgs: 'argumentu gehiegi',
    notAllowed: 'onartzen ez den aukera',
    missingValue: 'balioa falta da',
    badValue: 'onartzen ez den balioa',
    unexpectedValue: 'ez du baliorik hartzen',
  } as Readonly<Record<string, string>>,
  presetFileBroken: 'Ezin izan da url-download.json irakurri; alde batera utzi da.',
  content: 'Edukia',
  video: 'Bideoa',
  audioOnly: 'audioa bakarrik',
  maxHeight: 'Gehienez',
  anyHeight: 'edozein',
  height: (h: number) => `${h}p`,
  container: 'Edukiontzia',
  containerAuto: 'jasotzen den bezala',
  containerPrefer: (name: string) => `${name} (hobetsia)`,
  audio: 'Audioa',
  audioBest: 'jatorrizkoa',
  template: 'Fitxategi-izena',
  templateFields: 'Izenerako eremuak',
  templateHelp:
    'Eremuak: %(title)s, %(id)s, %(uploader)s, %(upload_date>%Y-%m-%d)s, %(playlist_index)02d, %(ext)s. Moztu izenburu luzea %(title).100B bidez.',
  example: (name: string) => `adibidez “${name}”`,
  templateReason: {
    empty: 'Txantiloia hutsik dago.',
    tooLong: 'Txantiloia luzeegia da.',
    separator: '“/” edo “\\” ez da onartzen – fitxategiak beti helburu-karpetara doaz.',
    escape:
      '“..”, “~”, “$”, “:” edo hasierako “-” ez da onartzen – fitxategiak helburu-karpetan geratu behar du.',
    character: 'Fitxategi-izenek izan ezin duten karaktere bat.',
    field: '%(title)s bezalako eremu bat ez den “%” bat.',
    extension: 'Txantiloiak .%(ext)s bidez amaitu behar du (eta izen bat izan aurretik).',
  } satisfies Record<TemplateReason, string>,
  playlist: 'Erreprodukzio-zerrenda',
  playlistNo: 'URLaren bideoa bakarrik',
  playlistYes: 'erreprodukzio-zerrenda osoa',
  playlistSubfolder: 'karpeta bat erreprodukzio-zerrenda bakoitzeko',
  extras: 'Gehigarriak',
  subtitles: 'Azpitituluak',
  subLangs: 'Azpitituluen hizkuntzak',
  subLangsBad: 'Hizkuntzak honela: “en” edo “de,en”.',
  embedThumbnail: 'Kapsulatu miniatura',
  embedMetadata: 'Kapsulatu metadatuak',
  overwrite: 'Gainidatzi lehendik dauden fitxategiak',
  login: 'Saio-hasiera',
  cookies: 'Nabigatzaileko cookieak',
  cookiesNone: 'bat ere ez',
  cookiesHint:
    'yt-dlp programak nabigatzaile honen cookieak irakurtzen ditu zure saioa behar duena kargatzeko. Sistemak gako-sortarako sarbidea eska dezake.',
  needsFfmpeg: 'ffmpeg behar du',
  noFfmpeg: 'Ez da ffmpeg aurkitu: audioa bakarrik, mp4/mkv eta kapsulatzea desaktibatuta daude.',
  noJsRuntime:
    'Ez da JavaScript exekuzio-ingurunerik aurkitu (deno edo node) – YouTube webguneak bat behar du.',
  jsTooOld: (name: string, version: string) =>
    `${name} ${version} zaharregia da yt-dlp programarentzat – YouTube webguneak berriago bat behar du.`,
  outdated: (version: string) =>
    `yt-dlp ${version} bertsioak 90 egun baino gehiago ditu – webguneak aldatu egiten dira; eguneratu zure pakete-kudeatzailearekin.`,
  toolState: {
    ok: 'aurkituta',
    missing: 'ez da aurkitu',
    tooOld: 'zaharregia',
    failed: 'ez da abiarazten',
  } satisfies Record<ToolState, string>,
  tool: (name: string, version: string, state: string) =>
    version ? `${name} ${version} – ${state}` : `${name} – ${state}`,
  jsRuntime: 'JavaScript exekuzio-ingurunea',
  rescan: 'Bilatu berriro',
  copyCommand: 'Kopiatu komandoa',
  commandCopied: (shell: string) => `Komandoa arbelean dago, honetarako: ${shell}.`,
  commandNotForShell:
    'cmd.exe programak ezin du komando hau modu seguruan hartu (“%…%” zabaltzen du, baita komatxo artean ere). Aukeratu PowerShell hemen: Ezarpenak → Shell, eta kopiatu berriro – ez da ezer kopiatu.',
  yourShell: 'zure shell-a (sh, zsh, bash)',
  targetByMcp: (client: string) =>
    `“${client}” bezeroak karpeta hau ireki du MCP bidez – egiaztatu helburua deskargatu aurretik.`,
  missingTitle: 'Ez da yt-dlp aurkitu',
  missingIntro:
    'Elkarrizketa-koadro honek yt-dlp programa erabiltzen du, eta hura ez da Files and Folders aplikazioaren parte. Instalatu eta aukeratu “Bilatu berriro”:',
  missingFailed: (path: string) => `yt-dlp aurkitu da, baina ez da abiarazten: ${path}`,
  missingConfigured:
    'Ezarpenetan yt-dlp programarako ezarritako bide-izenak ez darama programa batera.',
  installMac: 'macOS (Homebrew)',
  installWindows: 'Windows (winget)',
  installLinux: 'Linux / edozein sistema (pipx)',
  projectPage: 'Proiektuaren orria',
  missingSetting:
    'Beste leku batean instalatuta? Ezarri bide-izen osoa hemen: Ezarpenak → Tresnak → “yt-dlp (Deskargatu URLetatik)”.',
  rights: 'Zure erantzukizuna da edukia deskargatzeko eskubidea izatea.',
  cancel: 'Utzi',
  start: 'Deskargatu',
  started: (n: number) =>
    n === 1 ? 'URL 1 deskargatzen hasi da.' : `${n} URL deskargatzen hasi da.`,
  done: (files: number, present: number) =>
    `Deskarga amaitu da: ${files === 1 ? 'fitxategi 1' : `${files} fitxategi`}${
      present > 0 ? ` (lehendik zeudenak: ${present})` : ''
    }.`,
  doneWithErrors: (failed: number) =>
    `Deskarga amaitu da – huts egin duten URLak: ${failed} (ikus Atazak).`,
  failed: (reason: string) => `Deskargak huts egin du: ${reason}`,
  cancelled:
    'Deskarga bertan behera utzi da – hasitako fitxategiak .part gisa geratzen dira eta hurrengoan jarraitzen dira.',
};
