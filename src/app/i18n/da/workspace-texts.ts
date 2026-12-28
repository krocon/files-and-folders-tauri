import { localeFor, type PartialTranslation } from '../../core/i18n/i18n';
import { formatCount } from '../../shared/format';
import type { TEXTS_EN } from '../../features/workspace/texts';

export const workspace: PartialTranslation<typeof TEXTS_EN> = {
  sideName: (side: 'left' | 'right') => (side === 'left' ? 'Venstre panel' : 'Højre panel'),
  pathLabel: (side: 'left' | 'right') =>
    side === 'left' ? 'Sti, venstre panel' : 'Sti, højre panel',
  tabsLabel: (side: 'left' | 'right') =>
    side === 'left' ? 'Faner, venstre panel' : 'Faner, højre panel',
  homeFolder: 'hjemmemappe',
  homeTitle: 'Hjem',
  favoriteAdd: 'Føj til favoritter',
  favoriteRemove: 'Fjern fra favoritter',
  newTab: 'Duplikér fane',
  closeTab: 'Luk fane',
  tabMenu: {
    reload: 'Genindlæs',
    close: 'Luk fane',
    moveToOther: (side: 'left' | 'right') =>
      side === 'left' ? 'Flyt fane til højre panel' : 'Flyt fane til venstre panel',
    cloneToOther: (side: 'left' | 'right') =>
      side === 'left' ? 'Duplikér fane til højre panel' : 'Duplikér fane til venstre panel',
    moveLeft: 'Flyt fane mod venstre',
    moveRight: 'Flyt fane mod højre',
    history: 'Historik',
  },
  /** Dragging tabs (design 031 E2–E4). */
  tabDrag: {
    label: (copy: boolean, title: string, side: 'left' | 'right', position: number) =>
      `${copy ? 'Kopiér' : 'Flyt'} fanen ${title} → ${side === 'left' ? 'venstre' : 'højre'}, plads ${position}`,
    noTarget: (title: string) => `Fanen ${title} – intet mål her`,
    lastTab: (isMac: boolean) =>
      `En sides sidste fane bliver – ${isMac ? '⌥' : 'Ctrl'}: kopiér den`,
    full: 'Den side har allerede det højeste antal faner',
    hint: (isMac: boolean) => `${isMac ? '⌥' : 'Ctrl'}: kopiér · Esc: annullér`,
  },
  splitter: 'Skillelinje mellem panelerne (dobbeltklik: 50 / 50)',
  dismiss: 'Skjul',
  /** A folder that is not there (a favourite, a recent folder): ways out in the error banner. */
  missing: {
    volume: (name: string) => `Drevet ”${name}” er ikke tilsluttet.`,
    network:
      'Mappen blev ikke fundet på netværksdrevet – måske er den bare ikke tilgængelig lige nu.',
    removeFavorite: 'Fjern fra favoritter',
    goTo: (name: string) => `Gå til ”${name}”`,
    retry: 'Prøv igen',
  },
  sessionLoadFailed: 'Den gemte session kunne ikke indlæses.',
  sessionSaveFailed: 'Sessionen kunne ikke gemmes:',
  /** Design 027: `folder-memory.json`. */
  folderMemoryBroken: (bad: string | null) =>
    bad
      ? `Mappehukommelsen (folder-memory.json) var ugyldig og er bevaret som ${bad}; den begynder tom.`
      : 'Mappehukommelsen (folder-memory.json) var ugyldig; den begynder tom og gemmes ikke i denne session.',
  folderMemoryUnreadable:
    'Mappehukommelsen (folder-memory.json) kunne ikke læses; den gemmes ikke i denne session.',
  folderMemorySaveFailed: 'Mappehukommelsen kunne ikke gemmes:',
  folderReplaced: (from: string, to: string) =>
    `Mappen findes ikke længere: ${from} – viser ${to} i stedet.`,
  comingIn: (prompt: string) => `Kommer i prompt ${prompt}`,
  loading: 'Indlæser…',
  /** Design 029 E4/E5: a folder that is slow to open. */
  slowFolder: 'Mappen er længe om at svare…',
  cancelLoading: 'Annullér',
  cancelHint: 'Esc',
  openCancelled: 'Åbningen af mappen blev annulleret.',
  retry: 'Prøv igen',
  refreshing: 'opdaterer…',
  /** Design 030 E3/E4: a listing from the cache, not checked yet. */
  cachedAt: (at: Date) =>
    `pr. ${at.toLocaleTimeString(localeFor('en'), { hour: '2-digit', minute: '2-digit' })} · kontrollerer…`,
  cachedTitle: (at: Date) =>
    `Vist fra hukommelsen (${at.toLocaleString(localeFor('en'))}) – mappen læses igen. Sletning, flytning og omdøbning venter til da.`,
  cachedAnnounce: 'Vist fra hukommelsen, mappen kontrolleres.',
  unchecked: 'mappen kontrolleres stadig – prøv igen om et øjeblik',
  unreadable: (n: number) => `${n} kan ikke læses`,
  /** Folder watching (design 012 E2). */
  notWatched: (reason: string | null) =>
    reason === 'network' ? 'opdateres ikke automatisk (netværksdrev)' : 'opdateres ikke automatisk',
  slowWatched: 'opdateres automatisk med forespørgsler',
  watchHint: 'Genindlæs med handlingen Genindlæs (Ctrl+R / ⌘R)',
  calculating: (n: number) =>
    n === 1 ? 'Beregner mappestørrelse…' : `Beregner ${n} mappestørrelser…`,
  hiddenMarked: (n: number) =>
    n === 1 ? '+1 markeret, men filtreret fra' : `+${n} markerede, men filtreret fra`,
  removing: 'Fjernes…',
  /** The row of a file a download is writing (setting `view.downloadRows`). */
  arriving: {
    row: 'Downloades – endnu ikke en fil',
    processing: 'Downloadet – behandles…',
    of: (done: string, total: string) => `${done} af ${total}`,
    sofar: (done: string) => `${done} indtil nu`,
  },
  runProgramTitle: 'Kør program?',
  runProgramMessage: 'Denne fil er et program. Kør det kun, hvis du har tillid til det.',
  runProgramConfirm: 'Kør',
  pathInput: 'Gå til sti',
  /** Placeholder of the path field (079): what Enter does with a file path. */
  pathPlaceholder: 'Mappe eller fil – en fil åbnes (Shift+Enter: gå kun dertil)',
  /** Tooltip of the path field (079). */
  pathFieldHint:
    'Enter: gå til mappen; en filsti åbner også filen som et dobbeltklik.\nShift+Enter: gå kun dertil, intet åbnes.\nEsc: annullér.',
  enterPathHint: (shortcut: string) =>
    (shortcut ? `Klik for at angive en sti (${shortcut})` : 'Klik for at angive en sti') +
    ' – en filsti åbner filen',
  folderMenu: 'Mapper: hjem, drev, det andet panels faner, favoritter, seneste',
  showHidden: 'Vis skjulte filer',
  filter: 'Filter',
  filterPlaceholder: '*.txt -kladde',
  /** Total Commander-style Quick Search bar at the bottom of the file list. */
  quickSearch: {
    label: 'Hurtig søgning',
    placeholder: 'Hurtig søgning…',
    prevMatch: 'Forrige forekomst (↑)',
    nextMatch: 'Næste forekomst (↓)',
    toggleFilter: (isMac: boolean) =>
      isMac ? 'Filtrér visningen (Ctrl+S / ⌘S)' : 'Filtrér visningen (Ctrl+S)',
    close: 'Luk hurtig søgning (Esc)',
    noMatch: 'Ingen forekomst',
    count: (current: number, total: number) => (current > 0 ? `${current} / ${total}` : `${total}`),
  },
  folderMenuFilter: 'Filtrér mapper…',
  folderMenuNoMatch: 'Ingen mapper passer',
  menuHome: 'Hjem',
  menuOtherTabs: (side: 'left' | 'right') =>
    side === 'left' ? 'Venstre panels faner' : 'Højre panels faner',
  menuFavorites: 'Favoritter',
  menuRecent: 'Seneste',
  menuConnected: 'forbundet',
  menuUnreachable: 'kan ikke nås',
  menuEmpty: '(ingen)',
  emptyFolder: 'Denne mappe er tom.',
  noHits: 'Ingen resultater (endnu).',
  /** Screen-reader prefix of a marked row. */
  marked: 'markeret, ',
  lossyName: 'Navnet indeholder ugyldige tegn – navigation understøttes endnu ikke',
  columns: {
    name: 'Navn',
    ext: 'Endelse',
    size: 'Størrelse',
    modified: 'Ændret',
    folder: 'Mappe',
    path: 'Sti',
    group: 'Gruppe',
    created: 'Oprettet',
    accessed: 'Åbnet',
    attrs: 'Attr.',
    type: 'Type',
  },
  /** The "Type" column (design 041 E2). */
  types: { folder: 'Mappe', link: 'Link', file: 'Fil' },
  bytesTitle: (marked: number, total: number) =>
    `${formatCount(marked)} / ${formatCount(total)} byte`,
  status: {
    in: 'i',
    files: (n: number) => (n === 1 ? '1 fil' : `${n} filer`),
    folders: (n: number) => (n === 1 ? '1 mappe' : `${n} mapper`),
  },
};
