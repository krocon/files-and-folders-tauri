import { formatCount } from '../../shared/format';
import type { USAGE_EN } from '../../features/diskusage/disk-usage-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries, files, folders, form } from './words';

export const diskUsage: PartialTranslation<typeof USAGE_EN> = {
  header: 'Disko naudojimas',
  tabLabel: (name: string) => `Disko naudojimas: ${name}`,
  chartTabLabel: (name: string) => `Diagrama: ${name}`,
  showChart: 'Diagrama',
  showChartTitle: 'Rodo žiedus arba plyteles ir krepšelį atskiroje kortelėje',
  chartGone: 'Šių skenavimo duomenų atmintyje nebėra – paleiskite „Disko naudojimas“ dar kartą.',
  noChartTab: 'Kitoje pusėje nėra vietos diagramos kortelei – uždarykite ten kortelę.',
  selection: 'Žymėjimas',
  headerTitle:
    'Disko naudojimas – Enter atidaro aplanką, Backspace eina lygiu aukštyn, F8 pašalina',
  objects: (n: number) =>
    `${formatCount(n)} ${form(n, { one: 'objektas', few: 'objektai', other: 'objektų' })}`,
  scanning: (n: number, size: string) => `skenuojama… ${entries(n, formatCount(n))}, ${size}`,
  scanned: (n: number, seconds: string) => `${entries(n, formatCount(n))} per ${seconds} s`,
  asOf: (time: string) => `${time} duomenys`,
  incomplete: 'nepilna (sustabdyta)',
  unreadable: (n: number) => `neperskaitoma: ${formatCount(n)}`,
  simplified: 'supaprastinta (labai daug elementų)',
  stop: 'Sustabdyti',
  rescan: 'Skenuoti dar kartą',
  rescanTitle: 'Dar kartą skenuoja rodomą aplanką (Ctrl/⌘+R)',
  everything: 'Viskas',
  largest: 'Didžiausi failai',
  smallFiles: (n: number) =>
    `${formatCount(n)} ${form(n, {
      one: 'mažesnis failas',
      few: 'mažesni failai',
      other: 'mažesnių failų',
    })}`,
  rest: (n: number) =>
    `${formatCount(n)} ${form(n, {
      one: 'mažesnis elementas',
      few: 'mažesni elementai',
      other: 'mažesnių elementų',
    })}`,
  shareColumn: 'Dalis',
  itemsColumn: 'Objektai',
  chartLabel: 'Diagrama',
  sunburst: 'Žiedai',
  treemap: 'Plytelės',
  chartAria: (name: string, parts: string) => `Disko naudojimas, ${name}: ${parts}`,
  up: 'Vienu lygiu aukštyn',
  tipSize: (allocated: string, logical: string) => `${allocated} užimta diske · ${logical} dydis`,
  tipShare: (pct: string) => `${pct} rodomo aplanko`,
  tipObjects: (f: number, dirs: number) =>
    `${files(f, formatCount(f))}, ${folders(dirs, formatCount(dirs))}`,
  mountNote: 'kitas diskas – neskenuota',
  unreadableNote: 'perskaityti nepavyko',
  basketTitle: 'Pažymėta pašalinti',
  basketEmpty:
    'Žymėkite elementus tarpo klavišu arba Insert – visuose aplankuose – ir jie bus surinkti čia.',
  basketSum: (n: number, size: string) => `${entries(n, formatCount(n))} · ${size}`,
  remove: 'Pašalinti…',
  basketRemoving: (n: number) => `šalinama: ${formatCount(n)}`,
  removeTitle: 'Perkelia pažymėtus elementus į šiukšlinę (F8; Shift+F8 ištrina visam laikui)',
  clear: 'Panaikinti visą žymėjimą',
  unmark: (name: string) => `Panaikinti žymėjimą: ${name}`,
  inMarkedFolder: 'pažymėtame aplanke',
  volumeUsed: 'skenuota',
  volumeUncounted: 'neįskaičiuota',
  volumeFree: 'laisva',
  volumeTitle: (scanned: string, uncounted: string, free: string, total: string) =>
    `${scanned} skenuota · ${uncounted} neįskaičiuota (nėra prieigos, momentinės kopijos, sistema) · laisva ${free} iš ${total}`,
  noFolder: 'Pažymėkite aplankų arba pastatykite žymeklį ant aplanko.',
  filesIgnored: 'Pažymėti failai praleidžiami – skenuojami tik aplankai.',
  notInArchive: 'Disko naudojimas veikia tikruose aplankuose, ne archyve.',
  notInResult: 'Rezultatų kortelėje neveikia – pirma atidarykite aplanką.',
  notHere: 'Disko naudojimo rodinyje neveikia.',
  network: 'Tinklo diskas – skenavimas gali užtrukti.',
  tooManyTabs: 'Per daug kortelių – pirma vieną uždarykite.',
  mountNotScanned: 'Tai kitas diskas – jis neskenuotas. Skenuokite jį atskirai.',
  unreadableFolder: 'Šio aplanko perskaityti nepavyko.',
  scanAge: (minutes: number) =>
    minutes < 1
      ? 'Skenuota mažiau nei prieš minutę.'
      : `Skenuota prieš ${formatCount(minutes)} ${form(minutes, { one: 'minutę', few: 'minutes', other: 'minučių' })} – nuo to laiko aplankai galėjo pasikeisti.`,
  cancelled: 'Skenavimas sustabdytas dar neprasidėjęs.',
};
