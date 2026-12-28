import { formatCount } from '../../shared/format';
import type { USAGE_EN } from '../../features/diskusage/disk-usage-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texts of the disk-usage view (design 033). */
export const diskUsage: PartialTranslation<typeof USAGE_EN> = {
  header: 'Späicherverbrauch',
  tabLabel: (name: string) => `Späicherverbrauch: ${name}`,
  chartTabLabel: (name: string) => `Diagramm: ${name}`,
  showChart: 'Diagramm',
  showChartTitle: 'Weist d’Réng oder d’Kachelen an de Kuerf an engem eegenen Tab',
  chartGone: 'Dëse Scan ass net méi am Späicher – start de Späicherverbrauch nei.',
  noChartTab: 'Op der anerer Säit ass keng Plaz fir den Tab mam Diagramm – maacht do en Tab zou.',
  selection: 'Auswiel',
  headerTitle:
    'Späicherverbrauch – Enter mécht en Dossier op, Backspace geet een Niveau erop, F8 läscht',
  objects: (n: number) => (n === 1 ? '1 Objet' : `${formatCount(n)} Objeten`),
  scanning: (entries: number, size: string) =>
    `Scan leeft… ${formatCount(entries)} Elementer, ${size}`,
  scanned: (entries: number, seconds: string) =>
    `${formatCount(entries)} Elementer an ${seconds} s`,
  asOf: (time: string) => `Stand ${time}`,
  incomplete: 'net komplett (gestoppt)',
  unreadable: (n: number) => (n === 1 ? '1 net liesbar' : `${formatCount(n)} net liesbar`),
  simplified: 'vereinfacht (ganz vill Elementer)',
  stop: 'Stoppen',
  rescan: 'Nei scannen',
  rescanTitle: 'Scannt den ugewisenen Dossier nei (Ctrl/⌘+R)',
  everything: 'Alles',
  largest: 'Déi gréisst Fichieren',
  smallFiles: (n: number) =>
    n === 1 ? '1 méi klenge Fichier' : `${formatCount(n)} méi kleng Fichieren`,
  rest: (n: number) => (n === 1 ? '1 méi klengt Element' : `${formatCount(n)} méi kleng Elementer`),
  shareColumn: 'Undeel',
  itemsColumn: 'Objeten',
  // chart
  chartLabel: 'Diagramm',
  sunburst: 'Réng',
  treemap: 'Kachelen',
  chartAria: (name: string, parts: string) => `Späicherverbrauch vun ${name}: ${parts}`,
  up: 'Een Niveau erop',
  tipSize: (allocated: string, logical: string) =>
    `${allocated} op der Festplack · ${logical} Gréisst`,
  tipShare: (pct: string) => `${pct} vum ugewisenen Dossier`,
  tipObjects: (files: number, dirs: number) =>
    `${files === 1 ? '1 Fichier' : `${formatCount(files)} Fichieren`}, ${dirs === 1 ? '1 Dossier' : `${formatCount(dirs)} Dossieren`}`,
  mountNote: 'anert Lafwierk – net gescannt',
  unreadableNote: 'konnt net gelies ginn',
  // basket
  basketTitle: 'Markéiert fir ze läschen',
  basketEmpty:
    'Markéiert Elementer mat Espace oder Insert – och aus verschiddenen Dossieren –, fir se hei ze sammelen.',
  basketSum: (n: number, size: string) =>
    `${n === 1 ? '1 Element' : `${formatCount(n)} Elementer`} · ${size}`,
  remove: 'Läschen…',
  basketRemoving: (n: number) => (n === 1 ? '1 gëtt geläscht' : `${formatCount(n)} gi geläscht`),
  removeTitle: 'Réckelt déi markéiert Elementer an de Pabeierkuerf (F8; Shift+F8 läscht definitiv)',
  clear: 'All Markéierungen ewechhuelen',
  unmark: (name: string) => `Markéierung vun ${name} ewechhuelen`,
  inMarkedFolder: 'an engem markéierten Dossier',
  // volume
  volumeUsed: 'gescannt',
  volumeUncounted: 'net gezielt',
  volumeFree: 'fräi',
  volumeTitle: (scanned: string, uncounted: string, free: string, total: string) =>
    `${scanned} gescannt · ${uncounted} net gezielt (keen Zougrëff, Snapshots, System) · ${free} fräi vun ${total}`,
  // messages
  noFolder: 'Markéiert Dossieren oder setzt de Cursor op en Dossier.',
  filesIgnored: 'Markéiert Fichiere ginn ewechgelooss – nëmmen Dossiere gi gescannt.',
  notInArchive: 'De Späicherverbrauch fonctionnéiert mat richtegen Dossieren, net an engem Archiv.',
  notInResult: 'Net an engem Resultat-Tab – maacht fir d’éischt en Dossier op.',
  notHere: 'Net an der Usiicht „Späicherverbrauch“.',
  network: 'Netzwierk-Lafwierk – de Scan kann eng Zäit daueren.',
  tooManyTabs: 'Ze vill Tabs – maacht fir d’éischt een zou.',
  mountNotScanned: 'Dat ass en anert Lafwierk – et gouf net gescannt. Scannt et separat.',
  unreadableFolder: 'Dësen Dossier konnt net gelies ginn.',
  scanAge: (minutes: number) =>
    minutes < 1
      ? 'De Scan ass manner wéi eng Minutt al.'
      : `De Scan ass ${formatCount(minutes)} ${minutes === 1 ? 'Minutt' : 'Minutten'} al – d’Dossiere kënne sech zanterhier geännert hunn.`,
  cancelled: 'De Scan gouf gestoppt, ier en ugefaangen huet.',
};
