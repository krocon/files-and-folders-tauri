import { formatCount } from '../../shared/format';
import type { SEARCH_EN } from '../../features/search/search-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { files, folders, form, hits as countHits } from './words';

const unreadableFolders = (n: number) =>
  form(n, { one: `${n} mape nav nolasāma`, other: `${n} mapes nav nolasāmas` });

export const search: PartialTranslation<typeof SEARCH_EN> = {
  header: (label: string) => `Meklēšana: „${label}”`,
  headerTitle: 'Dubultklikšķis: mainīt meklēšanu',
  inRoots: (roots: readonly string[]) =>
    roots.length === 1
      ? `vietā ${roots[0]}`
      : `${roots.length} ${form(roots.length, { one: 'mapē', other: 'mapēs' })}`,
  hits: (n: number) => countHits(n, formatCount(n)),
  searching: 'Meklē…',
  scanned: (dirs: number, ms: number) =>
    `${folders(dirs, formatCount(dirs))} · ${(ms / 1000).toFixed(1)} s`,
  truncated: (n: number) => `apturēts pie ${formatCount(n)} rezultātiem`,
  unreadable: unreadableFolders,
  cancelled: 'apturēts',
  stop: 'Apturēt',
  again: 'Meklēt vēlreiz',
  gotoFile: 'Pāriet uz failu',
  finished: (hits: number, unreadable: number) =>
    `Meklēšana pabeigta: ${countHits(hits)}` +
    (unreadable > 0 ? `, ${unreadableFolders(unreadable)}` : ''),
  failed: (msg: string) => `Meklēšana neizdevās: ${msg}`,
  // find dialog
  title: 'Meklēt failus',
  searchIn: 'Meklēt mapēs',
  currentFolder: 'Pašreizējā mape',
  markedFolders: (n: number) =>
    `${n} ${form(n, { zero: 'atzīmētu mapju', one: 'atzīmēta mape', other: 'atzīmētas mapes' })}`,
  name: 'Nosaukums',
  namePlaceholder: '*.mp3;*.flac  (tukšs = visi)',
  mode: 'Šablons',
  modes: { glob: 'Glob', regex: 'Regex', text: 'Teksts' } as Record<string, string>,
  template: 'Veidne',
  templateNone: '– veidne –',
  caseSensitive: 'Atšķirt lielos/mazos burtus',
  wholeName: 'Viss nosaukums',
  kinds: 'Veidi',
  files: 'Faili',
  folders: 'Mapes',
  links: 'Saites',
  size: 'Lielums',
  min: 'min.',
  max: 'maks.',
  modified: 'Modificēts',
  anyTime: 'jebkad',
  lastDays: 'pēdējās',
  days: 'dienās',
  between: 'starp',
  and: 'un',
  content: 'Satur tekstu',
  contentPlaceholder: 'teksts failā (nav obligāti)',
  maxFileSize: 'maks. faila lielums (MB)',
  hidden: 'Slēptie vienumi',
  followLinks: 'Sekot saitēm',
  depth: 'Maks. dziļums',
  depthPlaceholder: 'viss',
  excludes: 'Izslēgt',
  maxHits: 'Maks. rezultātu skaits',
  newTab: 'Atvērt jaunā cilnē',
  saveTemplate: 'Saglabāt kā veidni…',
  templateName: 'Veidnes nosaukums',
  deleteTemplate: (label: string) => `Dzēst veidni „${label}”`,
  templatesFull: (max: number) =>
    `Ne vairāk kā ${max} ${form(max, {
      zero: 'savu veidņu',
      one: 'sava veidne',
      other: 'savas veidnes',
    })} – vispirms izdzēsiet kādu.`,
  templateSaved: (label: string) => `Veidne „${label}” saglabāta.`,
  recent: 'Nesenās meklēšanas',
  find: 'Meklēt',
  cancel: 'Atcelt',
  noFolder: 'Nav mapes, kurā meklēt.',
  tooManyTabs: 'Atvērts pārāk daudz ciļņu – vispirms aizveriet dažas.',
  invalidNumber: 'Ievadiet skaitli.',
  tooLarge: (max: number) => `Ne vairāk kā ${formatCount(max)}.`,
  noKind: 'Izvēlieties vismaz vienu veidu.',
  // folder finder
  finderTitle: (root: string) => `Atrast mapi – ${root}`,
  filter: 'Filtrs',
  filterPlaceholder: 'rakstiet, lai filtrētu (aptuveni)',
  folderColumn: 'Mape',
  open: 'Atvērt',
  finderCount: (shown: number, all: number) =>
    shown === all
      ? folders(all, formatCount(all))
      : `${formatCount(shown)} no ${formatCount(all)} ${form(all, { one: 'mapes', other: 'mapēm' })}`,
  depthAll: '∞',
  own: 'Savas',
  metaSection: 'Metadati (ExifTool)',
  metaTag: 'Tags',
  metaOperator: 'Operators',
  metaValue: 'Vērtība',
  metaOperators: {
    exists: 'pastāv',
    missing: 'trūkst',
    equals: 'vienāds ar',
    contains: 'satur',
    regex: 'atbilst (regulārā izteiksme)',
    gt: 'lielāks par',
    lt: 'mazāks par',
    before: 'pirms',
    after: 'pēc',
  } as Record<string, string>,
  metaDatePlaceholder: 'GGGG-MM-DD',
  metaHelp: 'Atbilst var tikai faili. Rinda bez taga netiek izmantota.',
  metaBlocked: 'Šiem nosacījumiem vajadzīgs ExifTool. Instalējiet to vai noņemiet nosacījumus.',
  metaClear: 'Noņemt nosacījumus',
  metaSeeSection: 'Skatiet „Metadati (ExifTool)” augstāk.',
  metaProblems: {
    invalidKey: 'Ievadiet tagu, piemēram, Artist, EXIF:Model vai @taken.',
    barredGroup: 'Šo grupu nosacījumā nevar izmantot.',
    emptyValue: 'Ievadiet vērtību.',
    metaNumber: 'Ievadiet skaitli.',
    invalidDate: 'Ievadiet derīgu datumu formātā GGGG-MM-DD.',
  },
  metaChecked: (n: number) => `metadati pārbaudīti: ${files(n, formatCount(n))}`,
  metaLimit: (max: number) =>
    `apturēts, kad metadati pārbaudīti ${formatCount(max)} ${form(max, {
      one: 'failā',
      other: 'failos',
    })} – sašauriniet meklēšanu`,
};
