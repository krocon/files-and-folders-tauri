import { formatCount } from '../../shared/format';
import type { USAGE_EN } from '../../features/diskusage/disk-usage-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

const entries = (n: number) => (n === 1 ? '1 element' : `${formatCount(n)} elements`);

export const diskUsage: PartialTranslation<typeof USAGE_EN> = {
  header: 'Ús del disc',
  tabLabel: (name: string) => `Ús del disc: ${name}`,
  chartTabLabel: (name: string) => `Gràfic: ${name}`,
  showChart: 'Gràfic',
  showChartTitle: 'Mostra els anells o el mosaic i la cistella en una pestanya pròpia',
  chartGone: 'Aquesta anàlisi ja no és a la memòria: torneu a iniciar Ús del disc.',
  noChartTab:
    'No hi ha lloc per a la pestanya del gràfic a l’altre costat: tanqueu-hi una pestanya.',
  selection: 'Selecció',
  headerTitle: 'Ús del disc – Enter obre una carpeta, Retrocés puja, F8 suprimeix',
  objects: (n: number) => (n === 1 ? '1 objecte' : `${formatCount(n)} objectes`),
  scanning: (n: number, size: string) => `s’està analitzant… ${entries(n)}, ${size}`,
  scanned: (n: number, seconds: string) => `${entries(n)} en ${seconds} s`,
  asOf: (time: string) => `dades de: ${time}`,
  incomplete: 'incomplet (aturat)',
  unreadable: (n: number) => (n === 1 ? '1 no llegible' : `${formatCount(n)} no llegibles`),
  simplified: 'simplificat (hi ha moltíssims elements)',
  stop: 'Atura',
  rescan: 'Torna a analitzar',
  rescanTitle: 'Torna a analitzar la carpeta que es mostra (Ctrl/⌘+R)',
  everything: 'Tot',
  largest: 'Fitxers més grans',
  smallFiles: (n: number) =>
    n === 1 ? '1 fitxer més petit' : `${formatCount(n)} fitxers més petits`,
  rest: (n: number) => (n === 1 ? '1 element més petit' : `${formatCount(n)} elements més petits`),
  shareColumn: 'Proporció',
  itemsColumn: 'Objectes',
  chartLabel: 'Gràfic',
  sunburst: 'Anells',
  treemap: 'Mosaic',
  chartAria: (name: string, parts: string) => `Ús del disc de ${name}: ${parts}`,
  up: 'Puja un nivell',
  tipSize: (allocated: string, logical: string) => `${allocated} al disc · ${logical} de mida`,
  tipShare: (pct: string) => `${pct} de la carpeta que es mostra`,
  tipObjects: (files: number, dirs: number) =>
    `${files === 1 ? '1 fitxer' : `${formatCount(files)} fitxers`}, ${dirs === 1 ? '1 carpeta' : `${formatCount(dirs)} carpetes`}`,
  mountNote: 'una altra unitat – no s’ha analitzat',
  unreadableNote: 'no s’ha pogut llegir',
  basketTitle: 'Marcats per suprimir',
  basketEmpty:
    'Marqueu elements amb Espai o Insert, a través de totes les carpetes, per a recollir-los aquí.',
  basketSum: (n: number, size: string) => `${entries(n)} · ${size}`,
  remove: 'Suprimeix…',
  basketRemoving: (n: number) =>
    n === 1 ? '1 s’està suprimint' : `${formatCount(n)} s’estan suprimint`,
  removeTitle: 'Mou els elements marcats a la paperera (F8; Shift+F8 suprimeix permanentment)',
  clear: 'Desmarca-ho tot',
  unmark: (name: string) => `Desmarca ${name}`,
  inMarkedFolder: 'dins d’una carpeta marcada',
  volumeUsed: 'analitzat',
  volumeUncounted: 'no comptat',
  volumeFree: 'lliure',
  volumeTitle: (scanned: string, uncounted: string, free: string, total: string) =>
    `${scanned} analitzats · ${uncounted} no comptats (sense accés, instantànies, sistema) · ${free} lliures de ${total}`,
  noFolder: 'Marqueu carpetes o situeu el cursor en una carpeta.',
  filesIgnored: 'Els fitxers marcats s’ometen: només s’analitzen carpetes.',
  notInArchive: 'L’ús del disc funciona amb carpetes reals, no dins d’un arxiu.',
  notInResult: 'No és possible en una pestanya de resultats: obriu primer una carpeta.',
  notHere: 'No és possible a la vista d’ús del disc.',
  network: 'Unitat de xarxa: l’anàlisi pot trigar una estona.',
  tooManyTabs: 'Hi ha massa pestanyes: tanqueu-ne una primer.',
  mountNotScanned: 'Això és una altra unitat i no s’ha analitzat. Analitzeu-la per separat.',
  unreadableFolder: 'Aquesta carpeta no s’ha pogut llegir.',
  scanAge: (minutes: number) =>
    minutes < 1
      ? 'L’anàlisi té menys d’un minut.'
      : `L’anàlisi té ${formatCount(minutes)} ${minutes === 1 ? 'minut' : 'minuts'}: les carpetes poden haver canviat des de llavors.`,
  cancelled: 'L’anàlisi s’ha aturat abans de començar.',
};
