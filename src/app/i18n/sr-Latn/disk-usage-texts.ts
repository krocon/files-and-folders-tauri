// Made from ../sr/disk-usage-texts.ts by `pnpm i18n:sr-latn` – change the Cyrillic text instead.
import { formatCount } from '../../shared/format';
import type { USAGE_EN } from '../../features/diskusage/disk-usage-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { dirs, entries, files, form } from './words';

export const diskUsage: PartialTranslation<typeof USAGE_EN> = {
  header: 'Zauzeće diska',
  tabLabel: (name: string) => `Zauzeće diska: ${name}`,
  chartTabLabel: (name: string) => `Grafikon: ${name}`,
  showChart: 'Grafikon',
  showChartTitle: 'Prikazuje prstenove ili pločice i spisak za uklanjanje u posebnoj kartici',
  chartGone: 'Ovo skeniranje više nije u memoriji – ponovo pokrenite „Zauzeće diska“.',
  noChartTab: 'Na drugoj strani nema mesta za karticu sa grafikonom – zatvorite tamo neku karticu.',
  selection: 'Izbor',
  headerTitle: 'Zauzeće diska – Enter otvara fasciklu, Backspace ide nagore, F8 uklanja',
  objects: (n: number) =>
    `${formatCount(n)} ${form(n, { one: 'objekat', few: 'objekta', other: 'objekata' })}`,
  scanning: (n: number, size: string) => `skeniranje… ${entries(n, formatCount(n))}, ${size}`,
  scanned: (n: number, seconds: string) => `${entries(n, formatCount(n))} za ${seconds} s`,
  asOf: (time: string) => `stanje u ${time}`,
  incomplete: 'nepotpuno (zaustavljeno)',
  unreadable: (n: number) =>
    `${formatCount(n)} ${form(n, { one: 'nečitljiva', few: 'nečitljive', other: 'nečitljivih' })}`,
  simplified: 'pojednostavljeno (veoma mnogo stavki)',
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
    `${formatCount(n)} ${form(n, { one: 'manja stavka', few: 'manje stavke', other: 'manjih stavki' })}`,
  shareColumn: 'Udeo',
  itemsColumn: 'Objekti',
  chartLabel: 'Grafikon',
  sunburst: 'Prstenovi',
  treemap: 'Pločice',
  chartAria: (name: string, parts: string) => `Zauzeće diska za ${name}: ${parts}`,
  up: 'Jedan nivo nagore',
  tipSize: (allocated: string, logical: string) => `${allocated} na disku · veličina ${logical}`,
  tipShare: (pct: string) => `${pct} prikazane fascikle`,
  tipObjects: (f: number, d: number) => `${files(f, formatCount(f))}, ${dirs(d, formatCount(d))}`,
  mountNote: 'drugi disk – nije skeniran',
  unreadableNote: 'nije bilo moguće pročitati',
  basketTitle: 'Označeno za uklanjanje',
  basketEmpty:
    'Označite stavke razmaknicom ili tasterom Insert – u bilo kojoj fascikli – da biste ih ovde sakupili.',
  basketSum: (n: number, size: string) => `${entries(n, formatCount(n))} · ${size}`,
  remove: 'Ukloni…',
  basketRemoving: (n: number) => `uklanja se: ${formatCount(n)}`,
  removeTitle: 'Premešta označene stavke u korpu za otpatke (F8; Shift+F8 ih trajno briše)',
  clear: 'Poništi sve oznake',
  unmark: (name: string) => `Poništi oznaku: ${name}`,
  inMarkedFolder: 'u označenoj fascikli',
  volumeUsed: 'skenirano',
  volumeUncounted: 'nije uračunato',
  volumeFree: 'slobodno',
  volumeTitle: (scanned: string, uncounted: string, free: string, total: string) =>
    `${scanned} skenirano · ${uncounted} nije uračunato (bez pristupa, snimci stanja, sistem) · ${free} slobodno od ${total}`,
  noFolder: 'Označite fascikle ili postavite kursor na fasciklu.',
  filesIgnored: 'Označene datoteke su izostavljene – skeniraju se samo fascikle.',
  notInArchive: 'Zauzeće diska radi sa pravim fasciklama, a ne unutar arhive.',
  notInResult: 'Ne u kartici sa rezultatima – najpre otvorite fasciklu.',
  notHere: 'Ne u prikazu zauzeća diska.',
  network: 'Mrežni disk – skeniranje može da potraje.',
  tooManyTabs: 'Previše kartica – najpre zatvorite neku.',
  mountNotScanned: 'Ovo je drugi disk – nije skeniran. Skenirajte ga posebno.',
  unreadableFolder: 'Ovu fasciklu nije bilo moguće pročitati.',
  scanAge: (minutes: number) =>
    minutes < 1
      ? 'Skeniranje je staro manje od jednog minuta.'
      : `Skeniranje je staro ${formatCount(minutes)} ${form(minutes, {
          one: 'minut',
          few: 'minuta',
          other: 'minuta',
        })} – fascikle su se u međuvremenu možda promenile.`,
  cancelled: 'Skeniranje je zaustavljeno pre nego što je počelo.',
};
