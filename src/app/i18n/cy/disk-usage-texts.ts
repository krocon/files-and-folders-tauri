import { formatCount } from '../../shared/format';
import type { USAGE_EN } from '../../features/diskusage/disk-usage-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entryWord, files, folders, form } from './words';

const entries = (n: number) => `${formatCount(n)} ${entryWord(n)}`;

export const diskUsage: PartialTranslation<typeof USAGE_EN> = {
  header: 'Defnydd disg',
  tabLabel: (name: string) => `Defnydd disg: ${name}`,
  chartTabLabel: (name: string) => `Siart: ${name}`,
  showChart: 'Siart',
  showChartTitle: 'Yn dangos y cylchoedd neu’r teils a’r fasged mewn tab ar wahân',
  chartGone: 'Nid yw’r sgan hwn yn y cof bellach – cychwynnwch Defnydd disg eto.',
  noChartTab: 'Dim lle i’r tab siart ar yr ochr arall – caewch dab yno.',
  selection: 'Dewis',
  headerTitle: 'Defnydd disg – mae Enter yn agor ffolder, Backspace yn mynd i fyny, F8 yn tynnu',
  objects: (n: number) => `${formatCount(n)} ${form(n, { two: 'wrthrych', other: 'gwrthrych' })}`,
  scanning: (count: number, size: string) => `yn sganio… ${entries(count)}, ${size}`,
  scanned: (count: number, seconds: string) => `${entries(count)} mewn ${seconds} e`,
  asOf: (time: string) => `fel yr oedd am ${time}`,
  incomplete: 'anghyflawn (wedi’i stopio)',
  unreadable: (n: number) => `${formatCount(n)} annarllenadwy`,
  simplified: 'wedi’i symleiddio (nifer fawr iawn o gofnodion)',
  stop: 'Stopio',
  rescan: 'Sganio eto',
  rescanTitle: 'Yn sganio’r ffolder a ddangosir eto (Ctrl/⌘+R)',
  everything: 'Popeth',
  largest: 'Ffeiliau mwyaf',
  smallFiles: (n: number) => `${files(formatCount(n))} lai`,
  rest: (n: number) => `${entries(n)} llai`,
  shareColumn: 'Cyfran',
  itemsColumn: 'Gwrthrychau',
  // chart
  chartLabel: 'Siart',
  sunburst: 'Cylchoedd',
  treemap: 'Teils',
  chartAria: (name: string, parts: string) => `Defnydd disg ${name}: ${parts}`,
  up: 'I fyny un lefel',
  tipSize: (allocated: string, logical: string) => `${allocated} ar y ddisg · maint ${logical}`,
  tipShare: (pct: string) => `${pct} o’r ffolder a ddangosir`,
  tipObjects: (f: number, d: number) => `${files(formatCount(f))}, ${folders(formatCount(d))}`,
  mountNote: 'gyriant arall – heb ei sganio',
  unreadableNote: 'methwyd ei darllen',
  // basket
  basketTitle: 'Wedi’u marcio i’w tynnu',
  basketEmpty: 'Marciwch gofnodion â’r bylchwr neu Insert – ar draws pob ffolder – i’w casglu yma.',
  basketSum: (n: number, size: string) => `${entries(n)} · ${size}`,
  remove: 'Tynnu…',
  basketRemoving: (n: number) => `yn tynnu ${formatCount(n)}`,
  removeTitle:
    'Yn symud y cofnodion sydd wedi’u marcio i’r sbwriel (F8; mae Shift+F8 yn dileu’n barhaol)',
  clear: 'Dad-farcio popeth',
  unmark: (name: string) => `Dad-farcio ${name}`,
  inMarkedFolder: 'mewn ffolder sydd wedi’i marcio',
  // volume
  volumeUsed: 'wedi’i sganio',
  volumeUncounted: 'heb ei gyfrif',
  volumeFree: 'rhydd',
  volumeTitle: (scanned: string, uncounted: string, free: string, total: string) =>
    `${scanned} wedi’i sganio · ${uncounted} heb ei gyfrif (dim mynediad, cipluniau, system) · ${free} yn rhydd o ${total}`,
  // messages
  noFolder: 'Marciwch ffolderi neu rhowch y cyrchwr ar ffolder.',
  filesIgnored: 'Hepgorir ffeiliau sydd wedi’u marcio – dim ond ffolderi a gaiff eu sganio.',
  notInArchive: 'Mae Defnydd disg yn gweithio ar ffolderi go iawn, nid y tu mewn i archif.',
  notInResult: 'Nid mewn tab canlyniadau – agorwch ffolder yn gyntaf.',
  notHere: 'Nid yn yr olwg defnydd disg.',
  network: 'Gyriant rhwydwaith – gall y sgan gymryd peth amser.',
  tooManyTabs: 'Gormod o dabiau – caewch un yn gyntaf.',
  mountNotScanned: 'Gyriant arall yw hwn – ni chafodd ei sganio. Sganiwch ef ar wahân.',
  unreadableFolder: 'Methwyd darllen y ffolder hon.',
  scanAge: (minutes: number) =>
    minutes < 1
      ? 'Mae’r sgan yn llai na munud oed.'
      : `Mae’r sgan yn ${formatCount(minutes)} ${form(minutes, { two: 'funud', other: 'munud' })} oed – gall ffolderi fod wedi newid ers hynny.`,
  cancelled: 'Stopiwyd y sgan cyn iddo gychwyn.',
};
