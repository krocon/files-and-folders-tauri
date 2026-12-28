import { formatCount } from '../../shared/format';
import type { USAGE_EN } from '../../features/diskusage/disk-usage-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entryWord, fileWord, folderWord, form } from './words';

/** Texts of the disk-usage view (design 033). */
export const diskUsage: PartialTranslation<typeof USAGE_EN> = {
  header: 'Využitie disku',
  tabLabel: (name: string) => `Využitie disku: ${name}`,
  chartTabLabel: (name: string) => `Graf: ${name}`,
  showChart: 'Graf',
  showChartTitle: 'Zobrazí prstence alebo dlaždice a košík na vlastnej karte',
  chartGone: 'Táto analýza už nie je v pamäti – spustite Využitie disku znova.',
  noChartTab: 'Na druhej strane nie je miesto na kartu s grafom – zavrite tam niektorú kartu.',
  selection: 'Výber',
  headerTitle: 'Využitie disku – Enter otvorí priečinok, Backspace prejde vyššie, F8 odstráni',
  objects: (n: number) =>
    `${formatCount(n)} ${form(n, { one: 'objekt', few: 'objekty', other: 'objektov' })}`,
  scanning: (entries: number, size: string) =>
    `analyzuje sa… ${formatCount(entries)} ${entryWord(entries)}, ${size}`,
  scanned: (entries: number, seconds: string) =>
    `${formatCount(entries)} ${entryWord(entries)} za ${seconds} s`,
  asOf: (time: string) => `stav k ${time}`,
  incomplete: 'neúplné (zastavené)',
  unreadable: (n: number) =>
    `${formatCount(n)} ${form(n, { one: 'nečitateľná', few: 'nečitateľné', other: 'nečitateľných' })}`,
  simplified: 'zjednodušené (veľmi veľa položiek)',
  stop: 'Zastaviť',
  rescan: 'Analyzovať znova',
  rescanTitle: 'Znova analyzuje zobrazený priečinok (Ctrl/⌘+R)',
  everything: 'Všetko',
  largest: 'Najväčšie súbory',
  smallFiles: (n: number) =>
    `${formatCount(n)} ${form(n, { one: 'menší súbor', few: 'menšie súbory', other: 'menších súborov' })}`,
  rest: (n: number) =>
    `${formatCount(n)} ${form(n, { one: 'menšia položka', few: 'menšie položky', other: 'menších položiek' })}`,
  shareColumn: 'Podiel',
  itemsColumn: 'Objekty',
  // chart
  chartLabel: 'Graf',
  sunburst: 'Prstence',
  treemap: 'Dlaždice',
  chartAria: (name: string, parts: string) => `Využitie disku – ${name}: ${parts}`,
  up: 'O úroveň vyššie',
  tipSize: (allocated: string, logical: string) => `${allocated} na disku · veľkosť ${logical}`,
  tipShare: (pct: string) => `${pct} zobrazeného priečinka`,
  tipObjects: (files: number, dirs: number) =>
    `${formatCount(files)} ${fileWord(files)}, ${formatCount(dirs)} ${folderWord(dirs)}`,
  mountNote: 'iný disk – neanalyzovaný',
  unreadableNote: 'nepodarilo sa prečítať',
  // basket
  basketTitle: 'Označené na odstránenie',
  basketEmpty:
    'Označte položky medzerníkom alebo klávesom Insert – vo všetkých priečinkoch – a zhromaždia sa tu.',
  basketSum: (n: number, size: string) => `${formatCount(n)} ${entryWord(n)} · ${size}`,
  remove: 'Odstrániť…',
  basketRemoving: (n: number) =>
    `${form(n, { one: 'odstraňuje sa', few: 'odstraňujú sa', other: 'odstraňuje sa' })} ${formatCount(n)}`,
  removeTitle: 'Presunie označené položky do koša (F8; Shift+F8 ich odstráni natrvalo)',
  clear: 'Zrušiť všetky označenia',
  unmark: (name: string) => `Zrušiť označenie: ${name}`,
  inMarkedFolder: 'v označenom priečinku',
  // volume
  volumeUsed: 'analyzované',
  volumeUncounted: 'nezapočítané',
  volumeFree: 'voľné',
  volumeTitle: (scanned: string, uncounted: string, free: string, total: string) =>
    `${scanned} analyzované · ${uncounted} nezapočítané (bez prístupu, snímky, systém) · ${free} voľné z ${total}`,
  // messages
  noFolder: 'Označte priečinky alebo umiestnite kurzor na priečinok.',
  filesIgnored: 'Označené súbory sa vynechajú – analyzujú sa iba priečinky.',
  notInArchive: 'Využitie disku funguje so skutočnými priečinkami, nie vnútri archívu.',
  notInResult: 'Nie je dostupné na karte výsledkov – najprv otvorte priečinok.',
  notHere: 'V zobrazení využitia disku to nie je možné.',
  network: 'Sieťový disk – analýza môže chvíľu trvať.',
  tooManyTabs: 'Príliš veľa kariet – najprv niektorú zavrite.',
  mountNotScanned: 'Toto je iný disk – neanalyzoval sa. Analyzujte ho samostatne.',
  unreadableFolder: 'Tento priečinok sa nepodarilo prečítať.',
  scanAge: (minutes: number) =>
    minutes < 1
      ? 'Analýza je stará menej ako minútu.'
      : `Analýza je stará ${formatCount(minutes)} ${form(minutes, { one: 'minútu', few: 'minúty', other: 'minút' })} – priečinky sa odvtedy mohli zmeniť.`,
  cancelled: 'Analýza bola zastavená skôr, než sa začala.',
};
