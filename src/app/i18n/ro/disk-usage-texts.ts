import { formatCount } from '../../shared/format';
import type { USAGE_EN } from '../../features/diskusage/disk-usage-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted, entries as countEntries, files as countFiles, folders } from './words';

export const diskUsage: PartialTranslation<typeof USAGE_EN> = {
  header: 'Utilizarea discului',
  tabLabel: (name: string) => `Utilizarea discului: ${name}`,
  chartTabLabel: (name: string) => `Diagramă: ${name}`,
  showChart: 'Diagramă',
  showChartTitle: 'Afișează inelele sau dalele și coșul de colectare într-o filă proprie',
  chartGone: 'Această scanare nu mai este în memorie – porniți din nou Utilizarea discului.',
  noChartTab: 'Nu mai este loc pentru fila diagramei în celălalt panou – închideți acolo o filă.',
  selection: 'Selecție',
  headerTitle: 'Utilizarea discului – Enter deschide un dosar, Backspace urcă un nivel, F8 elimină',
  objects: (n: number) => counted('obiect', 'obiecte')(n, formatCount(n)),
  scanning: (entries: number, size: string) =>
    `se scanează… ${countEntries(entries, formatCount(entries))}, ${size}`,
  scanned: (entries: number, seconds: string) =>
    `${countEntries(entries, formatCount(entries))} în ${seconds} s`,
  asOf: (time: string) => `la ${time}`,
  incomplete: 'incomplet (oprit)',
  unreadable: (n: number) => counted('element necitibil', 'elemente necitibile')(n, formatCount(n)),
  simplified: 'simplificat (foarte multe elemente)',
  stop: 'Oprește',
  rescan: 'Scanează din nou',
  rescanTitle: 'Scanează din nou dosarul afișat (Ctrl/⌘+R)',
  everything: 'Totul',
  largest: 'Cele mai mari fișiere',
  smallFiles: (n: number) => counted('fișier mai mic', 'fișiere mai mici')(n, formatCount(n)),
  rest: (n: number) => counted('element mai mic', 'elemente mai mici')(n, formatCount(n)),
  shareColumn: 'Pondere',
  itemsColumn: 'Obiecte',
  chartLabel: 'Diagramă',
  sunburst: 'Inele',
  treemap: 'Dale',
  chartAria: (name: string, parts: string) => `Utilizarea discului pentru ${name}: ${parts}`,
  up: 'Un nivel mai sus',
  tipSize: (allocated: string, logical: string) => `${allocated} pe disc · ${logical} dimensiune`,
  tipShare: (pct: string) => `${pct} din dosarul afișat`,
  tipObjects: (files: number, dirs: number) =>
    `${countFiles(files, formatCount(files))}, ${folders(dirs, formatCount(dirs))}`,
  mountNote: 'altă unitate – nescanată',
  unreadableNote: 'nu a putut fi citit',
  basketTitle: 'Selectate pentru eliminare',
  basketEmpty:
    'Selectați elemente cu Spațiu sau Insert – din orice dosar – pentru a le aduna aici.',
  basketSum: (n: number, size: string) => `${countEntries(n, formatCount(n))} · ${size}`,
  remove: 'Elimină…',
  basketRemoving: (n: number) => `${formatCount(n)} în curs de eliminare`,
  removeTitle: 'Mută elementele selectate în coșul de gunoi (F8; Shift+F8 le șterge definitiv)',
  clear: 'Deselectează tot',
  unmark: (name: string) => `Deselectează ${name}`,
  inMarkedFolder: 'într-un dosar selectat',
  volumeUsed: 'scanat',
  volumeUncounted: 'necontorizat',
  volumeFree: 'liber',
  volumeTitle: (scanned: string, uncounted: string, free: string, total: string) =>
    `${scanned} scanat · ${uncounted} necontorizat (fără acces, instantanee, sistem) · ${free} liber din ${total}`,
  noFolder: 'Selectați dosare sau puneți cursorul pe un dosar.',
  filesIgnored: 'Fișierele selectate sunt lăsate deoparte – se scanează doar dosare.',
  notInArchive: 'Utilizarea discului funcționează cu dosare reale, nu în interiorul unei arhive.',
  notInResult: 'Nu într-o filă de rezultate – deschideți mai întâi un dosar.',
  notHere: 'Nu în vizualizarea utilizării discului.',
  network: 'Unitate de rețea – scanarea poate dura.',
  tooManyTabs: 'Prea multe file – închideți mai întâi una.',
  mountNotScanned: 'Aceasta este altă unitate – nu a fost scanată. Scanați-o separat.',
  unreadableFolder: 'Acest dosar nu a putut fi citit.',
  scanAge: (minutes: number) =>
    minutes < 1
      ? 'Scanarea are mai puțin de un minut.'
      : `Scanarea are ${counted('minut', 'minute')(minutes, formatCount(minutes))} – între timp, dosarele se pot fi schimbat.`,
  cancelled: 'Scanarea a fost oprită înainte de a începe.',
};
