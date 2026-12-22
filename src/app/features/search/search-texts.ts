import { formatCount } from '../../shared/format';
import { translatable } from '../../core/i18n/i18n';
import { SEARCH_DE } from './search-texts.de';
import { SEARCH_ES } from './search-texts.es';
import { SEARCH_FR } from './search-texts.fr';
import { SEARCH_PL } from './search-texts.pl';
import { SEARCH_RU } from './search-texts.ru';

/** Texts of the search (design 009), in one place for prompt 015 (i18n). */
export const SEARCH_EN = {
  header: (label: string) => `Search: "${label}"`,
  headerTitle: 'Double-click: change the search',
  inRoots: (roots: readonly string[]) =>
    roots.length === 1 ? `in ${roots[0]}` : `in ${roots.length} folders`,
  hits: (n: number) => (n === 1 ? '1 hit' : `${formatCount(n)} hits`),
  searching: 'Searching…',
  scanned: (dirs: number, ms: number) =>
    `${formatCount(dirs)} folders · ${(ms / 1000).toFixed(1)} s`,
  truncated: (n: number) => `stopped at ${formatCount(n)} hits`,
  unreadable: (n: number) => (n === 1 ? '1 folder unreadable' : `${n} folders unreadable`),
  cancelled: 'stopped',
  stop: 'Stop',
  again: 'Search again',
  gotoFile: 'Go to file',
  finished: (hits: number, unreadable: number) =>
    `Search finished: ${hits === 1 ? '1 hit' : `${hits} hits`}` +
    (unreadable > 0 ? `, ${unreadable} unreadable folders` : ''),
  failed: (msg: string) => `Search failed: ${msg}`,
  // find dialog
  title: 'Find files',
  searchIn: 'Search in',
  currentFolder: 'Current folder',
  markedFolders: (n: number) => (n === 1 ? '1 marked folder' : `${n} marked folders`),
  name: 'Name',
  namePlaceholder: '*.mp3;*.flac  (empty = all)',
  mode: 'Pattern',
  modes: { glob: 'Glob', regex: 'Regex', text: 'Text' } as Record<string, string>,
  template: 'Template',
  templateNone: '– template –',
  caseSensitive: 'Match case',
  wholeName: 'Whole name',
  kinds: 'Kinds',
  files: 'Files',
  folders: 'Folders',
  links: 'Links',
  size: 'Size',
  min: 'min',
  max: 'max',
  modified: 'Modified',
  anyTime: 'any time',
  lastDays: 'in the last',
  days: 'days',
  between: 'between',
  and: 'and',
  content: 'Containing text',
  contentPlaceholder: 'text in the file (optional)',
  maxFileSize: 'max. file size (MB)',
  hidden: 'Hidden entries',
  followLinks: 'Follow links',
  depth: 'Max. depth',
  depthPlaceholder: 'all',
  excludes: 'Exclude',
  maxHits: 'Max. hits',
  newTab: 'Open in a new tab',
  saveTemplate: 'Save as template…',
  templateName: 'Template name',
  deleteTemplate: (label: string) => `Delete template “${label}”`,
  templatesFull: (max: number) => `At most ${max} own templates – delete one first.`,
  templateSaved: (label: string) => `Template “${label}” saved.`,
  recent: 'Recent searches',
  find: 'Find',
  cancel: 'Cancel',
  noFolder: 'There is no folder to search in.',
  tooManyTabs: 'Too many tabs are open – close some first.',
  invalidNumber: 'Please enter a number.',
  tooLarge: (max: number) => `At most ${formatCount(max)}.`,
  noKind: 'Choose at least one kind.',
  // folder finder
  finderTitle: (root: string) => `Find folder – ${root}`,
  filter: 'Filter',
  filterPlaceholder: 'type to filter (fuzzy)',
  folderColumn: 'Folder',
  open: 'Open',
  finderCount: (shown: number, all: number) =>
    shown === all
      ? `${formatCount(all)} folders`
      : `${formatCount(shown)} of ${formatCount(all)} folders`,
  depthAll: '∞',
  own: 'Own',
  metaSection: 'Metadata (ExifTool)',
  metaTag: 'Tag',
  metaOperator: 'Operator',
  metaValue: 'Value',
  metaOperators: {
    exists: 'exists',
    missing: 'is missing',
    equals: 'equals',
    contains: 'contains',
    regex: 'matches (regular expression)',
    gt: 'greater than',
    lt: 'smaller than',
    before: 'before',
    after: 'after',
  } as Record<string, string>,
  metaDatePlaceholder: 'YYYY-MM-DD',
  metaHelp: 'Only files can match. A row without a tag is not used.',
  metaBlocked: 'These conditions need ExifTool. Install it or remove them.',
  metaClear: 'Remove conditions',
  metaSeeSection: 'See “Metadata (ExifTool)” above.',
  metaProblems: {
    invalidKey: 'Enter a tag such as Artist, EXIF:Model or @taken.',
    barredGroup: 'This group cannot be used in a condition.',
    emptyValue: 'Enter a value.',
    metaNumber: 'Enter a number.',
    invalidDate: 'Enter a valid date as YYYY-MM-DD.',
  },
  metaChecked: (n: number) =>
    n === 1 ? '1 file checked for metadata' : `${formatCount(n)} files checked for metadata`,
  metaLimit: (max: number) =>
    `stopped after ${formatCount(max)} files checked for metadata – narrow the search`,
};

export const SEARCH_TEXTS = translatable('search', SEARCH_EN, {
  de: SEARCH_DE,
  fr: SEARCH_FR,
  es: SEARCH_ES,
  pl: SEARCH_PL,
  ru: SEARCH_RU,
});
