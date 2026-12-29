import { formatCount } from '../../shared/format';
import type { USAGE_EN } from '../../features/diskusage/disk-usage-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const diskUsage: PartialTranslation<typeof USAGE_EN> = {
  header: 'Përdorimi i diskut',
  tabLabel: (name: string) => `Përdorimi i diskut: ${name}`,
  chartTabLabel: (name: string) => `Grafiku: ${name}`,
  showChart: 'Grafiku',
  showChartTitle: 'Shfaq unazat ose pllakat dhe shportën në një skedë më vete',
  chartGone: 'Ky skanim nuk është më në memorie – nisni përsëri Përdorimin e diskut.',
  noChartTab: 'Në anën tjetër nuk ka vend për skedën e grafikut – mbyllni një skedë atje.',
  selection: 'Përzgjedhja',
  headerTitle: 'Përdorimi i diskut – Enter hap një dosje, Backspace ngjitet lart, F8 heq',
  objects: (n: number) => (n === 1 ? '1 objekt' : `${formatCount(n)} objekte`),
  scanning: (entries: number, size: string) =>
    `po skanohet… ${formatCount(entries)} ${entries === 1 ? 'element' : 'elemente'}, ${size}`,
  scanned: (entries: number, seconds: string) =>
    `${formatCount(entries)} ${entries === 1 ? 'element' : 'elemente'} në ${seconds} s`,
  asOf: (time: string) => `gjendja në ${time}`,
  incomplete: 'i paplotë (u ndal)',
  unreadable: (n: number) => (n === 1 ? '1 nuk lexohet' : `${formatCount(n)} nuk lexohen`),
  simplified: 'i thjeshtuar (shumë elemente)',
  stop: 'Ndalo',
  rescan: 'Skano përsëri',
  rescanTitle: 'Skanon përsëri dosjen e shfaqur (Ctrl/⌘+R)',
  everything: 'Të gjitha',
  largest: 'Skedarët më të mëdhenj',
  smallFiles: (n: number) =>
    n === 1 ? '1 skedar më i vogël' : `${formatCount(n)} skedarë më të vegjël`,
  rest: (n: number) =>
    n === 1 ? '1 element më i vogël' : `${formatCount(n)} elemente më të vogla`,
  shareColumn: 'Pjesa',
  itemsColumn: 'Objekte',
  chartLabel: 'Grafiku',
  sunburst: 'Unaza',
  treemap: 'Pllaka',
  chartAria: (name: string, parts: string) => `Përdorimi i diskut nga ${name}: ${parts}`,
  up: 'Një nivel lart',
  tipSize: (allocated: string, logical: string) => `${allocated} në disk · madhësia ${logical}`,
  tipShare: (pct: string) => `${pct} e dosjes së shfaqur`,
  tipObjects: (files: number, dirs: number) =>
    `${files === 1 ? '1 skedar' : `${formatCount(files)} skedarë`}, ${formatCount(dirs)} dosje`,
  mountNote: 'disk tjetër – nuk u skanua',
  unreadableNote: 'nuk u lexua dot',
  basketTitle: 'Të shënuara për heqje',
  basketEmpty:
    'Shënoni elemente me Space ose Insert – në të gjitha dosjet – për t’i mbledhur këtu.',
  basketSum: (n: number, size: string) =>
    `${n === 1 ? '1 element' : `${formatCount(n)} elemente`} · ${size}`,
  remove: 'Fshi…',
  basketRemoving: (n: number) => (n === 1 ? '1 po hiqet' : `${formatCount(n)} po hiqen`),
  removeTitle: 'Zhvendos elementet e shënuara në kosh (F8; Shift+F8 fshin përgjithmonë)',
  clear: 'Hiq të gjitha shënimet',
  unmark: (name: string) => `Hiq shënimin: ${name}`,
  inMarkedFolder: 'në një dosje të shënuar',
  volumeUsed: 'skanuar',
  volumeUncounted: 'pa numëruar',
  volumeFree: 'lirë',
  volumeTitle: (scanned: string, uncounted: string, free: string, total: string) =>
    `${scanned} të skanuara · ${uncounted} të panumëruara (pa qasje, snapshot-e, sistemi) · ${free} të lira nga ${total}`,
  noFolder: 'Shënoni dosje ose vendosni kursorin te një dosje.',
  filesIgnored: 'Skedarët e shënuar lihen jashtë – skanohen vetëm dosjet.',
  notInArchive: 'Përdorimi i diskut funksionon me dosje të vërteta, jo brenda një arkivi.',
  notInResult: 'Jo në një skedë rezultatesh – më parë hapni një dosje.',
  notHere: 'Jo në pamjen e përdorimit të diskut.',
  network: 'Disk rrjeti – skanimi mund të zgjasë pak.',
  tooManyTabs: 'Tepër shumë skeda – më parë mbyllni një.',
  mountNotScanned: 'Ky është një disk tjetër – nuk u skanua. Skanojeni më vete.',
  unreadableFolder: 'Kjo dosje nuk u lexua dot.',
  scanAge: (minutes: number) =>
    minutes < 1
      ? 'Skanimi është bërë më pak se një minutë më parë.'
      : `Skanimi është bërë ${minutes === 1 ? '1 minutë' : `${formatCount(minutes)} minuta`} më parë – dosjet mund të kenë ndryshuar që atëherë.`,
  cancelled: 'Skanimi u ndal para se të fillonte.',
};
