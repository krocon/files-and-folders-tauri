import { localeFor, type PartialTranslation } from '../../core/i18n/i18n';
import { formatCount } from '../../shared/format';
import type { TEXTS_EN } from '../../features/workspace/texts';

export const workspace: PartialTranslation<typeof TEXTS_EN> = {
  sideName: (side: 'left' | 'right') => (side === 'left' ? 'Venstre panel' : 'Høyre panel'),
  pathLabel: (side: 'left' | 'right') =>
    side === 'left' ? 'Bane, venstre panel' : 'Bane, høyre panel',
  tabsLabel: (side: 'left' | 'right') =>
    side === 'left' ? 'Faner, venstre panel' : 'Faner, høyre panel',
  homeFolder: 'hjemmemappe',
  homeTitle: 'Hjem',
  favoriteAdd: 'Legg til i favoritter',
  favoriteRemove: 'Fjern fra favoritter',
  newTab: 'Dupliser fane',
  closeTab: 'Lukk fane',
  tabMenu: {
    reload: 'Oppdater',
    close: 'Lukk fane',
    moveToOther: (side: 'left' | 'right') =>
      side === 'left' ? 'Flytt fane til høyre panel' : 'Flytt fane til venstre panel',
    cloneToOther: (side: 'left' | 'right') =>
      side === 'left' ? 'Dupliser fane i høyre panel' : 'Dupliser fane i venstre panel',
    moveLeft: 'Flytt fane mot venstre',
    moveRight: 'Flytt fane mot høyre',
    history: 'Historikk',
  },
  /** Dragging tabs (design 031 E2–E4). */
  tabDrag: {
    label: (copy: boolean, title: string, side: 'left' | 'right', position: number) =>
      `${copy ? 'Kopier' : 'Flytt'} fanen ${title} → ${side === 'left' ? 'venstre' : 'høyre'}, posisjon ${position}`,
    noTarget: (title: string) => `Fanen ${title} – ikke noe mål her`,
    lastTab: (isMac: boolean) =>
      `Den siste fanen på en side blir værende – ${isMac ? '⌥' : 'Ctrl'}: kopier den`,
    full: 'Den siden har allerede så mange faner som mulig',
    hint: (isMac: boolean) => `${isMac ? '⌥' : 'Ctrl'}: kopier · Esc: avbryt`,
  },
  splitter: 'Skillelinje mellom panelene (dobbeltklikk: 50 / 50)',
  dismiss: 'Skjul',
  /** A folder that is not there (a favourite, a recent folder): ways out in the error banner. */
  missing: {
    volume: (name: string) => `Stasjonen «${name}» er ikke tilkoblet.`,
    network:
      'Mappen ble ikke funnet på nettverksstasjonen – den er kanskje bare utilgjengelig akkurat nå.',
    removeFavorite: 'Fjern fra favoritter',
    goTo: (name: string) => `Gå til «${name}»`,
    retry: 'Prøv igjen',
  },
  sessionLoadFailed: 'Den lagrede økten kunne ikke lastes inn.',
  sessionSaveFailed: 'Økten kunne ikke lagres:',
  /** Design 027: `folder-memory.json`. */
  folderMemoryBroken: (bad: string | null) =>
    bad
      ? `Mappeminnet (folder-memory.json) var ugyldig og er beholdt som ${bad}; det starter tomt.`
      : 'Mappeminnet (folder-memory.json) var ugyldig; det starter tomt og lagres ikke i denne økten.',
  folderMemoryUnreadable:
    'Mappeminnet (folder-memory.json) kunne ikke leses; det lagres ikke i denne økten.',
  folderMemorySaveFailed: 'Mappeminnet kunne ikke lagres:',
  folderReplaced: (from: string, to: string) =>
    `Mappen finnes ikke lenger: ${from} – viser ${to} i stedet.`,
  comingIn: (prompt: string) => `Kommer i prompt ${prompt}`,
  loading: 'Laster inn…',
  /** Design 029 E4/E5: a folder that is slow to open. */
  slowFolder: 'Mappen svarer langsomt…',
  cancelLoading: 'Avbryt',
  cancelHint: 'Esc',
  openCancelled: 'Åpningen av mappen ble avbrutt.',
  retry: 'Prøv igjen',
  refreshing: 'oppdaterer…',
  /** Design 030 E3/E4: a listing from the cache, not checked yet. */
  cachedAt: (at: Date) =>
    `per ${at.toLocaleTimeString(localeFor('nb'), { hour: '2-digit', minute: '2-digit' })} · kontrollerer…`,
  cachedTitle: (at: Date) =>
    `Vist fra minnet (${at.toLocaleString(localeFor('nb'))}) – mappen leses på nytt. Sletting, flytting og navneendring venter til det er gjort.`,
  cachedAnnounce: 'Vist fra minnet, kontrollerer mappen.',
  unchecked: 'mappen kontrolleres fortsatt – prøv igjen om et øyeblikk',
  unreadable: (n: number) => `${n} kan ikke leses`,
  /** Folder watching (design 012 E2). */
  notWatched: (reason: string | null) =>
    reason === 'network'
      ? 'oppdateres ikke automatisk (nettverksstasjon)'
      : 'oppdateres ikke automatisk',
  slowWatched: 'oppdateres automatisk med gjentatte spørringer',
  watchHint: 'Oppdater med handlingen «Oppdater» (Ctrl+R / ⌘R)',
  calculating: (n: number) =>
    n === 1 ? 'Beregner mappestørrelse…' : `Beregner ${n} mappestørrelser…`,
  hiddenMarked: (n: number) => `+${n} merket, men filtrert bort`,
  removing: 'Fjernes…',
  /** The row of a file a download is writing (setting `view.downloadRows`). */
  arriving: {
    row: 'Lastes ned – ikke en fil ennå',
    processing: 'Lastet ned – behandles…',
    of: (done: string, total: string) => `${done} av ${total}`,
    sofar: (done: string) => `${done} så langt`,
  },
  runProgramTitle: 'Kjøre programmet?',
  runProgramMessage: 'Denne filen er et program. Kjør det bare hvis du stoler på det.',
  runProgramConfirm: 'Kjør',
  pathInput: 'Gå til bane',
  /** Placeholder of the path field (079): what Enter does with a file path. */
  pathPlaceholder: 'Mappe eller fil – en fil åpnes (Shift+Enter: bare gå dit)',
  /** Tooltip of the path field (079). */
  pathFieldHint:
    'Enter: gå til mappen; banen til en fil åpner også filen, som et dobbeltklikk.\nShift+Enter: bare gå dit, ingenting åpnes.\nEsc: avbryt.',
  enterPathHint: (shortcut: string) =>
    (shortcut ? `Klikk for å skrive inn en bane (${shortcut})` : 'Klikk for å skrive inn en bane') +
    ' – banen til en fil åpner filen',
  folderMenu: 'Mapper: hjem, stasjoner, faner i det andre panelet, favoritter, nylig brukte',
  showHidden: 'Vis skjulte filer',
  filter: 'Filter',
  filterPlaceholder: '*.txt -utkast',
  /** Total Commander-style Quick Search bar at the bottom of the file list. */
  quickSearch: {
    label: 'Hurtigsøk',
    placeholder: 'Hurtigsøk…',
    prevMatch: 'Forrige treff (↑)',
    nextMatch: 'Neste treff (↓)',
    toggleFilter: (isMac: boolean) =>
      isMac ? 'Filtrer visningen (Ctrl+S / ⌘S)' : 'Filtrer visningen (Ctrl+S)',
    close: 'Lukk hurtigsøket (Esc)',
    noMatch: 'Ingen treff',
    count: (current: number, total: number) => (current > 0 ? `${current} / ${total}` : `${total}`),
  },
  folderMenuFilter: 'Filtrer mapper…',
  folderMenuNoMatch: 'Ingen treff',
  menuHome: 'Hjem',
  menuOtherTabs: (side: 'left' | 'right') =>
    side === 'left' ? 'Faner i venstre panel' : 'Faner i høyre panel',
  menuFavorites: 'Favoritter',
  menuRecent: 'Nylig brukte',
  menuConnected: 'tilkoblet',
  menuUnreachable: 'kan ikke nås',
  menuEmpty: '(ingen)',
  emptyFolder: 'Denne mappen er tom.',
  noHits: 'Ingen treff (ennå).',
  /** Screen-reader prefix of a marked row. */
  marked: 'merket, ',
  lossyName: 'Navnet inneholder ugyldige tegn – navigering støttes ikke ennå',
  columns: {
    name: 'Navn',
    ext: 'Endelse',
    size: 'Størrelse',
    modified: 'Endret',
    folder: 'Mappe',
    path: 'Bane',
    group: 'Gruppe',
    created: 'Opprettet',
    accessed: 'Åpnet',
    attrs: 'Attr.',
    type: 'Type',
  },
  /** The "Type" column (design 041 E2). */
  types: { folder: 'Mappe', link: 'Lenke', file: 'Fil' },
  bytesTitle: (marked: number, total: number) =>
    `${formatCount(marked)} / ${formatCount(total)} byte`,
  status: {
    in: 'i',
    files: (n: number) => (n === 1 ? '1 fil' : `${n} filer`),
    folders: (n: number) => (n === 1 ? '1 mappe' : `${n} mapper`),
  },
};
