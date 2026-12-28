import type { TargetBlock, BuiltinPresetId } from '../../features/urldownload/url-download-logic';
import type {
  UrlReason,
  TemplateReason,
  ToolState,
} from '../../core/urldownload/url-download.models';
import type { URL_DOWNLOAD_EN } from '../../features/urldownload/urldownload-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { files, form } from './words';

export const urlDownload: PartialTranslation<typeof URL_DOWNLOAD_EN> = {
  title: 'Atsisiųsti iš URL',
  searching: 'Ieškoma yt-dlp, ffmpeg ir JavaScript vykdymo aplinkos…',
  target: 'Paskirtis',
  left: 'Kairė',
  right: 'Dešinė',
  activePanel: 'aktyvusis skydelis',
  targetEntry: (side: string, path: string) => `${side} · ${path}`,
  targetBlocked: (side: string, reason: string) => `${side} · ${reason}`,
  blocked: {
    noFolder: 'aplanko nėra',
    result: 'rezultatų kortelė – ne aplankas',
    archive: 'archyve – negalima',
    server: 'serveryje – negalima',
  } satisfies Record<TargetBlock, string>,
  noTarget: 'Nė vienoje pusėje nerodomas vietinis aplankas.',
  urls: 'URL (po vieną eilutėje)',
  paste: 'Įklijuoti iš iškarpinės',
  pasted: (n: number) =>
    n === 0
      ? 'Iškarpinėje naujų http(s) adresų nėra.'
      : `${form(n, {
          one: `Iš iškarpinės pridėtas ${n} adresas`,
          few: `Iš iškarpinės pridėti ${n} adresai`,
          other: `Iš iškarpinės pridėta ${n} adresų`,
        })}.`,
  pasteFailed: 'Iškarpinės perskaityti nepavyko – įklijuokite tiesiai į lauką.',
  startHint: (key: string) => `Enter čia pradeda naują eilutę; ${key} pradeda atsisiuntimą.`,
  count: (n: number) => `${n} URL`,
  invalid: (n: number) => `netinkami: ${n}`,
  duplicates: (n: number) => `pasikartojantys: ${n}`,
  tooMany: (max: number) => `daugiau nei ${max} – likusieji praleidžiami`,
  line: (n: number, reason: string) => `eilutė ${n}: ${reason}`,
  moreLines: (n: number) => `ir dar ${n}`,
  urlReason: {
    invalid: 'ne adresas',
    scheme: 'tik http ir https',
    noHost: 'nėra serverio vardo',
    credentials: 'adrese yra naudotojo vardas arba slaptažodis',
    tooLong: 'per ilgas',
  } satisfies Record<UrlReason, string>,
  preset: 'Ruošinys',
  presets: {
    best: 'Geriausias vaizdo įrašas',
    video1080mp4: 'Vaizdo įrašas iki 1080p (mp4)',
    audioMp3: 'Tik garsas (mp3)',
    audioBest: 'Tik garsas (originalus, m4a/opus)',
  } satisfies Record<BuiltinPresetId, string>,
  presetCustom: '(savas pasirinkimas)',
  ownPreset: (label: string) => `${label} (url-download.json)`,
  ownPresetNote: 'Šis ruošinys pats nustato formatą ir kokybę.',
  presetGone: 'Šio ruošinio faile url-download.json nebėra.',
  presetProblems: (n: number, file: string) =>
    `${form(n, {
      one: `Atmestas ${n} failo ${file} ruošinys`,
      few: `Atmesti ${n} failo ${file} ruošiniai`,
      other: `Atmesta ${n} failo ${file} ruošinių`,
    })}:`,
  presetReason: (id: string, reason: string, option: string) =>
    `${id || '?'}: ${reason}${option ? ` (${option})` : ''}`,
  presetReasons: {
    id: 'netinkamas identifikatorius',
    label: 'nėra pavadinimo',
    duplicate: 'identifikatorius panaudotas dukart',
    tooManyArgs: 'per daug argumentų',
    notAllowed: 'parinktis neleidžiama',
    missingValue: 'trūksta reikšmės',
    badValue: 'reikšmė neleidžiama',
    unexpectedValue: 'reikšmė nenurodoma',
  } as Readonly<Record<string, string>>,
  presetFileBroken: 'Failo url-download.json perskaityti nepavyko; jis atidėtas į šalį.',
  content: 'Turinys',
  video: 'Vaizdas',
  audioOnly: 'tik garsas',
  maxHeight: 'Ne daugiau kaip',
  anyHeight: 'bet koks',
  height: (h: number) => `${h}p`,
  container: 'Konteineris',
  containerAuto: 'kaip pateikta',
  containerPrefer: (name: string) => `${name} (pageidautina)`,
  audio: 'Garsas',
  audioBest: 'originalus',
  template: 'Failo pavadinimas',
  templateFields: 'Pavadinimo laukai',
  templateHelp:
    'Laukai: %(title)s, %(id)s, %(uploader)s, %(upload_date>%Y-%m-%d)s, %(playlist_index)02d, %(ext)s. Ilgą pavadinimą trumpinkite su %(title).100B.',
  example: (name: string) => `pvz., „${name}“`,
  templateReason: {
    empty: 'Šablonas tuščias.',
    tooLong: 'Šablonas per ilgas.',
    separator: '„/“ ir „\\“ negalimi – failai visada dedami į paskirties aplanką.',
    escape: '„..“, „~“, „$“, „:“ ir „-“ pradžioje negalimi – failas turi likti paskirties aplanke.',
    character: 'Yra simbolis, kurio failų pavadinimuose būti negali.',
    field: '„%“ nėra laukas, toks kaip %(title)s.',
    extension: 'Šablonas turi baigtis .%(ext)s (o prieš tai turi būti pavadinimas).',
  } satisfies Record<TemplateReason, string>,
  playlist: 'Grojaraštis',
  playlistNo: 'tik URL vaizdo įrašas',
  playlistYes: 'visas grojaraštis',
  playlistSubfolder: 'atskiras aplankas kiekvienam grojaraščiui',
  extras: 'Priedai',
  subtitles: 'Subtitrai',
  subLangs: 'Subtitrų kalbos',
  subLangsBad: 'Kalbos, pavyzdžiui, „en“ arba „lt,en“.',
  embedThumbnail: 'Įterpti miniatiūrą',
  embedMetadata: 'Įterpti metaduomenis',
  overwrite: 'Perrašyti esamus failus',
  login: 'Prisijungimas',
  cookies: 'Slapukai iš naršyklės',
  cookiesNone: 'nėra',
  cookiesHint:
    'yt-dlp perskaito šios naršyklės slapukus, kad įkeltų tai, kam reikia jūsų prisijungimo. Sistema gali paprašyti leisti prieigą prie raktinės.',
  needsFfmpeg: 'reikia ffmpeg',
  noFfmpeg: 'ffmpeg nerasta: tik garsas, mp4/mkv ir įterpimas išjungti.',
  noJsRuntime: 'JavaScript vykdymo aplinka (deno arba node) nerasta – ji reikalinga YouTube.',
  jsTooOld: (name: string, version: string) =>
    `${name} ${version} yra per sena, kad tiktų yt-dlp – YouTube reikia naujesnės.`,
  outdated: (version: string) =>
    `yt-dlp ${version} yra senesnė nei 90 dienų – svetainės keičiasi, atnaujinkite ją savo paketų tvarkytuve.`,
  toolState: {
    ok: 'rasta',
    missing: 'nerasta',
    tooOld: 'per sena',
    failed: 'nepasileidžia',
  } satisfies Record<ToolState, string>,
  tool: (name: string, version: string, state: string) =>
    version ? `${name} ${version} – ${state}` : `${name} – ${state}`,
  jsRuntime: 'JavaScript vykdymo aplinka',
  rescan: 'Ieškoti dar kartą',
  copyCommand: 'Kopijuoti komandą',
  commandCopied: (shell: string) => `Komanda, skirta ${shell}, yra iškarpinėje.`,
  commandNotForShell:
    'cmd.exe šios komandos saugiai priimti negali („%…%“ jis išskleidžia net kabutėse). Skiltyje „Nustatymai“ → „Apvalkalas“ pasirinkite PowerShell ir kopijuokite dar kartą – niekas nenukopijuota.',
  yourShell: 'jūsų apvalkalui (sh, zsh, bash)',
  targetByMcp: (client: string) =>
    `„${client}“ atidarė šį aplanką per MCP – prieš atsisiųsdami patikrinkite paskirtį.`,
  missingTitle: 'yt-dlp nerasta',
  missingIntro:
    'Šis dialogo langas naudoja programą yt-dlp, kuri nėra „Files and Folders“ dalis. Įdiekite ją ir pasirinkite „Ieškoti dar kartą“:',
  missingFailed: (path: string) => `yt-dlp rasta, bet nepasileidžia: ${path}`,
  missingConfigured: 'Nustatymuose nurodytu yt-dlp keliu programos nėra.',
  installMac: 'macOS (Homebrew)',
  installWindows: 'Windows (winget)',
  installLinux: 'Linux / bet kuri sistema (pipx)',
  projectPage: 'Projekto puslapis',
  missingSetting:
    'Įdiegta kitoje vietoje? Nurodykite visą kelią skiltyje „Nustatymai“ → „Įrankiai“ → „yt-dlp (atsisiųsti iš URL)“.',
  rights: 'Jūs atsakote už tai, kad turėtumėte teisę atsisiųsti turinį.',
  cancel: 'Atšaukti',
  start: 'Atsisiųsti',
  started: (n: number) => `Pradėtas ${n} URL atsisiuntimas.`,
  done: (n: number, present: number) =>
    `Atsisiuntimas baigtas: ${files(n)}${present > 0 ? ` (jau buvo: ${present})` : ''}.`,
  doneWithErrors: (failed: number) =>
    `Atsisiuntimas baigtas – ${failed} URL atsisiųsti nepavyko (žr. „Užduotys“).`,
  failed: (reason: string) => `Atsisiųsti nepavyko: ${reason}`,
  cancelled:
    'Atsisiuntimas atšauktas – pradėti failai lieka kaip .part ir kitą kartą bus pratęsti.',
};
