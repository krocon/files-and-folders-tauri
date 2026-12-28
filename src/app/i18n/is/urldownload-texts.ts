import type { TargetBlock, BuiltinPresetId } from '../../features/urldownload/url-download-logic';
import type {
  UrlReason,
  TemplateReason,
  ToolState,
} from '../../core/urldownload/url-download.models';
import type { URL_DOWNLOAD_EN } from '../../features/urldownload/urldownload-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { fileWord, form } from './words';

/** Texts of "Download from URLs" (078). */
export const urlDownload: PartialTranslation<typeof URL_DOWNLOAD_EN> = {
  title: 'Sækja af vefslóðum',
  searching: 'Leita að yt-dlp, ffmpeg og JavaScript-keyrsluumhverfi…',
  target: 'Áfangastaður',
  left: 'Vinstri',
  right: 'Hægri',
  activePanel: 'virkt spjald',
  targetEntry: (side: string, path: string) => `${side} · ${path}`,
  targetBlocked: (side: string, reason: string) => `${side} · ${reason}`,
  blocked: {
    noFolder: 'engin mappa',
    result: 'niðurstöðuflipi – ekki mappa',
    archive: 'inni í safnskrá – ekki hægt',
    server: 'á þjóni – ekki hægt',
  } satisfies Record<TargetBlock, string>,
  noTarget: 'Hvorug hliðin sýnir staðbundna möppu.',
  urls: 'Vefslóðir (ein í hverri línu)',
  paste: 'Líma af klippispjaldi',
  pasted: (n: number) =>
    n === 0
      ? 'Engin ný http(s)-vefslóð er á klippispjaldinu.'
      : `${n} ${form(n, { one: 'vefslóð', other: 'vefslóðum' })} bætt við af klippispjaldinu.`,
  pasteFailed: 'Ekki var hægt að lesa klippispjaldið – límdu í reitinn í staðinn.',
  startHint: (key: string) => `Enter byrjar nýja línu hér; ${key} ræsir niðurhalið.`,
  count: (n: number) => `${n} ${form(n, { one: 'vefslóð', other: 'vefslóðir' })}`,
  invalid: (n: number) => `${n} ${form(n, { one: 'ógild', other: 'ógildar' })}`,
  duplicates: (n: number) => `${n} ${form(n, { one: 'endurtekin', other: 'endurteknar' })}`,
  tooMany: (max: number) => `fleiri en ${max} – afganginum er sleppt`,
  line: (n: number, reason: string) => `lína ${n}: ${reason}`,
  moreLines: (n: number) => `og ${n} í viðbót`,
  urlReason: {
    invalid: 'ekki vefslóð',
    scheme: 'aðeins http og https',
    noHost: 'ekkert vélarheiti',
    credentials: 'notandanafn eða lykilorð í vefslóðinni',
    tooLong: 'of löng',
  } satisfies Record<UrlReason, string>,
  preset: 'Forstilling',
  presets: {
    best: 'Besta myndskeið',
    video1080mp4: 'Myndskeið allt að 1080p (mp4)',
    audioMp3: 'Aðeins hljóð (mp3)',
    audioBest: 'Aðeins hljóð (upprunalegt, m4a/opus)',
  } satisfies Record<BuiltinPresetId, string>,
  presetCustom: '(eigið val)',
  ownPreset: (label: string) => `${label} (url-download.json)`,
  ownPresetNote: 'Þessi forstilling ákveður sjálf snið og gæði.',
  presetGone: 'Forstillingin er ekki lengur í url-download.json.',
  presetProblems: (n: number, file: string) =>
    `${n} ${form(n, { one: 'forstillingu', other: 'forstillingum' })} í ${file} var hafnað:`,
  presetReason: (id: string, reason: string, option: string) =>
    `${id || '?'}: ${reason}${option ? ` (${option})` : ''}`,
  presetReasons: {
    id: 'ógilt auðkenni',
    label: 'ekkert heiti',
    duplicate: 'auðkenni notað tvisvar',
    tooManyArgs: 'of mörg viðföng',
    notAllowed: 'valkostur ekki leyfður',
    missingValue: 'gildi vantar',
    badValue: 'gildi ekki leyft',
    unexpectedValue: 'tekur ekkert gildi',
  } as Readonly<Record<string, string>>,
  presetFileBroken: 'Ekki var hægt að lesa url-download.json; skráin var lögð til hliðar.',
  content: 'Efni',
  video: 'Myndskeið',
  audioOnly: 'aðeins hljóð',
  maxHeight: 'Að hámarki',
  anyHeight: 'hvað sem er',
  height: (h: number) => `${h}p`,
  container: 'Hylki',
  containerAuto: 'eins og það berst',
  containerPrefer: (name: string) => `${name} (helst)`,
  audio: 'Hljóð',
  audioBest: 'upprunalegt',
  template: 'Skráarheiti',
  templateFields: 'Reitir fyrir heitið',
  templateHelp:
    'Reitir: %(title)s, %(id)s, %(uploader)s, %(upload_date>%Y-%m-%d)s, %(playlist_index)02d, %(ext)s. Styttu langan titil með %(title).100B.',
  example: (name: string) => `t.d. „${name}“`,
  templateReason: {
    empty: 'Sniðmátið er tómt.',
    tooLong: 'Sniðmátið er of langt.',
    separator: 'Ekkert „/“ eða „\\“ – skrár fara alltaf í áfangamöppuna.',
    escape: 'Ekkert „..“, „~“, „$“, „:“ eða „-“ fremst – skráin verður að vera í áfangamöppunni.',
    character: 'Stafatákn sem má ekki vera í skráarheitum.',
    field: '„%“ sem er ekki reitur eins og %(title)s.',
    extension: 'Sniðmátið verður að enda á .%(ext)s (og hafa heiti á undan því).',
  } satisfies Record<TemplateReason, string>,
  playlist: 'Spilunarlisti',
  playlistNo: 'aðeins myndskeið vefslóðarinnar',
  playlistYes: 'allur spilunarlistinn',
  playlistSubfolder: 'mappa fyrir hvern spilunarlista',
  extras: 'Aukalega',
  subtitles: 'Skjátextar',
  subLangs: 'Tungumál skjátexta',
  subLangsBad: 'Tungumál eins og „en“ eða „de,en“.',
  embedThumbnail: 'Fella inn smámynd',
  embedMetadata: 'Fella inn lýsigögn',
  overwrite: 'Skrifa yfir skrár sem eru þegar til',
  login: 'Innskráning',
  cookies: 'Vafrakökur úr vafra',
  cookiesNone: 'engar',
  cookiesHint:
    'yt-dlp les vafrakökur þessa vafra til að sækja það sem krefst innskráningar þinnar. Kerfið gæti beðið um aðgang að lyklakippunni.',
  needsFfmpeg: 'þarf ffmpeg',
  noFfmpeg: 'ffmpeg fannst ekki: slökkt er á hljóði eingöngu, mp4/mkv og innfellingu.',
  noJsRuntime: 'Ekkert JavaScript-keyrsluumhverfi (deno eða node) fannst – YouTube þarf slíkt.',
  jsTooOld: (name: string, version: string) =>
    `${name} ${version} er of gamalt fyrir yt-dlp – YouTube þarf nýrri útgáfu.`,
  outdated: (version: string) =>
    `yt-dlp ${version} er meira en 90 daga gamalt – vefsvæði breytast, uppfærðu það með pakkastjóranum þínum.`,
  toolState: {
    ok: 'fannst',
    missing: 'fannst ekki',
    tooOld: 'of gamalt',
    failed: 'ræsist ekki',
  } satisfies Record<ToolState, string>,
  tool: (name: string, version: string, state: string) =>
    version ? `${name} ${version} – ${state}` : `${name} – ${state}`,
  jsRuntime: 'JavaScript-keyrsluumhverfi',
  rescan: 'Leita aftur',
  copyCommand: 'Afrita skipun',
  commandCopied: (shell: string) => `Skipunin fyrir ${shell} er á klippispjaldinu.`,
  commandNotForShell:
    'cmd.exe getur ekki tekið við þessari skipun á öruggan hátt (það túlkar „%…%“ jafnvel innan gæsalappa). Veldu PowerShell undir Stillingar → Skel og afritaðu aftur – ekkert var afritað.',
  yourShell: 'skelina þína (sh, zsh, bash)',
  targetByMcp: (client: string) =>
    `„${client}“ opnaði þessa möppu í gegnum MCP – athugaðu áfangastaðinn áður en þú sækir.`,
  missingTitle: 'yt-dlp fannst ekki',
  missingIntro:
    'Þessi gluggi notar forritið yt-dlp sem er ekki hluti af Files and Folders. Settu það upp og veldu „Leita aftur“:',
  missingFailed: (path: string) => `yt-dlp fannst en ræsist ekki: ${path}`,
  missingConfigured: 'Slóðin fyrir yt-dlp í stillingunum vísar ekki á forrit.',
  installMac: 'macOS (Homebrew)',
  installWindows: 'Windows (winget)',
  installLinux: 'Linux / hvaða kerfi sem er (pipx)',
  projectPage: 'Síða verkefnisins',
  missingSetting:
    'Uppsett annars staðar? Sláðu inn fulla slóð undir Stillingar → Verkfæri → „yt-dlp (Sækja af vefslóðum)“.',
  rights: 'Þú berð ábyrgð á því að hafa rétt til að sækja efnið.',
  cancel: 'Hætta við',
  start: 'Sækja',
  started: (n: number) =>
    `Niðurhal á ${n} ${form(n, { one: 'vefslóð', other: 'vefslóðum' })} hafið.`,
  done: (files: number, present: number) =>
    `Niðurhali lokið: ${files} ${fileWord(files)}${present > 0 ? ` (${present} þegar til staðar)` : ''}.`,
  doneWithErrors: (failed: number) =>
    `Niðurhali lokið – ${failed} ${form(failed, { one: 'vefslóð mistókst', other: 'vefslóðir mistókust' })} (sjá Verk).`,
  failed: (reason: string) => `Niðurhal mistókst: ${reason}`,
  cancelled:
    'Hætt við niðurhal – skrár sem byrjað var á eru áfram til sem .part og haldið er áfram með þær næst.',
};
