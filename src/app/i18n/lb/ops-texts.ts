import { num, type OPS_EN } from '../../features/ops/ops-texts';
import type { Danger } from '../../core/fs/fs.models';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries } from './words';

/** Texts of the file operations (central for prompt 015). */
export const ops: PartialTranslation<typeof OPS_EN> = {
  copy: 'Kopéieren',
  move: 'Réckelen',
  entries,
  counting: 'gëtt gezielt…',
  counted: (files: number, dirs: number, size: string) =>
    `${files} ${files === 1 ? 'Fichier' : 'Fichieren'}, ${dirs} ${dirs === 1 ? 'Dossier' : 'Dossieren'}, ${size}`,
  unreadable: (n: number) => ` (${n} net liesbar)`,
  to: 'An den Dossier',
  suggestions: 'Virschléi',
  newName: 'Numm am Zildossier',
  ifExists: 'Wann e Fichier existéiert',
  conflictDefaults: {
    ask: 'Froen',
    overwrite: 'Iwwerschreiwen',
    skip: 'Iwwersprangen',
    overwriteIfNewer: 'Iwwerschreiwen, wa méi nei',
    rename: 'Béid behalen (neien Numm)',
  },
  background: 'Am Hannergrond ausféieren (nieft aneren Aufgaben)',
  sameNames: (names: readonly string[]) =>
    `Elementer aus verschiddenen Dossieren hunn dee selwechten Numm (${names.slice(0, 5).join(', ')}${names.length > 5 ? ', …' : ''}) – am Zildossier treffe se openeen.`,
  sameNamesOverwrite:
    'Mat „Iwwerschreiwen“ ersetzt e spéidert Element dat, wat virdru mam selwechte Numm koum, ouni ze froen.',
  cancel: 'Ofbriechen',
  ctrlEnter: 'Ctrl/⌘+Enter start · Esc brécht of',
  targetIsFile: 'D’Zil ass e Fichier – wielt en Dossier.',
  sameFolder:
    'Quell- an Zildossier sinn déi selwecht – wielt en aneren Dossier oder en neien Numm.',
  sameFolderMulti: 'Quell- an Zildossier sinn déi selwecht – wielt en aneren Dossier.',
  emptyTarget: 'Gitt en Zildossier an.',

  deleteTitle: 'Läschen',
  deletePermanentTitle: 'Definitiv läschen',
  deleteTrashMessage: (n: number) => `${entries(n)} an de Pabeierkuerf réckelen?`,
  /** `detail` (058): files and size once counted, e.g. "1,234 files, 4.2 GB". */
  deletePermanentMessage: (n: number, detail = '') =>
    `${n === 1 ? '1 Element' : `${num(n)} Elementer`}${detail ? ` (${detail})` : ''} definitiv läschen? Dat kann net réckgängeg gemaach ginn.`,
  filesAndSize: (files: number, size: string) =>
    `${num(files)} ${files === 1 ? 'Fichier' : 'Fichieren'}, ${size}`,
  sizeUnknown: 'onbekannt – konnt net gezielt ginn',
  noCountInArchive: 'gëtt an Archiven net gezielt',
  trashHint: (n: number) =>
    n === 1
      ? 'Dir kënnt et aus dem Pabeierkuerf restauréieren.'
      : 'Dir kënnt se aus dem Pabeierkuerf restauréieren.',
  moreEntries: (n: number) => `… an nach ${n}`,
  deleteSize: 'Gréisst',
  sizeAtLeast: (size: string) => `mindestens ${size}`,
  countedSoFar: (n: number) =>
    `Bis elo ${n} ${n === 1 ? 'Element' : 'Elementer'} gezielt – et gëtt nach weidergezielt, Dir kënnt awer scho läschen`,
  filesAndDirs: (files: number, dirs: number) =>
    `${num(files)} ${files === 1 ? 'Fichier' : 'Fichieren'}, ${num(dirs)} ${dirs === 1 ? 'Dossier' : 'Dossieren'}`,
  toTrash: 'An de Pabeierkuerf réckelen',
  deletePermanent: 'Definitiv läschen',

  dangerTitle: 'Opgepasst',
  danger: (d: Danger) =>
    d === 'root'
      ? 'Wuerzel vun engem Lafwierk'
      : d === 'home'
        ? 'Ären Home-Dossier'
        : 'Systemdossier',
  dangerConfirm: 'Ech weess, wat ech maachen – dës Pied matabezéien',

  mkdirTitle: 'Dossier uleeën',
  mkdirLabel: 'Dossiersnumm',
  mkdirHelp: 'a/b/c leet verschachtelt Dossieren un.',
  mkdirConfirm: 'Uleeën',
  createFileTitle: 'Fichier uleeën',
  createFileLabel: 'Fichiersnumm',
  createFileConfirm: 'Uleeën',
  renameTitle: 'Ëmbenennen',
  renameLabel: 'Neien Numm',
  renameConfirm: 'Ëmbenennen',
  renameAnyway: 'Trotzdeem ëmbenennen',
  currentName: 'Aktuellen Numm',
  emptyName: 'Gitt en Numm an.',

  nothingSelected: 'Näischt ausgewielt – markéiert Elementer oder setzt de Cursor op eent dovun.',
  noFolder: 'Dës Säit weist keen Dossier.',
  oneEntry: 'Fir ëmzebenennen, brauch et genee een Element.',
  finishedWithErrors: (title: string, n: number) =>
    `${title}: ${n === 1 ? '1 Feeler' : `${n} Feeler`} – Detailer bei „Aufgaben“.`,
  failed: (title: string, message: string) => `${title}: feelgeschloen – ${message}`,
  otherPanel: 'Aner Säit',
  thisPanel: 'Dës Säit',
  tabGroup: 'Tab',
  favouriteGroup: 'Favorit',
  recentGroup: 'Zulescht benotzt',
  /** Links (design 031 E8). */
  link: 'Link uleeën',
  linkConfirm: 'Link uleeën',
  linkName: 'Numm vum Link',
  relative: 'Relative Link (bleift valabel, wa Quell a Link zesumme geréckelt ginn)',
  ifLinkExists: 'Wann et den Numm scho gëtt',
  linkExists: {
    fail: 'Feeler mellen (ni ersetzen)',
    keepBoth: 'Béid behalen (neien Numm)',
  },
  linkFromArchive:
    'Op Elementer an engem Archiv ka kee Link ugeluecht ginn – paakt se fir d’éischt aus.',
};
