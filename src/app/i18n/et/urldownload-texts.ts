import type { TargetBlock, BuiltinPresetId } from '../../features/urldownload/url-download-logic';
import type {
  UrlReason,
  TemplateReason,
  ToolState,
} from '../../core/urldownload/url-download.models';
import type { URL_DOWNLOAD_EN } from '../../features/urldownload/urldownload-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const urlDownload: PartialTranslation<typeof URL_DOWNLOAD_EN> = {
  title: 'Allalaadimine URL-idelt',
  searching: 'Programmide yt-dlp ja ffmpeg ning JavaScripti käituskeskkonna otsimine…',
  target: 'Siht',
  left: 'Vasak',
  right: 'Parem',
  activePanel: 'aktiivne paneel',
  targetEntry: (side: string, path: string) => `${side} · ${path}`,
  targetBlocked: (side: string, reason: string) => `${side} · ${reason}`,
  blocked: {
    noFolder: 'kaust puudub',
    result: 'tulemuste vahekaart – mitte kaust',
    archive: 'arhiivi sees – pole võimalik',
    server: 'serveris – pole võimalik',
  } satisfies Record<TargetBlock, string>,
  noTarget: 'Kumbki pool ei näita kohalikku kausta.',
  urls: 'URL-id (üks reas)',
  paste: 'Kleebi lõikelaualt',
  pasted: (n: number) =>
    n === 0
      ? 'Lõikelaual pole ühtegi uut http(s)-aadressi.'
      : n === 1
        ? 'Lõikelaualt lisati 1 aadress.'
        : `Lõikelaualt lisati ${n} aadressi.`,
  pasteFailed: 'Lõikelauda ei saanud lugeda – kleepige otse väljale.',
  startHint: (key: string) => `Enter alustab siin uut rida; ${key} alustab allalaadimist.`,
  count: (n: number) => (n === 1 ? '1 URL' : `${n} URL-i`),
  invalid: (n: number) => `vigaseid: ${n}`,
  duplicates: (n: number) => `korduvaid: ${n}`,
  tooMany: (max: number) => `rohkem kui ${max} – ülejäänud jäetakse välja`,
  line: (n: number, reason: string) => `rida ${n}: ${reason}`,
  moreLines: (n: number) => `ja veel ${n}`,
  urlReason: {
    invalid: 'ei ole aadress',
    scheme: 'ainult http ja https',
    noHost: 'hosti nimi puudub',
    credentials: 'aadressis on kasutajanimi või parool',
    tooLong: 'liiga pikk',
  } satisfies Record<UrlReason, string>,
  preset: 'Eelseadistus',
  presets: {
    best: 'Parim video',
    video1080mp4: 'Video kuni 1080p (mp4)',
    audioMp3: 'Ainult heli (mp3)',
    audioBest: 'Ainult heli (originaal, m4a/opus)',
  } satisfies Record<BuiltinPresetId, string>,
  presetCustom: '(oma valik)',
  ownPreset: (label: string) => `${label} (url-download.json)`,
  ownPresetNote: 'See eelseadistus määrab vormingu ja kvaliteedi ise.',
  presetGone: 'Seda eelseadistust pole enam failis url-download.json.',
  presetProblems: (n: number, file: string) =>
    n === 1
      ? `Failis ${file} lükati tagasi 1 eelseadistus:`
      : `Failis ${file} lükati tagasi ${n} eelseadistust:`,
  presetReason: (id: string, reason: string, option: string) =>
    `${id || '?'}: ${reason}${option ? ` (${option})` : ''}`,
  presetReasons: {
    id: 'vigane id',
    label: 'silt puudub',
    duplicate: 'id on kasutusel kaks korda',
    tooManyArgs: 'liiga palju argumente',
    notAllowed: 'valik pole lubatud',
    missingValue: 'väärtus puudub',
    badValue: 'väärtus pole lubatud',
    unexpectedValue: 'väärtust ei tohi olla',
  } as Readonly<Record<string, string>>,
  presetFileBroken: 'Faili url-download.json ei saanud lugeda; see pandi kõrvale.',
  content: 'Sisu',
  video: 'Video',
  audioOnly: 'ainult heli',
  maxHeight: 'Kõige rohkem',
  anyHeight: 'mis tahes',
  height: (h: number) => `${h}p`,
  container: 'Konteiner',
  containerAuto: 'nagu saadud',
  containerPrefer: (name: string) => `${name} (eelistatud)`,
  audio: 'Heli',
  audioBest: 'originaal',
  template: 'Faili nimi',
  templateFields: 'Nime väljad',
  templateHelp:
    'Väljad: %(title)s, %(id)s, %(uploader)s, %(upload_date>%Y-%m-%d)s, %(playlist_index)02d, %(ext)s. Pika pealkirja lühendamiseks kasutage %(title).100B.',
  example: (name: string) => `nt „${name}”`,
  templateReason: {
    empty: 'Mall on tühi.',
    tooLong: 'Mall on liiga pikk.',
    separator: 'Märgid „/” ja „\\” pole lubatud – failid lähevad alati sihtkausta.',
    escape: 'Pole lubatud „..”, „~”, „$”, „:” ega alguses olev „-” – fail peab jääma sihtkausta.',
    character: 'Märk, mida failinimes ei tohi olla.',
    field: '„%”, mis pole väli nagu %(title)s.',
    extension: 'Mall peab lõppema väljaga .%(ext)s (ja selle ees peab olema nimi).',
  } satisfies Record<TemplateReason, string>,
  playlist: 'Esitusloend',
  playlistNo: 'ainult URL-i video',
  playlistYes: 'kogu esitusloend',
  playlistSubfolder: 'iga esitusloendi jaoks oma kaust',
  extras: 'Lisad',
  subtitles: 'Subtiitrid',
  subLangs: 'Subtiitrite keeled',
  subLangsBad: 'Keeled kujul „en” või „de,en”.',
  embedThumbnail: 'Manusta pisipilt',
  embedMetadata: 'Manusta metaandmed',
  overwrite: 'Kirjuta olemasolevad failid üle',
  login: 'Sisselogimine',
  cookies: 'Küpsised brauserist',
  cookiesNone: 'puuduvad',
  cookiesHint:
    'yt-dlp loeb selle brauseri küpsiseid, et laadida seda, mis nõuab teie sisselogimist. Süsteem võib küsida luba võtmehoidlale juurdepääsuks.',
  needsFfmpeg: 'vajab programmi ffmpeg',
  noFfmpeg: 'Programmi ffmpeg ei leitud: ainult heli, mp4/mkv ja manustamine pole saadaval.',
  noJsRuntime: 'JavaScripti käituskeskkonda (deno või node) ei leitud – YouTube vajab seda.',
  jsTooOld: (name: string, version: string) =>
    `${name} ${version} on yt-dlp jaoks liiga vana – YouTube vajab uuemat.`,
  outdated: (version: string) =>
    `yt-dlp ${version} on üle 90 päeva vana – saidid muutuvad, uuendage seda oma paketihalduriga.`,
  toolState: {
    ok: 'leitud',
    missing: 'ei leitud',
    tooOld: 'liiga vana',
    failed: 'ei käivitu',
  } satisfies Record<ToolState, string>,
  tool: (name: string, version: string, state: string) =>
    version ? `${name} ${version} – ${state}` : `${name} – ${state}`,
  jsRuntime: 'JavaScripti käituskeskkond',
  rescan: 'Otsi uuesti',
  copyCommand: 'Kopeeri käsk',
  commandCopied: (shell: string) => `Käsk on lõikelaual (kest: ${shell}).`,
  commandNotForShell:
    'cmd.exe ei saa seda käsku ohutult vastu võtta (see asendab „%…%” ka jutumärkide sees). Valige Sätted → Kest alt PowerShell ja kopeerige uuesti – midagi ei kopeeritud.',
  yourShell: 'teie kest (sh, zsh, bash)',
  targetByMcp: (client: string) =>
    `Selle kausta avas MCP kaudu „${client}” – kontrollige enne allalaadimist sihtkohta.`,
  missingTitle: 'Programmi yt-dlp ei leitud',
  missingIntro:
    'See dialoog kasutab programmi yt-dlp, mis ei kuulu rakenduse Files and Folders koosseisu. Installige see ja valige „Otsi uuesti”:',
  missingFailed: (path: string) => `yt-dlp leiti, kuid see ei käivitu: ${path}`,
  missingConfigured: 'Sätetes programmile yt-dlp määratud tee ei vii ühegi programmini.',
  installMac: 'macOS (Homebrew)',
  installWindows: 'Windows (winget)',
  installLinux: 'Linux / mis tahes süsteem (pipx)',
  projectPage: 'Projekti leht',
  missingSetting:
    'Installitud mujale? Määrake täielik tee: Sätted → Tööriistad → „yt-dlp (URL-idelt allalaadimine)”.',
  rights: 'Teie vastutate selle eest, et teil on õigus seda sisu alla laadida.',
  cancel: 'Loobu',
  start: 'Laadi alla',
  started: (n: number) =>
    n === 1 ? 'Algas 1 URL-i allalaadimine.' : `Algas ${n} URL-i allalaadimine.`,
  done: (files: number, present: number) =>
    `Allalaadimine lõppes: ${files === 1 ? '1 fail' : `${files} faili`}${
      present > 0 ? ` (juba olemas: ${present})` : ''
    }.`,
  doneWithErrors: (failed: number) =>
    failed === 1
      ? 'Allalaadimine lõppes – 1 URL nurjus (vt tegumite loendit).'
      : `Allalaadimine lõppes – ${failed} URL-i nurjus (vt tegumite loendit).`,
  failed: (reason: string) => `Allalaadimine nurjus: ${reason}`,
  cancelled:
    'Allalaadimine katkestati – alustatud failid jäävad alles laiendiga .part ja järgmisel korral jätkatakse nendega.',
};
