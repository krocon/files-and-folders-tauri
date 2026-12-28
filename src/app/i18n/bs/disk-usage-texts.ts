import { formatCount } from '../../shared/format';
import type { USAGE_EN } from '../../features/diskusage/disk-usage-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { dirs, entries, files, form } from './words';

export const diskUsage: PartialTranslation<typeof USAGE_EN> = {
  header: 'Zauzeće diska',
  tabLabel: (name: string) => `Zauzeće diska: ${name}`,
  chartTabLabel: (name: string) => `Grafikon: ${name}`,
  showChart: 'Grafikon',
  showChartTitle: 'Prikazuje prstenove ili pločice i korpu za uklanjanje u zasebnoj kartici',
  chartGone: 'Ovo skeniranje više nije u memoriji – ponovo pokrenite Zauzeće diska.',
  noChartTab:
    'Na drugoj strani nema mjesta za karticu s grafikonom – zatvorite tamo jednu karticu.',
  selection: 'Izbor',
  headerTitle: 'Zauzeće diska – Enter otvara fasciklu, Backspace ide nivo gore, F8 uklanja',
  objects: (n: number) =>
    `${formatCount(n)} ${form(n, { one: 'objekt', few: 'objekta', other: 'objekata' })}`,
  scanning: (n: number, size: string) => `skeniranje… ${entries(n, formatCount(n))}, ${size}`,
  scanned: (n: number, seconds: string) => `${entries(n, formatCount(n))} za ${seconds} s`,
  asOf: (time: string) => `stanje u ${time}`,
  incomplete: 'nepotpuno (zaustavljeno)',
  unreadable: (n: number) => `nečitljivo: ${formatCount(n)}`,
  simplified: 'pojednostavljeno (vrlo mnogo stavki)',
  stop: 'Zaustavi',
  rescan: 'Skeniraj ponovo',
  rescanTitle: 'Ponovo skenira prikazanu fasciklu (Ctrl/⌘+R)',
  everything: 'Sve',
  largest: 'Najveće datoteke',
  smallFiles: (n: number) =>
    `${formatCount(n)} ${form(n, {
      one: 'manja datoteka',
      few: 'manje datoteke',
      other: 'manjih datoteka',
    })}`,
  rest: (n: number) =>
    `${formatCount(n)} ${form(n, {
      one: 'manja stavka',
      few: 'manje stavke',
      other: 'manjih stavki',
    })}`,
  shareColumn: 'Udio',
  itemsColumn: 'Objekti',
  // chart
  chartLabel: 'Grafikon',
  sunburst: 'Prstenovi',
  treemap: 'Pločice',
  chartAria: (name: string, parts: string) => `Zauzeće diska za ${name}: ${parts}`,
  up: 'Jedan nivo gore',
  tipSize: (allocated: string, logical: string) => `${allocated} na disku · veličina ${logical}`,
  tipShare: (pct: string) => `${pct} prikazane fascikle`,
  tipObjects: (f: number, d: number) => `${files(f, formatCount(f))}, ${dirs(d, formatCount(d))}`,
  mountNote: 'drugi disk – nije skeniran',
  unreadableNote: 'nije moguće pročitati',
  // basket
  basketTitle: 'Označeno za uklanjanje',
  basketEmpty:
    'Označite stavke tipkom Space ili Insert – u svim fasciklama – da biste ih ovdje prikupili.',
  basketSum: (n: number, size: string) => `${entries(n, formatCount(n))} · ${size}`,
  remove: 'Ukloni…',
  basketRemoving: (n: number) => `uklanja se: ${formatCount(n)}`,
  removeTitle: 'Premješta označene stavke u smeće (F8; Shift+F8 briše trajno)',
  clear: 'Skini sve oznake',
  unmark: (name: string) => `Skini oznaku: ${name}`,
  inMarkedFolder: 'u označenoj fascikli',
  // volume
  volumeUsed: 'skenirano',
  volumeUncounted: 'nije uračunato',
  volumeFree: 'slobodno',
  volumeTitle: (scanned: string, uncounted: string, free: string, total: string) =>
    `${scanned} skenirano · ${uncounted} nije uračunato (bez pristupa, snimci stanja, sistem) · ${free} slobodno od ${total}`,
  // messages
  noFolder: 'Označite fascikle ili postavite kursor na fasciklu.',
  filesIgnored: 'Označene datoteke se izostavljaju – skeniraju se samo fascikle.',
  notInArchive: 'Zauzeće diska radi samo sa stvarnim fasciklama, ne unutar arhive.',
  notInResult: 'Nije moguće u kartici s rezultatima – prvo otvorite fasciklu.',
  notHere: 'Nije moguće u prikazu zauzeća diska.',
  network: 'Mrežni disk – skeniranje može potrajati.',
  tooManyTabs: 'Previše kartica – prvo zatvorite jednu.',
  mountNotScanned: 'Ovo je drugi disk – nije skeniran. Skenirajte ga zasebno.',
  unreadableFolder: 'Ovu fasciklu nije moguće pročitati.',
  scanAge: (minutes: number) =>
    minutes < 1
      ? 'Skeniranje je staro manje od jedne minute.'
      : `Skeniranje je staro ${formatCount(minutes)} ${form(minutes, {
          one: 'minutu',
          few: 'minute',
          other: 'minuta',
        })} – fascikle su se otad mogle promijeniti.`,
  cancelled: 'Skeniranje je zaustavljeno prije početka.',
};
