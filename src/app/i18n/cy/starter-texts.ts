import type { StarterKind, StarterProblemCode } from '../../core/starter/starter.models';
import type { STARTER_EN } from '../../features/starter/starter-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries, form } from './words';

export const starter: PartialTranslation<typeof STARTER_EN> = {
  category: 'Dewislen gychwyn',
  title: 'Newid y ddewislen gychwyn',
  intro:
    'Eich dewislen lansio cyflym eich hun (dewislen Cychwyn, Alt+S): rhaglenni a sgriptiau gyda pharamedrau, ffolderi i neidio iddynt, is-ddewislenni. Nid oes dim yn rhedeg drwy gragen – un argument yw pob gair o’r paramedrau.',
  entries: 'Cofnodion',
  noEntries: 'Dim cofnodion eto – ychwanegwch un â’r botymau isod.',
  listHelp:
    'Mae Alt+↑/↓ yn symud, Alt+→/← i mewn i’r is-ddewislen uwchben / allan ohoni, Delete yn tynnu.',
  kinds: {
    program: 'Rhaglen',
    folder: 'Ffolder',
    submenu: 'Is-ddewislen',
    separator: 'Gwahanydd',
  } as Readonly<Record<StarterKind, string>>,
  addFolder: 'Ffolder',
  addSubmenu: 'Is-ddewislen',
  addSeparator: 'Gwahanydd',
  addCurrentFolder: 'Ffolder gyfredol',
  addCursorFile: 'Ffeil dan y cyrchwr',
  addGroup: 'Ychwanegu',
  arrangeGroup: 'Trefnu',
  moveUp: 'I fyny',
  moveDown: 'I lawr',
  indent: 'I mewn i is-ddewislen',
  outdent: 'Allan o’r is-ddewislen',
  remove: 'Tynnu',
  details: 'Cofnod',
  noSelection: 'Dewiswch gofnod ar y chwith neu ychwanegwch un.',
  label: 'Teitl',
  program: 'Gorchymyn (rhaglen neu sgript)',
  programHelp:
    'Enw rhaglen a geir yn PATH (code, notepad.exe) neu lwybr absoliwt; ~ yw eich ffolder gartref. Ar macOS, .app hefyd.',
  params: 'Paramedrau',
  paramsHelp:
    '%P%N ffeil dan y cyrchwr (llwybr llawn) · %N ei henw · %O enw heb estyniad · %E estyniad · %P / %T ffolder y panel gweithredol / arall · %S pob cofnod sydd wedi’i farcio · %% arwydd canran. Mae dyfynodau’n grwpio geiriau.',
  workingDir: 'Ffolder gychwyn',
  workingDirHelp: 'Gwag = ffolder y panel gweithredol. Caniateir %P, %T a ~.',
  terminal: 'Rhedeg mewn ffenestr derfynell',
  terminalHelp: 'Yn dangos yr allbwn; mae’r ffenestr yn aros ar agor wedyn.',
  folder: 'Ffolder',
  folderHelp: 'Llwybr absoliwt neu ~/… – mae’r panel gweithredol yn mynd yno.',
  shortcut: 'Llwybr byr',
  shortcutHelp: 'Dewisol, nodiant map bysellau megis Alt+Shift+1 neu Mod+Shift+E.',
  shortcutInvalid: 'Nid llwybr byr dilys yw hwn.',
  shortcutTaken: (owner: string) => `Defnyddir eisoes gan “${owner}”.`,
  separatorInfo: 'Llinell rannu rhwng cofnodion.',
  submenuInfo: 'Mae cofnodion oddi tani gyda mwy o fewnoliad yn perthyn i’r is-ddewislen hon.',
  newProgram: 'Rhaglen newydd',
  newFolder: 'Ffolder newydd',
  newSubmenu: 'Is-ddewislen newydd',
  problems: {
    label: 'Mae’r teitl yn wag.',
    program: 'Rhaid i’r gorchymyn fod yn enw rhaglen neu’n llwybr absoliwt, heb ddalfannau.',
    folder: 'Rhaid i’r ffolder fod yn llwybr absoliwt (neu ddechrau â ~).',
    params_quote: 'Nid yw dyfynnod yn y paramedrau wedi’i gau.',
    params_files: 'Rhaid i %S fod yn air paramedr ar ei ben ei hun.',
    working_dir: 'Rhaid i’r ffolder gychwyn fod yn absoliwt (neu ddechrau â %P, %T neu ~).',
    too_deep: 'Gormod o is-ddewislenni nythol.',
    too_long: 'Gormod o baramedrau.',
  } as Readonly<Record<StarterProblemCode, string>>,
  problemCount: (n: number) => `Mae angen cywiro ${entries(n)} cyn cadw.`,
  file: (path: string) => `Cedwir yn ${path}`,
  cancel: 'Canslo',
  save: 'Cadw',
  saveFailed: (reason: string) => `Methwyd cadw: ${reason}`,
  loadFailed: (reason: string) => `Methwyd llwytho’r ddewislen gychwyn: ${reason}`,
  invalidEntry: (label: string, problem: string) => `${label}: ${problem}`,
  started: (label: string, n: number) =>
    n === 1
      ? `Cychwynnwyd ${label}`
      : `Cychwynnwyd ${label} ${n} ${form(n, { two: 'waith', other: 'gwaith' })}`,
  noFolder: 'Nid oes ffolder yn y panel gweithredol.',
  tooMany: (max: number) => `${entries(max)} ar y mwyaf.`,
};
