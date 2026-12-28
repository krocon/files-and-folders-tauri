import { formatCount } from '../../shared/format';
import type { USAGE_EN } from '../../features/diskusage/disk-usage-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted, entries as entryCount, files, folders, form } from './words';

export const diskUsage: PartialTranslation<typeof USAGE_EN> = {
  header: 'Zasedenost diska',
  tabLabel: (name) => `Zasedenost diska: ${name}`,
  chartTabLabel: (name) => `Grafikon: ${name}`,
  showChart: 'Grafikon',
  showChartTitle: 'Pokaže obroče ali ploščice in zbrane označene elemente v ločenem zavihku',
  chartGone: 'Tega pregleda ni več v pomnilniku – znova zaženite Zasedenost diska.',
  noChartTab: 'Na drugi strani ni prostora za zavihek z grafikonom – tam zaprite kak zavihek.',
  selection: 'Izbor',
  headerTitle: 'Zasedenost diska – Enter odpre mapo, Backspace gre raven višje, F8 odstrani',
  objects: (n) => entryCount(n, formatCount(n)),
  scanning: (entries, size) =>
    `pregledovanje… ${entryCount(entries, formatCount(entries))}, ${size}`,
  scanned: (entries, seconds) => `${entryCount(entries, formatCount(entries))} v ${seconds} s`,
  asOf: (time) => `stanje: ${time}`,
  incomplete: 'nepopolno (ustavljeno)',
  unreadable: (n) =>
    counted({
      one: 'neberljiv element',
      two: 'neberljiva elementa',
      few: 'neberljivi elementi',
      other: 'neberljivih elementov',
    })(n, formatCount(n)),
  simplified: 'poenostavljeno (zelo veliko elementov)',
  stop: 'Ustavi',
  rescan: 'Preglej znova',
  rescanTitle: 'Znova pregleda prikazano mapo (Ctrl/⌘+R)',
  everything: 'Vse',
  largest: 'Največje datoteke',
  smallFiles: (n) =>
    counted({
      one: 'manjša datoteka',
      two: 'manjši datoteki',
      few: 'manjše datoteke',
      other: 'manjših datotek',
    })(n, formatCount(n)),
  rest: (n) =>
    counted({
      one: 'manjši element',
      two: 'manjša elementa',
      few: 'manjši elementi',
      other: 'manjših elementov',
    })(n, formatCount(n)),
  shareColumn: 'Delež',
  itemsColumn: 'Elementi',
  chartLabel: 'Grafikon',
  sunburst: 'Obroči',
  treemap: 'Ploščice',
  chartAria: (name, parts) => `Zasedenost diska za ${name}: ${parts}`,
  up: 'Raven višje',
  tipSize: (allocated, logical) => `${allocated} na disku · velikost ${logical}`,
  tipShare: (pct) => `${pct} prikazane mape`,
  tipObjects: (fileCount, dirs) =>
    `${files(fileCount, formatCount(fileCount))}, ${folders(dirs, formatCount(dirs))}`,
  mountNote: 'drug pogon – ni pregledan',
  unreadableNote: 'ni bilo mogoče prebrati',
  basketTitle: 'Označeno za odstranitev',
  basketEmpty:
    'S preslednico ali tipko Insert označite elemente – v katerih koli mapah – in zbrali se bodo tukaj.',
  basketSum: (n, size) => `${entryCount(n, formatCount(n))} · ${size}`,
  remove: 'Odstrani…',
  basketRemoving: (n) =>
    counted({
      one: 'element se odstranjuje',
      two: 'elementa se odstranjujeta',
      few: 'elementi se odstranjujejo',
      other: 'elementov se odstranjuje',
    })(n, formatCount(n)),
  removeTitle: 'Premakne označene elemente v koš (F8; Shift+F8 jih trajno izbriše)',
  clear: 'Odznači vse',
  unmark: (name) => `Odznači ${name}`,
  inMarkedFolder: 'v označeni mapi',
  volumeUsed: 'pregledano',
  volumeUncounted: 'ni šteto',
  volumeFree: 'prosto',
  volumeTitle: (scanned, uncounted, free, total) =>
    `${scanned} pregledano · ${uncounted} ni šteto (ni dostopa, posnetki stanja, sistem) · ${free} prosto od ${total}`,
  noFolder: 'Označite mape ali postavite kazalec na mapo.',
  filesIgnored: 'Označene datoteke so izpuščene – pregledajo se samo mape.',
  notInArchive: 'Zasedenost diska deluje v pravih mapah, ne v arhivu.',
  notInResult: 'V zavihku z rezultati ni mogoče – najprej odprite mapo.',
  notHere: 'V pogledu zasedenosti diska ni mogoče.',
  network: 'Omrežni pogon – pregled lahko traja nekaj časa.',
  tooManyTabs: 'Preveč zavihkov – najprej enega zaprite.',
  mountNotScanned: 'To je drug pogon – ni bil pregledan. Preglejte ga posebej.',
  unreadableFolder: 'Te mape ni bilo mogoče prebrati.',
  scanAge: (minutes) =>
    minutes < 1
      ? 'Pregled je star manj kot minuto.'
      : `Pregled je star ${formatCount(minutes)} ${form(minutes, { one: 'minuto', two: 'minuti', few: 'minute', other: 'minut' })} – mape so se od takrat morda spremenile.`,
  cancelled: 'Pregled je bil ustavljen, preden se je začel.',
};
