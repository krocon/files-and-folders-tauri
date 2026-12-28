import { localeFor, type PartialTranslation } from '../../core/i18n/i18n';
import { formatCount } from '../../shared/format';
import type { TEXTS_EN } from '../../features/workspace/texts';

/**
 * User-facing texts of the window skeleton, kept in one place so that prompt
 * 015 (i18n) can translate them.
 */
export const workspace: PartialTranslation<typeof TEXTS_EN> = {
  sideName: (side: 'left' | 'right') => (side === 'left' ? 'Vänster panel' : 'Höger panel'),
  pathLabel: (side: 'left' | 'right') =>
    side === 'left' ? 'Sökväg, vänster panel' : 'Sökväg, höger panel',
  tabsLabel: (side: 'left' | 'right') =>
    side === 'left' ? 'Flikar, vänster panel' : 'Flikar, höger panel',
  homeFolder: 'hemmapp',
  homeTitle: 'Hem',
  favoriteAdd: 'Lägg till i favoriter',
  favoriteRemove: 'Ta bort från favoriter',
  newTab: 'Duplicera flik',
  closeTab: 'Stäng flik',
  tabMenu: {
    reload: 'Läs in igen',
    close: 'Stäng flik',
    moveToOther: (side: 'left' | 'right') =>
      side === 'left' ? 'Flytta flik till höger panel' : 'Flytta flik till vänster panel',
    cloneToOther: (side: 'left' | 'right') =>
      side === 'left' ? 'Duplicera flik till höger panel' : 'Duplicera flik till vänster panel',
    moveLeft: 'Flytta flik åt vänster',
    moveRight: 'Flytta flik åt höger',
    history: 'Historik',
  },
  /** Dragging tabs (design 031 E2–E4). */
  tabDrag: {
    label: (copy: boolean, title: string, side: 'left' | 'right', position: number) =>
      `${copy ? 'Kopiera' : 'Flytta'} fliken ${title} → ${side === 'left' ? 'vänster' : 'höger'}, position ${position}`,
    noTarget: (title: string) => `Fliken ${title} – inget mål här`,
    lastTab: (isMac: boolean) =>
      `Den sista fliken på en sida blir kvar – ${isMac ? '⌥' : 'Ctrl'}: kopiera den`,
    full: 'Den sidan har redan det högsta antalet flikar',
    hint: (isMac: boolean) => `${isMac ? '⌥' : 'Ctrl'}: kopiera · Esc: avbryt`,
  },
  splitter: 'Panelavdelare (dubbelklicka: 50 / 50)',
  dismiss: 'Dölj',
  /** A folder that is not there (a favourite, a recent folder): ways out in the error banner. */
  missing: {
    volume: (name: string) => `Enheten ”${name}” är inte ansluten.`,
    network: 'Mappen hittades inte på nätverksenheten – den kanske bara är otillgänglig just nu.',
    removeFavorite: 'Ta bort från favoriter',
    goTo: (name: string) => `Gå till ”${name}”`,
    retry: 'Försök igen',
  },
  sessionLoadFailed: 'Den sparade sessionen kunde inte läsas in.',
  sessionSaveFailed: 'Sessionen kunde inte sparas:',
  /** Design 027: `folder-memory.json`. */
  folderMemoryBroken: (bad: string | null) =>
    bad
      ? `Mappminnet (folder-memory.json) var ogiltigt och har behållits som ${bad}; det börjar om tomt.`
      : 'Mappminnet (folder-memory.json) var ogiltigt; det börjar om tomt och sparas inte under den här sessionen.',
  folderMemoryUnreadable:
    'Mappminnet (folder-memory.json) gick inte att läsa; det sparas inte under den här sessionen.',
  folderMemorySaveFailed: 'Mappminnet kunde inte sparas:',
  folderReplaced: (from: string, to: string) =>
    `Mappen finns inte längre: ${from} – visar ${to} i stället.`,
  comingIn: (prompt: string) => `Kommer i prompt ${prompt}`,
  loading: 'Läser in…',
  /** Design 029 E4/E5: a folder that is slow to open. */
  slowFolder: 'Mappen svarar långsamt…',
  cancelLoading: 'Avbryt',
  cancelHint: 'Esc',
  openCancelled: 'Öppningen av mappen avbröts.',
  retry: 'Försök igen',
  refreshing: 'uppdaterar…',
  /** Design 030 E3/E4: a listing from the cache, not checked yet. */
  cachedAt: (at: Date) =>
    `från ${at.toLocaleTimeString(localeFor('sv'), { hour: '2-digit', minute: '2-digit' })} · kontrollerar…`,
  cachedTitle: (at: Date) =>
    `Visas från minnet (${at.toLocaleString(localeFor('sv'))}) – mappen läses in på nytt. Det går inte att ta bort, flytta eller byta namn förrän det är klart.`,
  cachedAnnounce: 'Visas från minnet, mappen kontrolleras.',
  unchecked: 'mappen kontrolleras fortfarande – försök igen om ett ögonblick',
  unreadable: (n: number) => `${n} gick inte att läsa`,
  /** Folder watching (design 012 E2). */
  notWatched: (reason: string | null) =>
    reason === 'network'
      ? 'uppdateras inte automatiskt (nätverksenhet)'
      : 'uppdateras inte automatiskt',
  slowWatched: 'uppdateras automatiskt genom avsökning',
  watchHint: 'Uppdatera med åtgärden Läs in igen (Ctrl+R / ⌘R)',
  calculating: (n: number) => (n === 1 ? 'Beräknar mappstorlek…' : `Beräknar ${n} mappstorlekar…`),
  hiddenMarked: (n: number) =>
    n === 1 ? '+1 markerat men bortfiltrerat' : `+${n} markerade men bortfiltrerade`,
  removing: 'Tas bort…',
  /** The row of a file a download is writing (setting `view.downloadRows`). */
  arriving: {
    row: 'Hämtas – ännu ingen fil',
    processing: 'Hämtad – bearbetas…',
    of: (done: string, total: string) => `${done} av ${total}`,
    sofar: (done: string) => `${done} hittills`,
  },
  runProgramTitle: 'Vill du köra programmet?',
  runProgramMessage: 'Den här filen är ett program. Kör det bara om du litar på det.',
  runProgramConfirm: 'Kör',
  pathInput: 'Gå till sökväg',
  /** Tooltip of the breadcrumbs' free area (053). */
  /** Placeholder of the path field (079): what Enter does with a file path. */
  pathPlaceholder: 'Mapp eller fil – en fil öppnas (Shift+Enter: gå bara dit)',
  /** Tooltip of the path field (079). */
  pathFieldHint:
    'Enter: gå till mappen; en sökväg till en fil öppnar även filen som ett dubbelklick.\nShift+Enter: gå bara dit, inget öppnas.\nEsc: avbryt.',
  enterPathHint: (shortcut: string) =>
    (shortcut ? `Klicka för att ange en sökväg (${shortcut})` : 'Klicka för att ange en sökväg') +
    ' – en sökväg till en fil öppnar filen',
  folderMenu: 'Mappar: hem, enheter, den andra panelens flikar, favoriter, senaste',
  showHidden: 'Visa dolda filer',
  filter: 'Filter',
  filterPlaceholder: '*.txt -utkast',
  /** Total Commander-style Quick Search bar at the bottom of the file list. */
  quickSearch: {
    label: 'Snabbsökning',
    placeholder: 'Snabbsök…',
    prevMatch: 'Föregående träff (↑)',
    nextMatch: 'Nästa träff (↓)',
    toggleFilter: (isMac: boolean) =>
      isMac ? 'Filtrera vyn (Ctrl+S / ⌘S)' : 'Filtrera vyn (Ctrl+S)',
    close: 'Stäng snabbsökningen (Esc)',
    noMatch: 'Ingen träff',
    count: (current: number, total: number) => (current > 0 ? `${current} / ${total}` : `${total}`),
  },
  folderMenuFilter: 'Filtrera mappar…',
  folderMenuNoMatch: 'Inga träffar',
  menuHome: 'Hem',
  menuOtherTabs: (side: 'left' | 'right') =>
    side === 'left' ? 'Vänster panels flikar' : 'Höger panels flikar',
  menuFavorites: 'Favoriter',
  menuRecent: 'Senaste',
  menuConnected: 'ansluten',
  menuUnreachable: 'kan inte nås',
  menuEmpty: '(inga)',
  emptyFolder: 'Den här mappen är tom.',
  noHits: 'Inga träffar (än).',
  /** Screen-reader prefix of a marked row. */
  marked: 'markerat, ',
  lossyName: 'Namnet innehåller ogiltiga tecken – navigering stöds inte än',
  columns: {
    name: 'Namn',
    ext: 'Ext',
    size: 'Storlek',
    modified: 'Ändrad',
    folder: 'Mapp',
    path: 'Sökväg',
    group: 'Grupp',
    created: 'Skapad',
    accessed: 'Åtkomst',
    attrs: 'Attr',
    type: 'Typ',
  },
  /** The "Type" column (design 041 E2). */
  types: { folder: 'Mapp', link: 'Länk', file: 'Fil' },
  bytesTitle: (marked: number, total: number) =>
    `${formatCount(marked)} / ${formatCount(total)} byte`,
  status: {
    in: 'i',
    files: (n: number) => (n === 1 ? '1 fil' : `${n} filer`),
    folders: (n: number) => (n === 1 ? '1 mapp' : `${n} mappar`),
  },
};
