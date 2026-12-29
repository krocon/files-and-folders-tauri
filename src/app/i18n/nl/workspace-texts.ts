import { localeFor, type PartialTranslation } from '../../core/i18n/i18n';
import { formatCount } from '../../shared/format';
import type { TEXTS_EN } from '../../features/workspace/texts';

export const workspace: PartialTranslation<typeof TEXTS_EN> = {
  sideName: (side: 'left' | 'right') => (side === 'left' ? 'Linkerpaneel' : 'Rechterpaneel'),
  pathLabel: (side: 'left' | 'right') =>
    side === 'left' ? 'Pad, linkerpaneel' : 'Pad, rechterpaneel',
  tabsLabel: (side: 'left' | 'right') =>
    side === 'left' ? 'Tabbladen, linkerpaneel' : 'Tabbladen, rechterpaneel',
  homeFolder: 'thuismap',
  homeTitle: 'Thuismap',
  favoriteAdd: 'Toevoegen aan favorieten',
  favoriteRemove: 'Verwijderen uit favorieten',
  newTab: 'Tabblad dupliceren',
  closeTab: 'Tabblad sluiten',
  tabMenu: {
    reload: 'Opnieuw laden',
    close: 'Tabblad sluiten',
    moveToOther: (side: 'left' | 'right') =>
      side === 'left'
        ? 'Tabblad naar rechterpaneel verplaatsen'
        : 'Tabblad naar linkerpaneel verplaatsen',
    cloneToOther: (side: 'left' | 'right') =>
      side === 'left'
        ? 'Tabblad naar rechterpaneel dupliceren'
        : 'Tabblad naar linkerpaneel dupliceren',
    moveLeft: 'Tabblad naar links verplaatsen',
    moveRight: 'Tabblad naar rechts verplaatsen',
    history: 'Geschiedenis',
  },
  tabDrag: {
    label: (copy: boolean, title: string, side: 'left' | 'right', position: number) =>
      `Tabblad ${title} ${copy ? 'kopiëren' : 'verplaatsen'} → ${side === 'left' ? 'links' : 'rechts'}, positie ${position}`,
    noTarget: (title: string) => `Tabblad ${title} – hier geen doel`,
    lastTab: (isMac: boolean) =>
      `Het laatste tabblad van een paneel blijft – ${isMac ? '⌥' : 'Ctrl'}: kopiëren`,
    full: 'Dat paneel heeft al het maximale aantal tabbladen',
    hint: (isMac: boolean) => `${isMac ? '⌥' : 'Ctrl'}: kopiëren · Esc: annuleren`,
  },
  splitter: 'Paneelscheiding (dubbelklikken: 50 / 50)',
  dismiss: 'Sluiten',
  missing: {
    volume: (name: string) => `De schijf “${name}” is niet verbonden.`,
    network:
      'De map is niet gevonden op de netwerkschijf – mogelijk is die alleen tijdelijk niet beschikbaar.',
    removeFavorite: 'Verwijderen uit favorieten',
    goTo: (name: string) => `Ga naar “${name}”`,
    retry: 'Opnieuw proberen',
  },
  sessionLoadFailed: 'De opgeslagen sessie kan niet worden geladen.',
  sessionSaveFailed: 'De sessie kan niet worden opgeslagen:',
  folderMemoryBroken: (bad: string | null) =>
    bad
      ? `Het mapgeheugen (folder-memory.json) was ongeldig en is bewaard als ${bad}; het begint leeg.`
      : 'Het mapgeheugen (folder-memory.json) was ongeldig; het begint leeg en wordt in deze sessie niet opgeslagen.',
  folderMemoryUnreadable:
    'Het mapgeheugen (folder-memory.json) kan niet worden gelezen; het wordt in deze sessie niet opgeslagen.',
  folderMemorySaveFailed: 'Het mapgeheugen kan niet worden opgeslagen:',
  folderReplaced: (from: string, to: string) =>
    `De map bestaat niet meer: ${from} – in plaats daarvan wordt ${to} getoond.`,
  comingIn: (prompt: string) => `Komt met prompt ${prompt}`,
  loading: 'Laden…',
  slowFolder: 'De map reageert traag…',
  cancelLoading: 'Annuleren',
  cancelHint: 'Esc',
  openCancelled: 'Het openen van de map is geannuleerd.',
  retry: 'Opnieuw proberen',
  refreshing: 'vernieuwen…',
  cachedAt: (at: Date) =>
    `stand van ${at.toLocaleTimeString(localeFor('nl'), { hour: '2-digit', minute: '2-digit' })} · controleren…`,
  cachedTitle: (at: Date) =>
    `Getoond uit het geheugen (${at.toLocaleString(localeFor('nl'))}) – de map wordt opnieuw gelezen. Verwijderen, verplaatsen en hernoemen wachten tot dat klaar is.`,
  cachedAnnounce: 'Getoond uit het geheugen, de map wordt gecontroleerd.',
  unchecked: 'de map wordt nog gecontroleerd – probeer het zo opnieuw',
  unreadable: (n: number) => `${n} niet leesbaar`,
  notWatched: (reason: string | null) =>
    reason === 'network'
      ? 'wordt niet automatisch vernieuwd (netwerkschijf)'
      : 'wordt niet automatisch vernieuwd',
  slowWatched: 'automatisch vernieuwen door pollen',
  watchHint: 'Vernieuw met de actie Opnieuw laden (Ctrl+R / ⌘R)',
  calculating: (n: number) => (n === 1 ? 'Mapgrootte berekenen…' : `${n} mapgroottes berekenen…`),
  hiddenMarked: (n: number) => `+${n} gemarkeerd maar weggefilterd`,
  removing: 'Wordt verwijderd…',
  arriving: {
    row: 'Wordt gedownload – nog geen bestand',
    processing: 'Gedownload – wordt verwerkt…',
    of: (done: string, total: string) => `${done} van ${total}`,
    sofar: (done: string) => `${done} tot nu toe`,
  },
  runProgramTitle: 'Programma uitvoeren?',
  runProgramMessage: 'Dit bestand is een programma. Voer het alleen uit als je het vertrouwt.',
  runProgramConfirm: 'Uitvoeren',
  pathInput: 'Ga naar pad',
  pathPlaceholder:
    'Map of bestand – een bestand wordt geopend (Shift+Enter: er alleen naartoe gaan)',
  pathFieldHint:
    'Enter: ga naar de map; bij een bestandspad wordt ook het bestand geopend, zoals bij dubbelklikken.\nShift+Enter: er alleen naartoe gaan, er wordt niets geopend.\nEsc: annuleren.',
  enterPathHint: (shortcut: string) =>
    (shortcut ? `Klik om een pad in te voeren (${shortcut})` : 'Klik om een pad in te voeren') +
    ' – een bestandspad opent het bestand',
  folderMenu: 'Mappen: thuismap, schijven, tabbladen van het andere paneel, favorieten, recent',
  showHidden: 'Verborgen bestanden tonen',
  filter: 'Filter',
  filterPlaceholder: '*.txt -concept',
  quickSearch: {
    label: 'Snelzoeken',
    placeholder: 'Snelzoeken…',
    prevMatch: 'Vorige overeenkomst (↑)',
    nextMatch: 'Volgende overeenkomst (↓)',
    toggleFilter: (isMac: boolean) =>
      isMac ? 'Weergave filteren (Ctrl+S / ⌘S)' : 'Weergave filteren (Ctrl+S)',
    close: 'Snelzoeken sluiten (Esc)',
    noMatch: 'Geen overeenkomst',
    count: (current: number, total: number) => (current > 0 ? `${current} / ${total}` : `${total}`),
  },
  folderMenuFilter: 'Mappen filteren…',
  folderMenuNoMatch: 'Geen overeenkomsten',
  menuHome: 'Thuismap',
  menuOtherTabs: (side: 'left' | 'right') =>
    side === 'left' ? 'Tabbladen van het linkerpaneel' : 'Tabbladen van het rechterpaneel',
  menuFavorites: 'Favorieten',
  menuRecent: 'Recent',
  menuConnected: 'verbonden',
  menuUnreachable: 'niet bereikbaar',
  menuEmpty: '(geen)',
  emptyFolder: 'Deze map is leeg.',
  noHits: '(Nog) geen treffers.',
  marked: 'gemarkeerd, ',
  lossyName: 'De naam bevat ongeldige tekens – navigeren wordt nog niet ondersteund',
  columns: {
    name: 'Naam',
    ext: 'Ext',
    size: 'Grootte',
    modified: 'Gewijzigd',
    folder: 'Map',
    path: 'Pad',
    group: 'Groep',
    created: 'Aangemaakt',
    accessed: 'Geopend',
    attrs: 'Kenm.',
    type: 'Type',
  },
  types: { folder: 'Map', link: 'Koppeling', file: 'Bestand' },
  bytesTitle: (marked: number, total: number) =>
    `${formatCount(marked)} / ${formatCount(total)} bytes`,
  status: {
    in: 'in',
    files: (n: number) => (n === 1 ? '1 bestand' : `${n} bestanden`),
    folders: (n: number) => (n === 1 ? '1 map' : `${n} mappen`),
  },
};
