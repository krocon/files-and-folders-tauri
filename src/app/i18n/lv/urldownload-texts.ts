import type { TargetBlock, BuiltinPresetId } from '../../features/urldownload/url-download-logic';
import type {
  UrlReason,
  TemplateReason,
  ToolState,
} from '../../core/urldownload/url-download.models';
import type { URL_DOWNLOAD_EN } from '../../features/urldownload/urldownload-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { files as countFiles, form } from './words';

export const urlDownload: PartialTranslation<typeof URL_DOWNLOAD_EN> = {
  title: 'Lejupielādēt no URL',
  searching: 'Meklē yt-dlp, ffmpeg un JavaScript izpildvidi…',
  target: 'Mērķis',
  left: 'Kreisā puse',
  right: 'Labā puse',
  activePanel: 'aktīvais panelis',
  targetEntry: (side: string, path: string) => `${side} · ${path}`,
  targetBlocked: (side: string, reason: string) => `${side} · ${reason}`,
  blocked: {
    noFolder: 'nav mapes',
    result: 'rezultātu cilne – nav mape',
    archive: 'arhīvā – nav iespējams',
    server: 'serverī – nav iespējams',
  } satisfies Record<TargetBlock, string>,
  noTarget: 'Nevienā pusē nav parādīta vietēja mape.',
  urls: 'URL (pa vienam katrā rindā)',
  paste: 'Ielīmēt no starpliktuves',
  pasted: (n: number) =>
    n === 0
      ? 'Starpliktuvē nav jaunas http(s) adreses.'
      : form(n, {
          one: `No starpliktuves pievienota ${n} adrese.`,
          other: `No starpliktuves pievienotas ${n} adreses.`,
        }),
  pasteFailed: 'Starpliktuvi nevarēja nolasīt – tā vietā ielīmējiet laukā.',
  startHint: (key: string) => `Enter šeit sāk jaunu rindu; ${key} sāk lejupielādi.`,
  count: (n: number) => `${n} URL`,
  invalid: (n: number) => `nederīgi: ${n}`,
  duplicates: (n: number) => `atkārtoti: ${n}`,
  tooMany: (max: number) => `vairāk nekā ${max} – pārējie tiek izlaisti`,
  line: (n: number, reason: string) => `${n}. rinda: ${reason}`,
  moreLines: (n: number) => `un vēl ${n}`,
  urlReason: {
    invalid: 'nav adrese',
    scheme: 'tikai http un https',
    noHost: 'nav servera nosaukuma',
    credentials: 'adresē ir lietotājvārds vai parole',
    tooLong: 'pārāk gara',
  } satisfies Record<UrlReason, string>,
  preset: 'Sagatave',
  presets: {
    best: 'Labākais video',
    video1080mp4: 'Video līdz 1080p (mp4)',
    audioMp3: 'Tikai audio (mp3)',
    audioBest: 'Tikai audio (oriģināls, m4a/opus)',
  } satisfies Record<BuiltinPresetId, string>,
  presetCustom: '(sava izvēle)',
  ownPreset: (label: string) => `${label} (url-download.json)`,
  ownPresetNote: 'Šī sagatave pati nosaka formātu un kvalitāti.',
  presetGone: 'Šīs sagataves vairs nav failā url-download.json.',
  presetProblems: (n: number, file: string) =>
    form(n, {
      one: `Noraidīta ${n} sagatave failā ${file}:`,
      other: `Noraidītas ${n} sagataves failā ${file}:`,
    }),
  presetReason: (id: string, reason: string, option: string) =>
    `${id || '?'}: ${reason}${option ? ` (${option})` : ''}`,
  presetReasons: {
    id: 'nederīgs ID',
    label: 'nav nosaukuma',
    duplicate: 'ID izmantots divreiz',
    tooManyArgs: 'pārāk daudz argumentu',
    notAllowed: 'opcija nav atļauta',
    missingValue: 'trūkst vērtības',
    badValue: 'vērtība nav atļauta',
    unexpectedValue: 'vērtību nevar norādīt',
  } as Readonly<Record<string, string>>,
  presetFileBroken: 'url-download.json nevarēja nolasīt; fails ir nolikts malā.',
  content: 'Saturs',
  video: 'Video',
  audioOnly: 'tikai audio',
  maxHeight: 'Ne vairāk kā',
  anyHeight: 'jebkurš',
  height: (h: number) => `${h}p`,
  container: 'Konteiners',
  containerAuto: 'kā piegādāts',
  containerPrefer: (name: string) => `${name} (vēlamais)`,
  audio: 'Audio',
  audioBest: 'oriģināls',
  template: 'Faila nosaukums',
  templateFields: 'Lauki nosaukumam',
  templateHelp:
    'Lauki: %(title)s, %(id)s, %(uploader)s, %(upload_date>%Y-%m-%d)s, %(playlist_index)02d, %(ext)s. Garu nosaukumu saīsina ar %(title).100B.',
  example: (name: string) => `piem., „${name}”`,
  templateReason: {
    empty: 'Veidne ir tukša.',
    tooLong: 'Veidne ir pārāk gara.',
    separator: 'Bez „/” un „\\” – faili vienmēr nonāk mērķa mapē.',
    escape: 'Bez „..”, „~”, „$”, „:” un „-” sākumā – failam jāpaliek mērķa mapē.',
    character: 'Rakstzīme, kas failu nosaukumos nav atļauta.',
    field: '„%”, kas nav lauks, piemēram, %(title)s.',
    extension: 'Veidnei jābeidzas ar .%(ext)s (un pirms tā jābūt nosaukumam).',
  } satisfies Record<TemplateReason, string>,
  playlist: 'Atskaņošanas saraksts',
  playlistNo: 'tikai šī URL video',
  playlistYes: 'viss atskaņošanas saraksts',
  playlistSubfolder: 'katram atskaņošanas sarakstam sava mape',
  extras: 'Papildus',
  subtitles: 'Subtitri',
  subLangs: 'Subtitru valodas',
  subLangsBad: 'Valodas formātā „en” vai „de,en”.',
  embedThumbnail: 'Iegult sīktēlu',
  embedMetadata: 'Iegult metadatus',
  overwrite: 'Pārrakstīt esošos failus',
  login: 'Pieteikšanās',
  cookies: 'Sīkfaili no pārlūka',
  cookiesNone: 'nav',
  cookiesHint:
    'yt-dlp nolasa šī pārlūka sīkfailus, lai ielādētu to, kam vajadzīga jūsu pieteikšanās. Sistēma var lūgt piekļuvi atslēgu saišķim.',
  needsFfmpeg: 'vajadzīgs ffmpeg',
  noFfmpeg: 'ffmpeg nav atrasts: tikai audio, mp4/mkv un iegulšana ir izslēgti.',
  noJsRuntime: 'Nav atrasta JavaScript izpildvide (deno vai node) – YouTube to prasa.',
  jsTooOld: (name: string, version: string) =>
    `${name} ${version} ir pārāk vecs programmai yt-dlp – YouTube prasa jaunāku.`,
  outdated: (version: string) =>
    `yt-dlp ${version} ir vecāks par 90 dienām – vietnes mainās, atjauniniet to ar savu pakotņu pārvaldnieku.`,
  toolState: {
    ok: 'atrasts',
    missing: 'nav atrasts',
    tooOld: 'pārāk vecs',
    failed: 'nevar palaist',
  } satisfies Record<ToolState, string>,
  tool: (name: string, version: string, state: string) =>
    version ? `${name} ${version} – ${state}` : `${name} – ${state}`,
  jsRuntime: 'JavaScript izpildvide',
  rescan: 'Meklēt vēlreiz',
  copyCommand: 'Kopēt komandu',
  commandCopied: (shell: string) => `Komanda čaulai ${shell} ir starpliktuvē.`,
  commandNotForShell:
    'cmd.exe šo komandu nevar droši pieņemt (tā izvērš „%…%” pat pēdiņās). Sadaļā Iestatījumi → Čaula izvēlieties PowerShell un kopējiet vēlreiz – nekas netika nokopēts.',
  yourShell: 'jūsu čaula (sh, zsh, bash)',
  targetByMcp: (client: string) =>
    `„${client}” atvēra šo mapi ar MCP – pirms lejupielādes pārbaudiet mērķi.`,
  missingTitle: 'yt-dlp nav atrasts',
  missingIntro:
    'Šis dialoglodziņš izmanto programmu yt-dlp, kas nav Files and Folders sastāvdaļa. Instalējiet to un izvēlieties „Meklēt vēlreiz”:',
  missingFailed: (path: string) => `yt-dlp ir atrasts, bet to nevar palaist: ${path}`,
  missingConfigured: 'Iestatījumos norādītajā yt-dlp ceļā nav programmas.',
  installMac: 'macOS (Homebrew)',
  installWindows: 'Windows (winget)',
  installLinux: 'Linux / jebkura sistēma (pipx)',
  projectPage: 'Projekta lapa',
  missingSetting:
    'Vai tas ir instalēts citur? Norādiet pilno ceļu sadaļā Iestatījumi → Rīki → „yt-dlp (Lejupielādēt no URL)”.',
  rights: 'Jūs pats atbildat par to, vai jums ir tiesības lejupielādēt šo saturu.',
  cancel: 'Atcelt',
  start: 'Lejupielādēt',
  started: (n: number) => `Sākta ${n} URL lejupielāde.`,
  done: (files: number, present: number) =>
    `Lejupielāde pabeigta: ${countFiles(files)}${present > 0 ? ` (jau bija: ${present})` : ''}.`,
  doneWithErrors: (failed: number) =>
    `Lejupielāde pabeigta – neizdevās ${failed} URL (skatiet „Uzdevumi”).`,
  failed: (reason: string) => `Lejupielāde neizdevās: ${reason}`,
  cancelled: 'Lejupielāde atcelta – iesāktie faili paliek kā .part un nākamreiz tiek turpināti.',
};
