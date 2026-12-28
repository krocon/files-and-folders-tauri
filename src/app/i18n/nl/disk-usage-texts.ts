import { formatCount } from '../../shared/format';
import type { USAGE_EN } from '../../features/diskusage/disk-usage-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const diskUsage: PartialTranslation<typeof USAGE_EN> = {
  header: 'Schijfgebruik',
  tabLabel: (name: string) => `Schijfgebruik: ${name}`,
  chartTabLabel: (name: string) => `Diagram: ${name}`,
  showChart: 'Diagram',
  showChartTitle: 'Toont de ringen of tegels en de verzamelmand in een eigen tabblad',
  chartGone: 'Deze scan zit niet meer in het geheugen – start Schijfgebruik opnieuw.',
  noChartTab: 'Geen ruimte voor het diagramtabblad in het andere paneel – sluit daar een tabblad.',
  selection: 'Selectie',
  headerTitle: 'Schijfgebruik – Enter opent een map, Backspace gaat omhoog, F8 verwijdert',
  objects: (n: number) => (n === 1 ? '1 object' : `${formatCount(n)} objecten`),
  scanning: (entries: number, size: string) =>
    `scannen… ${formatCount(entries)} ${entries === 1 ? 'item' : 'items'}, ${size}`,
  scanned: (entries: number, seconds: string) =>
    `${formatCount(entries)} ${entries === 1 ? 'item' : 'items'} in ${seconds} s`,
  asOf: (time: string) => `stand van ${time}`,
  incomplete: 'onvolledig (gestopt)',
  unreadable: (n: number) => (n === 1 ? '1 niet leesbaar' : `${formatCount(n)} niet leesbaar`),
  simplified: 'vereenvoudigd (zeer veel items)',
  stop: 'Stoppen',
  rescan: 'Opnieuw scannen',
  rescanTitle: 'Scant de getoonde map opnieuw (Ctrl/⌘+R)',
  everything: 'Alles',
  largest: 'Grootste bestanden',
  smallFiles: (n: number) =>
    n === 1 ? '1 kleiner bestand' : `${formatCount(n)} kleinere bestanden`,
  rest: (n: number) => (n === 1 ? '1 kleiner item' : `${formatCount(n)} kleinere items`),
  shareColumn: 'Aandeel',
  itemsColumn: 'Objecten',
  chartLabel: 'Diagram',
  sunburst: 'Ringen',
  treemap: 'Tegels',
  chartAria: (name: string, parts: string) => `Schijfgebruik van ${name}: ${parts}`,
  up: 'Eén niveau omhoog',
  tipSize: (allocated: string, logical: string) => `${allocated} op schijf · ${logical} grootte`,
  tipShare: (pct: string) => `${pct} van de getoonde map`,
  tipObjects: (files: number, dirs: number) =>
    `${files === 1 ? '1 bestand' : `${formatCount(files)} bestanden`}, ${dirs === 1 ? '1 map' : `${formatCount(dirs)} mappen`}`,
  mountNote: 'andere schijf – niet gescand',
  unreadableNote: 'kan niet worden gelezen',
  basketTitle: 'Gemarkeerd om te verwijderen',
  basketEmpty:
    'Markeer items met spatie of Insert – over alle mappen heen – om ze hier te verzamelen.',
  basketSum: (n: number, size: string) =>
    `${n === 1 ? '1 item' : `${formatCount(n)} items`} · ${size}`,
  remove: 'Verwijderen…',
  basketRemoving: (n: number) =>
    n === 1 ? '1 wordt verwijderd' : `${formatCount(n)} worden verwijderd`,
  removeTitle:
    'Verplaatst de gemarkeerde items naar de prullenbak (F8; Shift+F8 verwijdert definitief)',
  clear: 'Alle markeringen opheffen',
  unmark: (name: string) => `Markering van ${name} opheffen`,
  inMarkedFolder: 'in een gemarkeerde map',
  volumeUsed: 'gescand',
  volumeUncounted: 'niet geteld',
  volumeFree: 'vrij',
  volumeTitle: (scanned: string, uncounted: string, free: string, total: string) =>
    `${scanned} gescand · ${uncounted} niet geteld (geen toegang, momentopnamen, systeem) · ${free} vrij van ${total}`,
  noFolder: 'Markeer mappen of plaats de cursor op een map.',
  filesIgnored: 'Gemarkeerde bestanden worden weggelaten – alleen mappen worden gescand.',
  notInArchive: 'Schijfgebruik werkt met echte mappen, niet in een archief.',
  notInResult: 'Niet in een resultatentabblad – open eerst een map.',
  notHere: 'Niet in de weergave Schijfgebruik.',
  network: 'Netwerkschijf – het scannen kan even duren.',
  tooManyTabs: 'Te veel tabbladen – sluit er eerst een.',
  mountNotScanned: 'Dit is een andere schijf – die is niet gescand. Scan hem apart.',
  unreadableFolder: 'Deze map kan niet worden gelezen.',
  scanAge: (minutes: number) =>
    minutes < 1
      ? 'De scan is nog geen minuut oud.'
      : `De scan is ${formatCount(minutes)} ${minutes === 1 ? 'minuut' : 'minuten'} oud – mappen kunnen sindsdien zijn gewijzigd.`,
  cancelled: 'De scan is gestopt voordat hij begon.',
};
