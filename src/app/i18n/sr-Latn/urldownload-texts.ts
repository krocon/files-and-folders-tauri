// Made from ../sr/urldownload-texts.ts by `pnpm i18n:sr-latn` – change the Cyrillic text instead.
import type { TargetBlock, BuiltinPresetId } from '../../features/urldownload/url-download-logic';
import type {
  UrlReason,
  TemplateReason,
  ToolState,
} from '../../core/urldownload/url-download.models';
import type { URL_DOWNLOAD_EN } from '../../features/urldownload/urldownload-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { files, form } from './words';

const urls = (n: number) =>
  `${n} ${form(n, { one: 'URL adresa', few: 'URL adrese', other: 'URL adresa' })}`;

export const urlDownload: PartialTranslation<typeof URL_DOWNLOAD_EN> = {
  title: 'Preuzimanje sa URL adresa',
  searching: 'Traženje programa yt-dlp i ffmpeg i JavaScript okruženja…',
  target: 'Odredište',
  left: 'Levo',
  right: 'Desno',
  activePanel: 'aktivni panel',
  targetEntry: (side: string, path: string) => `${side} · ${path}`,
  targetBlocked: (side: string, reason: string) => `${side} · ${reason}`,
  blocked: {
    noFolder: 'nema fascikle',
    result: 'kartica sa rezultatima – nije fascikla',
    archive: 'unutar arhive – nije moguće',
    server: 'na serveru – nije moguće',
  } satisfies Record<TargetBlock, string>,
  noTarget: 'Nijedna strana ne prikazuje lokalnu fasciklu.',
  urls: 'URL adrese (jedna po redu)',
  paste: 'Nalepi iz ostave',
  pasted: (n: number) =>
    n === 0
      ? 'U ostavi nema novih http(s) adresa.'
      : form(n, {
          one: `Iz ostave je dodata ${n} adresa.`,
          few: `Iz ostave su dodate ${n} adrese.`,
          other: `Iz ostave je dodato ${n} adresa.`,
        }),
  pasteFailed: 'Ostavu nije bilo moguće pročitati – umesto toga nalepite u polje.',
  startHint: (key: string) => `Enter ovde počinje novi red; ${key} pokreće preuzimanje.`,
  count: (n: number) => urls(n),
  invalid: (n: number) => `neispravno: ${n}`,
  duplicates: (n: number) => `ponovljeno: ${n}`,
  tooMany: (max: number) => `više od ${max} – ostatak je izostavljen`,
  line: (n: number, reason: string) => `red ${n}: ${reason}`,
  moreLines: (n: number) => `i još ${n}`,
  urlReason: {
    invalid: 'nije adresa',
    scheme: 'samo http i https',
    noHost: 'nema imena servera',
    credentials: 'korisničko ime ili lozinka u adresi',
    tooLong: 'predugačko',
  } satisfies Record<UrlReason, string>,
  preset: 'Pretpodešavanje',
  presets: {
    best: 'Najbolji video',
    video1080mp4: 'Video do 1080p (mp4)',
    audioMp3: 'Samo zvuk (mp3)',
    audioBest: 'Samo zvuk (izvorno, m4a/opus)',
  } satisfies Record<BuiltinPresetId, string>,
  presetCustom: '(sopstveni izbor)',
  ownPreset: (label: string) => `${label} (url-download.json)`,
  ownPresetNote: 'Ovo pretpodešavanje već određuje format i kvalitet.',
  presetGone: 'Pretpodešavanje više nije u datoteci url-download.json.',
  presetProblems: (n: number, file: string) =>
    `${form(n, {
      one: `Odbijeno je ${n} pretpodešavanje`,
      few: `Odbijena su ${n} pretpodešavanja`,
      other: `Odbijeno je ${n} pretpodešavanja`,
    })} iz datoteke ${file}:`,
  presetReason: (id: string, reason: string, option: string) =>
    `${id || '?'}: ${reason}${option ? ` (${option})` : ''}`,
  presetReasons: {
    id: 'neispravan ID',
    label: 'nema naziva',
    duplicate: 'ID je upotrebljen dva puta',
    tooManyArgs: 'previše argumenata',
    notAllowed: 'opcija nije dozvoljena',
    missingValue: 'nedostaje vrednost',
    badValue: 'vrednost nije dozvoljena',
    unexpectedValue: 'ne prima vrednost',
  } as Readonly<Record<string, string>>,
  presetFileBroken: 'Datoteku url-download.json nije bilo moguće pročitati; sklonjena je u stranu.',
  content: 'Sadržaj',
  video: 'Video',
  audioOnly: 'samo zvuk',
  maxHeight: 'Najviše',
  anyHeight: 'bilo koja',
  height: (h: number) => `${h}p`,
  container: 'Kontejner',
  containerAuto: 'kako je isporučeno',
  containerPrefer: (name: string) => `${name} (poželjno)`,
  audio: 'Zvuk',
  audioBest: 'izvorno',
  template: 'Ime datoteke',
  templateFields: 'Polja za ime',
  templateHelp:
    'Polja: %(title)s, %(id)s, %(uploader)s, %(upload_date>%Y-%m-%d)s, %(playlist_index)02d, %(ext)s. Dugačak naslov skratite pomoću %(title).100B.',
  example: (name: string) => `npr. „${name}“`,
  templateReason: {
    empty: 'Šablon je prazan.',
    tooLong: 'Šablon je predugačak.',
    separator: 'Bez „/“ ili „\\“ – datoteke uvek idu u odredišnu fasciklu.',
    escape:
      'Bez „..“, „~“, „$“, „:“ ili „-“ na početku – datoteka mora da ostane u odredišnoj fascikli.',
    character: 'Znak koji imena datoteka ne mogu da sadrže.',
    field: '„%“ koji nije polje kao što je %(title)s.',
    extension: 'Šablon mora da se završava sa .%(ext)s (i da pre toga sadrži ime).',
  } satisfies Record<TemplateReason, string>,
  playlist: 'Lista za reprodukciju',
  playlistNo: 'samo video sa URL adrese',
  playlistYes: 'cela lista za reprodukciju',
  playlistSubfolder: 'posebna fascikla za svaku listu',
  extras: 'Dodaci',
  subtitles: 'Titlovi',
  subLangs: 'Jezici titlova',
  subLangsBad: 'Jezici u obliku „en“ ili „de,en“.',
  embedThumbnail: 'Ugradi sličicu',
  embedMetadata: 'Ugradi metapodatke',
  overwrite: 'Zameni postojeće datoteke',
  login: 'Prijava',
  cookies: 'Kolačići iz pregledača',
  cookiesNone: 'nijedan',
  cookiesHint:
    'yt-dlp čita kolačiće ovog pregledača da bi učitao ono za šta je potrebna vaša prijava. Sistem može da zatraži pristup privesku ključeva.',
  needsFfmpeg: 'potreban je ffmpeg',
  noFfmpeg: 'ffmpeg nije pronađen: samo zvuk, mp4/mkv i ugrađivanje su isključeni.',
  noJsRuntime: 'Nije pronađeno JavaScript okruženje (deno ili node) – YouTube ga zahteva.',
  jsTooOld: (name: string, version: string) =>
    `${name} ${version} je prestar za yt-dlp – YouTube zahteva noviji.`,
  outdated: (version: string) =>
    `yt-dlp ${version} je stariji od 90 dana – sajtovi se menjaju, ažurirajte ga svojim menadžerom paketa.`,
  toolState: {
    ok: 'pronađeno',
    missing: 'nije pronađeno',
    tooOld: 'prestaro',
    failed: 'ne pokreće se',
  } satisfies Record<ToolState, string>,
  tool: (name: string, version: string, state: string) =>
    version ? `${name} ${version} – ${state}` : `${name} – ${state}`,
  jsRuntime: 'JavaScript okruženje',
  rescan: 'Traži ponovo',
  copyCommand: 'Kopiraj komandu',
  commandCopied: (sh: string) => `Komanda za ${sh} je u ostavi.`,
  commandNotForShell:
    'cmd.exe ne može bezbedno da primi ovu komandu (razvija „%…%“ čak i pod navodnicima). Izaberite PowerShell pod Podešavanja → Ljuska i kopirajte ponovo – ništa nije kopirano.',
  yourShell: 'vašu ljusku (sh, zsh, bash)',
  targetByMcp: (client: string) =>
    `„${client}“ je otvorio ovu fasciklu preko protokola MCP – proverite odredište pre preuzimanja.`,
  missingTitle: 'yt-dlp nije pronađen',
  missingIntro:
    'Ovaj dijalog koristi program yt-dlp, koji nije deo programa Files and Folders. Instalirajte ga i izaberite „Traži ponovo“:',
  missingFailed: (path: string) => `yt-dlp je pronađen, ali se ne pokreće: ${path}`,
  missingConfigured: 'Putanja zadata za yt-dlp u podešavanjima ne vodi do programa.',
  installMac: 'macOS (Homebrew)',
  installWindows: 'Windows (winget)',
  installLinux: 'Linux / bilo koji sistem (pipx)',
  projectPage: 'Stranica projekta',
  missingSetting:
    'Instaliran je negde drugde? Zadajte punu putanju pod Podešavanja → Alatke → „yt-dlp (preuzimanje sa URL adresa)“.',
  rights: 'Vi ste odgovorni za to da imate pravo da preuzmete sadržaj.',
  cancel: 'Otkaži',
  start: 'Preuzmi',
  started: (n: number) => `Preuzimanje je počelo: ${urls(n)}.`,
  done: (f: number, present: number) =>
    `Preuzimanje je završeno: ${files(f)}${present > 0 ? ` (već postoji: ${present})` : ''}.`,
  doneWithErrors: (failed: number) =>
    `Preuzimanje je završeno – nije uspelo: ${urls(failed)} (pogledajte „Zadaci“).`,
  failed: (reason: string) => `Preuzimanje nije uspelo: ${reason}`,
  cancelled:
    'Preuzimanje je otkazano – započete datoteke ostaju kao .part i sledeći put se nastavljaju.',
};
