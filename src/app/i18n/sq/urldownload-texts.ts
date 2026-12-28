import type { TargetBlock, BuiltinPresetId } from '../../features/urldownload/url-download-logic';
import type {
  UrlReason,
  TemplateReason,
  ToolState,
} from '../../core/urldownload/url-download.models';
import type { URL_DOWNLOAD_EN } from '../../features/urldownload/urldownload-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const urlDownload: PartialTranslation<typeof URL_DOWNLOAD_EN> = {
  title: 'Shkarko nga URL-të',
  searching: 'Po kërkohen yt-dlp, ffmpeg dhe një mjedis JavaScript…',
  target: 'Destinacioni',
  left: 'Majtas',
  right: 'Djathtas',
  activePanel: 'paneli aktiv',
  targetEntry: (side: string, path: string) => `${side} · ${path}`,
  targetBlocked: (side: string, reason: string) => `${side} · ${reason}`,
  blocked: {
    noFolder: 'pa dosje',
    result: 'skedë rezultatesh – jo dosje',
    archive: 'brenda një arkivi – nuk është e mundur',
    server: 'në një server – nuk është e mundur',
  } satisfies Record<TargetBlock, string>,
  noTarget: 'Asnjëra anë nuk shfaq një dosje lokale.',
  urls: 'URL-të (një për rresht)',
  paste: 'Ngjit nga kujtesa e fragmenteve',
  pasted: (n: number) =>
    n === 0
      ? 'Kujtesa e fragmenteve nuk përmban adresë të re http(s).'
      : n === 1
        ? 'U shtua 1 adresë nga kujtesa e fragmenteve.'
        : `U shtuan ${n} adresa nga kujtesa e fragmenteve.`,
  pasteFailed: 'Kujtesa e fragmenteve nuk u lexua dot – në vend të kësaj ngjiteni në fushë.',
  startHint: (key: string) => `Këtu Enter nis një rresht të ri; ${key} nis shkarkimin.`,
  count: (n: number) => (n === 1 ? '1 URL' : `${n} URL`),
  invalid: (n: number) => (n === 1 ? '1 e pavlefshme' : `${n} të pavlefshme`),
  duplicates: (n: number) => (n === 1 ? '1 e përsëritur' : `${n} të përsëritura`),
  tooMany: (max: number) => `më shumë se ${max} – të tjerat lihen jashtë`,
  line: (n: number, reason: string) => `rreshti ${n}: ${reason}`,
  moreLines: (n: number) => (n === 1 ? 'dhe 1 tjetër' : `dhe ${n} të tjera`),
  urlReason: {
    invalid: 'nuk është adresë',
    scheme: 'vetëm http dhe https',
    noHost: 'pa emër hosti',
    credentials: 'emër përdoruesi ose fjalëkalim në adresë',
    tooLong: 'tepër e gjatë',
  } satisfies Record<UrlReason, string>,
  preset: 'Shablloni',
  presets: {
    best: 'Videoja më e mirë',
    video1080mp4: 'Video deri në 1080p (mp4)',
    audioMp3: 'Vetëm audio (mp3)',
    audioBest: 'Vetëm audio (origjinale, m4a/opus)',
  } satisfies Record<BuiltinPresetId, string>,
  presetCustom: '(zgjedhja juaj)',
  ownPreset: (label: string) => `${label} (url-download.json)`,
  ownPresetNote: 'Ky shabllon i cakton vetë formatin dhe cilësinë.',
  presetGone: 'Shablloni nuk është më në url-download.json.',
  presetProblems: (n: number, file: string) =>
    n === 1 ? `1 shabllon në ${file} u refuzua:` : `${n} shabllone në ${file} u refuzuan:`,
  presetReason: (id: string, reason: string, option: string) =>
    `${id || '?'}: ${reason}${option ? ` (${option})` : ''}`,
  presetReasons: {
    id: 'id e pavlefshme',
    label: 'pa emërtim',
    duplicate: 'id e përdorur dy herë',
    tooManyArgs: 'tepër shumë argumente',
    notAllowed: 'opsion i palejuar',
    missingValue: 'mungon vlera',
    badValue: 'vlerë e palejuar',
    unexpectedValue: 'nuk pranon vlerë',
  } as Readonly<Record<string, string>>,
  presetFileBroken: 'url-download.json nuk u lexua dot; skedari u la mënjanë.',
  content: 'Përmbajtja',
  video: 'Video',
  audioOnly: 'vetëm audio',
  maxHeight: 'Të shumtën',
  anyHeight: 'pa kufi',
  height: (h: number) => `${h}p`,
  container: 'Kontejneri',
  containerAuto: 'siç ofrohet',
  containerPrefer: (name: string) => `${name} (i parapëlqyer)`,
  audio: 'Audio',
  audioBest: 'origjinale',
  template: 'Emri i skedarit',
  templateFields: 'Fushat për emrin',
  templateHelp:
    'Fushat: %(title)s, %(id)s, %(uploader)s, %(upload_date>%Y-%m-%d)s, %(playlist_index)02d, %(ext)s. Shkurtoni një titull të gjatë me %(title).100B.',
  example: (name: string) => `p.sh. „${name}“`,
  templateReason: {
    empty: 'Modeli është bosh.',
    tooLong: 'Modeli është tepër i gjatë.',
    separator: 'Pa „/“ ose „\\“ – skedarët shkojnë gjithmonë në dosjen e destinacionit.',
    escape:
      'Pa „..“, „~“, „$“, „:“ ose një „-“ në fillim – skedari duhet të mbetet në dosjen e destinacionit.',
    character: 'Një karakter që nuk lejohet në emrat e skedarëve.',
    field: 'Një „%“ që nuk është fushë si %(title)s.',
    extension: 'Modeli duhet të mbarojë me .%(ext)s (dhe të ketë një emër përpara).',
  } satisfies Record<TemplateReason, string>,
  playlist: 'Lista e luajtjes',
  playlistNo: 'vetëm videoja e URL-së',
  playlistYes: 'e gjithë lista e luajtjes',
  playlistSubfolder: 'një dosje për çdo listë luajtjeje',
  extras: 'Shtesa',
  subtitles: 'Titrat',
  subLangs: 'Gjuhët e titrave',
  subLangsBad: 'Gjuhë si „en“ ose „de,en“.',
  embedThumbnail: 'Integro miniaturën',
  embedMetadata: 'Integro metadatat',
  overwrite: 'Mbishkruaj skedarët ekzistues',
  login: 'Hyrja në llogari',
  cookies: 'Cookies nga shfletuesi',
  cookiesNone: 'asnjë',
  cookiesHint:
    'yt-dlp lexon cookies e këtij shfletuesi për të ngarkuar atë që kërkon hyrjen tuaj në llogari. Sistemi mund të kërkojë qasje në zinxhirin e çelësave.',
  needsFfmpeg: 'kërkon ffmpeg',
  noFfmpeg: 'ffmpeg nuk u gjet: vetëm audio, mp4/mkv dhe integrimi janë të çaktivizuara.',
  noJsRuntime: 'Nuk u gjet asnjë mjedis JavaScript (deno ose node) – YouTube kërkon një.',
  jsTooOld: (name: string, version: string) =>
    `${name} ${version} është tepër i vjetër për yt-dlp – YouTube kërkon një më të ri.`,
  outdated: (version: string) =>
    `yt-dlp ${version} është më i vjetër se 90 ditë – faqet ndryshojnë, përditësojeni me menaxherin tuaj të paketave.`,
  toolState: {
    ok: 'u gjet',
    missing: 'nuk u gjet',
    tooOld: 'tepër i vjetër',
    failed: 'nuk niset',
  } satisfies Record<ToolState, string>,
  tool: (name: string, version: string, state: string) =>
    version ? `${name} ${version} – ${state}` : `${name} – ${state}`,
  jsRuntime: 'Mjedisi JavaScript',
  rescan: 'Kërko përsëri',
  copyCommand: 'Kopjo komandën',
  commandCopied: (shell: string) => `Komanda për ${shell} ndodhet në kujtesën e fragmenteve.`,
  commandNotForShell:
    'cmd.exe nuk mund ta marrë këtë komandë në mënyrë të sigurt (e zgjeron „%…%“ edhe brenda thonjëzave). Zgjidhni PowerShell te Cilësimet → Shell dhe kopjojeni përsëri – nuk u kopjua asgjë.',
  yourShell: 'shell-in tuaj (sh, zsh, bash)',
  targetByMcp: (client: string) =>
    `„${client}“ e hapi këtë dosje përmes MCP – kontrolloni destinacionin para se të shkarkoni.`,
  missingTitle: 'yt-dlp nuk u gjet',
  missingIntro:
    'Ky dialog përdor programin yt-dlp, i cili nuk është pjesë e Files and Folders. Instalojeni dhe zgjidhni „Kërko përsëri“:',
  missingFailed: (path: string) => `yt-dlp u gjet, por nuk niset: ${path}`,
  missingConfigured: 'Shtegu i caktuar për yt-dlp te cilësimet nuk të çon te një program.',
  installMac: 'macOS (Homebrew)',
  installWindows: 'Windows (winget)',
  installLinux: 'Linux / çdo sistem (pipx)',
  projectPage: 'Faqja e projektit',
  missingSetting:
    'E keni instaluar diku tjetër? Vendosni shtegun e plotë te Cilësimet → Mjetet → „yt-dlp (Shkarko nga URL-të)“.',
  rights: 'Ju jeni përgjegjës që të keni të drejtë ta shkarkoni përmbajtjen.',
  cancel: 'Anulo',
  start: 'Shkarko',
  started: (n: number) =>
    n === 1 ? 'Nisi shkarkimi i 1 URL-je.' : `Nisi shkarkimi i ${n} URL-ve.`,
  done: (files: number, present: number) =>
    `Shkarkimi përfundoi: ${files === 1 ? '1 skedar' : `${files} skedarë`}${
      present > 0 ? ` (ekzistonin tashmë: ${present})` : ''
    }.`,
  doneWithErrors: (failed: number) =>
    failed === 1
      ? 'Shkarkimi përfundoi – 1 URL dështoi (shihni Detyrat).'
      : `Shkarkimi përfundoi – ${failed} URL dështuan (shihni Detyrat).`,
  failed: (reason: string) => `Shkarkimi dështoi: ${reason}`,
  cancelled: 'Shkarkimi u anulua – skedarët e nisur mbeten si .part dhe vazhdohen herën tjetër.',
};
