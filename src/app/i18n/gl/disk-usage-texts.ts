import { formatCount } from '../../shared/format';
import type { USAGE_EN } from '../../features/diskusage/disk-usage-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const diskUsage: PartialTranslation<typeof USAGE_EN> = {
  header: 'Uso do disco',
  tabLabel: (name: string) => `Uso do disco: ${name}`,
  chartTabLabel: (name: string) => `Gráfica: ${name}`,
  showChart: 'Gráfica',
  showChartTitle: 'Mostra os aneis ou o mosaico e a cesta nunha lapela propia',
  chartGone: 'Esta análise xa non está na memoria: inicie de novo o uso do disco.',
  noChartTab: 'Non hai sitio para a lapela da gráfica no outro lado: peche alí unha lapela.',
  selection: 'Selección',
  headerTitle: 'Uso do disco – Enter abre un cartafol, Retroceso sobe, F8 elimina',
  objects: (n: number) => (n === 1 ? '1 obxecto' : `${formatCount(n)} obxectos`),
  scanning: (entries: number, size: string) =>
    `analizando… ${formatCount(entries)} ${entries === 1 ? 'entrada' : 'entradas'}, ${size}`,
  scanned: (entries: number, seconds: string) =>
    `${formatCount(entries)} ${entries === 1 ? 'entrada' : 'entradas'} en ${seconds} s`,
  asOf: (time: string) => `datos das ${time}`,
  incomplete: 'incompleto (detido)',
  unreadable: (n: number) => (n === 1 ? '1 non se pode ler' : `${formatCount(n)} non se poden ler`),
  simplified: 'simplificado (moitísimas entradas)',
  stop: 'Deter',
  rescan: 'Analizar de novo',
  rescanTitle: 'Analiza de novo o cartafol mostrado (Ctrl/⌘+R)',
  everything: 'Todo',
  largest: 'Ficheiros máis grandes',
  smallFiles: (n: number) =>
    n === 1 ? '1 ficheiro máis pequeno' : `${formatCount(n)} ficheiros máis pequenos`,
  rest: (n: number) =>
    n === 1 ? '1 entrada máis pequena' : `${formatCount(n)} entradas máis pequenas`,
  shareColumn: 'Proporción',
  itemsColumn: 'Obxectos',
  chartLabel: 'Gráfica',
  sunburst: 'Aneis',
  treemap: 'Mosaico',
  chartAria: (name: string, parts: string) => `Uso do disco de ${name}: ${parts}`,
  up: 'Subir un nivel',
  tipSize: (allocated: string, logical: string) => `${allocated} no disco · ${logical} de tamaño`,
  tipShare: (pct: string) => `${pct} do cartafol mostrado`,
  tipObjects: (files: number, dirs: number) =>
    `${files === 1 ? '1 ficheiro' : `${formatCount(files)} ficheiros`}, ${dirs === 1 ? '1 cartafol' : `${formatCount(dirs)} cartafoles`}`,
  mountNote: 'outra unidade – non se analizou',
  unreadableNote: 'non se puido ler',
  basketTitle: 'Marcado para eliminar',
  basketEmpty:
    'Marque entradas con Espazo ou Insert, en todos os cartafoles que queira, para reunilas aquí.',
  basketSum: (n: number, size: string) =>
    `${n === 1 ? '1 entrada' : `${formatCount(n)} entradas`} · ${size}`,
  remove: 'Eliminar…',
  basketRemoving: (n: number) =>
    n === 1 ? 'estase a eliminar 1' : `estanse a eliminar ${formatCount(n)}`,
  removeTitle: 'Move as entradas marcadas á papeleira (F8; Shift+F8 elimina definitivamente)',
  clear: 'Desmarcar todo',
  unmark: (name: string) => `Desmarcar ${name}`,
  inMarkedFolder: 'nun cartafol marcado',
  volumeUsed: 'analizado',
  volumeUncounted: 'non contado',
  volumeFree: 'libre',
  volumeTitle: (scanned: string, uncounted: string, free: string, total: string) =>
    `${scanned} analizados · ${uncounted} non contados (sen acceso, instantáneas, sistema) · ${free} libres de ${total}`,
  noFolder: 'Marque cartafoles ou poña o cursor nun cartafol.',
  filesIgnored: 'Os ficheiros marcados non se teñen en conta: só se analizan cartafoles.',
  notInArchive: 'O uso do disco funciona con cartafoles reais, non dentro dun arquivo comprimido.',
  notInResult: 'Non é posible nunha lapela de resultados: abra primeiro un cartafol.',
  notHere: 'Non é posible na vista de uso do disco.',
  network: 'Unidade de rede: a análise pode tardar.',
  tooManyTabs: 'Hai lapelas de máis: peche unha primeiro.',
  mountNotScanned: 'Esta é outra unidade e non se analizou. Analícea por separado.',
  unreadableFolder: 'Non se puido ler este cartafol.',
  scanAge: (minutes: number) =>
    minutes < 1
      ? 'A análise ten menos dun minuto.'
      : `A análise ten ${formatCount(minutes)} ${minutes === 1 ? 'minuto' : 'minutos'}: os cartafoles poden ter cambiado desde entón.`,
  cancelled: 'A análise detívose antes de comezar.',
};
