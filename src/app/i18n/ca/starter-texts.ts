import type { StarterKind, StarterProblemCode } from '../../core/starter/starter.models';
import type { STARTER_EN } from '../../features/starter/starter-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const starter: PartialTranslation<typeof STARTER_EN> = {
  category: 'Menú d’inici',
  title: 'Canvia el menú d’inici',
  intro:
    'El vostre propi menú d’accés ràpid (menú Inici, Alt+S): programes i scripts amb paràmetres, carpetes on anar i submenús. Res no s’executa a través d’un shell: cada paraula dels paràmetres és un argument.',
  entries: 'Elements',
  noEntries: 'Encara no hi ha cap element: afegiu-ne un amb els botons de sota.',
  listHelp: 'Alt+↑/↓ mou, Alt+→/← posa dins / treu del submenú de sobre, Supr elimina.',
  kinds: {
    program: 'Programa',
    folder: 'Carpeta',
    submenu: 'Submenú',
    separator: 'Separador',
  } as Readonly<Record<StarterKind, string>>,
  addFolder: 'Carpeta',
  addSubmenu: 'Submenú',
  addSeparator: 'Separador',
  addCurrentFolder: 'Carpeta actual',
  addCursorFile: 'Fitxer sota el cursor',
  addGroup: 'Afegeix',
  arrangeGroup: 'Organitza',
  moveUp: 'Amunt',
  moveDown: 'Avall',
  indent: 'Posa dins del submenú',
  outdent: 'Treu del submenú',
  remove: 'Elimina',
  details: 'Element',
  noSelection: 'Trieu un element a l’esquerra o afegiu-ne un.',
  label: 'Títol',
  program: 'Ordre (programa o script)',
  programHelp:
    'El nom d’un programa que es troba al PATH (code, notepad.exe) o un camí absolut; ~ és la vostra carpeta personal. Al macOS, també una .app.',
  params: 'Paràmetres',
  paramsHelp:
    '%P%N fitxer sota el cursor (camí complet) · %N el seu nom · %O nom sense extensió · %E extensió · %P / %T carpeta del panell actiu / de l’altre panell · %S tots els elements marcats · %% un signe de percentatge. Les cometes agrupen paraules.',
  workingDir: 'Carpeta inicial',
  workingDirHelp: 'Buit = carpeta del panell actiu. S’hi permeten %P, %T i ~.',
  terminal: 'Executa en una finestra de terminal',
  terminalHelp: 'Mostra la sortida; després la finestra es queda oberta.',
  folder: 'Carpeta',
  folderHelp: 'Camí absolut o ~/… – el panell actiu hi va.',
  shortcut: 'Drecera',
  shortcutHelp: 'Opcional, amb la notació de dreceres com Alt+Shift+1 o Mod+Shift+E.',
  shortcutInvalid: 'Aquesta drecera no és vàlida.',
  shortcutTaken: (owner: string) => `Ja la fa servir «${owner}».`,
  separatorInfo: 'Una línia divisòria entre elements.',
  submenuInfo: 'Els elements de sota amb més sagnat pertanyen a aquest submenú.',
  newProgram: 'Programa nou',
  newFolder: 'Carpeta nova',
  newSubmenu: 'Submenú nou',
  problems: {
    label: 'El títol és buit.',
    program: 'L’ordre ha de ser el nom d’un programa o un camí absolut, sense variables.',
    folder: 'La carpeta ha de ser un camí absolut (o començar per ~).',
    params_quote: 'Hi ha unes cometes sense tancar als paràmetres.',
    params_files: '%S ha de ser una paraula independent dels paràmetres.',
    working_dir: 'La carpeta inicial ha de ser absoluta (o començar per %P, %T o ~).',
    too_deep: 'Hi ha massa submenús imbricats.',
    too_long: 'Hi ha massa paràmetres.',
  } as Readonly<Record<StarterProblemCode, string>>,
  problemCount: (n: number) =>
    n === 1
      ? 'Cal corregir 1 element abans de desar.'
      : `Cal corregir ${n} elements abans de desar.`,
  file: (path: string) => `Desat a ${path}`,
  cancel: 'Cancel·la',
  save: 'Desa',
  saveFailed: (reason: string) => `No s’ha pogut desar: ${reason}`,
  loadFailed: (reason: string) => `No s’ha pogut carregar el menú d’inici: ${reason}`,
  invalidEntry: (label: string, problem: string) => `${label}: ${problem}`,
  started: (label: string, n: number) =>
    n === 1 ? `S’ha iniciat ${label}` : `S’ha iniciat ${label} ${n} vegades`,
  noFolder: 'No hi ha cap carpeta al panell actiu.',
  tooMany: (max: number) => `Com a màxim ${max} elements.`,
};
