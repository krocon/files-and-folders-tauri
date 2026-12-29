import { formatCount } from '../../shared/format';
import type { USAGE_EN } from '../../features/diskusage/disk-usage-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const diskUsage: PartialTranslation<typeof USAGE_EN> = {
  header: 'Disko-erabilera',
  tabLabel: (name: string) => `Disko-erabilera: ${name}`,
  chartTabLabel: (name: string) => `Diagrama: ${name}`,
  showChart: 'Diagrama',
  showChartTitle: 'Eraztunak edo lauzak eta saskia fitxa propio batean erakusten ditu',
  chartGone: 'Eskaneatze hau ez dago jada memorian – abiarazi Disko-erabilera berriro.',
  noChartTab: 'Ez dago lekurik diagramaren fitxarako beste aldean – itxi han fitxa bat.',
  selection: 'Hautapena',
  headerTitle:
    'Disko-erabilera – Enter teklak karpeta bat irekitzen du, Backspace teklak gora egiten du, F8 teklak kentzen du',
  objects: (n: number) => (n === 1 ? 'objektu 1' : `${formatCount(n)} objektu`),
  scanning: (entries: number, size: string) =>
    `eskaneatzen… ${formatCount(entries)} sarrera, ${size}`,
  scanned: (entries: number, seconds: string) => `${formatCount(entries)} sarrera, ${seconds} s`,
  asOf: (time: string) => `eskaneatuta: ${time}`,
  incomplete: 'osatu gabe (geldituta)',
  unreadable: (n: number) =>
    n === 1 ? '1 ezin da irakurri' : `${formatCount(n)} ezin dira irakurri`,
  simplified: 'sinplifikatuta (sarrera ugari)',
  stop: 'Gelditu',
  rescan: 'Eskaneatu berriro',
  rescanTitle: 'Erakutsitako karpeta berriro eskaneatzen du (Ctrl/⌘+R)',
  everything: 'Dena',
  largest: 'Fitxategirik handienak',
  smallFiles: (n: number) =>
    n === 1 ? 'fitxategi txikiago 1' : `${formatCount(n)} fitxategi txikiago`,
  rest: (n: number) => (n === 1 ? 'sarrera txikiago 1' : `${formatCount(n)} sarrera txikiago`),
  shareColumn: 'Zatia',
  itemsColumn: 'Objektuak',
  // chart
  chartLabel: 'Diagrama',
  sunburst: 'Eraztunak',
  treemap: 'Lauzak',
  chartAria: (name: string, parts: string) => `Disko-erabilera, ${name}: ${parts}`,
  up: 'Maila bat gora',
  tipSize: (allocated: string, logical: string) => `${allocated} diskoan · ${logical} tamaina`,
  tipShare: (pct: string) => `erakutsitako karpetaren ${pct}`,
  tipObjects: (files: number, dirs: number) =>
    `${files === 1 ? 'fitxategi 1' : `${formatCount(files)} fitxategi`}, ${dirs === 1 ? 'karpeta 1' : `${formatCount(dirs)} karpeta`}`,
  mountNote: 'beste unitate bat – eskaneatu gabe',
  unreadableNote: 'ezin izan da irakurri',
  // basket
  basketTitle: 'Kentzeko markatuta',
  basketEmpty:
    'Markatu sarrerak zuriune-teklarekin edo Insert teklarekin – karpeta guztietan – hemen biltzeko.',
  basketSum: (n: number, size: string) =>
    `${n === 1 ? 'sarrera 1' : `${formatCount(n)} sarrera`} · ${size}`,
  remove: 'Ezabatu…',
  basketRemoving: (n: number) =>
    n === 1 ? '1 kentzen ari da' : `${formatCount(n)} kentzen ari dira`,
  removeTitle:
    'Markatutako sarrerak zakarrontzira eramaten ditu (F8; Shift+F8 teklek betiko ezabatzen dute)',
  clear: 'Kendu marka guztiak',
  unmark: (name: string) => `Kendu marka: ${name}`,
  inMarkedFolder: 'markatutako karpeta batean',
  // volume
  volumeUsed: 'eskaneatuta',
  volumeUncounted: 'zenbatu gabe',
  volumeFree: 'libre',
  volumeTitle: (scanned: string, uncounted: string, free: string, total: string) =>
    `${scanned} eskaneatuta · ${uncounted} zenbatu gabe (sarbiderik gabe, snapshotak, sistema) · ${free} libre, guztira ${total}`,
  // messages
  noFolder: 'Markatu karpetak edo jarri kurtsorea karpeta batean.',
  filesIgnored: 'Markatutako fitxategiak kanpoan uzten dira – karpetak bakarrik eskaneatzen dira.',
  notInArchive: 'Disko-erabilerak benetako karpetekin funtzionatzen du, ez artxibo baten barruan.',
  notInResult: 'Ez emaitzen fitxa batean – ireki karpeta bat lehenik.',
  notHere: 'Ez disko-erabileraren ikuspegian.',
  network: 'Sareko unitatea – eskaneatzeak denbora har dezake.',
  tooManyTabs: 'Fitxa gehiegi – itxi bat lehenik.',
  mountNotScanned: 'Hau beste unitate bat da – ez da eskaneatu. Eskaneatu bereizita.',
  unreadableFolder: 'Ezin izan da karpeta hau irakurri.',
  scanAge: (minutes: number) =>
    minutes < 1
      ? 'Eskaneatzeak minutu bat baino gutxiago du.'
      : `Eskaneatzeak ${minutes === 1 ? 'minutu 1 du' : `${formatCount(minutes)} minutu ditu`} – karpetak ordutik aldatu izan daitezke.`,
  cancelled: 'Eskaneatzea hasi baino lehen gelditu da.',
};
