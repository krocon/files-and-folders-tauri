import { formatCount } from '../../shared/format';
import type { USAGE_EN } from '../../features/diskusage/disk-usage-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const diskUsage: PartialTranslation<typeof USAGE_EN> = {
  header: 'Utilizzo disco',
  tabLabel: (name: string) => `Utilizzo disco: ${name}`,
  chartTabLabel: (name: string) => `Grafico: ${name}`,
  showChart: 'Grafico',
  showChartTitle: 'Mostra gli anelli o i riquadri e la raccolta in una scheda separata',
  chartGone: 'Questa scansione non è più in memoria – avvia di nuovo «Utilizzo disco».',
  noChartTab: 'Nell’altro pannello non c’è posto per la scheda del grafico – chiudi una scheda lì.',
  selection: 'Selezione',
  headerTitle: 'Utilizzo disco – Invio apre una cartella, Backspace sale di un livello, F8 rimuove',
  objects: (n: number) => (n === 1 ? '1 oggetto' : `${formatCount(n)} oggetti`),
  scanning: (entries: number, size: string) =>
    `scansione… ${formatCount(entries)} elementi, ${size}`,
  scanned: (entries: number, seconds: string) => `${formatCount(entries)} elementi in ${seconds} s`,
  asOf: (time: string) => `aggiornato alle ${time}`,
  incomplete: 'incompleto (interrotto)',
  unreadable: (n: number) => (n === 1 ? '1 non leggibile' : `${formatCount(n)} non leggibili`),
  simplified: 'semplificato (moltissimi elementi)',
  stop: 'Interrompi',
  rescan: 'Ripeti scansione',
  rescanTitle: 'Ripete la scansione della cartella mostrata (Ctrl/⌘+R)',
  everything: 'Tutto',
  largest: 'File più grandi',
  smallFiles: (n: number) =>
    n === 1 ? '1 file più piccolo' : `${formatCount(n)} file più piccoli`,
  rest: (n: number) =>
    n === 1 ? '1 elemento più piccolo' : `${formatCount(n)} elementi più piccoli`,
  shareColumn: 'Quota',
  itemsColumn: 'Oggetti',
  // chart
  chartLabel: 'Grafico',
  sunburst: 'Anelli',
  treemap: 'Riquadri',
  chartAria: (name: string, parts: string) => `Utilizzo disco di ${name}: ${parts}`,
  up: 'Su di un livello',
  tipSize: (allocated: string, logical: string) => `${allocated} su disco · dimensione ${logical}`,
  tipShare: (pct: string) => `${pct} della cartella mostrata`,
  tipObjects: (files: number, dirs: number) =>
    `${files === 1 ? '1 file' : `${formatCount(files)} file`}, ${dirs === 1 ? '1 cartella' : `${formatCount(dirs)} cartelle`}`,
  mountNote: 'altra unità – non analizzata',
  unreadableNote: 'non è stato possibile leggerla',
  // basket
  basketTitle: 'Selezionati per la rimozione',
  basketEmpty: 'Seleziona elementi con Spazio o Ins – in tutte le cartelle – per raccoglierli qui.',
  basketSum: (n: number, size: string) =>
    `${n === 1 ? '1 elemento' : `${formatCount(n)} elementi`} · ${size}`,
  remove: 'Rimuovi…',
  basketRemoving: (n: number) =>
    n === 1 ? '1 in corso di rimozione' : `${formatCount(n)} in corso di rimozione`,
  removeTitle: 'Sposta gli elementi selezionati nel Cestino (F8; Shift+F8 elimina definitivamente)',
  clear: 'Deseleziona tutto',
  unmark: (name: string) => `Deseleziona ${name}`,
  inMarkedFolder: 'in una cartella selezionata',
  // volume
  volumeUsed: 'analizzati',
  volumeUncounted: 'non conteggiati',
  volumeFree: 'liberi',
  volumeTitle: (scanned: string, uncounted: string, free: string, total: string) =>
    `${scanned} analizzati · ${uncounted} non conteggiati (nessun accesso, istantanee, sistema) · ${free} liberi su ${total}`,
  // messages
  noFolder: 'Seleziona delle cartelle o posiziona il cursore su una cartella.',
  filesIgnored: 'I file selezionati vengono tralasciati – si analizzano solo le cartelle.',
  notInArchive: 'L’utilizzo disco funziona su cartelle reali, non all’interno di un archivio.',
  notInResult: 'Non in una scheda di risultati – apri prima una cartella.',
  notHere: 'Non disponibile nella vista dell’utilizzo disco.',
  network: 'Unità di rete – la scansione può richiedere tempo.',
  tooManyTabs: 'Troppe schede – chiudine prima una.',
  mountNotScanned: 'Questa è un’altra unità – non è stata analizzata. Avvia una scansione a parte.',
  unreadableFolder: 'Non è stato possibile leggere questa cartella.',
  scanAge: (minutes: number) =>
    minutes < 1
      ? 'La scansione risale a meno di un minuto fa.'
      : `La scansione risale a ${formatCount(minutes)} ${minutes === 1 ? 'minuto' : 'minuti'} fa – nel frattempo le cartelle potrebbero essere cambiate.`,
  cancelled: 'La scansione è stata interrotta prima di iniziare.',
};
