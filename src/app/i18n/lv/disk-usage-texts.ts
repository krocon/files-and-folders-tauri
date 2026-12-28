import { formatCount } from '../../shared/format';
import type { USAGE_EN } from '../../features/diskusage/disk-usage-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries, files, folders, form } from './words';

export const diskUsage: PartialTranslation<typeof USAGE_EN> = {
  header: 'Diska lietojums',
  tabLabel: (name: string) => `Diska lietojums: ${name}`,
  chartTabLabel: (name: string) => `Diagramma: ${name}`,
  showChart: 'Diagramma',
  showChartTitle: 'Rāda gredzenus vai taisnstūrus un grozu atsevišķā cilnē',
  chartGone: 'Šī skenējuma vairs nav atmiņā – palaidiet diska lietojumu vēlreiz.',
  noChartTab: 'Otrā pusē nav vietas diagrammas cilnei – aizveriet tur kādu cilni.',
  selection: 'Izvēle',
  headerTitle: 'Diska lietojums – Enter atver mapi, Backspace pāriet līmeni augstāk, F8 noņem',
  objects: (n: number) =>
    `${formatCount(n)} ${form(n, { zero: 'objektu', one: 'objekts', other: 'objekti' })}`,
  scanning: (n: number, size: string) => `skenē… ${entries(n, formatCount(n))}, ${size}`,
  scanned: (n: number, seconds: string) => `${entries(n, formatCount(n))} ${seconds} s laikā`,
  asOf: (time: string) => `stāvoklis: ${time}`,
  incomplete: 'nepilnīgs (apturēts)',
  unreadable: (n: number) =>
    `${formatCount(n)} ${form(n, { zero: 'nenolasāmu', one: 'nenolasāms', other: 'nenolasāmi' })}`,
  simplified: 'vienkāršots (ļoti daudz vienumu)',
  stop: 'Apturēt',
  rescan: 'Skenēt vēlreiz',
  rescanTitle: 'Skenē parādīto mapi vēlreiz (Ctrl/⌘+R)',
  everything: 'Viss',
  largest: 'Lielākie faili',
  smallFiles: (n: number) =>
    `${formatCount(n)} ${form(n, { zero: 'mazāku failu', one: 'mazāks fails', other: 'mazāki faili' })}`,
  rest: (n: number) =>
    `${formatCount(n)} ${form(n, {
      zero: 'mazāku vienumu',
      one: 'mazāks vienums',
      other: 'mazāki vienumi',
    })}`,
  shareColumn: 'Daļa',
  itemsColumn: 'Objekti',
  // chart
  chartLabel: 'Diagramma',
  sunburst: 'Gredzeni',
  treemap: 'Taisnstūri',
  chartAria: (name: string, parts: string) => `Diska lietojums – ${name}: ${parts}`,
  up: 'Vienu līmeni augstāk',
  tipSize: (allocated: string, logical: string) => `${allocated} diskā · lielums ${logical}`,
  tipShare: (pct: string) => `${pct} no parādītās mapes`,
  tipObjects: (f: number, d: number) =>
    `${files(f, formatCount(f))}, ${folders(d, formatCount(d))}`,
  mountNote: 'cits disks – nav skenēts',
  unreadableNote: 'nevarēja nolasīt',
  // basket
  basketTitle: 'Atzīmēts noņemšanai',
  basketEmpty:
    'Atzīmējiet vienumus ar atstarpi vai Insert – jebkurās mapēs –, lai tos savāktu šeit.',
  basketSum: (n: number, size: string) => `${entries(n, formatCount(n))} · ${size}`,
  remove: 'Dzēst…',
  basketRemoving: (n: number) => `tiek noņemti: ${formatCount(n)}`,
  removeTitle: 'Pārvieto atzīmētos vienumus uz atkritni (F8; Shift+F8 dzēš neatgriezeniski)',
  clear: 'Noņemt visas atzīmes',
  unmark: (name: string) => `Noņemt atzīmi: ${name}`,
  inMarkedFolder: 'atzīmētā mapē',
  // volume
  volumeUsed: 'skenēts',
  volumeUncounted: 'nav uzskaitīts',
  volumeFree: 'brīvs',
  volumeTitle: (scanned: string, uncounted: string, free: string, total: string) =>
    `${scanned} skenēts · ${uncounted} nav uzskaitīts (nav piekļuves, momentuzņēmumi, sistēma) · ${free} brīvs no ${total}`,
  // messages
  noFolder: 'Atzīmējiet mapes vai novietojiet kursoru uz mapes.',
  filesIgnored: 'Atzīmētie faili netiek ņemti vērā – tiek skenētas tikai mapes.',
  notInArchive: 'Diska lietojums darbojas ar īstām mapēm, nevis arhīvā.',
  notInResult: 'Rezultātu cilnē tas nav iespējams – vispirms atveriet mapi.',
  notHere: 'Diska lietojuma skatā tas nav iespējams.',
  network: 'Tīkla disks – skenēšana var ilgt kādu laiku.',
  tooManyTabs: 'Pārāk daudz ciļņu – vispirms aizveriet kādu.',
  mountNotScanned: 'Tas ir cits disks – tas netika skenēts. Skenējiet to atsevišķi.',
  unreadableFolder: 'Šo mapi nevarēja nolasīt.',
  scanAge: (minutes: number) =>
    minutes < 1
      ? 'Skenēts pirms mazāk nekā minūtes.'
      : `Skenēts pirms ${formatCount(minutes)} ${form(minutes, {
          one: 'minūtes',
          other: 'minūtēm',
        })} – kopš tā laika mapes var būt mainījušās.`,
  cancelled: 'Skenēšana tika apturēta, pirms tā sākās.',
};
