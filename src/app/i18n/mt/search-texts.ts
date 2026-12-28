import { formatCount } from '../../shared/format';
import type { SEARCH_EN } from '../../features/search/search-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { files as filesOf, folders, hits as hitsOf, markedFolders } from './words';

const unreadableFolders = (n: number) =>
  n === 1 ? '1 folder ma jinqarax' : `${folders(n)} ma jinqrawx`;

export const search: PartialTranslation<typeof SEARCH_EN> = {
  header: (label: string) => `Tiftix: “${label}”`,
  headerTitle: 'Klikk doppju: biddel it-tiftix',
  inRoots: (roots: readonly string[]) =>
    roots.length === 1 ? `fi ${roots[0]}` : `fi ${folders(roots.length)}`,
  hits: (n: number) => hitsOf(n, formatCount(n)),
  searching: 'Qed ifittex…',
  scanned: (dirs: number, ms: number) =>
    `${folders(dirs, formatCount(dirs))} · ${(ms / 1000).toFixed(1)} s`,
  truncated: (n: number) => `waqaf wara ${hitsOf(n, formatCount(n))}`,
  unreadable: (n: number) => unreadableFolders(n),
  cancelled: 'imwaqqaf',
  stop: 'Waqqaf',
  again: 'Erġa’ fittex',
  gotoFile: 'Mur fuq il-fajl',
  finished: (hits: number, unreadable: number) =>
    `It-tiftix lest: ${hitsOf(hits)}` +
    (unreadable > 0 ? `, ${unreadableFolders(unreadable)}` : ''),
  failed: (msg: string) => `It-tiftix falla: ${msg}`,
  // find dialog
  title: 'Fittex fajls',
  searchIn: 'Fittex fi',
  currentFolder: 'Folder attwali',
  markedFolders: (n: number) => markedFolders(n),
  name: 'Isem',
  namePlaceholder: '*.mp3;*.flac  (vojt = kollox)',
  mode: 'Mudell',
  modes: { glob: 'Glob', regex: 'Regex', text: 'Test' } as Record<string, string>,
  template: 'Template',
  templateNone: '– template –',
  caseSensitive: 'Iddistingwi l-ittri kbar/żgħar',
  wholeName: 'L-isem kollu',
  kinds: 'Tipi',
  files: 'Fajls',
  folders: 'Folders',
  links: 'Links',
  size: 'Daqs',
  min: 'min',
  max: 'mass',
  modified: 'Immodifikat',
  anyTime: 'meta jkun',
  lastDays: 'fl-aħħar',
  days: 'jiem',
  between: 'bejn',
  and: 'u',
  content: 'Li fihom it-test',
  contentPlaceholder: 'test fil-fajl (mhux obbligatorju)',
  maxFileSize: 'daqs mass. tal-fajl (MB)',
  hidden: 'Elementi moħbija',
  followLinks: 'Segwi l-links',
  depth: 'Fond mass.',
  depthPlaceholder: 'kollox',
  excludes: 'Eskludi',
  maxHits: 'Riżultati mass.',
  newTab: 'Iftaħ f’tab ġdida',
  saveTemplate: 'Issejvja bħala template…',
  templateName: 'Isem tat-template',
  deleteTemplate: (label: string) => `Ħassar it-template “${label}”`,
  templatesFull: (max: number) => `L-iktar ${max} templates tiegħek – l-ewwel ħassar wieħed.`,
  templateSaved: (label: string) => `It-template “${label}” ġie ssejvjat.`,
  recent: 'Tiftixiet riċenti',
  find: 'Fittex',
  cancel: 'Ikkanċella',
  noFolder: 'M’hemm l-ebda folder fejn tfittex.',
  tooManyTabs: 'Hemm wisq tabs miftuħa – l-ewwel agħlaq ftit minnhom.',
  invalidNumber: 'Jekk jogħġbok daħħal numru.',
  tooLarge: (max: number) => `L-iktar ${formatCount(max)}.`,
  noKind: 'Agħżel mill-inqas tip wieħed.',
  // folder finder
  finderTitle: (root: string) => `Sib folder – ${root}`,
  filter: 'Filtru',
  filterPlaceholder: 'ittajpja biex tiffiltra (approssimattiv)',
  folderColumn: 'Folder',
  open: 'Iftaħ',
  finderCount: (shown: number, all: number) =>
    shown === all
      ? folders(all, formatCount(all))
      : `${formatCount(shown)} minn ${folders(all, formatCount(all))}`,
  depthAll: '∞',
  own: 'Tiegħek',
  metaSection: 'Metadata (ExifTool)',
  metaTag: 'Tag',
  metaOperator: 'Operatur',
  metaValue: 'Valur',
  metaOperators: {
    exists: 'jeżisti',
    missing: 'huwa nieqes',
    equals: 'huwa ugwali għal',
    contains: 'fih',
    regex: 'jaqbel (espressjoni regolari)',
    gt: 'akbar minn',
    lt: 'iżgħar minn',
    before: 'qabel',
    after: 'wara',
  } as Record<string, string>,
  metaDatePlaceholder: 'YYYY-MM-DD',
  metaHelp: 'Jistgħu jaqblu biss il-fajls. Ringiela mingħajr tag ma tintużax.',
  metaBlocked: 'Dawn il-kundizzjonijiet jeħtieġu ExifTool. Installah jew neħħihom.',
  metaClear: 'Neħħi l-kundizzjonijiet',
  metaSeeSection: 'Ara “Metadata (ExifTool)” hawn fuq.',
  metaProblems: {
    invalidKey: 'Daħħal tag bħal Artist, EXIF:Model jew @taken.',
    barredGroup: 'Dan il-grupp ma jistax jintuża f’kundizzjoni.',
    emptyValue: 'Daħħal valur.',
    metaNumber: 'Daħħal numru.',
    invalidDate: 'Daħħal data valida bħala YYYY-MM-DD.',
  },
  metaChecked: (n: number) =>
    n === 1
      ? '1 fajl iċċekkjat għall-metadata'
      : `${filesOf(n, formatCount(n))} iċċekkjati għall-metadata`,
  metaLimit: (max: number) =>
    `waqaf wara li ġew iċċekkjati ${filesOf(max, formatCount(max))} għall-metadata – dejjaq it-tiftix`,
};
