import type { URL_DOWNLOAD_EN } from '../../features/urldownload/urldownload-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted, files as fileCount, form } from './words';

export const urlDownload: PartialTranslation<typeof URL_DOWNLOAD_EN> = {
  title: 'Prenos z naslovov URL',
  searching: 'Iskanje yt-dlp, ffmpeg in izvajalnega okolja JavaScript…',
  target: 'Cilj',
  left: 'Levo',
  right: 'Desno',
  activePanel: 'aktivno podokno',
  targetEntry: (side, path) => `${side} · ${path}`,
  targetBlocked: (side, reason) => `${side} · ${reason}`,
  blocked: {
    noFolder: 'ni mape',
    result: 'zavihek z rezultati – ni mapa',
    archive: 'v arhivu – ni mogoče',
    server: 'na strežniku – ni mogoče',
  },
  noTarget: 'Nobena stran ne prikazuje lokalne mape.',
  urls: 'Naslovi URL (eden na vrstico)',
  paste: 'Prilepi iz odložišča',
  pasted: (n) =>
    n === 0
      ? 'V odložišču ni novega naslova http(s).'
      : `${counted({
          one: 'naslov dodan',
          two: 'naslova dodana',
          few: 'naslovi dodani',
          other: 'naslovov dodanih',
        })(n)} iz odložišča.`,
  pasteFailed: 'Odložišča ni bilo mogoče prebrati – naslove prilepite neposredno v polje.',
  startHint: (key) => `Enter tukaj začne novo vrstico; ${key} začne prenos.`,
  count: (n) =>
    counted({
      one: 'naslov URL',
      two: 'naslova URL',
      few: 'naslovi URL',
      other: 'naslovov URL',
    })(n),
  invalid: (n) => `neveljavnih: ${n}`,
  duplicates: (n) => `ponovljenih: ${n}`,
  tooMany: (max) => `več kot ${max} – preostali so izpuščeni`,
  line: (n, reason) => `vrstica ${n}: ${reason}`,
  moreLines: (n) => `in še ${n}`,
  urlReason: {
    invalid: 'ni naslov',
    scheme: 'samo http in https',
    noHost: 'ni imena gostitelja',
    credentials: 'uporabniško ime ali geslo v naslovu',
    tooLong: 'predolgo',
  },
  preset: 'Predloga',
  presets: {
    best: 'Najboljši video',
    video1080mp4: 'Video do 1080p (mp4)',
    audioMp3: 'Samo zvok (mp3)',
    audioBest: 'Samo zvok (izvirno, m4a/opus)',
  },
  presetCustom: '(lastna izbira)',
  ownPreset: (label) => `${label} (url-download.json)`,
  ownPresetNote: 'Ta predloga sama določa obliko in kakovost.',
  presetGone: 'Predloge ni več v url-download.json.',
  presetProblems: (n, file) =>
    `${counted({
      one: 'predloga je bila zavrnjena',
      two: 'predlogi sta bili zavrnjeni',
      few: 'predloge so bile zavrnjene',
      other: 'predlog je bilo zavrnjenih',
    })(n)} (${file}):`,
  presetReason: (id, reason, option) => `${id || '?'}: ${reason}${option ? ` (${option})` : ''}`,
  presetReasons: {
    id: 'neveljaven ID',
    label: 'ni oznake',
    duplicate: 'ID je uporabljen dvakrat',
    tooManyArgs: 'preveč argumentov',
    notAllowed: 'možnost ni dovoljena',
    missingValue: 'vrednost manjka',
    badValue: 'vrednost ni dovoljena',
    unexpectedValue: 'ne sprejema vrednosti',
  },
  presetFileBroken:
    'Datoteke url-download.json ni bilo mogoče prebrati; umaknjena je bila na stran.',
  content: 'Vsebina',
  video: 'Video',
  audioOnly: 'samo zvok',
  maxHeight: 'Največ',
  anyHeight: 'poljubno',
  height: (h) => `${h}p`,
  container: 'Vsebnik',
  containerAuto: 'kot je na voljo',
  containerPrefer: (name) => `${name} (prednostno)`,
  audio: 'Zvok',
  audioBest: 'izvirno',
  template: 'Ime datoteke',
  templateFields: 'Polja za ime',
  templateHelp:
    'Polja: %(title)s, %(id)s, %(uploader)s, %(upload_date>%Y-%m-%d)s, %(playlist_index)02d, %(ext)s. Dolg naslov skrajšate s %(title).100B.',
  example: (name) => `npr. »${name}«`,
  templateReason: {
    empty: 'Vzorec imena je prazen.',
    tooLong: 'Vzorec imena je predolg.',
    separator: 'Brez »/« ali »\\« – datoteke gredo vedno v ciljno mapo.',
    escape: 'Brez »..«, »~«, »$«, »:« ali »-« na začetku – datoteka mora ostati v ciljni mapi.',
    character: 'Znak, ki ga imena datotek ne smejo vsebovati.',
    field: '»%«, ki ni polje, kot je %(title)s.',
    extension: 'Vzorec imena se mora končati z .%(ext)s (in pred tem vsebovati ime).',
  },
  playlist: 'Seznam predvajanja',
  playlistNo: 'samo video z naslova URL',
  playlistYes: 'celoten seznam predvajanja',
  playlistSubfolder: 'mapa za vsak seznam predvajanja',
  extras: 'Dodatno',
  subtitles: 'Podnapisi',
  subLangs: 'Jeziki podnapisov',
  subLangsBad: 'Jeziki, kot sta »en« ali »de,en«.',
  embedThumbnail: 'Vdelaj sličico',
  embedMetadata: 'Vdelaj metapodatke',
  overwrite: 'Prepiši obstoječe datoteke',
  login: 'Prijava',
  cookies: 'Piškotki iz brskalnika',
  cookiesNone: 'brez',
  cookiesHint:
    'yt-dlp prebere piškotke tega brskalnika, da naloži, kar zahteva vašo prijavo. Sistem lahko zahteva dostop do zbirke ključev.',
  needsFfmpeg: 'potrebuje ffmpeg',
  noFfmpeg: 'ffmpeg ni bil najden: samo zvok, mp4/mkv in vdelava so izklopljeni.',
  noJsRuntime:
    'Izvajalno okolje JavaScript (deno ali node) ni bilo najdeno – YouTube ga potrebuje.',
  jsTooOld: (name, version) =>
    `${name} ${version} je prestar za yt-dlp – YouTube potrebuje novejšega.`,
  outdated: (version) =>
    `yt-dlp ${version} je star več kot 90 dni – spletna mesta se spreminjajo, posodobite ga z upraviteljem paketov.`,
  toolState: {
    ok: 'najden',
    missing: 'ni najden',
    tooOld: 'prestar',
    failed: 'se ne zažene',
  },
  tool: (name, version, state) =>
    version ? `${name} ${version} – ${state}` : `${name} – ${state}`,
  jsRuntime: 'Izvajalno okolje JavaScript',
  rescan: 'Išči znova',
  copyCommand: 'Kopiraj ukaz',
  commandCopied: (shell) => `Ukaz za ${shell} je v odložišču.`,
  commandNotForShell:
    'cmd.exe tega ukaza ne more varno sprejeti (»%…%« razširi tudi v narekovajih). V razdelku Nastavitve → Lupina izberite PowerShell in znova kopirajte – nič ni bilo kopirano.',
  yourShell: 'vašo lupino (sh, zsh, bash)',
  targetByMcp: (client) => `»${client}« je to mapo odprl prek MCP – pred prenosom preverite cilj.`,
  missingTitle: 'yt-dlp ni bil najden',
  missingIntro:
    'To pogovorno okno uporablja program yt-dlp, ki ni del aplikacije Files and Folders. Namestite ga in izberite »Išči znova«:',
  missingFailed: (path) => `yt-dlp je bil najden, vendar se ne zažene: ${path}`,
  missingConfigured: 'Pot, ki je v nastavitvah določena za yt-dlp, ne vodi do programa.',
  installMac: 'macOS (Homebrew)',
  installWindows: 'Windows (winget)',
  installLinux: 'Linux / kateri koli sistem (pipx)',
  projectPage: 'Stran projekta',
  missingSetting:
    'Je nameščen drugje? Polno pot nastavite v razdelku Nastavitve → Orodja → »yt-dlp (Prenos z naslovov URL)«.',
  rights: 'Sami ste odgovorni za to, da imate pravico prenesti vsebino.',
  cancel: 'Prekliči',
  start: 'Prenesi',
  started: (n) =>
    `Prenos ${counted({ one: 'naslova URL', other: 'naslovov URL' })(n)} se je začel.`,
  done: (files, present) =>
    `Prenos je končan: ${fileCount(files)}${present > 0 ? ` (že obstaja: ${present})` : ''}.`,
  doneWithErrors: (failed) =>
    `Prenos je končan – ${failed} ${form(failed, {
      one: 'naslov URL ni uspel',
      two: 'naslova URL nista uspela',
      few: 'naslovi URL niso uspeli',
      other: 'naslovov URL ni uspelo',
    })} (glejte Opravila).`,
  failed: (reason) => `Prenos ni uspel: ${reason}`,
  cancelled:
    'Prenos je preklican – začete datoteke ostanejo kot .part in se naslednjič nadaljujejo.',
};
