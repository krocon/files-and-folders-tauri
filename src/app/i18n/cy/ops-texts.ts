import { num, type OPS_EN } from '../../features/ops/ops-texts';
import type { Danger } from '../../core/fs/fs.models';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries, entryWord, errors, files, folders } from './words';

export const ops: PartialTranslation<typeof OPS_EN> = {
  copy: 'Copïo',
  move: 'Symud',
  entries: (n: number) => entries(n),
  counting: 'yn cyfrif…',
  counted: (f: number, dirs: number, size: string) => `${files(f)}, ${folders(dirs)}, ${size}`,
  unreadable: (n: number) => ` (${n} annarllenadwy)`,
  to: 'I ffolder',
  suggestions: 'Awgrymiadau',
  newName: 'Enw yn y ffolder darged',
  ifExists: 'Os yw ffeil yn bodoli',
  conflictDefaults: {
    ask: 'Gofyn',
    overwrite: 'Trosysgrifo',
    skip: 'Hepgor',
    overwriteIfNewer: 'Trosysgrifo os yw’n fwy newydd',
    rename: 'Cadw’r ddwy (enw newydd)',
  },
  background: 'Rhedeg yn y cefndir (ochr yn ochr â thasgau eraill)',
  sameNames: (names: readonly string[]) =>
    `Mae gan gofnodion o wahanol ffolderi yr un enw (${names.slice(0, 5).join(', ')}${names.length > 5 ? ', …' : ''}) – byddant yn cwrdd yn y ffolder darged.`,
  sameNamesOverwrite:
    'Gyda “Trosysgrifo”, mae cofnod diweddarach yn disodli un cynharach o’r un enw heb ofyn.',
  cancel: 'Canslo',
  ctrlEnter: 'Mae Ctrl/⌘+Enter yn cychwyn · Esc yn canslo',
  targetIsFile: 'Ffeil yw’r targed – dewiswch ffolder.',
  sameFolder: 'Yr un ffolder yw’r ffynhonnell a’r targed – dewiswch ffolder arall neu enw newydd.',
  sameFolderMulti: 'Yr un ffolder yw’r ffynhonnell a’r targed – dewiswch ffolder arall.',
  emptyTarget: 'Rhowch ffolder darged.',

  deleteTitle: 'Dileu',
  deletePermanentTitle: 'Dileu’n barhaol',
  deleteTrashMessage: (n: number) => `Symud ${entries(n)} i’r sbwriel?`,
  deletePermanentMessage: (n: number, detail = '') =>
    `Dileu ${num(n)} ${entryWord(n)} yn barhaol${detail ? ` (${detail})` : ''}? Nid oes modd dadwneud hyn.`,
  filesAndSize: (f: number, size: string) => `${files(num(f))}, ${size}`,
  sizeUnknown: 'anhysbys – methwyd cyfrif',
  noCountInArchive: 'ni chyfrifir y tu mewn i archifau',
  trashHint: (n: number) =>
    n === 1 ? 'Gallwch ei adfer o’r sbwriel.' : 'Gallwch eu hadfer o’r sbwriel.',
  moreEntries: (n: number) => `… a ${n} arall`,
  deleteSize: 'Maint',
  sizeAtLeast: (size: string) => `o leiaf ${size}`,
  countedSoFar: (n: number) =>
    `Cyfrifwyd ${entries(n)} hyd yma – yn dal i gyfrif, gallwch ddileu beth bynnag`,
  filesAndDirs: (f: number, dirs: number) => `${files(num(f))}, ${folders(num(dirs))}`,
  toTrash: 'Symud i’r sbwriel',
  deletePermanent: 'Dileu’n barhaol',

  dangerTitle: 'Rhybudd',
  danger: (d: Danger) =>
    d === 'root'
      ? 'gwraidd gyriant neu gyfrol'
      : d === 'home'
        ? 'eich ffolder gartref'
        : 'ffolder system',
  dangerConfirm: 'Rwy’n gwybod beth rwy’n ei wneud – cynnwys y llwybrau hyn',

  mkdirTitle: 'Creu ffolder',
  mkdirLabel: 'Enw’r ffolder',
  mkdirHelp: 'Mae a/b/c yn creu ffolderi nythol.',
  mkdirConfirm: 'Creu',
  createFileTitle: 'Creu ffeil',
  createFileLabel: 'Enw’r ffeil',
  createFileConfirm: 'Creu',
  renameTitle: 'Ailenwi',
  renameLabel: 'Enw newydd',
  renameConfirm: 'Ailenwi',
  renameAnyway: 'Ailenwi beth bynnag',
  currentName: 'Enw presennol',
  emptyName: 'Rhowch enw.',

  nothingSelected: 'Dim byd wedi’i ddewis – marciwch gofnodion neu rhowch y cyrchwr ar un.',
  noFolder: 'Nid yw’r panel hwn yn dangos ffolder.',
  oneEntry: 'Mae angen un cofnod yn union i ailenwi.',
  finishedWithErrors: (title: string, n: number) => `${title}: ${errors(n)} – manylion yn Tasgau.`,
  failed: (title: string, message: string) => `Methodd ${title}: ${message}`,
  otherPanel: 'Panel arall',
  thisPanel: 'Y panel hwn',
  tabGroup: 'Tab',
  favouriteGroup: 'Ffefryn',
  recentGroup: 'Diweddar',
  link: 'Creu dolen',
  linkConfirm: 'Creu dolen',
  linkName: 'Enw’r ddolen',
  relative:
    'Dolen berthynol (yn dal yn ddilys pan fydd y ffynhonnell a’r ddolen yn symud gyda’i gilydd)',
  ifLinkExists: 'Os yw’r enw’n bodoli',
  linkExists: {
    fail: 'Adrodd gwall (peidio byth â disodli)',
    keepBoth: 'Cadw’r ddau (enw newydd)',
  },
  linkFromArchive:
    'Nid oes modd creu dolenni i gofnodion y tu mewn i archif – dadbaciwch nhw yn gyntaf.',
};
