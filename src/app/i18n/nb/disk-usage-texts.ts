import { formatCount } from '../../shared/format';
import type { USAGE_EN } from '../../features/diskusage/disk-usage-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const diskUsage: PartialTranslation<typeof USAGE_EN> = {
  header: 'Diskbruk',
  tabLabel: (name: string) => `Diskbruk: ${name}`,
  chartTabLabel: (name: string) => `Diagram: ${name}`,
  showChart: 'Diagram',
  showChartTitle: 'Viser ringene eller flisene og samlelisten i en egen fane',
  chartGone: 'Denne skanningen er ikke lenger i minnet – start Diskbruk på nytt.',
  noChartTab: 'Ikke plass til diagramfanen på den andre siden – lukk en fane der.',
  selection: 'Utvalg',
  headerTitle: 'Diskbruk – Enter åpner en mappe, Backspace går opp, F8 fjerner',
  objects: (n: number) => (n === 1 ? '1 objekt' : `${formatCount(n)} objekter`),
  scanning: (entries: number, size: string) =>
    `skanner… ${formatCount(entries)} ${entries === 1 ? 'element' : 'elementer'}, ${size}`,
  scanned: (entries: number, seconds: string) =>
    `${formatCount(entries)} ${entries === 1 ? 'element' : 'elementer'} på ${seconds} s`,
  asOf: (time: string) => `per ${time}`,
  incomplete: 'ufullstendig (stoppet)',
  unreadable: (n: number) => (n === 1 ? '1 kan ikke leses' : `${formatCount(n)} kan ikke leses`),
  simplified: 'forenklet (svært mange elementer)',
  stop: 'Stopp',
  rescan: 'Skann på nytt',
  rescanTitle: 'Skanner den viste mappen på nytt (Ctrl/⌘+R)',
  everything: 'Alt',
  largest: 'Største filer',
  smallFiles: (n: number) => (n === 1 ? '1 mindre fil' : `${formatCount(n)} mindre filer`),
  rest: (n: number) => (n === 1 ? '1 mindre element' : `${formatCount(n)} mindre elementer`),
  shareColumn: 'Andel',
  itemsColumn: 'Objekter',
  // chart
  chartLabel: 'Diagram',
  sunburst: 'Ringer',
  treemap: 'Fliser',
  chartAria: (name: string, parts: string) => `Diskbruk for ${name}: ${parts}`,
  up: 'Ett nivå opp',
  tipSize: (allocated: string, logical: string) => `${allocated} på disk · ${logical} størrelse`,
  tipShare: (pct: string) => `${pct} av den viste mappen`,
  tipObjects: (files: number, dirs: number) =>
    `${files === 1 ? '1 fil' : `${formatCount(files)} filer`}, ${dirs === 1 ? '1 mappe' : `${formatCount(dirs)} mapper`}`,
  mountNote: 'annen stasjon – ikke skannet',
  unreadableNote: 'kunne ikke leses',
  // basket
  basketTitle: 'Merket for fjerning',
  basketEmpty:
    'Merk elementer med mellomrom eller Insert – på tvers av alle mapper – for å samle dem her.',
  basketSum: (n: number, size: string) =>
    `${n === 1 ? '1 element' : `${formatCount(n)} elementer`} · ${size}`,
  remove: 'Slett…',
  basketRemoving: (n: number) => (n === 1 ? '1 fjernes nå' : `${formatCount(n)} fjernes nå`),
  removeTitle: 'Flytter de merkede elementene til papirkurven (F8; Shift+F8 sletter permanent)',
  clear: 'Fjern all merking',
  unmark: (name: string) => `Fjern merkingen av ${name}`,
  inMarkedFolder: 'i en merket mappe',
  // volume
  volumeUsed: 'skannet',
  volumeUncounted: 'ikke talt med',
  volumeFree: 'ledig',
  volumeTitle: (scanned: string, uncounted: string, free: string, total: string) =>
    `${scanned} skannet · ${uncounted} ikke talt med (ingen tilgang, øyeblikksbilder, system) · ${free} ledig av ${total}`,
  // messages
  noFolder: 'Merk mapper eller sett markøren på en mappe.',
  filesIgnored: 'Merkede filer utelates – bare mapper skannes.',
  notInArchive: 'Diskbruk virker på vanlige mapper, ikke inne i et arkiv.',
  notInResult: 'Ikke i en resultatfane – åpne en mappe først.',
  notHere: 'Ikke i diskbrukvisningen.',
  network: 'Nettverksstasjon – skanningen kan ta en stund.',
  tooManyTabs: 'For mange faner – lukk en først.',
  mountNotScanned: 'Dette er en annen stasjon – den ble ikke skannet. Skann den for seg.',
  unreadableFolder: 'Denne mappen kunne ikke leses.',
  scanAge: (minutes: number) =>
    minutes < 1
      ? 'Skanningen er mindre enn ett minutt gammel.'
      : `Skanningen er ${formatCount(minutes)} ${minutes === 1 ? 'minutt' : 'minutter'} gammel – mapper kan ha endret seg siden da.`,
  cancelled: 'Skanningen ble stoppet før den startet.',
};
