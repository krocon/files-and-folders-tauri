import { localeFor, type PartialTranslation } from '../../core/i18n/i18n';
import { formatCount } from '../../shared/format';
import type { TEXTS_EN } from '../../features/workspace/texts';

export const workspace: PartialTranslation<typeof TEXTS_EN> = {
  sideName: (side: 'left' | 'right') => (side === 'left' ? 'Pannello sinistro' : 'Pannello destro'),
  pathLabel: (side: 'left' | 'right') =>
    side === 'left' ? 'Percorso, pannello sinistro' : 'Percorso, pannello destro',
  tabsLabel: (side: 'left' | 'right') =>
    side === 'left' ? 'Schede, pannello sinistro' : 'Schede, pannello destro',
  homeFolder: 'cartella home',
  homeTitle: 'Home',
  favoriteAdd: 'Aggiungi ai preferiti',
  favoriteRemove: 'Rimuovi dai preferiti',
  newTab: 'Duplica scheda',
  closeTab: 'Chiudi scheda',
  tabMenu: {
    reload: 'Ricarica',
    close: 'Chiudi scheda',
    moveToOther: (side: 'left' | 'right') =>
      side === 'left' ? 'Sposta scheda nel pannello destro' : 'Sposta scheda nel pannello sinistro',
    cloneToOther: (side: 'left' | 'right') =>
      side === 'left'
        ? 'Duplica scheda nel pannello destro'
        : 'Duplica scheda nel pannello sinistro',
    moveLeft: 'Sposta scheda a sinistra',
    moveRight: 'Sposta scheda a destra',
    history: 'Cronologia',
  },
  /** Dragging tabs (design 031 E2–E4). */
  tabDrag: {
    label: (copy: boolean, title: string, side: 'left' | 'right', position: number) =>
      `${copy ? 'Copia' : 'Sposta'} scheda ${title} → ${side === 'left' ? 'sinistra' : 'destra'}, posizione ${position}`,
    noTarget: (title: string) => `Scheda ${title} – nessuna destinazione qui`,
    lastTab: (isMac: boolean) =>
      `L’ultima scheda di un pannello resta – ${isMac ? '⌥' : 'Ctrl'}: copiala`,
    full: 'Quel pannello ha già il numero massimo di schede',
    hint: (isMac: boolean) => `${isMac ? '⌥' : 'Ctrl'}: copia · Esc: annulla`,
  },
  splitter: 'Divisore dei pannelli (doppio clic: 50 / 50)',
  dismiss: 'Nascondi',
  /** A folder that is not there (a favourite, a recent folder): ways out in the error banner. */
  missing: {
    volume: (name: string) => `L’unità «${name}» non è collegata.`,
    network:
      'La cartella non è stata trovata sull’unità di rete – potrebbe essere solo momentaneamente non disponibile.',
    removeFavorite: 'Rimuovi dai preferiti',
    goTo: (name: string) => `Vai a «${name}»`,
    retry: 'Riprova',
  },
  sessionLoadFailed: 'Non è stato possibile caricare la sessione salvata.',
  sessionSaveFailed: 'Non è stato possibile salvare la sessione:',
  /** Design 027: `folder-memory.json`. */
  folderMemoryBroken: (bad: string | null) =>
    bad
      ? `La memoria delle cartelle (folder-memory.json) non era valida ed è stata conservata come ${bad}; ora riparte vuota.`
      : 'La memoria delle cartelle (folder-memory.json) non era valida; riparte vuota e non viene salvata in questa sessione.',
  folderMemoryUnreadable:
    'Non è stato possibile leggere la memoria delle cartelle (folder-memory.json); non viene salvata in questa sessione.',
  folderMemorySaveFailed: 'Non è stato possibile salvare la memoria delle cartelle:',
  folderReplaced: (from: string, to: string) =>
    `La cartella non esiste più: ${from} – al suo posto viene mostrata ${to}.`,
  comingIn: (prompt: string) => `In arrivo con il prompt ${prompt}`,
  loading: 'Caricamento…',
  /** Design 029 E4/E5: a folder that is slow to open. */
  slowFolder: 'La cartella risponde lentamente…',
  cancelLoading: 'Annulla',
  cancelHint: 'Esc',
  openCancelled: 'L’apertura della cartella è stata annullata.',
  retry: 'Riprova',
  refreshing: 'aggiornamento…',
  /** Design 030 E3/E4: a listing from the cache, not checked yet. */
  cachedAt: (at: Date) =>
    `aggiornato alle ${at.toLocaleTimeString(localeFor('it'), { hour: '2-digit', minute: '2-digit' })} · verifica…`,
  cachedTitle: (at: Date) =>
    `Mostrato dalla memoria (${at.toLocaleString(localeFor('it'))}) – la cartella viene riletta. Fino ad allora eliminazione, spostamento e rinomina restano in attesa.`,
  cachedAnnounce: 'Mostrato dalla memoria, verifica della cartella in corso.',
  unchecked: 'la cartella è ancora in fase di verifica – riprova tra un momento',
  unreadable: (n: number) => (n === 1 ? '1 non leggibile' : `${n} non leggibili`),
  /** Folder watching (design 012 E2). */
  notWatched: (reason: string | null) =>
    reason === 'network'
      ? 'senza aggiornamento automatico (unità di rete)'
      : 'senza aggiornamento automatico',
  slowWatched: 'aggiornamento automatico tramite polling',
  watchHint: 'Aggiorna con l’azione Ricarica (Ctrl+R / ⌘R)',
  calculating: (n: number) =>
    n === 1
      ? 'Calcolo della dimensione della cartella…'
      : `Calcolo delle dimensioni di ${n} cartelle…`,
  hiddenMarked: (n: number) =>
    n === 1 ? '+1 selezionato ma nascosto dal filtro' : `+${n} selezionati ma nascosti dal filtro`,
  removing: 'Rimozione in corso…',
  /** The row of a file a download is writing (setting `view.downloadRows`). */
  arriving: {
    row: 'Download in corso – non è ancora un file',
    processing: 'Scaricato – elaborazione in corso…',
    of: (done: string, total: string) => `${done} di ${total}`,
    sofar: (done: string) => `${done} finora`,
  },
  runProgramTitle: 'Eseguire il programma?',
  runProgramMessage: 'Questo file è un programma. Eseguilo solo se ti fidi.',
  runProgramConfirm: 'Esegui',
  pathInput: 'Vai al percorso',
  /** Placeholder of the path field (079): what Enter does with a file path. */
  pathPlaceholder:
    'Cartella o file – un file viene aperto (Shift+Invio: vai solo alla sua posizione)',
  /** Tooltip of the path field (079). */
  pathFieldHint:
    'Invio: va alla cartella; il percorso di un file apre anche il file, come un doppio clic.\nShift+Invio: va solo alla posizione, non viene aperto nulla.\nEsc: annulla.',
  enterPathHint: (shortcut: string) =>
    (shortcut
      ? `Fai clic per inserire un percorso (${shortcut})`
      : 'Fai clic per inserire un percorso') + ' – il percorso di un file apre il file',
  folderMenu: 'Cartelle: home, unità, schede dell’altro pannello, preferiti, recenti',
  showHidden: 'Mostra file nascosti',
  filter: 'Filtro',
  filterPlaceholder: '*.txt -bozza',
  /** Total Commander-style Quick Search bar at the bottom of the file list. */
  quickSearch: {
    label: 'Ricerca rapida',
    placeholder: 'Ricerca rapida…',
    prevMatch: 'Corrispondenza precedente (↑)',
    nextMatch: 'Corrispondenza successiva (↓)',
    toggleFilter: (isMac: boolean) =>
      isMac ? 'Filtra vista (Ctrl+S / ⌘S)' : 'Filtra vista (Ctrl+S)',
    close: 'Chiudi ricerca rapida (Esc)',
    noMatch: 'Nessuna corrispondenza',
    count: (current: number, total: number) => (current > 0 ? `${current} / ${total}` : `${total}`),
  },
  folderMenuFilter: 'Filtra cartelle…',
  folderMenuNoMatch: 'Nessuna corrispondenza',
  menuHome: 'Home',
  menuOtherTabs: (side: 'left' | 'right') =>
    side === 'left' ? 'Schede del pannello sinistro' : 'Schede del pannello destro',
  menuFavorites: 'Preferiti',
  menuRecent: 'Recenti',
  menuConnected: 'connesso',
  menuUnreachable: 'non raggiungibile',
  menuEmpty: '(nessuno)',
  emptyFolder: 'Questa cartella è vuota.',
  noHits: '(Ancora) nessun risultato.',
  /** Screen-reader prefix of a marked row. */
  marked: 'selezionato, ',
  lossyName: 'Il nome contiene caratteri non validi – la navigazione non è ancora supportata',
  columns: {
    name: 'Nome',
    ext: 'Est.',
    size: 'Dim.',
    modified: 'Modificato',
    folder: 'Cartella',
    path: 'Percorso',
    group: 'Gruppo',
    created: 'Creato',
    accessed: 'Accesso',
    attrs: 'Attr.',
    type: 'Tipo',
  },
  /** The "Type" column (design 041 E2). */
  types: { folder: 'Cartella', link: 'Collegamento', file: 'File' },
  bytesTitle: (marked: number, total: number) =>
    `${formatCount(marked)} / ${formatCount(total)} byte`,
  status: {
    in: 'in',
    files: (n: number) => `${n} file`,
    folders: (n: number) => (n === 1 ? '1 cartella' : `${n} cartelle`),
  },
};
