import type { TargetBlock, BuiltinPresetId } from '../../features/urldownload/url-download-logic';
import type {
  UrlReason,
  TemplateReason,
  ToolState,
} from '../../core/urldownload/url-download.models';
import type { URL_DOWNLOAD_EN } from '../../features/urldownload/urldownload-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { files as fileCount, form } from './words';

/** "2 URL-a" */
const urls = (n: number) => `${n} ${form(n, { one: 'URL', few: 'URL-a', other: 'URL-ova' })}`;

/** Texts of "Download from URLs" (078). */
export const urlDownload: PartialTranslation<typeof URL_DOWNLOAD_EN> = {
  title: 'Preuzmi s URL-ova',
  searching: 'Traženje programa yt-dlp, ffmpeg i JavaScript okruženja…',
  target: 'Odredište',
  left: 'Lijevo',
  right: 'Desno',
  activePanel: 'aktivni panel',
  targetEntry: (side, path) => `${side} · ${path}`,
  targetBlocked: (side, reason) => `${side} · ${reason}`,
  blocked: {
    noFolder: 'nema mape',
    result: 'kartica rezultata – nije mapa',
    archive: 'u arhivi – nije moguće',
    server: 'na poslužitelju – nije moguće',
  } satisfies Record<TargetBlock, string>,
  noTarget: 'Nijedna strana ne prikazuje lokalnu mapu.',
  urls: 'URL-ovi (po jedan u retku)',
  paste: 'Zalijepi iz međuspremnika',
  pasted: (n) =>
    n === 0
      ? 'U međuspremniku nema nove http(s) adrese.'
      : `Iz međuspremnika ${form(n, { one: 'dodana je', few: 'dodane su', other: 'dodano je' })} ${n} ${form(n, { one: 'adresa', few: 'adrese', other: 'adresa' })}.`,
  pasteFailed: 'Međuspremnik se nije mogao pročitati – umjesto toga zalijepite u polje.',
  startHint: (key) => `Enter ovdje započinje novi redak; ${key} pokreće preuzimanje.`,
  count: (n) => urls(n),
  invalid: (n) => `nevaljano: ${n}`,
  duplicates: (n) => `ponovljeno: ${n}`,
  tooMany: (max) => `više od ${max} – ostatak se izostavlja`,
  line: (n, reason) => `redak ${n}: ${reason}`,
  moreLines: (n) => `i još ${n}`,
  urlReason: {
    invalid: 'nije adresa',
    scheme: 'samo http i https',
    noHost: 'nema naziva poslužitelja',
    credentials: 'korisničko ime ili lozinka u adresi',
    tooLong: 'predugačko',
  } satisfies Record<UrlReason, string>,
  preset: 'Predložak',
  presets: {
    best: 'Najbolji videozapis',
    video1080mp4: 'Videozapis do 1080p (mp4)',
    audioMp3: 'Samo zvuk (mp3)',
    audioBest: 'Samo zvuk (izvorno, m4a/opus)',
  } satisfies Record<BuiltinPresetId, string>,
  presetCustom: '(vlastiti odabir)',
  ownPreset: (label) => `${label} (url-download.json)`,
  ownPresetNote: 'Ovaj predložak sam određuje format i kvalitetu.',
  presetGone: 'Predloška više nema u url-download.json.',
  presetProblems: (n, file) =>
    `${form(n, { one: 'Odbijen je', few: 'Odbijena su', other: 'Odbijeno je' })} ${n} ${form(n, { one: 'predložak', few: 'predloška', other: 'predložaka' })} iz ${file}:`,
  presetReason: (id, reason, option) => `${id || '?'}: ${reason}${option ? ` (${option})` : ''}`,
  presetReasons: {
    id: 'nevaljan ID',
    label: 'nema naziva',
    duplicate: 'ID upotrijebljen dvaput',
    tooManyArgs: 'previše argumenata',
    notAllowed: 'mogućnost nije dopuštena',
    missingValue: 'nedostaje vrijednost',
    badValue: 'vrijednost nije dopuštena',
    unexpectedValue: 'ne prima vrijednost',
  } as Readonly<Record<string, string>>,
  presetFileBroken: 'url-download.json nije se mogao pročitati; datoteka je stavljena na stranu.',
  content: 'Sadržaj',
  video: 'Videozapis',
  audioOnly: 'samo zvuk',
  maxHeight: 'Najviše',
  anyHeight: 'bilo koja',
  height: (h) => `${h}p`,
  container: 'Spremnik',
  containerAuto: 'kako je isporučeno',
  containerPrefer: (name) => `${name} (poželjno)`,
  audio: 'Zvuk',
  audioBest: 'izvorno',
  template: 'Naziv datoteke',
  templateFields: 'Polja za naziv',
  templateHelp:
    'Polja: %(title)s, %(id)s, %(uploader)s, %(upload_date>%Y-%m-%d)s, %(playlist_index)02d, %(ext)s. Dugačak naslov skratite s %(title).100B.',
  example: (name) => `npr. „${name}”`,
  templateReason: {
    empty: 'Predložak naziva je prazan.',
    tooLong: 'Predložak naziva je predugačak.',
    separator: 'Bez „/” ili „\\” – datoteke uvijek idu u odredišnu mapu.',
    escape:
      'Bez „..”, „~”, „$”, „:” i bez „-” na početku – datoteka mora ostati u odredišnoj mapi.',
    character: 'Znak koji nazivi datoteka ne mogu sadržavati.',
    field: 'Znak „%” koji nije polje kao što je %(title)s.',
    extension: 'Predložak mora završavati s .%(ext)s (i imati naziv ispred toga).',
  } satisfies Record<TemplateReason, string>,
  playlist: 'Popis za reprodukciju',
  playlistNo: 'samo videozapis s URL-a',
  playlistYes: 'cijeli popis za reprodukciju',
  playlistSubfolder: 'zasebna mapa za svaki popis',
  extras: 'Dodaci',
  subtitles: 'Podnaslovi',
  subLangs: 'Jezici podnaslova',
  subLangsBad: 'Jezici poput „en” ili „de,en”.',
  embedThumbnail: 'Ugradi minijaturu',
  embedMetadata: 'Ugradi metapodatke',
  overwrite: 'Prebriši postojeće datoteke',
  login: 'Prijava',
  cookies: 'Kolačići iz preglednika',
  cookiesNone: 'bez kolačića',
  cookiesHint:
    'yt-dlp čita kolačiće ovog preglednika da bi učitao ono za što je potrebna vaša prijava. Sustav može zatražiti pristup privjesku ključeva.',
  needsFfmpeg: 'potreban je ffmpeg',
  noFfmpeg: 'ffmpeg nije pronađen: samo zvuk, mp4/mkv i ugrađivanje nisu dostupni.',
  noJsRuntime: 'JavaScript okruženje (deno ili node) nije pronađeno – YouTube ga treba.',
  jsTooOld: (name, version) =>
    `${name} ${version} prestar je za yt-dlp – za YouTube je potrebna novija verzija.`,
  outdated: (version) =>
    `yt-dlp ${version} stariji je od 90 dana – web-mjesta se mijenjaju, ažurirajte ga upraviteljem paketa.`,
  toolState: {
    ok: 'pronađeno',
    missing: 'nije pronađeno',
    tooOld: 'prestaro',
    failed: 'ne pokreće se',
  } satisfies Record<ToolState, string>,
  tool: (name, version, state) =>
    version ? `${name} ${version} – ${state}` : `${name} – ${state}`,
  jsRuntime: 'JavaScript okruženje',
  rescan: 'Traži ponovno',
  copyCommand: 'Kopiraj naredbu',
  commandCopied: (shell) => `Naredba za ${shell} je u međuspremniku.`,
  commandNotForShell:
    'cmd.exe ne može sigurno preuzeti ovu naredbu (proširuje „%…%” čak i unutar navodnika). Odaberite PowerShell u Postavke → Ljuska i kopirajte ponovno – ništa nije kopirano.',
  yourShell: 'vašu ljusku (sh, zsh, bash)',
  targetByMcp: (client) =>
    `„${client}” je otvorio ovu mapu putem MCP-a – prije preuzimanja provjerite odredište.`,
  missingTitle: 'yt-dlp nije pronađen',
  missingIntro:
    'Ovaj dijalog upotrebljava program yt-dlp, koji nije dio aplikacije Files and Folders. Instalirajte ga i odaberite „Traži ponovno”:',
  missingFailed: (path) => `yt-dlp je pronađen, ali se ne pokreće: ${path}`,
  missingConfigured: 'Putanja za yt-dlp u postavkama ne vodi do programa.',
  installMac: 'macOS (Homebrew)',
  installWindows: 'Windows (winget)',
  installLinux: 'Linux / bilo koji sustav (pipx)',
  projectPage: 'Stranica projekta',
  missingSetting:
    'Instalirano je drugdje? Unesite punu putanju u Postavke → Alati → „yt-dlp (Preuzmi s URL-ova)”.',
  rights: 'Sami odgovarate za to da imate pravo preuzeti sadržaj.',
  cancel: 'Odustani',
  start: 'Preuzmi',
  started: (n) =>
    `Pokrenuto je preuzimanje ${n} ${form(n, { one: 'URL-a', few: 'URL-a', other: 'URL-ova' })}.`,
  done: (files, present) =>
    `Preuzimanje je završeno: ${fileCount(files)}${
      present > 0 ? ` (već postoji: ${present})` : ''
    }.`,
  doneWithErrors: (failed) =>
    `Preuzimanje je završeno – neuspjelo: ${urls(failed)} (pogledajte Zadatke).`,
  failed: (reason) => `Preuzimanje nije uspjelo: ${reason}`,
  cancelled:
    'Preuzimanje je prekinuto – započete datoteke ostaju kao .part i nastavljaju se sljedeći put.',
};
