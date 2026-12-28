import { formatCount } from '../../shared/format';
import type { USAGE_EN } from '../../features/diskusage/disk-usage-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const diskUsage: PartialTranslation<typeof USAGE_EN> = {
  header: 'Diskforbrug',
  tabLabel: (name: string) => `Diskforbrug: ${name}`,
  chartTabLabel: (name: string) => `Diagram: ${name}`,
  showChart: 'Diagram',
  showChartTitle:
    'Viser ringene eller felterne og listen over markerede elementer i deres egen fane',
  chartGone: 'Denne scanning er ikke længere i hukommelsen – start Diskforbrug igen.',
  noChartTab: 'Der er ikke plads til diagramfanen på den anden side – luk en fane dér.',
  selection: 'Markering',
  headerTitle: 'Diskforbrug – Enter åbner en mappe, Backspace går op, F8 fjerner',
  objects: (n: number) => (n === 1 ? '1 objekt' : `${formatCount(n)} objekter`),
  scanning: (entries: number, size: string) =>
    `scanner… ${formatCount(entries)} elementer, ${size}`,
  scanned: (entries: number, seconds: string) =>
    `${formatCount(entries)} elementer på ${seconds} s`,
  asOf: (time: string) => `pr. ${time}`,
  incomplete: 'ufuldstændig (stoppet)',
  unreadable: (n: number) => (n === 1 ? '1 kan ikke læses' : `${formatCount(n)} kan ikke læses`),
  simplified: 'forenklet (meget mange elementer)',
  stop: 'Stop',
  rescan: 'Scan igen',
  rescanTitle: 'Scanner den viste mappe igen (Ctrl/⌘+R)',
  everything: 'Det hele',
  largest: 'Største filer',
  smallFiles: (n: number) => (n === 1 ? '1 mindre fil' : `${formatCount(n)} mindre filer`),
  rest: (n: number) => (n === 1 ? '1 mindre element' : `${formatCount(n)} mindre elementer`),
  shareColumn: 'Andel',
  itemsColumn: 'Objekter',
  // chart
  chartLabel: 'Diagram',
  sunburst: 'Ringe',
  treemap: 'Felter',
  chartAria: (name: string, parts: string) => `Diskforbrug for ${name}: ${parts}`,
  up: 'Et niveau op',
  tipSize: (allocated: string, logical: string) => `${allocated} på disken · størrelse ${logical}`,
  tipShare: (pct: string) => `${pct} af den viste mappe`,
  tipObjects: (files: number, dirs: number) =>
    `${files === 1 ? '1 fil' : `${formatCount(files)} filer`}, ${dirs === 1 ? '1 mappe' : `${formatCount(dirs)} mapper`}`,
  mountNote: 'andet drev – ikke scannet',
  unreadableNote: 'kunne ikke læses',
  // basket
  basketTitle: 'Markeret til fjernelse',
  basketEmpty:
    'Markér elementer med mellemrum eller Insert – på tværs af alle mapper – for at samle dem her.',
  basketSum: (n: number, size: string) =>
    `${n === 1 ? '1 element' : `${formatCount(n)} elementer`} · ${size}`,
  remove: 'Fjern…',
  basketRemoving: (n: number) => (n === 1 ? '1 fjernes' : `${formatCount(n)} fjernes`),
  removeTitle: 'Flytter de markerede elementer til papirkurven (F8; Shift+F8 sletter permanent)',
  clear: 'Fjern alle markeringer',
  unmark: (name: string) => `Fjern markeringen af ${name}`,
  inMarkedFolder: 'i en markeret mappe',
  // volume
  volumeUsed: 'scannet',
  volumeUncounted: 'ikke talt med',
  volumeFree: 'ledig',
  volumeTitle: (scanned: string, uncounted: string, free: string, total: string) =>
    `${scanned} scannet · ${uncounted} ikke talt med (ingen adgang, snapshots, system) · ${free} ledig af ${total}`,
  // messages
  noFolder: 'Markér mapper, eller sæt markøren på en mappe.',
  filesIgnored: 'Markerede filer udelades – kun mapper scannes.',
  notInArchive: 'Diskforbrug virker på rigtige mapper, ikke inde i et arkiv.',
  notInResult: 'Ikke i en resultatfane – åbn først en mappe.',
  notHere: 'Ikke i visningen af diskforbrug.',
  network: 'Netværksdrev – scanningen kan tage et stykke tid.',
  tooManyTabs: 'For mange faner – luk en først.',
  mountNotScanned: 'Dette er et andet drev – det blev ikke scannet. Scan det for sig.',
  unreadableFolder: 'Denne mappe kunne ikke læses.',
  scanAge: (minutes: number) =>
    minutes < 1
      ? 'Scanningen er under et minut gammel.'
      : `Scanningen er ${formatCount(minutes)} ${minutes === 1 ? 'minut' : 'minutter'} gammel – mapper kan have ændret sig siden.`,
  cancelled: 'Scanningen blev stoppet, før den gik i gang.',
};
