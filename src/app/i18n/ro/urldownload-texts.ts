import type { TargetBlock, BuiltinPresetId } from '../../features/urldownload/url-download-logic';
import type {
  UrlReason,
  TemplateReason,
  ToolState,
} from '../../core/urldownload/url-download.models';
import type { URL_DOWNLOAD_EN } from '../../features/urldownload/urldownload-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted, files as countFiles, form } from './words';

const urls = counted('URL', 'URL-uri');

export const urlDownload: PartialTranslation<typeof URL_DOWNLOAD_EN> = {
  title: 'Descarcă de la URL-uri',
  searching: 'Se caută yt-dlp, ffmpeg și un mediu JavaScript…',
  target: 'Destinație',
  left: 'Stânga',
  right: 'Dreapta',
  activePanel: 'panoul activ',
  targetEntry: (side: string, path: string) => `${side} · ${path}`,
  targetBlocked: (side: string, reason: string) => `${side} · ${reason}`,
  blocked: {
    noFolder: 'niciun dosar',
    result: 'o filă de rezultate – nu un dosar',
    archive: 'în interiorul unei arhive – nu este posibil',
    server: 'pe un server – nu este posibil',
  } satisfies Record<TargetBlock, string>,
  noTarget: 'Niciunul dintre panouri nu afișează un dosar local.',
  urls: 'URL-uri (câte unul pe rând)',
  paste: 'Lipește din clipboard',
  pasted: (n: number) =>
    n === 0
      ? 'Clipboardul nu conține nicio adresă http(s) nouă.'
      : `${counted('adresă adăugată', 'adrese adăugate')(n)} din clipboard.`,
  pasteFailed: 'Clipboardul nu a putut fi citit – lipiți direct în câmp.',
  startHint: (key: string) => `Enter începe aici un rând nou; ${key} pornește descărcarea.`,
  count: (n: number) => urls(n),
  invalid: (n: number) => `${n} ${form(n, { one: 'nevalid', other: 'nevalide' })}`,
  duplicates: (n: number) => `${n} ${form(n, { one: 'repetat', other: 'repetate' })}`,
  tooMany: (max: number) => `mai mult de ${max} – restul este omis`,
  line: (n: number, reason: string) => `rândul ${n}: ${reason}`,
  moreLines: (n: number) => `și încă ${n}`,
  urlReason: {
    invalid: 'nu este o adresă',
    scheme: 'doar http și https',
    noHost: 'fără nume de server',
    credentials: 'nume de utilizator sau parolă în adresă',
    tooLong: 'prea lung',
  } satisfies Record<UrlReason, string>,
  preset: 'Presetare',
  presets: {
    best: 'Cel mai bun video',
    video1080mp4: 'Video până la 1080p (mp4)',
    audioMp3: 'Doar audio (mp3)',
    audioBest: 'Doar audio (original, m4a/opus)',
  } satisfies Record<BuiltinPresetId, string>,
  presetCustom: '(alegere proprie)',
  ownPreset: (label: string) => `${label} (url-download.json)`,
  ownPresetNote: 'Această presetare stabilește singură formatul și calitatea.',
  presetGone: 'Presetarea nu se mai află în url-download.json.',
  presetProblems: (n: number, file: string) =>
    `${counted('presetare', 'presetări')(n)} din ${file} ${form(n, { one: 'a fost respinsă', other: 'au fost respinse' })}:`,
  presetReason: (id: string, reason: string, option: string) =>
    `${id || '?'}: ${reason}${option ? ` (${option})` : ''}`,
  presetReasons: {
    id: 'id nevalid',
    label: 'fără etichetă',
    duplicate: 'id folosit de două ori',
    tooManyArgs: 'prea multe argumente',
    notAllowed: 'opțiune nepermisă',
    missingValue: 'lipsește valoarea',
    badValue: 'valoare nepermisă',
    unexpectedValue: 'nu acceptă nicio valoare',
  } as Readonly<Record<string, string>>,
  presetFileBroken: 'url-download.json nu a putut fi citit; fișierul a fost pus deoparte.',
  content: 'Conținut',
  video: 'Video',
  audioOnly: 'doar audio',
  maxHeight: 'Cel mult',
  anyHeight: 'oricât',
  height: (h: number) => `${h}p`,
  container: 'Container',
  containerAuto: 'așa cum este furnizat',
  containerPrefer: (name: string) => `${name} (preferat)`,
  audio: 'Audio',
  audioBest: 'original',
  template: 'Numele fișierului',
  templateFields: 'Câmpuri pentru nume',
  templateHelp:
    'Câmpuri: %(title)s, %(id)s, %(uploader)s, %(upload_date>%Y-%m-%d)s, %(playlist_index)02d, %(ext)s. Un titlu lung se scurtează cu %(title).100B.',
  example: (name: string) => `de ex. „${name}”`,
  templateReason: {
    empty: 'Șablonul este gol.',
    tooLong: 'Șablonul este prea lung.',
    separator: 'Fără „/” sau „\\” – fișierele ajung întotdeauna în dosarul de destinație.',
    escape:
      'Fără „..”, „~”, „$”, „:” sau „-” la început – fișierul trebuie să rămână în dosarul de destinație.',
    character: 'Un caracter care nu este permis în numele fișierelor.',
    field: 'Un „%” care nu este un câmp ca %(title)s.',
    extension: 'Șablonul trebuie să se termine cu .%(ext)s (și să aibă un nume înainte).',
  } satisfies Record<TemplateReason, string>,
  playlist: 'Listă de redare',
  playlistNo: 'doar videoclipul de la URL',
  playlistYes: 'toată lista de redare',
  playlistSubfolder: 'câte un dosar pentru fiecare listă de redare',
  extras: 'Suplimente',
  subtitles: 'Subtitrări',
  subLangs: 'Limbile subtitrărilor',
  subLangsBad: 'Limbi precum „en” sau „de,en”.',
  embedThumbnail: 'Încorporează miniatura',
  embedMetadata: 'Încorporează metadatele',
  overwrite: 'Suprascrie fișierele existente',
  login: 'Autentificare',
  cookies: 'Cookie-uri din browser',
  cookiesNone: 'niciunul',
  cookiesHint:
    'yt-dlp citește cookie-urile acestui browser pentru a încărca ce necesită autentificarea dvs. Sistemul poate cere accesul la portchei.',
  needsFfmpeg: 'necesită ffmpeg',
  noFfmpeg: 'ffmpeg nu a fost găsit: doar audio, mp4/mkv și încorporarea sunt dezactivate.',
  noJsRuntime:
    'Nu a fost găsit niciun mediu JavaScript (deno sau node) – YouTube are nevoie de unul.',
  jsTooOld: (name: string, version: string) =>
    `${name} ${version} este prea vechi pentru yt-dlp – YouTube are nevoie de o versiune mai nouă.`,
  outdated: (version: string) =>
    `yt-dlp ${version} are o vechime de peste 90 de zile – site-urile se schimbă; actualizați-l cu managerul de pachete.`,
  toolState: {
    ok: 'găsit',
    missing: 'negăsit',
    tooOld: 'prea vechi',
    failed: 'nu pornește',
  } satisfies Record<ToolState, string>,
  tool: (name: string, version: string, state: string) =>
    version ? `${name} ${version} – ${state}` : `${name} – ${state}`,
  jsRuntime: 'Mediu JavaScript',
  rescan: 'Caută din nou',
  copyCommand: 'Copiază comanda',
  commandCopied: (shell: string) => `Comanda pentru ${shell} se află în clipboard.`,
  commandNotForShell:
    'cmd.exe nu poate primi în siguranță această comandă (înlocuiește „%…%” chiar și între ghilimele). Alegeți PowerShell în Setări → Shell și copiați din nou – nu s-a copiat nimic.',
  yourShell: 'shell-ul dvs. (sh, zsh, bash)',
  targetByMcp: (client: string) =>
    `„${client}” a deschis acest dosar prin MCP – verificați destinația înainte de a descărca.`,
  missingTitle: 'yt-dlp nu a fost găsit',
  missingIntro:
    'Această fereastră folosește programul yt-dlp, care nu face parte din Files and Folders. Instalați-l și alegeți „Caută din nou”:',
  missingFailed: (path: string) => `yt-dlp a fost găsit, dar nu pornește: ${path}`,
  missingConfigured: 'Calea indicată în setări pentru yt-dlp nu duce la un program.',
  installMac: 'macOS (Homebrew)',
  installWindows: 'Windows (winget)',
  installLinux: 'Linux / orice sistem (pipx)',
  projectPage: 'Pagina proiectului',
  missingSetting:
    'Este instalat în altă parte? Indicați calea completă în Setări → Instrumente → „yt-dlp (Descarcă de la URL-uri)”.',
  rights: 'Dvs. răspundeți pentru dreptul de a descărca acest conținut.',
  cancel: 'Anulează',
  start: 'Descarcă',
  started: (n: number) => `A început descărcarea: ${urls(n)}.`,
  done: (files: number, present: number) =>
    `Descărcare încheiată: ${countFiles(files)}${
      present > 0
        ? ` (${present} deja ${form(present, { one: 'existent', other: 'existente' })})`
        : ''
    }.`,
  doneWithErrors: (failed: number) =>
    `Descărcare încheiată – ${urls(failed)} ${form(failed, { one: 'a eșuat', other: 'au eșuat' })} (vedeți Activități).`,
  failed: (reason: string) => `Descărcarea a eșuat: ${reason}`,
  cancelled:
    'Descărcare anulată – fișierele începute rămân ca .part și sunt continuate data viitoare.',
};
