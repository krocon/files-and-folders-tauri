import type { TargetBlock, BuiltinPresetId } from '../../features/urldownload/url-download-logic';
import type {
  UrlReason,
  TemplateReason,
  ToolState,
} from '../../core/urldownload/url-download.models';
import type { URL_DOWNLOAD_EN } from '../../features/urldownload/urldownload-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { files, form } from './words';

const urls = (n: number): string =>
  `${n} ${form(n, { one: 'URL', few: 'URL-a', other: 'URL-ova' })}`;

export const urlDownload: PartialTranslation<typeof URL_DOWNLOAD_EN> = {
  title: 'Preuzmi sa URL-ova',
  searching: 'Traženje programa yt-dlp, ffmpeg i JavaScript okruženja…',
  target: 'Odredište',
  left: 'Lijevo',
  right: 'Desno',
  activePanel: 'aktivni panel',
  targetEntry: (side: string, path: string) => `${side} · ${path}`,
  targetBlocked: (side: string, reason: string) => `${side} · ${reason}`,
  blocked: {
    noFolder: 'nema fascikle',
    result: 'kartica s rezultatima – nije fascikla',
    archive: 'unutar arhive – nije moguće',
    server: 'na serveru – nije moguće',
  } satisfies Record<TargetBlock, string>,
  noTarget: 'Nijedna strana ne prikazuje lokalnu fasciklu.',
  urls: 'URL-ovi (jedan po redu)',
  paste: 'Zalijepi iz međuspremnika',
  pasted: (n: number) =>
    n === 0
      ? 'U međuspremniku nema nove http(s) adrese.'
      : `Iz međuspremnika ${form(n, {
          one: `dodana je ${n} adresa`,
          few: `dodane su ${n} adrese`,
          other: `dodano je ${n} adresa`,
        })}.`,
  pasteFailed: 'Međuspremnik nije moguće pročitati – umjesto toga zalijepite u polje.',
  startHint: (key: string) => `Enter ovdje započinje novi red; ${key} pokreće preuzimanje.`,
  count: (n: number) => urls(n),
  invalid: (n: number) => `neispravno: ${n}`,
  duplicates: (n: number) => `ponovljeno: ${n}`,
  tooMany: (max: number) => `više od ${max} – ostatak se izostavlja`,
  line: (n: number, reason: string) => `red ${n}: ${reason}`,
  moreLines: (n: number) => `i još ${n}`,
  urlReason: {
    invalid: 'nije adresa',
    scheme: 'samo http i https',
    noHost: 'nema imena hosta',
    credentials: 'korisničko ime ili lozinka u adresi',
    tooLong: 'predugo',
  } satisfies Record<UrlReason, string>,
  preset: 'Predložak',
  presets: {
    best: 'Najbolji video',
    video1080mp4: 'Video do 1080p (mp4)',
    audioMp3: 'Samo zvuk (mp3)',
    audioBest: 'Samo zvuk (originalni, m4a/opus)',
  } satisfies Record<BuiltinPresetId, string>,
  presetCustom: '(vlastiti izbor)',
  ownPreset: (label: string) => `${label} (url-download.json)`,
  ownPresetNote: 'Ovaj predložak sam određuje format i kvalitet.',
  presetGone: 'Predložak više nije u url-download.json.',
  presetProblems: (n: number, file: string) =>
    `${n} ${form(n, {
      one: 'predložak iz',
      few: 'predloška iz',
      other: 'predložaka iz',
    })} ${file} ${form(n, { one: 'je odbijen', few: 'su odbijena', other: 'je odbijeno' })}:`,
  presetReason: (id: string, reason: string, option: string) =>
    `${id || '?'}: ${reason}${option ? ` (${option})` : ''}`,
  presetReasons: {
    id: 'neispravan ID',
    label: 'nema natpisa',
    duplicate: 'ID je upotrijebljen dvaput',
    tooManyArgs: 'previše argumenata',
    notAllowed: 'opcija nije dozvoljena',
    missingValue: 'nedostaje vrijednost',
    badValue: 'vrijednost nije dozvoljena',
    unexpectedValue: 'ne prima vrijednost',
  } as Readonly<Record<string, string>>,
  presetFileBroken: 'url-download.json nije moguće pročitati; datoteka je stavljena na stranu.',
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
  audioBest: 'originalni',
  template: 'Ime datoteke',
  templateFields: 'Polja za ime',
  templateHelp:
    'Polja: %(title)s, %(id)s, %(uploader)s, %(upload_date>%Y-%m-%d)s, %(playlist_index)02d, %(ext)s. Dug naslov skratite pomoću %(title).100B.',
  example: (name: string) => `npr. „${name}”`,
  templateReason: {
    empty: 'Šablon je prazan.',
    tooLong: 'Šablon je predug.',
    separator: 'Bez „/” i „\\” – datoteke uvijek idu u odredišnu fasciklu.',
    escape:
      'Bez „..”, „~”, „$”, „:” i bez „-” na početku – datoteka mora ostati u odredišnoj fascikli.',
    character: 'Znak koji imena datoteka ne mogu imati.',
    field: 'Znak „%” koji nije polje poput %(title)s.',
    extension: 'Šablon mora završavati sa .%(ext)s (i imati ime ispred toga).',
  } satisfies Record<TemplateReason, string>,
  playlist: 'Plejlista',
  playlistNo: 'samo video sa URL-a',
  playlistYes: 'cijela plejlista',
  playlistSubfolder: 'fascikla za svaku plejlistu',
  extras: 'Dodaci',
  subtitles: 'Titlovi',
  subLangs: 'Jezici titlova',
  subLangsBad: 'Jezici poput „en” ili „de,en”.',
  embedThumbnail: 'Ugradi minijaturu',
  embedMetadata: 'Ugradi metapodatke',
  overwrite: 'Prepiši postojeće datoteke',
  login: 'Prijava',
  cookies: 'Kolačići iz preglednika',
  cookiesNone: 'bez kolačića',
  cookiesHint:
    'yt-dlp čita kolačiće ovog preglednika da bi učitao ono za šta je potrebna vaša prijava. Sistem može zatražiti pristup privjesku ključeva.',
  needsFfmpeg: 'potreban je ffmpeg',
  noFfmpeg: 'ffmpeg nije pronađen: preuzimanje samo zvuka, mp4/mkv i ugrađivanje su isključeni.',
  noJsRuntime: 'Nije pronađeno JavaScript okruženje (deno ili node) – potrebno je za YouTube.',
  jsTooOld: (name: string, version: string) =>
    `${name} ${version} je prestar za yt-dlp – za YouTube je potrebna novija verzija.`,
  outdated: (version: string) =>
    `yt-dlp ${version} stariji je od 90 dana – web-stranice se mijenjaju, ažurirajte ga svojim upraviteljem paketa.`,
  toolState: {
    ok: 'pronađen',
    missing: 'nije pronađen',
    tooOld: 'prestar',
    failed: 'ne pokreće se',
  } satisfies Record<ToolState, string>,
  tool: (name: string, version: string, state: string) =>
    version ? `${name} ${version} – ${state}` : `${name} – ${state}`,
  jsRuntime: 'JavaScript okruženje',
  rescan: 'Traži ponovo',
  copyCommand: 'Kopiraj naredbu',
  commandCopied: (shell: string) => `Naredba za ${shell} je u međuspremniku.`,
  commandNotForShell:
    'cmd.exe ne može sigurno primiti ovu naredbu (proširuje „%…%” čak i unutar navodnika). Pod Postavke → Shell izaberite PowerShell i kopirajte ponovo – ništa nije kopirano.',
  yourShell: 'vaš shell (sh, zsh, bash)',
  targetByMcp: (client: string) =>
    `„${client}” je ovu fasciklu otvorio preko MCP-a – provjerite odredište prije preuzimanja.`,
  missingTitle: 'yt-dlp nije pronađen',
  missingIntro:
    'Ovaj dijalog koristi program yt-dlp, koji nije dio programa Files and Folders. Instalirajte ga i izaberite „Traži ponovo”:',
  missingFailed: (path: string) => `yt-dlp je pronađen, ali se ne pokreće: ${path}`,
  missingConfigured: 'Putanja za yt-dlp u postavkama ne vodi do programa.',
  installMac: 'macOS (Homebrew)',
  installWindows: 'Windows (winget)',
  installLinux: 'Linux / bilo koji sistem (pipx)',
  projectPage: 'Stranica projekta',
  missingSetting:
    'Instaliran je na drugom mjestu? Unesite punu putanju pod Postavke → Alati → „yt-dlp (Preuzmi sa URL-ova)”.',
  rights: 'Sami ste odgovorni za to da imate pravo preuzeti sadržaj.',
  cancel: 'Otkaži',
  start: 'Preuzmi',
  started: (n: number) => `Preuzimanje je pokrenuto: ${urls(n)}.`,
  done: (f: number, present: number) =>
    `Preuzimanje završeno: ${files(f)}${present > 0 ? ` (već postoji: ${present})` : ''}.`,
  doneWithErrors: (failed: number) =>
    `Preuzimanje završeno – neuspjelo: ${urls(failed)} (pogledajte Zadatke).`,
  failed: (reason: string) => `Preuzimanje nije uspjelo: ${reason}`,
  cancelled:
    'Preuzimanje je otkazano – započete datoteke ostaju kao .part i sljedeći put se nastavljaju.',
};
