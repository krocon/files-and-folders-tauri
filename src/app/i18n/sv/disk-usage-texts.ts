import { formatCount } from '../../shared/format';
import type { USAGE_EN } from '../../features/diskusage/disk-usage-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texts of the disk-usage view (design 033). */
export const diskUsage: PartialTranslation<typeof USAGE_EN> = {
  header: 'Diskanvändning',
  tabLabel: (name: string) => `Diskanvändning: ${name}`,
  chartTabLabel: (name: string) => `Diagram: ${name}`,
  showChart: 'Diagram',
  showChartTitle: 'Visar ringarna eller rutorna och samlingslistan i en egen flik',
  chartGone: 'Den här genomsökningen finns inte längre i minnet – starta Diskanvändning igen.',
  noChartTab: 'Det finns ingen plats för diagramfliken på andra sidan – stäng en flik där.',
  selection: 'Urval',
  headerTitle: 'Diskanvändning – Enter öppnar en mapp, Backspace går uppåt, F8 tar bort',
  objects: (n: number) => `${formatCount(n)} objekt`,
  scanning: (entries: number, size: string) =>
    `söker igenom… ${formatCount(entries)} objekt, ${size}`,
  scanned: (entries: number, seconds: string) => `${formatCount(entries)} objekt på ${seconds} s`,
  asOf: (time: string) => `från ${time}`,
  incomplete: 'ofullständig (stoppad)',
  unreadable: (n: number) => `${formatCount(n)} gick inte att läsa`,
  simplified: 'förenklad (väldigt många objekt)',
  stop: 'Stoppa',
  rescan: 'Sök igenom igen',
  rescanTitle: 'Söker igenom den visade mappen igen (Ctrl/⌘+R)',
  everything: 'Allt',
  largest: 'Största filerna',
  smallFiles: (n: number) => (n === 1 ? '1 mindre fil' : `${formatCount(n)} mindre filer`),
  rest: (n: number) => `${formatCount(n)} mindre objekt`,
  shareColumn: 'Andel',
  itemsColumn: 'Objekt',
  // chart
  chartLabel: 'Diagram',
  sunburst: 'Ringar',
  treemap: 'Rutor',
  chartAria: (name: string, parts: string) => `Diskanvändning för ${name}: ${parts}`,
  up: 'Upp en nivå',
  tipSize: (allocated: string, logical: string) => `${allocated} på disken · storlek ${logical}`,
  tipShare: (pct: string) => `${pct} av den visade mappen`,
  tipObjects: (files: number, dirs: number) =>
    `${files === 1 ? '1 fil' : `${formatCount(files)} filer`}, ${dirs === 1 ? '1 mapp' : `${formatCount(dirs)} mappar`}`,
  mountNote: 'annan enhet – inte genomsökt',
  unreadableNote: 'gick inte att läsa',
  // basket
  basketTitle: 'Markerat för borttagning',
  basketEmpty:
    'Markera objekt med mellanslag eller Insert – i alla mappar – för att samla dem här.',
  basketSum: (n: number, size: string) => `${formatCount(n)} objekt · ${size}`,
  remove: 'Ta bort…',
  basketRemoving: (n: number) => `${formatCount(n)} tas bort`,
  removeTitle: 'Flyttar de markerade objekten till papperskorgen (F8; Shift+F8 tar bort permanent)',
  clear: 'Avmarkera alla',
  unmark: (name: string) => `Avmarkera ${name}`,
  inMarkedFolder: 'i en markerad mapp',
  // volume
  volumeUsed: 'genomsökt',
  volumeUncounted: 'inte medräknat',
  volumeFree: 'ledigt',
  volumeTitle: (scanned: string, uncounted: string, free: string, total: string) =>
    `${scanned} genomsökt · ${uncounted} inte medräknat (ingen åtkomst, ögonblicksbilder, system) · ${free} ledigt av ${total}`,
  // messages
  noFolder: 'Markera mappar eller placera markören på en mapp.',
  filesIgnored: 'Markerade filer utelämnas – bara mappar söks igenom.',
  notInArchive: 'Diskanvändning fungerar för riktiga mappar, inte i ett arkiv.',
  notInResult: 'Inte i en resultatflik – öppna en mapp först.',
  notHere: 'Inte i vyn Diskanvändning.',
  network: 'Nätverksenhet – genomsökningen kan ta en stund.',
  tooManyTabs: 'För många flikar – stäng en först.',
  mountNotScanned: 'Det här är en annan enhet – den har inte sökts igenom. Sök igenom den separat.',
  unreadableFolder: 'Den här mappen gick inte att läsa.',
  scanAge: (minutes: number) =>
    minutes < 1
      ? 'Genomsökningen är mindre än en minut gammal.'
      : `Genomsökningen är ${formatCount(minutes)} ${minutes === 1 ? 'minut' : 'minuter'} gammal – mapparna kan ha ändrats sedan dess.`,
  cancelled: 'Genomsökningen stoppades innan den hann starta.',
};
