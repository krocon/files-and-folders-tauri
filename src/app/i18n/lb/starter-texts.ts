import type { StarterKind, StarterProblemCode } from '../../core/starter/starter.models';
import type { STARTER_EN } from '../../features/starter/starter-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texts of the starter menu (design 032). */
export const starter: PartialTranslation<typeof STARTER_EN> = {
  category: 'Startmenü',
  title: 'Startmenü änneren',
  intro:
    'Ären eegene Menü fir de Schnellstart (Menü „Start“, Alt+S): Programmer a Skripter mat Parameteren, Dossiere fir direkt dohinner ze goen, Ënnermenüen. Näischt leeft iwwer eng Shell – all Wuert vun de Parameteren ass een Argument.',
  entries: 'Elementer',
  noEntries: 'Nach keng Elementer – setzt eent mat de Knäpp hei drënner dobäi.',
  listHelp:
    'Alt+↑/↓ réckelt, Alt+→/← réckelt an den Ënnermenü doriwwer oder eraus, Delete hëlt ewech.',
  kinds: {
    program: 'Programm',
    folder: 'Dossier',
    submenu: 'Ënnermenü',
    separator: 'Trennlinn',
  } as Readonly<Record<StarterKind, string>>,
  addFolder: 'Dossier',
  addSubmenu: 'Ënnermenü',
  addSeparator: 'Trennlinn',
  addCurrentFolder: 'Aktuellen Dossier',
  addCursorFile: 'Fichier ënnert dem Cursor',
  addGroup: 'Dobäisetzen',
  arrangeGroup: 'Uerdnen',
  moveUp: 'Erop',
  moveDown: 'Erof',
  indent: 'An den Ënnermenü',
  outdent: 'Aus dem Ënnermenü eraus',
  remove: 'Ewechhuelen',
  details: 'Element',
  noSelection: 'Wielt lénks en Element oder setzt eent dobäi.',
  label: 'Titel',
  program: 'Kommando (Programm oder Skript)',
  programHelp:
    'En Numm vun engem Programm, deen am PATH fonnt gëtt (code, notepad.exe), oder en absolutte Pad; ~ ass Ären Home-Dossier. Op macOS geet och eng .app.',
  params: 'Parameteren',
  paramsHelp:
    '%P%N Fichier ënnert dem Cursor (komplette Pad) · %N säin Numm · %O Numm ouni Extensioun · %E Extensioun · %P / %T Dossier vun der aktiver / anerer Säit · %S all markéiert Elementer · %% e Prozentzeechen. Gänseféisschen hale Wierder zesummen.',
  workingDir: 'Startdossier',
  workingDirHelp: 'Eidel = Dossier vun der aktiver Säit. %P, %T an ~ sinn erlaabt.',
  terminal: 'An enger Terminalfënster ausféieren',
  terminalHelp: 'Weist d’Ausgab; d’Fënster bleift duerno op.',
  folder: 'Dossier',
  folderHelp: 'Absolutte Pad oder ~/… – déi aktiv Säit geet dohinner.',
  shortcut: 'Raccourci',
  shortcutHelp: 'Optional, geschriwwe wéi Alt+Shift+1 oder Mod+Shift+E.',
  shortcutInvalid: 'Dat ass kee valabele Raccourci.',
  shortcutTaken: (owner: string) => `Gëtt scho vun „${owner}“ benotzt.`,
  separatorInfo: 'Eng Linn, déi Elementer trennt.',
  submenuInfo: 'Elementer dorënner, déi méi agezu sinn, gehéieren zu dësem Ënnermenü.',
  newProgram: 'Neie Programm',
  newFolder: 'Neien Dossier',
  newSubmenu: 'Neien Ënnermenü',
  problems: {
    label: 'Den Titel ass eidel.',
    program: 'De Kommando muss e Programmnumm oder en absolutte Pad sinn, ouni Platzhalter.',
    folder: 'Den Dossier muss en absolutte Pad sinn (oder mat ~ ufänken).',
    params_quote: 'E Gänseféisschen an de Parameteren ass net zougemaach.',
    params_files: '%S muss an de Parameteren e Wuert fir sech sinn.',
    working_dir: 'De Startdossier muss absolut sinn (oder mat %P, %T oder ~ ufänken).',
    too_deep: 'Ze vill verschachtelt Ënnermenüen.',
    too_long: 'Ze vill Parameteren.',
  } as Readonly<Record<StarterProblemCode, string>>,
  problemCount: (n: number) =>
    n === 1
      ? '1 Element muss virum Späichere verbessert ginn.'
      : `${n} Elementer musse virum Späichere verbessert ginn.`,
  file: (path: string) => `Gespäichert an ${path}`,
  cancel: 'Ofbriechen',
  save: 'Späicheren',
  saveFailed: (reason: string) => `D’Späicheren ass feelgeschloen: ${reason}`,
  loadFailed: (reason: string) => `De Startmenü konnt net geluede ginn: ${reason}`,
  invalidEntry: (label: string, problem: string) => `${label}: ${problem}`,
  started: (label: string, n: number) =>
    n === 1 ? `${label} gestart` : `${label} ${n}-mol gestart`,
  noFolder: 'Op der aktiver Säit ass keen Dossier.',
  tooMany: (max: number) => `Héchstens ${max} Elementer.`,
};
