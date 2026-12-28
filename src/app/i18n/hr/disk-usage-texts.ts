import { formatCount } from '../../shared/format';
import type { USAGE_EN } from '../../features/diskusage/disk-usage-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries as entryCount, files as fileCount, folders, form } from './words';

/** Texts of the disk-usage view (design 033). */
export const diskUsage: PartialTranslation<typeof USAGE_EN> = {
  header: 'Zauzeće diska',
  tabLabel: (name) => `Zauzeće diska: ${name}`,
  chartTabLabel: (name) => `Grafikon: ${name}`,
  showChart: 'Grafikon',
  showChartTitle: 'Prikazuje prstenove ili pločice i košaricu u zasebnoj kartici',
  chartGone: 'Ovo skeniranje više nije u memoriji – ponovno pokrenite Zauzeće diska.',
  noChartTab: 'Na drugoj strani nema mjesta za karticu grafikona – zatvorite ondje jednu karticu.',
  selection: 'Odabir',
  headerTitle: 'Zauzeće diska – Enter otvara mapu, Backspace vodi razinu više, F8 uklanja',
  objects: (n) =>
    `${formatCount(n)} ${form(n, { one: 'objekt', few: 'objekta', other: 'objekata' })}`,
  scanning: (entries, size) => `skeniranje… ${entryCount(entries, formatCount(entries))}, ${size}`,
  scanned: (entries, seconds) => `${entryCount(entries, formatCount(entries))} za ${seconds} s`,
  asOf: (time) => `stanje u ${time}`,
  incomplete: 'nepotpuno (zaustavljeno)',
  unreadable: (n) => `nečitljivo: ${formatCount(n)}`,
  simplified: 'pojednostavljeno (vrlo mnogo stavki)',
  stop: 'Zaustavi',
  rescan: 'Skeniraj ponovno',
  rescanTitle: 'Ponovno skenira prikazanu mapu (Ctrl/⌘+R)',
  everything: 'Sve',
  largest: 'Najveće datoteke',
  smallFiles: (n) =>
    `${formatCount(n)} ${form(n, { one: 'manja datoteka', few: 'manje datoteke', other: 'manjih datoteka' })}`,
  rest: (n) =>
    `${formatCount(n)} ${form(n, { one: 'manja stavka', few: 'manje stavke', other: 'manjih stavki' })}`,
  shareColumn: 'Udio',
  itemsColumn: 'Objekti',
  // chart
  chartLabel: 'Grafikon',
  sunburst: 'Prstenovi',
  treemap: 'Pločice',
  chartAria: (name, parts) => `Zauzeće diska za ${name}: ${parts}`,
  up: 'Razinu više',
  tipSize: (allocated, logical) => `na disku ${allocated} · veličina ${logical}`,
  tipShare: (pct) => `${pct} prikazane mape`,
  tipObjects: (files, dirs) =>
    `${fileCount(files, formatCount(files))}, ${folders(dirs, formatCount(dirs))}`,
  mountNote: 'drugi pogon – nije skenirano',
  unreadableNote: 'nije se moglo pročitati',
  // basket
  basketTitle: 'Označeno za uklanjanje',
  basketEmpty:
    'Označite stavke razmaknicom ili tipkom Insert – u svim mapama – da biste ih ovdje prikupili.',
  basketSum: (n, size) => `${entryCount(n, formatCount(n))} · ${size}`,
  remove: 'Ukloni…',
  basketRemoving: (n) => `uklanja se: ${formatCount(n)}`,
  removeTitle: 'Premješta označene stavke u smeće (F8; Shift+F8 briše trajno)',
  clear: 'Odznači sve',
  unmark: (name) => `Odznači ${name}`,
  inMarkedFolder: 'u označenoj mapi',
  // volume
  volumeUsed: 'skenirano',
  volumeUncounted: 'nije ubrojeno',
  volumeFree: 'slobodno',
  volumeTitle: (scanned, uncounted, free, total) =>
    `skenirano ${scanned} · nije ubrojeno ${uncounted} (nema pristupa, snimke stanja, sustav) · slobodno ${free} od ${total}`,
  // messages
  noFolder: 'Označite mape ili postavite kursor na mapu.',
  filesIgnored: 'Označene su datoteke izostavljene – skeniraju se samo mape.',
  notInArchive: 'Zauzeće diska radi sa stvarnim mapama, ne unutar arhive.',
  notInResult: 'Nije moguće u kartici rezultata – najprije otvorite mapu.',
  notHere: 'Nije moguće u prikazu zauzeća diska.',
  network: 'Mrežni pogon – skeniranje može potrajati.',
  tooManyTabs: 'Previše kartica – najprije zatvorite jednu.',
  mountNotScanned: 'Ovo je drugi pogon – nije skeniran. Skenirajte ga zasebno.',
  unreadableFolder: 'Ova se mapa nije mogla pročitati.',
  scanAge: (minutes) =>
    minutes < 1
      ? 'Skeniranje je staro manje od minute.'
      : `Skeniranje je staro ${formatCount(minutes)} ${form(minutes, { one: 'minutu', few: 'minute', other: 'minuta' })} – mape su se otad mogle promijeniti.`,
  cancelled: 'Skeniranje je zaustavljeno prije početka.',
};
