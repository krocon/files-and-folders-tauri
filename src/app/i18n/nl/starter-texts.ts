import type { StarterKind, StarterProblemCode } from '../../core/starter/starter.models';
import type { STARTER_EN } from '../../features/starter/starter-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const starter: PartialTranslation<typeof STARTER_EN> = {
  category: 'Snelstartmenu',
  title: 'Snelstartmenu wijzigen',
  intro:
    'Je eigen menu om snel te starten (menu Start, Alt+S): programma’s en scripts met parameters, mappen om naartoe te springen, submenu’s. Niets loopt via een shell – elk woord van de parameters is één argument.',
  entries: 'Items',
  noEntries: 'Nog geen items – voeg er een toe met de knoppen hieronder.',
  listHelp: 'Alt+↑/↓ verplaatst, Alt+→/← in / uit het submenu erboven, Delete verwijdert.',
  kinds: {
    program: 'Programma',
    folder: 'Map',
    submenu: 'Submenu',
    separator: 'Scheidingslijn',
  } as Readonly<Record<StarterKind, string>>,
  addFolder: 'Map',
  addSubmenu: 'Submenu',
  addSeparator: 'Scheidingslijn',
  addCurrentFolder: 'Huidige map',
  addCursorFile: 'Bestand onder cursor',
  addGroup: 'Toevoegen',
  arrangeGroup: 'Rangschikken',
  moveUp: 'Omhoog',
  moveDown: 'Omlaag',
  indent: 'In submenu',
  outdent: 'Uit submenu',
  remove: 'Verwijderen',
  details: 'Item',
  noSelection: 'Kies links een item of voeg er een toe.',
  label: 'Titel',
  program: 'Opdracht (programma of script)',
  programHelp:
    'Een programmanaam die in PATH wordt gevonden (code, notepad.exe) of een absoluut pad; ~ is je thuismap. Op macOS ook een .app.',
  params: 'Parameters',
  paramsHelp:
    '%P%N bestand onder de cursor (volledig pad) · %N de naam ervan · %O naam zonder extensie · %E extensie · %P / %T map van het actieve / andere paneel · %S alle gemarkeerde items · %% een procentteken. Aanhalingstekens voegen woorden samen.',
  workingDir: 'Startmap',
  workingDirHelp: 'Leeg = map van het actieve paneel. %P, %T en ~ zijn toegestaan.',
  terminal: 'Uitvoeren in een terminalvenster',
  terminalHelp: 'Toont de uitvoer; het venster blijft daarna open.',
  folder: 'Map',
  folderHelp: 'Absoluut pad of ~/… – het actieve paneel gaat daarheen.',
  shortcut: 'Sneltoets',
  shortcutHelp: 'Optioneel, in de notatie van de sneltoetsen, zoals Alt+Shift+1 of Mod+Shift+E.',
  shortcutInvalid: 'Dit is geen geldige sneltoets.',
  shortcutTaken: (owner: string) => `Al in gebruik door “${owner}”.`,
  separatorInfo: 'Een lijn tussen items.',
  submenuInfo: 'Items eronder die verder zijn ingesprongen, horen bij dit submenu.',
  newProgram: 'Nieuw programma',
  newFolder: 'Nieuwe map',
  newSubmenu: 'Nieuw submenu',
  problems: {
    label: 'De titel is leeg.',
    program:
      'De opdracht moet een programmanaam of een absoluut pad zijn, zonder plaatsaanduidingen.',
    folder: 'De map moet een absoluut pad zijn (of met ~ beginnen).',
    params_quote: 'Een aanhalingsteken in de parameters is niet gesloten.',
    params_files: '%S moet een apart woord in de parameters zijn.',
    working_dir: 'De startmap moet absoluut zijn (of met %P, %T of ~ beginnen).',
    too_deep: 'Te veel geneste submenu’s.',
    too_long: 'Te veel parameters.',
  } as Readonly<Record<StarterProblemCode, string>>,
  problemCount: (n: number) =>
    n === 1
      ? '1 item moet worden gecorrigeerd voordat je kunt opslaan.'
      : `${n} items moeten worden gecorrigeerd voordat je kunt opslaan.`,
  file: (path: string) => `Opgeslagen in ${path}`,
  cancel: 'Annuleren',
  save: 'Opslaan',
  saveFailed: (reason: string) => `Opslaan mislukt: ${reason}`,
  loadFailed: (reason: string) => `Het snelstartmenu kan niet worden geladen: ${reason}`,
  invalidEntry: (label: string, problem: string) => `${label}: ${problem}`,
  started: (label: string, n: number) =>
    n === 1 ? `${label} gestart` : `${label} ${n} keer gestart`,
  noFolder: 'Het actieve paneel toont geen map.',
  tooMany: (max: number) => `Hoogstens ${max} items.`,
};
