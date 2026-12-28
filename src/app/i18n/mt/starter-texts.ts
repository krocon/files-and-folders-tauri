import type { StarterKind, StarterProblemCode } from '../../core/starter/starter.models';
import type { STARTER_EN } from '../../features/starter/starter-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted } from './words';

const entriesOf = counted('entrata', 'entrati');
const times = counted('darba', 'darbiet');

export const starter: PartialTranslation<typeof STARTER_EN> = {
  category: 'Menu tal-bidu',
  title: 'Biddel il-menu tal-bidu',
  intro:
    'Il-menu tiegħek biex tibda malajr (menu Bidu, Alt+S): programmi u scripts b’parametri, folders fejn taqbeż, submenus. Xejn ma jgħaddi minn shell – kull kelma ta’ parametru hija argument wieħed.',
  entries: 'Entrati',
  noEntries: 'Għad m’hemmx entrati – żid waħda bil-buttuni t’hawn taħt.',
  listHelp: 'Alt+↑/↓ imexxu, Alt+→/← idaħħlu fis-submenu ta’ fuq / joħorġu minnu, Delete ineħħi.',
  kinds: {
    program: 'Programm',
    folder: 'Folder',
    submenu: 'Submenu',
    separator: 'Separatur',
  } as Readonly<Record<StarterKind, string>>,
  addFolder: 'Folder',
  addSubmenu: 'Submenu',
  addSeparator: 'Separatur',
  addCurrentFolder: 'Folder attwali',
  addCursorFile: 'Fajl taħt il-kursur',
  addGroup: 'Żid',
  arrangeGroup: 'Irranġa',
  moveUp: '’Il fuq',
  moveDown: '’L isfel',
  indent: 'Ġewwa s-submenu',
  outdent: 'Barra mis-submenu',
  remove: 'Neħħi',
  details: 'Entrata',
  noSelection: 'Agħżel entrata fuq ix-xellug jew żid waħda.',
  label: 'Titlu',
  program: 'Kmand (programm jew script)',
  programHelp:
    'Isem ta’ programm li jinstab fil-PATH (code, notepad.exe) jew mogħdija assoluta; ~ huwa l-folder personali tiegħek. Fuq macOS anke .app.',
  params: 'Parametri',
  paramsHelp:
    '%P%N fajl taħt il-kursur (mogħdija sħiħa) · %N ismu · %O isem mingħajr estensjoni · %E estensjoni · %P / %T folder tal-pannell attiv / tal-ieħor · %S l-elementi kollha mmarkati · %% sinjal tal-persentaġġ. Il-virgoletti jiġbru l-kliem flimkien.',
  workingDir: 'Folder tal-bidu',
  workingDirHelp: 'Vojt = folder tal-pannell attiv. %P, %T u ~ huma permessi.',
  terminal: 'Ħaddem f’tieqa tat-terminal',
  terminalHelp: 'Juri l-output; it-tieqa tibqa’ miftuħa wara.',
  folder: 'Folder',
  folderHelp: 'Mogħdija assoluta jew ~/… – il-pannell attiv imur hemm.',
  shortcut: 'Shortcut',
  shortcutHelp: 'Mhux obbligatorju, miktub bħal Alt+Shift+1 jew Mod+Shift+E.',
  shortcutInvalid: 'Dan mhuwiex shortcut validu.',
  shortcutTaken: (owner: string) => `Diġà jintuża minn “${owner}”.`,
  separatorInfo: 'Linja li tifred l-entrati.',
  submenuInfo: 'L-entrati ta’ taħtu b’aktar indentazzjoni huma parti minn dan is-submenu.',
  newProgram: 'Programm ġdid',
  newFolder: 'Folder ġdid',
  newSubmenu: 'Submenu ġdid',
  problems: {
    label: 'It-titlu huwa vojt.',
    program: 'Il-kmand irid ikun isem ta’ programm jew mogħdija assoluta, mingħajr placeholders.',
    folder: 'Il-folder irid ikun mogħdija assoluta (jew jibda b’~).',
    params_quote: 'Virgoletta fil-parametri mhijiex magħluqa.',
    params_files: '%S trid tkun kelma għaliha fil-parametri.',
    working_dir: 'Il-folder tal-bidu jrid ikun assolut (jew jibda b’%P, %T jew ~).',
    too_deep: 'Wisq submenus wieħed ġewwa l-ieħor.',
    too_long: 'Wisq parametri.',
  } as Readonly<Record<StarterProblemCode, string>>,
  problemCount: (n: number) =>
    n === 1
      ? '1 entrata teħtieġ tiswija qabel ma tissejvja.'
      : `${entriesOf(n)} jeħtieġu tiswija qabel ma tissejvja.`,
  file: (path: string) => `Issejvjat fi ${path}`,
  cancel: 'Ikkanċella',
  save: 'Issejvja',
  saveFailed: (reason: string) => `L-issejvjar falla: ${reason}`,
  loadFailed: (reason: string) => `Il-menu tal-bidu ma setax jitgħabba: ${reason}`,
  invalidEntry: (label: string, problem: string) => `${label}: ${problem}`,
  started: (label: string, n: number) => (n === 1 ? `${label} beda` : `${label} beda ${times(n)}`),
  noFolder: 'M’hemm l-ebda folder fil-pannell attiv.',
  tooMany: (max: number) => `L-iktar ${entriesOf(max)}.`,
};
