import type { TargetBlock, BuiltinPresetId } from '../../features/urldownload/url-download-logic';
import type {
  UrlReason,
  TemplateReason,
  ToolState,
} from '../../core/urldownload/url-download.models';
import type { URL_DOWNLOAD_EN } from '../../features/urldownload/urldownload-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { files as countedFiles, form, more } from './words';

/** Texty dialogu Stáhnout z URL. */
export const urlDownload: PartialTranslation<typeof URL_DOWNLOAD_EN> = {
  title: 'Stáhnout z URL',
  searching: 'Hledání yt-dlp, ffmpeg a běhového prostředí JavaScriptu…',
  target: 'Cíl',
  left: 'Vlevo',
  right: 'Vpravo',
  activePanel: 'aktivní panel',
  targetEntry: (side: string, path: string) => `${side} · ${path}`,
  targetBlocked: (side: string, reason: string) => `${side} · ${reason}`,
  blocked: {
    noFolder: 'žádná složka',
    result: 'karta výsledků – není to složka',
    archive: 'uvnitř archivu – není možné',
    server: 'na serveru – není možné',
  } satisfies Record<TargetBlock, string>,
  noTarget: 'Žádná strana nezobrazuje místní složku.',
  urls: 'Adresy URL (jedna na řádek)',
  paste: 'Vložit ze schránky',
  pasted: (n: number) =>
    n === 0
      ? 'Ve schránce není žádná nová adresa http(s).'
      : `Ze schránky ${form(n, { one: 'byla přidána', few: 'byly přidány', other: 'bylo přidáno' })} ${n} ${form(n, { one: 'adresa', few: 'adresy', other: 'adres' })}.`,
  pasteFailed: 'Schránku se nepodařilo přečíst – vložte text přímo do pole.',
  startHint: (key: string) => `Enter zde začne nový řádek; ${key} spustí stahování.`,
  count: (n: number) => `${n} URL`,
  invalid: (n: number) =>
    `${n} ${form(n, { one: 'neplatná', few: 'neplatné', other: 'neplatných' })}`,
  duplicates: (n: number) =>
    `${n} ${form(n, { one: 'opakovaná', few: 'opakované', other: 'opakovaných' })}`,
  tooMany: (max: number) => `více než ${max} – zbytek se vynechá`,
  line: (n: number, reason: string) => `řádek ${n}: ${reason}`,
  moreLines: (n: number) => `a ${more(n)}`,
  urlReason: {
    invalid: 'není to adresa',
    scheme: 'jen http a https',
    noHost: 'chybí název serveru',
    credentials: 'uživatelské jméno nebo heslo v adrese',
    tooLong: 'příliš dlouhá',
  } satisfies Record<UrlReason, string>,
  preset: 'Předvolba',
  presets: {
    best: 'Nejlepší video',
    video1080mp4: 'Video do 1080p (mp4)',
    audioMp3: 'Jen zvuk (mp3)',
    audioBest: 'Jen zvuk (původní, m4a/opus)',
  } satisfies Record<BuiltinPresetId, string>,
  presetCustom: '(vlastní volba)',
  ownPreset: (label: string) => `${label} (url-download.json)`,
  ownPresetNote: 'Formát a kvalitu určuje sama tato předvolba.',
  presetGone: 'Předvolba už v url-download.json není.',
  presetProblems: (n: number, file: string) =>
    `V souboru ${file} ${form(n, { one: 'byla odmítnuta', few: 'byly odmítnuty', other: 'bylo odmítnuto' })} ${n} ${form(n, { one: 'předvolba', few: 'předvolby', other: 'předvoleb' })}:`,
  presetReason: (id: string, reason: string, option: string) =>
    `${id || '?'}: ${reason}${option ? ` (${option})` : ''}`,
  presetReasons: {
    id: 'neplatné id',
    label: 'chybí název',
    duplicate: 'id použito dvakrát',
    tooManyArgs: 'příliš mnoho argumentů',
    notAllowed: 'nepovolená volba',
    missingValue: 'chybí hodnota',
    badValue: 'nepovolená hodnota',
    unexpectedValue: 'nepřijímá hodnotu',
  } as Readonly<Record<string, string>>,
  presetFileBroken: 'Soubor url-download.json se nepodařilo přečíst; byl odložen stranou.',
  content: 'Obsah',
  video: 'Video',
  audioOnly: 'jen zvuk',
  maxHeight: 'Nejvýše',
  anyHeight: 'libovolně',
  height: (h: number) => `${h}p`,
  container: 'Kontejner',
  containerAuto: 'jak je dodán',
  containerPrefer: (name: string) => `${name} (přednostně)`,
  audio: 'Zvuk',
  audioBest: 'původní',
  template: 'Název souboru',
  templateFields: 'Pole pro název',
  templateHelp:
    'Pole: %(title)s, %(id)s, %(uploader)s, %(upload_date>%Y-%m-%d)s, %(playlist_index)02d, %(ext)s. Dlouhý název zkrátíte pomocí %(title).100B.',
  example: (name: string) => `např. „${name}“`,
  templateReason: {
    empty: 'Šablona je prázdná.',
    tooLong: 'Šablona je příliš dlouhá.',
    separator: 'Bez „/“ a „\\“ – soubory jdou vždy do cílové složky.',
    escape: 'Bez „..“, „~“, „$“, „:“ a bez „-“ na začátku – soubor musí zůstat v cílové složce.',
    character: 'Znak, který názvy souborů nesmí obsahovat.',
    field: '„%“, které netvoří pole jako %(title)s.',
    extension: 'Šablona musí končit na .%(ext)s (a mít před tím název).',
  } satisfies Record<TemplateReason, string>,
  playlist: 'Playlist',
  playlistNo: 'jen video z této URL',
  playlistYes: 'celý playlist',
  playlistSubfolder: 'složka pro každý playlist',
  extras: 'Doplňky',
  subtitles: 'Titulky',
  subLangs: 'Jazyky titulků',
  subLangsBad: 'Jazyky ve tvaru „en“ nebo „de,en“.',
  embedThumbnail: 'Vložit náhledový obrázek',
  embedMetadata: 'Vložit metadata',
  overwrite: 'Přepsat existující soubory',
  login: 'Přihlášení',
  cookies: 'Cookies z prohlížeče',
  cookiesNone: 'žádné',
  cookiesHint:
    'yt-dlp přečte cookies tohoto prohlížeče, aby načetl obsah vyžadující vaše přihlášení. Systém může požádat o přístup ke klíčence.',
  needsFfmpeg: 'vyžaduje ffmpeg',
  noFfmpeg: 'ffmpeg nebyl nalezen: samotný zvuk, mp4/mkv a vkládání jsou vypnuté.',
  noJsRuntime:
    'Nebylo nalezeno běhové prostředí JavaScriptu (deno nebo node) – YouTube ho vyžaduje.',
  jsTooOld: (name: string, version: string) =>
    `${name} ${version} je pro yt-dlp příliš starý – YouTube vyžaduje novější.`,
  outdated: (version: string) =>
    `yt-dlp ${version} je starší než 90 dní – weby se mění, aktualizujte ho svým správcem balíčků.`,
  toolState: {
    ok: 'nalezeno',
    missing: 'nenalezeno',
    tooOld: 'příliš staré',
    failed: 'nespustí se',
  } satisfies Record<ToolState, string>,
  tool: (name: string, version: string, state: string) =>
    version ? `${name} ${version} – ${state}` : `${name} – ${state}`,
  jsRuntime: 'Běhové prostředí JavaScriptu',
  rescan: 'Hledat znovu',
  copyCommand: 'Kopírovat příkaz',
  commandCopied: (shell: string) => `Příkaz pro ${shell} je ve schránce.`,
  commandNotForShell:
    'cmd.exe nemůže tento příkaz bezpečně převzít (rozvíjí „%…%“ i uvnitř uvozovek). V Nastavení → Shell vyberte PowerShell a zkopírujte znovu – nic nebylo zkopírováno.',
  yourShell: 'váš shell (sh, zsh, bash)',
  targetByMcp: (client: string) =>
    `„${client}“ otevřel tuto složku přes MCP – před stažením zkontrolujte cíl.`,
  missingTitle: 'yt-dlp nebyl nalezen',
  missingIntro:
    'Tento dialog používá program yt-dlp, který není součástí Files and Folders. Nainstalujte ho a zvolte „Hledat znovu“:',
  missingFailed: (path: string) => `yt-dlp byl nalezen, ale nespustí se: ${path}`,
  missingConfigured: 'Cesta k yt-dlp v nastavení nevede k žádnému programu.',
  installMac: 'macOS (Homebrew)',
  installWindows: 'Windows (winget)',
  installLinux: 'Linux / libovolný systém (pipx)',
  projectPage: 'Stránka projektu',
  missingSetting:
    'Je nainstalován jinde? Zadejte úplnou cestu v Nastavení → Nástroje → „yt-dlp (Stáhnout z URL)“.',
  rights: 'Za to, že máte právo obsah stáhnout, odpovídáte vy.',
  cancel: 'Zrušit',
  start: 'Stáhnout',
  started: (n: number) => `Stahování ${n} URL spuštěno.`,
  done: (files: number, present: number) =>
    `Stahování dokončeno: ${countedFiles(files)}${
      present > 0
        ? ` (${present} už ${form(present, { one: 'existoval', few: 'existovaly', other: 'existovalo' })})`
        : ''
    }.`,
  doneWithErrors: (failed: number) =>
    `Stahování dokončeno – ${failed} URL ${form(failed, { one: 'selhala', few: 'selhaly', other: 'selhalo' })} (viz Úlohy).`,
  failed: (reason: string) => `Stahování se nezdařilo: ${reason}`,
  cancelled:
    'Stahování zrušeno – rozpracované soubory zůstávají jako .part a příště se v nich pokračuje.',
};
