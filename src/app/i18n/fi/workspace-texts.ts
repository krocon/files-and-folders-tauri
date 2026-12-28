import { localeFor, type PartialTranslation } from '../../core/i18n/i18n';
import { formatCount } from '../../shared/format';
import type { TEXTS_EN } from '../../features/workspace/texts';
import { files, folders } from './words';

export const workspace: PartialTranslation<typeof TEXTS_EN> = {
  sideName: (side: 'left' | 'right') => (side === 'left' ? 'Vasen paneeli' : 'Oikea paneeli'),
  pathLabel: (side: 'left' | 'right') =>
    side === 'left' ? 'Polku, vasen paneeli' : 'Polku, oikea paneeli',
  tabsLabel: (side: 'left' | 'right') =>
    side === 'left' ? 'Välilehdet, vasen paneeli' : 'Välilehdet, oikea paneeli',
  homeFolder: 'kotikansio',
  homeTitle: 'Koti',
  favoriteAdd: 'Lisää suosikkeihin',
  favoriteRemove: 'Poista suosikeista',
  newTab: 'Monista välilehti',
  closeTab: 'Sulje välilehti',
  tabMenu: {
    reload: 'Lataa uudelleen',
    close: 'Sulje välilehti',
    moveToOther: (side: 'left' | 'right') =>
      side === 'left'
        ? 'Siirrä välilehti oikeaan paneeliin'
        : 'Siirrä välilehti vasempaan paneeliin',
    cloneToOther: (side: 'left' | 'right') =>
      side === 'left'
        ? 'Monista välilehti oikeaan paneeliin'
        : 'Monista välilehti vasempaan paneeliin',
    moveLeft: 'Siirrä välilehteä vasemmalle',
    moveRight: 'Siirrä välilehteä oikealle',
    history: 'Historia',
  },
  /** Dragging tabs (design 031 E2–E4). */
  tabDrag: {
    label: (copy: boolean, title: string, side: 'left' | 'right', position: number) =>
      `${copy ? 'Kopioi' : 'Siirrä'} välilehti ${title} → ${side === 'left' ? 'vasen' : 'oikea'}, sija ${position}`,
    noTarget: (title: string) => `Välilehti ${title} – tähän ei voi pudottaa`,
    lastTab: (isMac: boolean) =>
      `Paneelin viimeinen välilehti pysyy paikallaan – ${isMac ? '⌥' : 'Ctrl'}: kopioi se`,
    full: 'Siinä paneelissa on jo enimmäismäärä välilehtiä',
    hint: (isMac: boolean) => `${isMac ? '⌥' : 'Ctrl'}: kopioi · Esc: peruuta`,
  },
  splitter: 'Paneelien jakopalkki (kaksoisnapsautus: 50 / 50)',
  dismiss: 'Piilota',
  /** A folder that is not there (a favourite, a recent folder): ways out in the error banner. */
  missing: {
    volume: (name: string) => `Asema ”${name}” ei ole yhdistettynä.`,
    network: 'Kansiota ei löytynyt verkkoasemalta – se voi olla vain tilapäisesti poissa käytöstä.',
    removeFavorite: 'Poista suosikeista',
    goTo: (name: string) => `Siirry kansioon ”${name}”`,
    retry: 'Yritä uudelleen',
  },
  sessionLoadFailed: 'Tallennettua istuntoa ei voitu ladata.',
  sessionSaveFailed: 'Istuntoa ei voitu tallentaa:',
  /** Design 027: `folder-memory.json`. */
  folderMemoryBroken: (bad: string | null) =>
    bad
      ? `Kansiomuisti (folder-memory.json) oli virheellinen, ja se säilytettiin nimellä ${bad}; muisti alkaa tyhjänä.`
      : 'Kansiomuisti (folder-memory.json) oli virheellinen; se alkaa tyhjänä, eikä sitä tallenneta tässä istunnossa.',
  folderMemoryUnreadable:
    'Kansiomuistia (folder-memory.json) ei voitu lukea; sitä ei tallenneta tässä istunnossa.',
  folderMemorySaveFailed: 'Kansiomuistia ei voitu tallentaa:',
  folderReplaced: (from: string, to: string) =>
    `Kansiota ei enää ole: ${from} – sen sijaan näytetään ${to}.`,
  comingIn: (prompt: string) => `Tulossa vaiheessa ${prompt}`,
  loading: 'Ladataan…',
  /** Design 029 E4/E5: a folder that is slow to open. */
  slowFolder: 'Kansio vastaa hitaasti…',
  cancelLoading: 'Peruuta',
  cancelHint: 'Esc',
  openCancelled: 'Kansion avaaminen peruutettiin.',
  retry: 'Yritä uudelleen',
  refreshing: 'päivitetään…',
  /** Design 030 E3/E4: a listing from the cache, not checked yet. */
  cachedAt: (at: Date) =>
    `tilanne ${at.toLocaleTimeString(localeFor('fi'), { hour: '2-digit', minute: '2-digit' })} · tarkistetaan…`,
  cachedTitle: (at: Date) =>
    `Näytetään muistista (${at.toLocaleString(localeFor('fi'))}) – kansiota luetaan uudelleen. Poistaminen, siirtäminen ja uudelleennimeäminen odottavat siihen asti.`,
  cachedAnnounce: 'Näytetään muistista, kansiota tarkistetaan.',
  unchecked: 'kansiota tarkistetaan vielä – yritä hetken kuluttua uudelleen',
  unreadable: (n: number) => `${n} ei luettavissa`,
  /** Folder watching (design 012 E2). */
  notWatched: (reason: string | null) =>
    reason === 'network' ? 'ei päivity itsestään (verkkoasema)' : 'ei päivity itsestään',
  slowWatched: 'päivittyy kyselemällä',
  watchHint: 'Päivitä toiminnolla Lataa uudelleen (Ctrl+R / ⌘R)',
  calculating: (n: number) =>
    n === 1 ? 'Lasketaan kansion kokoa…' : `Lasketaan ${n} kansion kokoa…`,
  hiddenMarked: (n: number) => `+${n} valittu, mutta suodatettu pois näkyvistä`,
  removing: 'Poistetaan…',
  /** The row of a file a download is writing (setting `view.downloadRows`). */
  arriving: {
    row: 'Ladataan – ei vielä tiedosto',
    processing: 'Ladattu – käsitellään…',
    of: (done: string, total: string) => `${done} / ${total}`,
    sofar: (done: string) => `${done} tähän mennessä`,
  },
  runProgramTitle: 'Suoritetaanko ohjelma?',
  runProgramMessage: 'Tämä tiedosto on ohjelma. Suorita se vain, jos luotat siihen.',
  runProgramConfirm: 'Suorita',
  pathInput: 'Siirry polkuun',
  /** Placeholder of the path field (079): what Enter does with a file path. */
  pathPlaceholder: 'Kansio tai tiedosto – tiedosto avataan (Shift+Enter: siirry vain sinne)',
  /** Tooltip of the path field (079). */
  pathFieldHint:
    'Enter: siirry kansioon; tiedoston polku myös avaa tiedoston kuten kaksoisnapsautus.\nShift+Enter: siirry vain sinne, mitään ei avata.\nEsc: peruuta.',
  enterPathHint: (shortcut: string) =>
    (shortcut ? `Kirjoita polku napsauttamalla (${shortcut})` : 'Kirjoita polku napsauttamalla') +
    ' – tiedoston polku avaa tiedoston',
  folderMenu: 'Kansiot: koti, asemat, toisen paneelin välilehdet, suosikit, viimeisimmät',
  showHidden: 'Näytä piilotetut tiedostot',
  filter: 'Suodatin',
  filterPlaceholder: '*.txt -luonnos',
  /** Total Commander-style Quick Search bar at the bottom of the file list. */
  quickSearch: {
    label: 'Pikahaku',
    placeholder: 'Pikahaku…',
    prevMatch: 'Edellinen osuma (↑)',
    nextMatch: 'Seuraava osuma (↓)',
    toggleFilter: (isMac: boolean) =>
      isMac ? 'Suodata näkymä (Ctrl+S / ⌘S)' : 'Suodata näkymä (Ctrl+S)',
    close: 'Sulje pikahaku (Esc)',
    noMatch: 'Ei osumia',
    count: (current: number, total: number) => (current > 0 ? `${current} / ${total}` : `${total}`),
  },
  folderMenuFilter: 'Suodata kansioita…',
  folderMenuNoMatch: 'Ei osumia',
  menuHome: 'Koti',
  menuOtherTabs: (side: 'left' | 'right') =>
    side === 'left' ? 'Vasemman paneelin välilehdet' : 'Oikean paneelin välilehdet',
  menuFavorites: 'Suosikit',
  menuRecent: 'Viimeisimmät',
  menuConnected: 'yhdistetty',
  menuUnreachable: 'ei tavoitettavissa',
  menuEmpty: '(ei mitään)',
  emptyFolder: 'Tämä kansio on tyhjä.',
  noHits: 'Ei osumia (vielä).',
  /** Screen-reader prefix of a marked row. */
  marked: 'valittu, ',
  lossyName: 'Nimessä on virheellisiä merkkejä – siirtymistä ei vielä tueta',
  columns: {
    name: 'Nimi',
    ext: 'Tunn.',
    size: 'Koko',
    modified: 'Muokattu',
    folder: 'Kansio',
    path: 'Polku',
    group: 'Ryhmä',
    created: 'Luotu',
    accessed: 'Käytetty',
    attrs: 'Määritt.',
    type: 'Tyyppi',
  },
  /** The "Type" column (design 041 E2). */
  types: { folder: 'Kansio', link: 'Linkki', file: 'Tiedosto' },
  bytesTitle: (marked: number, total: number) =>
    `${formatCount(marked)} / ${formatCount(total)} tavua`,
  status: {
    in: '·',
    files,
    folders,
  },
};
