import { formatCount } from '../../shared/format';
import type { USAGE_EN } from '../../features/diskusage/disk-usage-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted, entries as entriesOf, files as filesOf, folders } from './words';

const objects = counted('oġġett', 'oġġetti');
const smallerFiles = counted('fajl iżgħar', 'fajls iżgħar');
const smallerEntries = counted('element iżgħar', 'elementi iżgħar');
const minutesOf = counted('minuta', 'minuti');

export const diskUsage: PartialTranslation<typeof USAGE_EN> = {
  header: 'Użu tad-disk',
  tabLabel: (name: string) => `Użu tad-disk: ${name}`,
  chartTabLabel: (name: string) => `Grafika: ${name}`,
  showChart: 'Grafika',
  showChartTitle: 'Turi ċ-ċrieki jew il-madum u l-basket f’tab għalihom',
  chartGone: 'Dan l-iskennjar m’għadux fil-memorja – erġa’ ibda l-użu tad-disk.',
  noChartTab: 'M’hemmx post għat-tab tal-grafika fin-naħa l-oħra – agħlaq tab hemmhekk.',
  selection: 'Għażla',
  headerTitle: 'Użu tad-disk – Enter jiftaħ folder, Backspace itella’ livell, F8 ineħħi',
  objects: (n: number) => objects(n, formatCount(n)),
  scanning: (entries: number, size: string) =>
    `qed jiskennja… ${entriesOf(entries, formatCount(entries))}, ${size}`,
  scanned: (entries: number, seconds: string) =>
    `${entriesOf(entries, formatCount(entries))} fi ${seconds} s`,
  asOf: (time: string) => `stat ta’ ${time}`,
  incomplete: 'mhux komplut (imwaqqaf)',
  unreadable: (n: number) => (n === 1 ? '1 ma jinqarax' : `${formatCount(n)} ma jinqrawx`),
  simplified: 'issimplifikat (ħafna elementi)',
  stop: 'Waqqaf',
  rescan: 'Erġa’ skennja',
  rescanTitle: 'Jerġa’ jiskennja l-folder muri (Ctrl/⌘+R)',
  everything: 'Kollox',
  largest: 'L-akbar fajls',
  smallFiles: (n: number) => smallerFiles(n, formatCount(n)),
  rest: (n: number) => smallerEntries(n, formatCount(n)),
  shareColumn: 'Sehem',
  itemsColumn: 'Oġġetti',
  // chart
  chartLabel: 'Grafika',
  sunburst: 'Ċrieki',
  treemap: 'Madum',
  chartAria: (name: string, parts: string) => `Użu tad-disk ta’ ${name}: ${parts}`,
  up: 'Livell ’il fuq',
  tipSize: (allocated: string, logical: string) => `${allocated} fuq id-disk · ${logical} daqs`,
  tipShare: (pct: string) => `${pct} tal-folder muri`,
  tipObjects: (files: number, dirs: number) =>
    `${filesOf(files, formatCount(files))}, ${folders(dirs, formatCount(dirs))}`,
  mountNote: 'drive ieħor – mhux skennjat',
  unreadableNote: 'ma setax jinqara',
  // basket
  basketTitle: 'Immarkati għat-tneħħija',
  basketEmpty: 'Immarka elementi bi Space jew Insert – fil-folders kollha – biex tiġborhom hawn.',
  basketSum: (n: number, size: string) => `${entriesOf(n, formatCount(n))} · ${size}`,
  remove: 'Ħassar…',
  basketRemoving: (n: number) => (n === 1 ? '1 qed jitneħħa' : `${formatCount(n)} qed jitneħħew`),
  removeTitle:
    'Imexxi l-elementi mmarkati fil-landa taż-żibel (F8; Shift+F8 iħassar b’mod permanenti)',
  clear: 'Neħħi l-marki kollha',
  unmark: (name: string) => `Neħħi l-marka ta’ ${name}`,
  inMarkedFolder: 'f’folder immarkat',
  // volume
  volumeUsed: 'skennjat',
  volumeUncounted: 'mhux magħdud',
  volumeFree: 'ħieles',
  volumeTitle: (scanned: string, uncounted: string, free: string, total: string) =>
    `${scanned} skennjati · ${uncounted} mhux magħduda (bla aċċess, snapshots, sistema) · ${free} ħielsa minn ${total}`,
  // messages
  noFolder: 'Immarka folders jew poġġi l-kursur fuq folder.',
  filesIgnored: 'Il-fajls immarkati jitħallew barra – jiġu skennjati biss il-folders.',
  notInArchive: 'L-użu tad-disk jaħdem fuq folders reali, mhux ġewwa arkivju.',
  notInResult: 'Mhux f’tab tar-riżultati – l-ewwel iftaħ folder.',
  notHere: 'Mhux fid-dehra tal-użu tad-disk.',
  network: 'Drive tan-netwerk – l-iskennjar jista’ jieħu ftit żmien.',
  tooManyTabs: 'Wisq tabs – l-ewwel agħlaq waħda.',
  mountNotScanned: 'Dan huwa drive ieħor – ma ġiex skennjat. Skennjah għalih.',
  unreadableFolder: 'Dan il-folder ma setax jinqara.',
  scanAge: (minutes: number) =>
    minutes < 1
      ? 'L-iskennjar sar inqas minn minuta ilu.'
      : `L-iskennjar sar ${minutesOf(minutes, formatCount(minutes))} ilu – il-folders setgħu nbidlu sadanittant.`,
  cancelled: 'L-iskennjar twaqqaf qabel ma beda.',
};
