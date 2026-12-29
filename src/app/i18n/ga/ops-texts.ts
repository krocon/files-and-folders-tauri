import { num, type OPS_EN } from '../../features/ops/ops-texts';
import type { Danger } from '../../core/fs/fs.models';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { dirs as countDirs, entries, errors, files as countFiles } from './words';

export const ops: PartialTranslation<typeof OPS_EN> = {
  copy: 'Cóipeáil',
  move: 'Bog',
  entries: (n: number) => entries(n),
  counting: 'á gcomhaireamh…',
  counted: (files: number, dirs: number, size: string) =>
    `${countFiles(files)}, ${countDirs(dirs)}, ${size}`,
  unreadable: (n: number) => ` (${n} doléite)`,
  to: 'Go fillteán',
  suggestions: 'Moltaí',
  newName: 'Ainm sa sprioc-fhillteán',
  ifExists: 'Má tá comhad ann cheana',
  conflictDefaults: {
    ask: 'Fiafraigh díom',
    overwrite: 'Forscríobh',
    skip: 'Scipeáil',
    overwriteIfNewer: 'Forscríobh má tá sé níos nuaí',
    rename: 'Coinnigh an dá cheann (ainm nua)',
  },
  background: 'Rith sa chúlra (taobh le tascanna eile)',
  sameNames: (names: readonly string[]) =>
    `Tá an t-ainm céanna ar iontrálacha ó fhillteáin éagsúla (${names.slice(0, 5).join(', ')}${names.length > 5 ? ', …' : ''}) – tagann siad le chéile sa sprioc-fhillteán.`,
  sameNamesOverwrite:
    'Le “Forscríobh”, cuirtear iontráil níos déanaí in ionad iontráil níos luaithe leis an ainm céanna gan cheist.',
  cancel: 'Cealaigh',
  ctrlEnter: 'Tosaíonn Ctrl/⌘+Enter · Cealaíonn Esc',
  targetIsFile: 'Is comhad í an sprioc – roghnaigh fillteán.',
  sameFolder:
    'Is ionann an fillteán foinseach agus an sprioc-fhillteán – roghnaigh fillteán eile nó ainm nua.',
  sameFolderMulti:
    'Is ionann an fillteán foinseach agus an sprioc-fhillteán – roghnaigh fillteán eile.',
  emptyTarget: 'Cuir isteach sprioc-fhillteán.',

  deleteTitle: 'Scrios',
  deletePermanentTitle: 'Scrios go buan',
  deleteTrashMessage: (n: number) => `${entries(n)} a bhogadh go dtí an bruscar?`,
  deletePermanentMessage: (n: number, detail = '') =>
    `${entries(n, num(n))} a scriosadh go buan${detail ? ` (${detail})` : ''}? Ní féidir é seo a chur ar ceal ina dhiaidh sin.`,
  filesAndSize: (files: number, size: string) => `${countFiles(files, num(files))}, ${size}`,
  sizeUnknown: 'anaithnid – níorbh fhéidir comhaireamh',
  noCountInArchive: 'ní dhéantar comhaireamh taobh istigh de chartlanna',
  trashHint: (n: number) =>
    n === 1
      ? 'Is féidir leat í a aischur ón mbruscar.'
      : 'Is féidir leat iad a aischur ón mbruscar.',
  moreEntries: (n: number) => `… agus ${n} eile`,
  deleteSize: 'Méid',
  sizeAtLeast: (size: string) => `${size} ar a laghad`,
  countedSoFar: (n: number) =>
    `${entries(n)} comhairthe go dtí seo – tá an comhaireamh fós ar siúl, is féidir leat scriosadh mar sin féin`,
  filesAndDirs: (files: number, dirs: number) =>
    `${countFiles(files, num(files))}, ${countDirs(dirs, num(dirs))}`,
  toTrash: 'Bog go dtí an bruscar',
  deletePermanent: 'Scrios go buan',

  dangerTitle: 'Aire',
  danger: (d: Danger) =>
    d === 'root'
      ? 'fréamh tiomántáin nó imleabhair'
      : d === 'home'
        ? 'd’fhillteán baile'
        : 'fillteán córais',
  dangerConfirm: 'Tá a fhios agam cad atá á dhéanamh agam – cuir na conairí seo san áireamh',

  mkdirTitle: 'Cruthaigh fillteán',
  mkdirLabel: 'Ainm an fhillteáin',
  mkdirHelp: 'Cruthaíonn a/b/c fillteáin neadaithe.',
  mkdirConfirm: 'Cruthaigh',
  createFileTitle: 'Cruthaigh comhad',
  createFileLabel: 'Ainm an chomhaid',
  createFileConfirm: 'Cruthaigh',
  renameTitle: 'Athainmnigh',
  renameLabel: 'Ainm nua',
  renameConfirm: 'Athainmnigh',
  renameAnyway: 'Athainmnigh mar sin féin',
  currentName: 'Ainm reatha',
  emptyName: 'Cuir isteach ainm.',

  nothingSelected: 'Níl aon rud roghnaithe – marcáil iontrálacha nó cuir an cúrsóir ar cheann acu.',
  noFolder: 'Níl fillteán ar taispeáint sa phainéal seo.',
  oneEntry: 'Tá iontráil amháin go beacht de dhíth chun athainmniú.',
  finishedWithErrors: (title: string, n: number) =>
    `${title}: ${errors(n)} – sonraí faoi Tascanna.`,
  failed: (title: string, message: string) => `${title} – theip air: ${message}`,
  otherPanel: 'An painéal eile',
  thisPanel: 'An painéal seo',
  tabGroup: 'Cluaisín',
  favouriteGroup: 'Ceanán',
  recentGroup: 'Le déanaí',
  link: 'Cruthaigh nasc',
  linkConfirm: 'Cruthaigh nasc',
  linkName: 'Ainm an naisc',
  relative: 'Nasc coibhneasta (fanann sé bailí nuair a bhogtar an fhoinse agus an nasc le chéile)',
  ifLinkExists: 'Má tá an t-ainm ann cheana',
  linkExists: {
    fail: 'Tuairiscigh earráid (ná hionadaigh choíche)',
    keepBoth: 'Coinnigh an dá cheann (ainm nua)',
  },
  linkFromArchive:
    'Ní féidir naisc a chruthú chuig iontrálacha i gcartlann – díphacáil iad ar dtús.',
};
