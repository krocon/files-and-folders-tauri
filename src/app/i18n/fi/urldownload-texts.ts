import type { TargetBlock, BuiltinPresetId } from '../../features/urldownload/url-download-logic';
import type {
  UrlReason,
  TemplateReason,
  ToolState,
} from '../../core/urldownload/url-download.models';
import type { URL_DOWNLOAD_EN } from '../../features/urldownload/urldownload-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { count, files as fileCount } from './words';

export const urlDownload: PartialTranslation<typeof URL_DOWNLOAD_EN> = {
  title: 'Lataa URL-osoitteista',
  searching: 'Etsitään yt-dlp:tä, ffmpegiä ja JavaScript-ajoympäristöä…',
  target: 'Kohdekansio',
  left: 'Vasen',
  right: 'Oikea',
  activePanel: 'aktiivinen paneeli',
  targetEntry: (side: string, path: string) => `${side} · ${path}`,
  targetBlocked: (side: string, reason: string) => `${side} · ${reason}`,
  blocked: {
    noFolder: 'ei kansiota',
    result: 'tulosvälilehti – ei kansio',
    archive: 'arkiston sisällä – ei onnistu',
    server: 'palvelimella – ei onnistu',
  } satisfies Record<TargetBlock, string>,
  noTarget: 'Kummassakaan paneelissa ei ole paikallista kansiota.',
  urls: 'URL-osoitteet (yksi riviä kohden)',
  paste: 'Liitä leikepöydältä',
  pasted: (n: number) =>
    n === 0
      ? 'Leikepöydällä ei ole uutta http(s)-osoitetta.'
      : `${count(n, 'osoite', 'osoitetta')} lisätty leikepöydältä.`,
  pasteFailed: 'Leikepöytää ei voitu lukea – liitä sen sijaan kenttään.',
  startHint: (key: string) => `Enter aloittaa tässä uuden rivin; ${key} aloittaa latauksen.`,
  count: (n: number) => count(n, 'URL-osoite', 'URL-osoitetta'),
  invalid: (n: number) => count(n, 'virheellinen', 'virheellistä'),
  duplicates: (n: number) => count(n, 'toistuva', 'toistuvaa'),
  tooMany: (max: number) => `yli ${max} – loput jätetään pois`,
  line: (n: number, reason: string) => `rivi ${n}: ${reason}`,
  moreLines: (n: number) => `ja ${n} muuta`,
  urlReason: {
    invalid: 'ei ole osoite',
    scheme: 'vain http ja https',
    noHost: 'ei palvelimen nimeä',
    credentials: 'osoitteessa on käyttäjänimi tai salasana',
    tooLong: 'liian pitkä',
  } satisfies Record<UrlReason, string>,
  preset: 'Esiasetus',
  presets: {
    best: 'Paras video',
    video1080mp4: 'Video enintään 1080p (mp4)',
    audioMp3: 'Vain ääni (mp3)',
    audioBest: 'Vain ääni (alkuperäinen, m4a/opus)',
  } satisfies Record<BuiltinPresetId, string>,
  presetCustom: '(oma valinta)',
  ownPreset: (label: string) => `${label} (url-download.json)`,
  ownPresetNote: 'Tämä esiasetus määrää itse muodon ja laadun.',
  presetGone: 'Esiasetusta ei ole enää tiedostossa url-download.json.',
  presetProblems: (n: number, file: string) =>
    `${count(n, 'esiasetus', 'esiasetusta')} hylättiin, tiedosto ${file}:`,
  presetReason: (id: string, reason: string, option: string) =>
    `${id || '?'}: ${reason}${option ? ` (${option})` : ''}`,
  presetReasons: {
    id: 'virheellinen tunnus',
    label: 'ei nimeä',
    duplicate: 'tunnusta käytetty kahdesti',
    tooManyArgs: 'liian monta argumenttia',
    notAllowed: 'valitsin ei ole sallittu',
    missingValue: 'arvo puuttuu',
    badValue: 'arvo ei ole sallittu',
    unexpectedValue: 'ei ota arvoa',
  } as Readonly<Record<string, string>>,
  presetFileBroken: 'Tiedostoa url-download.json ei voitu lukea; se siirrettiin sivuun.',
  content: 'Sisältö',
  video: 'Video',
  audioOnly: 'vain ääni',
  maxHeight: 'Enintään',
  anyHeight: 'mikä tahansa',
  height: (h: number) => `${h}p`,
  container: 'Säiliö',
  containerAuto: 'sellaisena kuin tulee',
  containerPrefer: (name: string) => `${name} (ensisijainen)`,
  audio: 'Ääni',
  audioBest: 'alkuperäinen',
  template: 'Tiedoston nimi',
  templateFields: 'Nimen kentät',
  templateHelp:
    'Kentät: %(title)s, %(id)s, %(uploader)s, %(upload_date>%Y-%m-%d)s, %(playlist_index)02d, %(ext)s. Lyhennä pitkä otsikko kentällä %(title).100B.',
  example: (name: string) => `esim. ”${name}”`,
  templateReason: {
    empty: 'Malli on tyhjä.',
    tooLong: 'Malli on liian pitkä.',
    separator: 'Ei merkkejä ”/” tai ”\\” – tiedostot menevät aina kohdekansioon.',
    escape:
      'Ei merkkejä ”..”, ”~”, ”$”, ”:” eikä ”-” alussa – tiedoston täytyy pysyä kohdekansiossa.',
    character: 'Merkki, jota tiedostonimessä ei voi olla.',
    field: 'Merkki ”%”, joka ei ole kenttä, kuten %(title)s.',
    extension: 'Mallin täytyy päättyä .%(ext)s (ja sitä ennen täytyy olla nimi).',
  } satisfies Record<TemplateReason, string>,
  playlist: 'Soittolista',
  playlistNo: 'vain URL-osoitteen video',
  playlistYes: 'koko soittolista',
  playlistSubfolder: 'oma kansio soittolistaa kohden',
  extras: 'Lisät',
  subtitles: 'Tekstitykset',
  subLangs: 'Tekstitysten kielet',
  subLangsBad: 'Kielet muodossa ”en” tai ”fi,en”.',
  embedThumbnail: 'Upota pienoiskuva',
  embedMetadata: 'Upota metatiedot',
  overwrite: 'Korvaa olemassa olevat tiedostot',
  login: 'Kirjautuminen',
  cookies: 'Selaimen evästeet',
  cookiesNone: 'ei mitään',
  cookiesHint:
    'yt-dlp lukee tämän selaimen evästeet ladatakseen sisällön, joka vaatii kirjautumisesi. Järjestelmä saattaa pyytää lupaa avainnipun käyttöön.',
  needsFfmpeg: 'tarvitsee ffmpegin',
  noFfmpeg: 'ffmpegiä ei löytynyt: pelkkä ääni, mp4/mkv ja upottaminen eivät ole käytettävissä.',
  noJsRuntime:
    'JavaScript-ajoympäristöä (deno tai node) ei löytynyt – YouTube tarvitsee sellaisen.',
  jsTooOld: (name: string, version: string) =>
    `${name} ${version} on liian vanha yt-dlp:lle – YouTube tarvitsee uudemman.`,
  outdated: (version: string) =>
    `yt-dlp ${version} on yli 90 päivää vanha – sivustot muuttuvat, päivitä se paketinhallinnallasi.`,
  toolState: {
    ok: 'löytyi',
    missing: 'ei löytynyt',
    tooOld: 'liian vanha',
    failed: 'ei käynnisty',
  } satisfies Record<ToolState, string>,
  tool: (name: string, version: string, state: string) =>
    version ? `${name} ${version} – ${state}` : `${name} – ${state}`,
  jsRuntime: 'JavaScript-ajoympäristö',
  rescan: 'Etsi uudelleen',
  copyCommand: 'Kopioi komento',
  commandCopied: (shell: string) => `Komento on leikepöydällä. Komentotulkki: ${shell}.`,
  commandNotForShell:
    'cmd.exe ei voi ottaa tätä komentoa vastaan turvallisesti (se laajentaa merkinnän ”%…%” myös lainausmerkkien sisällä). Valitse PowerShell kohdassa Asetukset → Komentorivi ja kopioi uudelleen – mitään ei kopioitu.',
  yourShell: 'oma komentotulkkisi (sh, zsh, bash)',
  targetByMcp: (client: string) =>
    `”${client}” avasi tämän kansion MCP:n kautta – tarkista kohdekansio ennen lataamista.`,
  missingTitle: 'yt-dlp:tä ei löytynyt',
  missingIntro:
    'Tämä valintaikkuna käyttää ohjelmaa yt-dlp, joka ei ole osa Files and Folders -sovellusta. Asenna se ja valitse ”Etsi uudelleen”:',
  missingFailed: (path: string) => `yt-dlp löytyi, mutta se ei käynnisty: ${path}`,
  missingConfigured: 'Asetuksissa yt-dlp:lle annettu polku ei johda ohjelmaan.',
  installMac: 'macOS (Homebrew)',
  installWindows: 'Windows (winget)',
  installLinux: 'Linux / mikä tahansa järjestelmä (pipx)',
  projectPage: 'Projektin sivu',
  missingSetting:
    'Onko se asennettu muualle? Aseta täysi polku kohdassa Asetukset → Työkalut → ”yt-dlp (Lataa URL-osoitteista)”.',
  rights: 'Vastaat itse siitä, että sinulla on oikeus ladata sisältö.',
  cancel: 'Peruuta',
  start: 'Lataa',
  started: (n: number) => `Lataus aloitettu: ${count(n, 'URL-osoite', 'URL-osoitetta')}.`,
  done: (files: number, present: number) =>
    `Lataus valmis: ${fileCount(files)}${present > 0 ? ` (${present} oli jo olemassa)` : ''}.`,
  doneWithErrors: (failed: number) =>
    `Lataus valmis – epäonnistui: ${count(failed, 'URL-osoite', 'URL-osoitetta')} (katso Tehtävät).`,
  failed: (reason: string) => `Lataus epäonnistui: ${reason}`,
  cancelled:
    'Lataus peruutettu – aloitetut tiedostot jäävät .part-tiedostoiksi, ja niitä jatketaan seuraavalla kerralla.',
};
