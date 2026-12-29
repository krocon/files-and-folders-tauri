import { localeFor, type PartialTranslation } from '../../core/i18n/i18n';
import { formatCount } from '../../shared/format';
import type { TEXTS_EN } from '../../features/workspace/texts';
import { fileWord, folderWord, form } from './words';

/** User-facing texts of the window skeleton. */
export const workspace: PartialTranslation<typeof TEXTS_EN> = {
  sideName: (side: 'left' | 'right') => (side === 'left' ? 'Vinstra spjald' : 'Hægra spjald'),
  pathLabel: (side: 'left' | 'right') =>
    side === 'left' ? 'Slóð, vinstra spjald' : 'Slóð, hægra spjald',
  tabsLabel: (side: 'left' | 'right') =>
    side === 'left' ? 'Flipar, vinstra spjald' : 'Flipar, hægra spjald',
  homeFolder: 'heimamappa',
  homeTitle: 'Heimamappa',
  favoriteAdd: 'Setja í eftirlæti',
  favoriteRemove: 'Fjarlægja úr eftirlæti',
  newTab: 'Klóna flipa',
  closeTab: 'Loka flipa',
  tabMenu: {
    reload: 'Endurlesa',
    close: 'Loka flipa',
    moveToOther: (side: 'left' | 'right') =>
      side === 'left' ? 'Færa flipa á hægra spjald' : 'Færa flipa á vinstra spjald',
    cloneToOther: (side: 'left' | 'right') =>
      side === 'left' ? 'Klóna flipa á hægra spjald' : 'Klóna flipa á vinstra spjald',
    moveLeft: 'Færa flipa til vinstri',
    moveRight: 'Færa flipa til hægri',
    history: 'Ferill',
  },
  /** Dragging tabs (design 031 E2–E4). */
  tabDrag: {
    label: (copy: boolean, title: string, side: 'left' | 'right', position: number) =>
      `${copy ? 'Afrita' : 'Færa'} flipann ${title} → ${side === 'left' ? 'vinstra megin' : 'hægra megin'}, sæti ${position}`,
    noTarget: (title: string) => `Flipinn ${title} – ekki hægt að sleppa hér`,
    lastTab: (isMac: boolean) =>
      `Síðasti flipinn á hvorri hlið verður eftir – ${isMac ? '⌥' : 'Ctrl'}: afrita hann`,
    full: 'Sú hlið er þegar með hámarksfjölda flipa',
    hint: (isMac: boolean) => `${isMac ? '⌥' : 'Ctrl'}: afrita · Esc: hætta við`,
  },
  splitter: 'Skil milli spjalda (tvísmellur: 50 / 50)',
  dismiss: 'Loka',
  /** A folder that is not there (a favourite, a recent folder): ways out in the error banner. */
  missing: {
    volume: (name: string) => `Drifið „${name}“ er ekki tengt.`,
    network: 'Mappan fannst ekki á netdrifinu – hugsanlega er hún aðeins ótiltæk í augnablikinu.',
    removeFavorite: 'Fjarlægja úr eftirlæti',
    goTo: (name: string) => `Fara í „${name}“`,
    retry: 'Reyna aftur',
  },
  sessionLoadFailed: 'Ekki tókst að hlaða inn vistuðu setunni.',
  sessionSaveFailed: 'Ekki tókst að vista setuna:',
  /** Design 027: `folder-memory.json`. */
  folderMemoryBroken: (bad: string | null) =>
    bad
      ? `Möppuminnið (folder-memory.json) var ógilt og var geymt sem ${bad}; það byrjar tómt.`
      : 'Möppuminnið (folder-memory.json) var ógilt; það byrjar tómt og er ekki vistað í þessari setu.',
  folderMemoryUnreadable:
    'Ekki var hægt að lesa möppuminnið (folder-memory.json); það er ekki vistað í þessari setu.',
  folderMemorySaveFailed: 'Ekki tókst að vista möppuminnið:',
  folderReplaced: (from: string, to: string) =>
    `Mappan er ekki lengur til: ${from} – sýni ${to} í staðinn.`,
  comingIn: (prompt: string) => `Væntanlegt í áfanga ${prompt}`,
  loading: 'Hleð inn…',
  /** Design 029 E4/E5: a folder that is slow to open. */
  slowFolder: 'Mappan er lengi að svara…',
  cancelLoading: 'Hætta við',
  cancelHint: 'Esc',
  openCancelled: 'Hætt var við að opna möppuna.',
  retry: 'Reyna aftur',
  refreshing: 'uppfæri…',
  /** Design 030 E3/E4: a listing from the cache, not checked yet. */
  cachedAt: (at: Date) =>
    `frá kl. ${at.toLocaleTimeString(localeFor('is'), { hour: '2-digit', minute: '2-digit' })} · athuga…`,
  cachedTitle: (at: Date) =>
    `Sýnt úr minni (${at.toLocaleString(localeFor('is'))}) – verið er að lesa möppuna aftur. Eyðing, færsla og endurnefning bíða þangað til.`,
  cachedAnnounce: 'Sýnt úr minni, athuga möppuna.',
  unchecked: 'enn er verið að athuga möppuna – reyndu aftur eftir andartak',
  unreadable: (n: number) => `${n} ${form(n, { one: 'ólæsilegt', other: 'ólæsileg' })}`,
  /** Folder watching (design 012 E2). */
  notWatched: (reason: string | null) =>
    reason === 'network' ? 'ekki uppfært sjálfkrafa (netdrif)' : 'ekki uppfært sjálfkrafa',
  slowWatched: 'sjálfvirk uppfærsla með reglulegri athugun',
  watchHint: 'Uppfærðu með aðgerðinni Endurlesa (Ctrl+R / ⌘R)',
  calculating: (n: number) =>
    n === 1
      ? 'Reikna möppustærð…'
      : `Reikna ${n} ${form(n, { one: 'möppustærð', other: 'möppustærðir' })}…`,
  hiddenMarked: (n: number) => `+${n} merkt en ekki sýnd vegna síu`,
  removing: 'Verið er að fjarlægja…',
  /** The row of a file a download is writing (setting `view.downloadRows`). */
  arriving: {
    row: 'Verið er að sækja – ekki orðin að skrá enn',
    processing: 'Sótt – í vinnslu…',
    of: (done: string, total: string) => `${done} af ${total}`,
    sofar: (done: string) => `${done} hingað til`,
  },
  runProgramTitle: 'Keyra forrit?',
  runProgramMessage: 'Þessi skrá er forrit. Keyrðu það aðeins ef þú treystir því.',
  runProgramConfirm: 'Keyra',
  pathInput: 'Fara á slóð',
  /** Placeholder of the path field (079): what Enter does with a file path. */
  pathPlaceholder: 'Mappa eða skrá – skrá er opnuð (Shift+Enter: aðeins fara þangað)',
  /** Tooltip of the path field (079). */
  pathFieldHint:
    'Enter: fara í möppuna; slóð á skrá opnar líka skrána eins og tvísmellur.\nShift+Enter: aðeins fara þangað, ekkert er opnað.\nEsc: hætta við.',
  enterPathHint: (shortcut: string) =>
    (shortcut ? `Smelltu til að slá inn slóð (${shortcut})` : 'Smelltu til að slá inn slóð') +
    ' – slóð á skrá opnar skrána',
  folderMenu: 'Möppur: heimamappa, drif, flipar hins spjaldsins, eftirlæti, nýlegt',
  showHidden: 'Sýna faldar skrár',
  filter: 'Sía',
  filterPlaceholder: '*.txt -drög',
  /** Total Commander-style Quick Search bar at the bottom of the file list. */
  quickSearch: {
    label: 'Flýtileit',
    placeholder: 'Flýtileit…',
    prevMatch: 'Fyrri samsvörun (↑)',
    nextMatch: 'Næsta samsvörun (↓)',
    toggleFilter: (isMac: boolean) =>
      isMac ? 'Sía listann (Ctrl+S / ⌘S)' : 'Sía listann (Ctrl+S)',
    close: 'Loka flýtileit (Esc)',
    noMatch: 'Engin samsvörun',
    count: (current: number, total: number) => (current > 0 ? `${current} / ${total}` : `${total}`),
  },
  folderMenuFilter: 'Sía möppur…',
  folderMenuNoMatch: 'Ekkert passar',
  menuHome: 'Heimamappa',
  menuOtherTabs: (side: 'left' | 'right') =>
    side === 'left' ? 'Flipar vinstra spjaldsins' : 'Flipar hægra spjaldsins',
  menuFavorites: 'Eftirlæti',
  menuRecent: 'Nýlegt',
  menuConnected: 'tengt',
  menuUnreachable: 'næst ekki samband',
  menuEmpty: '(ekkert)',
  emptyFolder: 'Þessi mappa er tóm.',
  noHits: 'Engar niðurstöður (enn).',
  /** Screen-reader prefix of a marked row. */
  marked: 'merkt, ',
  lossyName: 'Nafnið inniheldur ógild stafatákn – ekki er enn hægt að opna slíkar möppur',
  columns: {
    name: 'Nafn',
    ext: 'Ending',
    size: 'Stærð',
    modified: 'Breytt',
    folder: 'Mappa',
    path: 'Slóð',
    group: 'Hópur',
    created: 'Stofnað',
    accessed: 'Opnað',
    attrs: 'Eigindi',
    type: 'Tegund',
  },
  /** The "Type" column (design 041 E2). */
  types: { folder: 'Mappa', link: 'Tengill', file: 'Skrá' },
  bytesTitle: (marked: number, total: number) =>
    `${formatCount(marked)} / ${formatCount(total)} bæti`,
  status: {
    in: 'í',
    files: (n: number) => `${n} ${fileWord(n)}`,
    folders: (n: number) => `${n} ${folderWord(n)}`,
  },
};
