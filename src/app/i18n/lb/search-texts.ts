import { formatCount } from '../../shared/format';
import type { SEARCH_EN } from '../../features/search/search-texts';
import { localeFor, type PartialTranslation } from '../../core/i18n/i18n';

const seconds = (ms: number) =>
  (ms / 1000).toLocaleString(localeFor('lb'), {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  });

/** Texts of the search (design 009), in one place for prompt 015 (i18n). */
export const search: PartialTranslation<typeof SEARCH_EN> = {
  header: (label: string) => `Sich: „${label}“`,
  headerTitle: 'Duebelklick: d’Sich änneren',
  inRoots: (roots: readonly string[]) =>
    roots.length === 1 ? `an ${roots[0]}` : `an ${roots.length} Dossieren`,
  hits: (n: number) => (n === 1 ? '1 Treffer' : `${formatCount(n)} Treffer`),
  searching: 'D’Sich leeft…',
  scanned: (dirs: number, ms: number) =>
    `${dirs === 1 ? '1 Dossier' : `${formatCount(dirs)} Dossieren`} · ${seconds(ms)} s`,
  truncated: (n: number) => `no ${formatCount(n)} Treffer gestoppt`,
  unreadable: (n: number) => (n === 1 ? '1 Dossier net liesbar' : `${n} Dossieren net liesbar`),
  cancelled: 'gestoppt',
  stop: 'Stoppen',
  again: 'Nach eng Kéier sichen',
  gotoFile: 'Bei de Fichier goen',
  finished: (hits: number, unreadable: number) =>
    `Sich ofgeschloss: ${hits === 1 ? '1 Treffer' : `${hits} Treffer`}` +
    (unreadable > 0
      ? `, ${unreadable === 1 ? '1 Dossier' : `${unreadable} Dossieren`} net liesbar`
      : ''),
  failed: (msg: string) => `D’Sich ass feelgeschloen: ${msg}`,
  // find dialog
  title: 'Fichiere sichen',
  searchIn: 'Sichen an',
  currentFolder: 'Aktuellen Dossier',
  markedFolders: (n: number) => (n === 1 ? '1 markéierten Dossier' : `${n} markéiert Dossieren`),
  name: 'Numm',
  namePlaceholder: '*.mp3;*.flac  (eidel = all)',
  mode: 'Muster',
  modes: { glob: 'Glob', regex: 'Regex', text: 'Text' } as Record<string, string>,
  template: 'Virlag',
  templateNone: '– Virlag –',
  caseSensitive: 'Grouss-/Klengschreiwung beuechten',
  wholeName: 'Ganzen Numm',
  kinds: 'Zorten',
  files: 'Fichieren',
  folders: 'Dossieren',
  links: 'Linken',
  size: 'Gréisst',
  min: 'min.',
  max: 'max.',
  modified: 'Geännert',
  anyTime: 'egal wéini',
  lastDays: 'an de leschten',
  days: 'Deeg',
  between: 'tëscht',
  and: 'an',
  content: 'Enthält den Text',
  contentPlaceholder: 'Text am Fichier (optional)',
  maxFileSize: 'max. Fichiersgréisst (MB)',
  hidden: 'Verstoppt Elementer',
  followLinks: 'Linke verfollegen',
  depth: 'Max. Déift',
  depthPlaceholder: 'all',
  excludes: 'Ausschléissen',
  maxHits: 'Max. Treffer',
  newTab: 'An engem neien Tab opmaachen',
  saveTemplate: 'Als Virlag späicheren…',
  templateName: 'Numm vun der Virlag',
  deleteTemplate: (label: string) => `Virlag „${label}“ läschen`,
  templatesFull: (max: number) => `Héchstens ${max} eege Virlagen – läscht fir d’éischt eng dovun.`,
  templateSaved: (label: string) => `Virlag „${label}“ gespäichert.`,
  recent: 'Lescht Sichen',
  find: 'Sichen',
  cancel: 'Ofbriechen',
  noFolder: 'Et gëtt keen Dossier, an deem gesicht ka ginn.',
  tooManyTabs: 'Et sinn ze vill Tabs op – maacht der fir d’éischt e puer zou.',
  invalidNumber: 'Gitt w.e.g. eng Zuel an.',
  tooLarge: (max: number) => `Héchstens ${formatCount(max)}.`,
  noKind: 'Wielt mindestens eng Zort.',
  // folder finder
  finderTitle: (root: string) => `Dossier sichen – ${root}`,
  filter: 'Filter',
  filterPlaceholder: 'tippt fir ze filteren (fuzzy)',
  folderColumn: 'Dossier',
  open: 'Opmaachen',
  finderCount: (shown: number, all: number) =>
    shown === all
      ? `${formatCount(all)} Dossieren`
      : `${formatCount(shown)} vun ${formatCount(all)} Dossieren`,
  depthAll: '∞',
  own: 'Eegen',
  metaSection: 'Metadaten (ExifTool)',
  metaTag: 'Tag',
  metaOperator: 'Operateur',
  metaValue: 'Wäert',
  metaOperators: {
    exists: 'existéiert',
    missing: 'feelt',
    equals: 'ass gläich',
    contains: 'enthält',
    regex: 'passt op (regulären Ausdrock)',
    gt: 'méi grouss wéi',
    lt: 'méi kleng wéi',
    before: 'virum',
    after: 'nom',
  } as Record<string, string>,
  metaDatePlaceholder: 'JJJJ-MM-DD',
  metaHelp: 'Nëmme Fichiere kënne passen. Eng Zeil ouni Tag gëtt net benotzt.',
  metaBlocked: 'Dës Konditioune brauchen ExifTool. Installéiert en oder huelt se ewech.',
  metaClear: 'Konditiounen ewechhuelen',
  metaSeeSection: 'Kuckt uewen ënner „Metadaten (ExifTool)“.',
  metaProblems: {
    invalidKey: 'Gitt en Tag an, wéi Artist, EXIF:Model oder @taken.',
    barredGroup: 'Dës Grupp kann net an enger Konditioun benotzt ginn.',
    emptyValue: 'Gitt e Wäert an.',
    metaNumber: 'Gitt eng Zuel an.',
    invalidDate: 'Gitt e valabelen Datum als JJJJ-MM-DD an.',
  },
  metaChecked: (n: number) =>
    n === 1
      ? '1 Fichier op Metadate kontrolléiert'
      : `${formatCount(n)} Fichieren op Metadate kontrolléiert`,
  metaLimit: (max: number) =>
    `no ${formatCount(max)} Fichiere gestoppt, déi op Metadate kontrolléiert goufen – schränkt d’Sich an`,
};
