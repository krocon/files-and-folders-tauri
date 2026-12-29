import type { CL_EN } from '../../features/cleanfolders/clean-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { dirs, entries, files } from './words';

/** Texts of the clean-folders dialog (design 008, 077; central for prompt 015). */
export const cleanfolders: PartialTranslation<typeof CL_EN> = {
  title: (where: string) => `Dossieren opraumen – ${where}`,
  folders: (n: number) => dirs(n),
  foldersIn: (n: number, where: string) => `${dirs(n)} an ${where}`,
  profile: 'Profil',
  profiles: {
    empty: 'Nëmmen eidel Dossieren',
    release: 'Reschter vu Releasen',
    custom: 'Personaliséiert',
  },
  profileHelp: {
    empty: 'Dossieren, an deenen näischt ass – oder nëmmen .DS_Store, Thumbs.db, desktop.ini.',
    release:
      'En Dossier, an deem nëmme Reschter vun engem Release sinn (.nfo, .sfv, Samples …), gëtt als Ganzt geläscht. Alles anert ass Inhalt a bleift.',
    custom: 'Är eegen Nimm a Musteren.',
  },
  rules: 'Reegelen',
  extras: (names: string) => `Extraen: ${names}`,
  samples: (shapes: string, endings: string) => `Samples: ${shapes} – nëmme Videoen (${endings})`,
  loosened: 'méi breet wéi de Standard',
  junkMax: 'Extraen no Muster bis (MiB)',
  sampleMax: 'Samples bis (MiB)',
  junkDirs:
    'Och Dossieren, an deenen nëmmen Extrae sinn an déi nieft Inhalt leien (Sample/ nieft dem Film)',
  emptyDirs: 'Eidel Dossiere läschen',
  junk: 'Dossieren als eidel behandelen, wann nëmmen dat hei dran ass',
  junkField: 'Nimm oder Mustere vun onnéidege Fichieren, z. B. *.nfo (mat ; getrennt)',
  patterns: 'Fichiere läschen, déi op dëst Muster passen',
  patternsField: 'Mustere fir Fichiersnimm (* an ?, mat ; getrennt)',
  listLabel: 'Dossieren',
  colFolder: 'Dossier',
  colVerdict: 'Urteel',
  colRemoves: 'Läscht',
  colKeeps: 'Bleift',
  verdict: {
    residue: 'Rescht',
    partial: 'deelweis',
    keep: 'bleift',
  },
  counts: (d: number, f: number, size: string) => `${dirs(d)} · ${files(f)} · ${size}`,
  filesSize: (n: number, size: string) => `${files(n)} · ${size}`,
  sampleTooLarge: (n: number, limit: string) =>
    n === 1 ? `Sample méi grouss wéi ${limit}` : `${n} Samples méi grouss wéi ${limit}`,
  tooLarge: (n: number, limit: string) =>
    n === 1 ? `1 Extra méi grouss wéi ${limit}` : `${n} Extrae méi grouss wéi ${limit}`,
  hiddenFiles: (n: number) => (n === 1 ? '1 verstoppt Element' : `${n} verstoppt Elementer`),
  links: (n: number) => (n === 1 ? '1 Link' : `${n} Linken`),
  blocked: (n: number) =>
    n === 1
      ? '1 Element, dat net kontrolléiert ka ginn'
      : `${n} Elementer, déi net kontrolléiert kënne ginn`,
  junkKept: (n: number) =>
    n === 1 ? '1 Extra bleift nieft Inhalt' : `${n} Extrae bleiwen nieft Inhalt`,
  onlyExtras: (n: number) => (n === 1 ? 'nëmmen 1 Extra' : `nëmmen ${n} Extraen`),
  danger: {
    root: 'd’Wuerzel vun engem Lafwierk gëtt ni geläscht',
    home: 'Ären Home-Dossier gëtt ni geläscht',
    system: 'e Systemdossier gëtt ni geläscht',
  },
  linkedRoot: 'iwwer e Link erreecht – gëtt ni als Ganzt geläscht',
  ownFolder: 'den Dossier vun der Säit selwer bleift',
  incomplete: 'net komplett duerchsicht',
  empty: 'eidel',
  details: (name: string) => `Detailer – ${name}`,
  detailsNone: 'Detailer',
  colWhat: 'Wat',
  colEntry: 'Element',
  colInfo: 'Firwat',
  goes: 'gëtt geläscht',
  stays: 'bleift',
  wholeFolder: '(den Dossier selwer)',
  kindDir: 'Dossier',
  kindFile: 'Fichier',
  emptyDir: 'eidelen Dossier',
  matchesPattern: 'passt op d’Läschmuster',
  junkInside: (n: number, size: string) =>
    n === 1 ? `mat 1 Extra (${size})` : `mat ${n} Extraen (${size})`,
  keepReason: {
    content: 'Inhalt',
    tooLarge: (limit: string) => `Extra méi grouss wéi ${limit}`,
    sampleTooLarge: (limit: string) => `Sample méi grouss wéi ${limit}`,
    hidden: 'verstoppt – gëtt ni ugeréiert',
    link: 'Link – gëtt ni verfollegt',
    unreadable: 'net liesbar',
    otherFs: 'en anere Fichierssystem',
    special: 'Spezialfichier',
    package: 'Package – gëtt ni opgemaach',
  },
  moreKept: (n: number) => `… an nach ${entries(n)}`,
  keysHelp:
    'D’Espace-Tast wielt den Dossier aus oder hëlt en aus der Auswiel · ↑ ↓ beweegen · Enter raumt op',
  activeRow: (name: string, verdict: string, selected: boolean) =>
    `${name}: ${verdict}${selected ? ', ausgewielt' : ''}`,
  scanning: 'D’Sich leeft…',
  sum: (roots: number, d: number, f: number, size: string) =>
    `${roots === 1 ? '1 Dossier gëtt opgeraumt' : `${roots} Dossiere ginn opgeraumt`} · ${dirs(d)}, ${files(f)} · ${size}`,
  ignoredFiles: (n: number) =>
    n === 1 ? '1 markéierte Fichier gëtt ignoréiert' : `${n} markéiert Fichiere ginn ignoréiert`,
  unreadable: (n: number) => (n === 1 ? '1 Dossier net liesbar' : `${n} Dossieren net liesbar`),
  truncated: 'D’Sich huet bei hirer Limitt opgehalen – wielt e méi klengen Dossier fir de Rescht',
  nothing: 'Näischt ze läschen',
  noneSelected: 'Keen Dossier ausgewielt',
  tryRelease:
    'D’Dossiere sinn net eidel. Wann nëmme Reschter wéi .nfo-Fichieren oder Samples dra sinn, probéiert de Profil „Reschter vu Releasen“.',
  tryReleaseButton: 'Reschter vu Releasen',
  mode: 'Läschen',
  trash: 'an de Pabeierkuerf',
  permanent: 'definitiv',
  cancel: 'Ofbriechen',
  delete: 'Opraumen',
  deletePermanent: 'Definitiv läschen',
  noFolder: 'Dës Säit weist keen Dossier',
  failed: (msg: string) => `D’Opraumen ass feelgeschloen: ${msg}`,
  withErrors: (n: number) =>
    `Opraumen ofgeschloss – ${entries(n)} ${n === 1 ? 'gouf' : 'goufen'} net geläscht`,
  doneTrash: (n: number, size: string) =>
    `${entries(n)} opgeraumt – ${size} an de Pabeierkuerf geréckelt`,
  donePermanent: (n: number, size: string) => `${entries(n)} opgeraumt – ${size} fräigemaach`,
};
