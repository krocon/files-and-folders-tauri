import type { TargetBlock, BuiltinPresetId } from '../../features/urldownload/url-download-logic';
import type {
  UrlReason,
  TemplateReason,
  ToolState,
} from '../../core/urldownload/url-download.models';
import type { URL_DOWNLOAD_EN } from '../../features/urldownload/urldownload-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { files as fileCount, form } from './words';

/** Texts of "Download from URLs" (078). */
export const urlDownload: PartialTranslation<typeof URL_DOWNLOAD_EN> = {
  title: 'Stiahnuť z adries URL',
  searching: 'Hľadá sa yt-dlp, ffmpeg a prostredie JavaScriptu…',
  target: 'Cieľ',
  left: 'Vľavo',
  right: 'Vpravo',
  activePanel: 'aktívny panel',
  targetEntry: (side: string, path: string) => `${side} · ${path}`,
  targetBlocked: (side: string, reason: string) => `${side} · ${reason}`,
  blocked: {
    noFolder: 'žiadny priečinok',
    result: 'karta výsledkov – nie priečinok',
    archive: 'v archíve – nie je možné',
    server: 'na serveri – nie je možné',
  } satisfies Record<TargetBlock, string>,
  noTarget: 'Ani jedna strana nezobrazuje lokálny priečinok.',
  urls: 'Adresy URL (jedna na riadok)',
  paste: 'Prilepiť zo schránky',
  pasted: (n: number) =>
    n === 0
      ? 'V schránke nie je žiadna nová adresa http(s).'
      : form(n, {
          one: `Zo schránky pridaná ${n} adresa.`,
          few: `Zo schránky pridané ${n} adresy.`,
          other: `Zo schránky pridaných ${n} adries.`,
        }),
  pasteFailed: 'Schránku sa nepodarilo prečítať – prilepte adresy priamo do poľa.',
  startHint: (key: string) => `Enter tu začne nový riadok; ${key} spustí sťahovanie.`,
  count: (n: number) =>
    `${n} ${form(n, { one: 'adresa URL', few: 'adresy URL', other: 'adries URL' })}`,
  invalid: (n: number) =>
    `${n} ${form(n, { one: 'neplatná', few: 'neplatné', other: 'neplatných' })}`,
  duplicates: (n: number) =>
    `${n} ${form(n, { one: 'opakovaná', few: 'opakované', other: 'opakovaných' })}`,
  tooMany: (max: number) => `viac ako ${max} – zvyšok sa vynechá`,
  line: (n: number, reason: string) => `riadok ${n}: ${reason}`,
  moreLines: (n: number) => `a ${n} ${form(n, { one: 'ďalší', few: 'ďalšie', other: 'ďalších' })}`,
  urlReason: {
    invalid: 'nie je adresa',
    scheme: 'iba http a https',
    noHost: 'chýba názov servera',
    credentials: 'meno používateľa alebo heslo v adrese',
    tooLong: 'príliš dlhá',
  } satisfies Record<UrlReason, string>,
  preset: 'Predvoľba',
  presets: {
    best: 'Najlepšie video',
    video1080mp4: 'Video do 1080p (mp4)',
    audioMp3: 'Iba zvuk (mp3)',
    audioBest: 'Iba zvuk (pôvodný, m4a/opus)',
  } satisfies Record<BuiltinPresetId, string>,
  presetCustom: '(vlastný výber)',
  ownPreset: (label: string) => `${label} (url-download.json)`,
  ownPresetNote: 'Táto predvoľba určuje formát a kvalitu sama.',
  presetGone: 'Predvoľba už v súbore url-download.json nie je.',
  presetProblems: (n: number, file: string) =>
    form(n, {
      one: `V súbore ${file} bola odmietnutá ${n} predvoľba:`,
      few: `V súbore ${file} boli odmietnuté ${n} predvoľby:`,
      other: `V súbore ${file} bolo odmietnutých ${n} predvolieb:`,
    }),
  presetReason: (id: string, reason: string, option: string) =>
    `${id || '?'}: ${reason}${option ? ` (${option})` : ''}`,
  presetReasons: {
    id: 'neplatné id',
    label: 'chýba názov',
    duplicate: 'id použité dvakrát',
    tooManyArgs: 'príliš veľa argumentov',
    notAllowed: 'nepovolená možnosť',
    missingValue: 'chýba hodnota',
    badValue: 'nepovolená hodnota',
    unexpectedValue: 'neprijíma hodnotu',
  } as Readonly<Record<string, string>>,
  presetFileBroken: 'Súbor url-download.json sa nepodarilo prečítať; bol odložený nabok.',
  content: 'Obsah',
  video: 'Video',
  audioOnly: 'iba zvuk',
  maxHeight: 'Najviac',
  anyHeight: 'ľubovoľne',
  height: (h: number) => `${h}p`,
  container: 'Kontajner',
  containerAuto: 'tak, ako príde',
  containerPrefer: (name: string) => `${name} (uprednostniť)`,
  audio: 'Zvuk',
  audioBest: 'pôvodný',
  template: 'Názov súboru',
  templateFields: 'Polia pre názov',
  templateHelp:
    'Polia: %(title)s, %(id)s, %(uploader)s, %(upload_date>%Y-%m-%d)s, %(playlist_index)02d, %(ext)s. Dlhý názov skrátite pomocou %(title).100B.',
  example: (name: string) => `napr. „${name}“`,
  templateReason: {
    empty: 'Šablóna je prázdna.',
    tooLong: 'Šablóna je príliš dlhá.',
    separator: 'Bez „/“ a „\\“ – súbory sa vždy ukladajú do cieľového priečinka.',
    escape: 'Bez „..“, „~“, „$“, „:“ a „-“ na začiatku – súbor musí zostať v cieľovom priečinku.',
    character: 'Znak, ktorý názvy súborov nesmú obsahovať.',
    field: '„%“, ktoré nie je pole ako %(title)s.',
    extension: 'Šablóna sa musí končiť na .%(ext)s (a pred tým mať názov).',
  } satisfies Record<TemplateReason, string>,
  playlist: 'Playlist',
  playlistNo: 'iba video z adresy URL',
  playlistYes: 'celý playlist',
  playlistSubfolder: 'priečinok pre každý playlist',
  extras: 'Doplnky',
  subtitles: 'Titulky',
  subLangs: 'Jazyky titulkov',
  subLangsBad: 'Jazyky ako „en“ alebo „de,en“.',
  embedThumbnail: 'Vložiť miniatúru',
  embedMetadata: 'Vložiť metaúdaje',
  overwrite: 'Prepísať existujúce súbory',
  login: 'Prihlásenie',
  cookies: 'Súbory cookie z prehliadača',
  cookiesNone: 'žiadne',
  cookiesHint:
    'yt-dlp prečíta súbory cookie tohto prehliadača, aby stiahol obsah, ktorý vyžaduje vaše prihlásenie. Systém si môže vyžiadať prístup ku kľúčenke.',
  needsFfmpeg: 'vyžaduje ffmpeg',
  noFfmpeg: 'ffmpeg sa nenašiel: iba zvuk, mp4/mkv a vkladanie sú vypnuté.',
  noJsRuntime: 'Nenašlo sa žiadne prostredie JavaScriptu (deno alebo node) – YouTube ho potrebuje.',
  jsTooOld: (name: string, version: string) =>
    `${name} ${version} je pre yt-dlp príliš starý – YouTube potrebuje novší.`,
  outdated: (version: string) =>
    `yt-dlp ${version} je starší ako 90 dní – stránky sa menia, aktualizujte ho svojím správcom balíkov.`,
  toolState: {
    ok: 'nájdený',
    missing: 'nenájdený',
    tooOld: 'príliš starý',
    failed: 'nedá sa spustiť',
  } satisfies Record<ToolState, string>,
  tool: (name: string, version: string, state: string) =>
    version ? `${name} ${version} – ${state}` : `${name} – ${state}`,
  jsRuntime: 'Prostredie JavaScriptu',
  rescan: 'Hľadať znova',
  copyCommand: 'Kopírovať príkaz',
  commandCopied: (shell: string) => `Príkaz pre ${shell} je v schránke.`,
  commandNotForShell:
    'cmd.exe nedokáže tento príkaz bezpečne prevziať („%…%“ rozvinie aj v úvodzovkách). V časti Nastavenia → Shell vyberte PowerShell a kopírujte znova – nič sa neskopírovalo.',
  yourShell: 'váš shell (sh, zsh, bash)',
  targetByMcp: (client: string) =>
    `Tento priečinok otvoril klient „${client}“ cez MCP – pred sťahovaním skontrolujte cieľ.`,
  missingTitle: 'yt-dlp sa nenašiel',
  missingIntro:
    'Toto okno používa program yt-dlp, ktorý nie je súčasťou Files and Folders. Nainštalujte ho a vyberte „Hľadať znova“:',
  missingFailed: (path: string) => `yt-dlp sa našiel, ale nedá sa spustiť: ${path}`,
  missingConfigured: 'Cesta k yt-dlp zadaná v nastaveniach nevedie k programu.',
  installMac: 'macOS (Homebrew)',
  installWindows: 'Windows (winget)',
  installLinux: 'Linux / ľubovoľný systém (pipx)',
  projectPage: 'Stránka projektu',
  missingSetting:
    'Je nainštalovaný inde? Zadajte úplnú cestu v časti Nastavenia → Nástroje → „yt-dlp (Stiahnuť z adries URL)“.',
  rights: 'Za to, že máte právo obsah stiahnuť, zodpovedáte vy.',
  cancel: 'Zrušiť',
  start: 'Stiahnuť',
  started: (n: number) =>
    `Sťahovanie spustené: ${n} ${form(n, { one: 'adresa URL', few: 'adresy URL', other: 'adries URL' })}.`,
  done: (files: number, present: number) =>
    `Sťahovanie dokončené: ${fileCount(files)}${present > 0 ? ` (už existujúce: ${present})` : ''}.`,
  doneWithErrors: (failed: number) =>
    `Sťahovanie dokončené – ${form(failed, {
      one: `zlyhala ${failed} adresa URL`,
      few: `zlyhali ${failed} adresy URL`,
      other: `zlyhalo ${failed} adries URL`,
    })} (pozrite Úlohy).`,
  failed: (reason: string) => `Sťahovanie zlyhalo: ${reason}`,
  cancelled:
    'Sťahovanie zrušené – rozpracované súbory zostanú ako .part a nabudúce sa v nich bude pokračovať.',
};
