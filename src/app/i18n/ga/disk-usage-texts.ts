import { formatCount } from '../../shared/format';
import type { USAGE_EN } from '../../features/diskusage/disk-usage-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { dirs as countDirs, entries as countEntries, files as countFiles, noun } from './words';

const objects = noun('réad', 'réad', 'réad', 'réad');
const minutesOld = noun('nóiméad', 'nóiméad', 'nóiméad', 'nóiméad');

export const diskUsage: PartialTranslation<typeof USAGE_EN> = {
  header: 'Úsáid diosca',
  tabLabel: (name: string) => `Úsáid diosca: ${name}`,
  chartTabLabel: (name: string) => `Cairt: ${name}`,
  showChart: 'Cairt',
  showChartTitle: 'Taispeánann sé na fáinní nó na tíleanna agus an ciseán ina gcluaisín féin',
  chartGone: 'Níl an scanadh seo sa chuimhne a thuilleadh – tosaigh “Úsáid diosca” arís.',
  noChartTab: 'Níl spás do chluaisín na cairte ar an taobh eile – dún cluaisín ansin.',
  selection: 'Roghnú',
  headerTitle: 'Úsáid diosca – osclaíonn Enter fillteán, téann Backspace suas, baineann F8',
  objects: (n: number) => objects(n, formatCount(n)),
  scanning: (entries: number, size: string) =>
    `á scanadh… ${countEntries(entries, formatCount(entries))}, ${size}`,
  scanned: (entries: number, seconds: string) =>
    `${countEntries(entries, formatCount(entries))} i ${seconds} s`,
  asOf: (time: string) => `amhail ${time}`,
  incomplete: 'neamhiomlán (stoptha)',
  unreadable: (n: number) => `${formatCount(n)} doléite`,
  simplified: 'simplithe (an-chuid iontrálacha)',
  stop: 'Stop',
  rescan: 'Scan arís',
  rescanTitle: 'Scanann sé an fillteán atá ar taispeáint arís (Ctrl/⌘+R)',
  everything: 'Gach rud',
  largest: 'Na comhaid is mó',
  smallFiles: (n: number) => `${countFiles(n, formatCount(n))} níos lú`,
  rest: (n: number) => `${countEntries(n, formatCount(n))} níos lú`,
  shareColumn: 'Sciar',
  itemsColumn: 'Réada',
  chartLabel: 'Cairt',
  sunburst: 'Fáinní',
  treemap: 'Tíleanna',
  chartAria: (name: string, parts: string) => `Úsáid diosca, ${name}: ${parts}`,
  up: 'Leibhéal amháin suas',
  tipSize: (allocated: string, logical: string) => `${allocated} ar an diosca · méid ${logical}`,
  tipShare: (pct: string) => `${pct} den fhillteán atá ar taispeáint`,
  tipObjects: (files: number, dirs: number) =>
    `${countFiles(files, formatCount(files))}, ${countDirs(dirs, formatCount(dirs))}`,
  mountNote: 'tiomántán eile – níor scanadh é',
  unreadableNote: 'níorbh fhéidir é a léamh',
  basketTitle: 'Marcáilte le baint',
  basketEmpty:
    'Marcáil iontrálacha leis an spásbharra nó le Insert – thar na fillteáin go léir – chun iad a bhailiú anseo.',
  basketSum: (n: number, size: string) => `${countEntries(n, formatCount(n))} · ${size}`,
  remove: 'Bain…',
  basketRemoving: (n: number) => `${formatCount(n)} á bhaint`,
  removeTitle:
    'Bogann sé na hiontrálacha marcáilte go dtí an bruscar (F8; scriosann Shift+F8 go buan)',
  clear: 'Dímharcáil gach ceann',
  unmark: (name: string) => `Dímharcáil ${name}`,
  inMarkedFolder: 'i bhfillteán marcáilte',
  volumeUsed: 'scanta',
  volumeUncounted: 'gan áireamh',
  volumeFree: 'saor',
  volumeTitle: (scanned: string, uncounted: string, free: string, total: string) =>
    `${scanned} scanta · ${uncounted} gan áireamh (gan rochtain, meandarchóipeanna, córas) · ${free} saor as ${total}`,
  noFolder: 'Marcáil fillteáin nó cuir an cúrsóir ar fhillteán.',
  filesIgnored: 'Fágtar comhaid mharcáilte ar lár – ní scantar ach fillteáin.',
  notInArchive: 'Oibríonn “Úsáid diosca” le fíorfhillteáin, ní taobh istigh de chartlann.',
  notInResult: 'Ní oibríonn sé seo i gcluaisín torthaí – oscail fillteán ar dtús.',
  notHere: 'Ní oibríonn sé seo san amharc “Úsáid diosca”.',
  network: 'Tiomántán líonra – d’fhéadfadh an scanadh tamall a ghlacadh.',
  tooManyTabs: 'An iomarca cluaisíní – dún ceann ar dtús.',
  mountNotScanned: 'Is tiomántán eile é seo – níor scanadh é. Scan leis féin é.',
  unreadableFolder: 'Níorbh fhéidir an fillteán seo a léamh.',
  scanAge: (minutes: number) =>
    minutes < 1
      ? 'Tá an scanadh níos lú ná nóiméad d’aois.'
      : `Tá an scanadh ${minutesOld(minutes, formatCount(minutes))} d’aois – seans gur athraigh fillteáin ó shin.`,
  cancelled: 'Stopadh an scanadh sular thosaigh sé.',
};
