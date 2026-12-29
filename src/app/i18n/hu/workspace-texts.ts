import { localeFor, type PartialTranslation } from '../../core/i18n/i18n';
import { formatCount } from '../../shared/format';
import type { TEXTS_EN } from '../../features/workspace/texts';

export const workspace: PartialTranslation<typeof TEXTS_EN> = {
  sideName: (side: 'left' | 'right') => (side === 'left' ? 'Bal panel' : 'Jobb panel'),
  pathLabel: (side: 'left' | 'right') =>
    side === 'left' ? 'Útvonal, bal panel' : 'Útvonal, jobb panel',
  tabsLabel: (side: 'left' | 'right') =>
    side === 'left' ? 'Lapok, bal panel' : 'Lapok, jobb panel',
  homeFolder: 'saját mappa',
  homeTitle: 'Saját mappa',
  favoriteAdd: 'Hozzáadás a kedvencekhez',
  favoriteRemove: 'Eltávolítás a kedvencek közül',
  newTab: 'Lap megkettőzése',
  closeTab: 'Lap bezárása',
  tabMenu: {
    reload: 'Újratöltés',
    close: 'Lap bezárása',
    moveToOther: (side: 'left' | 'right') =>
      side === 'left' ? 'Lap áthelyezése a jobb panelre' : 'Lap áthelyezése a bal panelre',
    cloneToOther: (side: 'left' | 'right') =>
      side === 'left' ? 'Lap megkettőzése a jobb panelen' : 'Lap megkettőzése a bal panelen',
    moveLeft: 'Lap mozgatása balra',
    moveRight: 'Lap mozgatása jobbra',
    history: 'Előzmények',
  },
  tabDrag: {
    label: (copy: boolean, title: string, side: 'left' | 'right', position: number) =>
      `${copy ? 'Lap másolása' : 'Lap áthelyezése'}: ${title} → ${side === 'left' ? 'bal' : 'jobb'} panel, ${position}. hely`,
    noTarget: (title: string) => `Lap: ${title} – ide nem lehet`,
    lastTab: (isMac: boolean) =>
      `Egy panel utolsó lapja a helyén marad – ${isMac ? '⌥' : 'Ctrl'}: másolás`,
    full: 'Azon a panelen már a lehető legtöbb lap van',
    hint: (isMac: boolean) => `${isMac ? '⌥' : 'Ctrl'}: másolás · Esc: mégse`,
  },
  splitter: 'Panelek elválasztója (dupla kattintás: 50 / 50)',
  dismiss: 'Bezárás',
  missing: {
    volume: (name: string) => `Ez a meghajtó nincs csatlakoztatva: „${name}”.`,
    network:
      'A mappa nem található a hálózati meghajtón – lehet, hogy csak pillanatnyilag nem érhető el.',
    removeFavorite: 'Eltávolítás a kedvencek közül',
    goTo: (name: string) => `Ugrás ide: „${name}”`,
    retry: 'Újrapróbálás',
  },
  sessionLoadFailed: 'A mentett munkamenetet nem sikerült betölteni.',
  sessionSaveFailed: 'A munkamenetet nem sikerült menteni:',
  folderMemoryBroken: (bad: string | null) =>
    bad
      ? `A mappamemória (folder-memory.json) érvénytelen volt, és ezen a néven maradt meg: ${bad}; most üresen indul.`
      : 'A mappamemória (folder-memory.json) érvénytelen volt; üresen indul, és ebben a munkamenetben nem kerül mentésre.',
  folderMemoryUnreadable:
    'A mappamemória (folder-memory.json) nem olvasható; ebben a munkamenetben nem kerül mentésre.',
  folderMemorySaveFailed: 'A mappamemóriát nem sikerült menteni:',
  folderReplaced: (from: string, to: string) =>
    `A mappa már nem létezik: ${from} – helyette ez látható: ${to}.`,
  comingIn: (prompt: string) => `Később érkezik (${prompt}. prompt)`,
  loading: 'Betöltés…',
  slowFolder: 'A mappa lassan válaszol…',
  cancelLoading: 'Megszakítás',
  cancelHint: 'Esc',
  openCancelled: 'A mappa megnyitása megszakítva.',
  retry: 'Újrapróbálás',
  refreshing: 'frissítés…',
  cachedAt: (at: Date) =>
    `állapot: ${at.toLocaleTimeString(localeFor('hu'), { hour: '2-digit', minute: '2-digit' })} · ellenőrzés…`,
  cachedTitle: (at: Date) =>
    `Memóriából megjelenítve (${at.toLocaleString(localeFor('hu'))}) – a mappa újraolvasása folyamatban. A törlés, az áthelyezés és az átnevezés addig várakozik.`,
  cachedAnnounce: 'Memóriából megjelenítve, a mappa ellenőrzése folyamatban.',
  unchecked: 'a mappa ellenőrzése még tart – próbálja újra egy pillanat múlva',
  unreadable: (n: number) => `${n} nem olvasható`,
  notWatched: (reason: string | null) =>
    reason === 'network'
      ? 'nincs automatikus frissítés (hálózati meghajtó)'
      : 'nincs automatikus frissítés',
  slowWatched: 'automatikus frissítés lekérdezéssel',
  watchHint: 'Újratöltés az Újratöltés művelettel (Ctrl+R / ⌘R)',
  calculating: (n: number) =>
    n === 1 ? 'Mappaméret kiszámítása…' : `${n} mappa méretének kiszámítása…`,
  hiddenMarked: (n: number) => `+${n} kijelölve, de a szűrő elrejti`,
  removing: 'Eltávolítás folyamatban…',
  arriving: {
    row: 'Letöltés folyamatban – még nem fájl',
    processing: 'Letöltve – feldolgozás…',
    of: (done: string, total: string) => `${done} / ${total}`,
    sofar: (done: string) => `eddig ${done}`,
  },
  runProgramTitle: 'Futtatja a programot?',
  runProgramMessage: 'Ez a fájl egy program. Csak akkor futtassa, ha megbízik benne.',
  runProgramConfirm: 'Futtatás',
  pathInput: 'Ugrás útvonalra',
  pathPlaceholder: 'Mappa vagy fájl – a fájl megnyílik (Shift+Enter: csak odaugrás)',
  pathFieldHint:
    'Enter: ugrás a mappába; a fájlútvonal a fájlt is megnyitja, mint egy dupla kattintás.\nShift+Enter: csak odaugrás, semmi sem nyílik meg.\nEsc: mégse.',
  enterPathHint: (shortcut: string) =>
    (shortcut
      ? `Kattintson egy útvonal megadásához (${shortcut})`
      : 'Kattintson egy útvonal megadásához') + ' – a fájlútvonal megnyitja a fájlt',
  folderMenu: 'Mappák: saját mappa, meghajtók, a másik panel lapjai, kedvencek, legutóbbiak',
  showHidden: 'Rejtett fájlok megjelenítése',
  filter: 'Szűrő',
  filterPlaceholder: '*.txt -vázlat',
  quickSearch: {
    label: 'Gyorskeresés',
    placeholder: 'Gyorskeresés…',
    prevMatch: 'Előző találat (↑)',
    nextMatch: 'Következő találat (↓)',
    toggleFilter: (isMac: boolean) =>
      isMac ? 'Nézet szűrése (Ctrl+S / ⌘S)' : 'Nézet szűrése (Ctrl+S)',
    close: 'Gyorskeresés bezárása (Esc)',
    noMatch: 'Nincs találat',
    count: (current: number, total: number) => (current > 0 ? `${current} / ${total}` : `${total}`),
  },
  folderMenuFilter: 'Mappák szűrése…',
  folderMenuNoMatch: 'Nincs találat',
  menuHome: 'Saját mappa',
  menuOtherTabs: (side: 'left' | 'right') =>
    side === 'left' ? 'A bal panel lapjai' : 'A jobb panel lapjai',
  menuFavorites: 'Kedvencek',
  menuRecent: 'Legutóbbiak',
  menuConnected: 'kapcsolódva',
  menuUnreachable: 'nem érhető el',
  menuEmpty: '(nincs)',
  emptyFolder: 'Ez a mappa üres.',
  noHits: '(Még) nincs találat.',
  marked: 'kijelölve, ',
  lossyName: 'A név érvénytelen karaktereket tartalmaz – a megnyitása még nem támogatott',
  columns: {
    name: 'Név',
    ext: 'Kit.',
    size: 'Méret',
    modified: 'Módosítva',
    folder: 'Mappa',
    path: 'Útvonal',
    group: 'Csoport',
    created: 'Létrehozva',
    accessed: 'Hozzáférés',
    attrs: 'Attr.',
    type: 'Típus',
  },
  types: { folder: 'Mappa', link: 'Hivatkozás', file: 'Fájl' },
  bytesTitle: (marked: number, total: number) =>
    `${formatCount(marked)} / ${formatCount(total)} bájt`,
  status: {
    in: '·',
    files: (n: number) => `${n} fájl`,
    folders: (n: number) => `${n} mappa`,
  },
};
