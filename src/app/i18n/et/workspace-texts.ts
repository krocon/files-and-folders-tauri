import { localeFor, type PartialTranslation } from '../../core/i18n/i18n';
import { formatCount } from '../../shared/format';
import type { TEXTS_EN } from '../../features/workspace/texts';

export const workspace: PartialTranslation<typeof TEXTS_EN> = {
  sideName: (side: 'left' | 'right') => (side === 'left' ? 'Vasak paneel' : 'Parem paneel'),
  pathLabel: (side: 'left' | 'right') =>
    side === 'left' ? 'Tee, vasak paneel' : 'Tee, parem paneel',
  tabsLabel: (side: 'left' | 'right') =>
    side === 'left' ? 'Vahekaardid, vasak paneel' : 'Vahekaardid, parem paneel',
  homeFolder: 'kodukaust',
  homeTitle: 'Kodukaust',
  favoriteAdd: 'Lisa lemmikutesse',
  favoriteRemove: 'Eemalda lemmikutest',
  newTab: 'Dubleeri vahekaart',
  closeTab: 'Sule vahekaart',
  tabMenu: {
    reload: 'Laadi uuesti',
    close: 'Sule vahekaart',
    moveToOther: (side: 'left' | 'right') =>
      side === 'left'
        ? 'Teisalda vahekaart paremale paneelile'
        : 'Teisalda vahekaart vasakule paneelile',
    cloneToOther: (side: 'left' | 'right') =>
      side === 'left'
        ? 'Dubleeri vahekaart paremale paneelile'
        : 'Dubleeri vahekaart vasakule paneelile',
    moveLeft: 'Nihuta vahekaarti vasakule',
    moveRight: 'Nihuta vahekaarti paremale',
    history: 'Ajalugu',
  },
  tabDrag: {
    label: (copy: boolean, title: string, side: 'left' | 'right', position: number) =>
      `${copy ? 'Kopeeri' : 'Teisalda'} vahekaart ${title} → ${side === 'left' ? 'vasakule' : 'paremale'}, koht ${position}`,
    noTarget: (title: string) => `Vahekaart ${title} – siia ei saa panna`,
    lastTab: (isMac: boolean) =>
      `Poole viimane vahekaart jääb paigale – ${isMac ? '⌥' : 'Ctrl'}: kopeeri see`,
    full: 'Sellel poolel on juba lubatud arv vahekaarte',
    hint: (isMac: boolean) => `${isMac ? '⌥' : 'Ctrl'}: kopeeri · Esc: loobu`,
  },
  splitter: 'Paneelide eraldaja (topeltklõps: 50 / 50)',
  dismiss: 'Sule',
  missing: {
    volume: (name: string) => `Draiv „${name}” pole ühendatud.`,
    network:
      'Võrgudraivilt ei leitud seda kausta – võimalik, et see pole lihtsalt praegu saadaval.',
    removeFavorite: 'Eemalda lemmikutest',
    goTo: (name: string) => `Mine kausta „${name}”`,
    retry: 'Proovi uuesti',
  },
  sessionLoadFailed: 'Salvestatud seanssi ei saanud laadida.',
  sessionSaveFailed: 'Seanssi ei saanud salvestada:',
  folderMemoryBroken: (bad: string | null) =>
    bad
      ? `Kaustamälu (folder-memory.json) oli vigane ja säilitati nimega ${bad}; alustatakse tühjalt.`
      : 'Kaustamälu (folder-memory.json) oli vigane; alustatakse tühjalt ja selles seansis seda ei salvestata.',
  folderMemoryUnreadable:
    'Kaustamälu (folder-memory.json) ei saanud lugeda; selles seansis seda ei salvestata.',
  folderMemorySaveFailed: 'Kaustamälu ei saanud salvestada:',
  folderReplaced: (from: string, to: string) =>
    `Kausta pole enam olemas: ${from} – selle asemel näidatakse: ${to}.`,
  comingIn: (prompt: string) => `Tulekul (viip ${prompt})`,
  loading: 'Laadimine…',
  slowFolder: 'Kaust reageerib aeglaselt…',
  cancelLoading: 'Katkesta',
  cancelHint: 'Esc',
  openCancelled: 'Kausta avamine katkestati.',
  retry: 'Proovi uuesti',
  refreshing: 'värskendamine…',
  cachedAt: (at: Date) =>
    `seisuga ${at.toLocaleTimeString(localeFor('et'), { hour: '2-digit', minute: '2-digit' })} · kontrollimine…`,
  cachedTitle: (at: Date) =>
    `Näidatakse mälust (${at.toLocaleString(localeFor('et'))}) – kausta loetakse uuesti. Kustutamine, teisaldamine ja ümbernimetamine ootavad seni.`,
  cachedAnnounce: 'Näidatakse mälust, kausta kontrollitakse.',
  unchecked: 'kausta alles kontrollitakse – proovige hetke pärast uuesti',
  unreadable: (n: number) => `loetamatuid: ${n}`,
  notWatched: (reason: string | null) =>
    reason === 'network'
      ? 'ei värskendata automaatselt (võrgudraiv)'
      : 'ei värskendata automaatselt',
  slowWatched: 'automaatne värskendamine pollimisega',
  watchHint: 'Laadige uuesti toiminguga „Laadi uuesti” (Ctrl+R / ⌘R)',
  calculating: (n: number) =>
    n === 1 ? 'Kausta suuruse arvutamine…' : `${n} kausta suuruse arvutamine…`,
  hiddenMarked: (n: number) => `+${n} märgitud, kuid välja filtreeritud`,
  removing: 'Eemaldatakse…',
  arriving: {
    row: 'Laaditakse alla – pole veel fail',
    processing: 'Alla laaditud – töödeldakse…',
    of: (done: string, total: string) => `${done} / ${total}`,
    sofar: (done: string) => `seni ${done}`,
  },
  runProgramTitle: 'Kas käivitada programm?',
  runProgramMessage: 'See fail on programm. Käivitage see ainult siis, kui seda usaldate.',
  runProgramConfirm: 'Käivita',
  pathInput: 'Mine asukohta',
  pathPlaceholder: 'Kaust või fail – fail avatakse (Shift+Enter: ainult mine sinna)',
  pathFieldHint:
    'Enter: mine kausta; faili tee avab ka faili nagu topeltklõps.\nShift+Enter: ainult mine sinna, midagi ei avata.\nEsc: loobu.',
  enterPathHint: (shortcut: string) =>
    (shortcut ? `Klõpsake tee sisestamiseks (${shortcut})` : 'Klõpsake tee sisestamiseks') +
    ' – faili tee avab faili',
  folderMenu: 'Kaustad: kodukaust, draivid, teise paneeli vahekaardid, lemmikud, hiljutised',
  showHidden: 'Näita peidetud faile',
  filter: 'Filter',
  filterPlaceholder: '*.txt -mustand',
  quickSearch: {
    label: 'Kiirotsing',
    placeholder: 'Kiirotsing…',
    prevMatch: 'Eelmine vaste (↑)',
    nextMatch: 'Järgmine vaste (↓)',
    toggleFilter: (isMac: boolean) =>
      isMac ? 'Filtreeri vaadet (Ctrl+S / ⌘S)' : 'Filtreeri vaadet (Ctrl+S)',
    close: 'Sule kiirotsing (Esc)',
    noMatch: 'Vasteid pole',
    count: (current: number, total: number) => (current > 0 ? `${current} / ${total}` : `${total}`),
  },
  folderMenuFilter: 'Filtreeri kaustu…',
  folderMenuNoMatch: 'Vasteid pole',
  menuHome: 'Kodukaust',
  menuOtherTabs: (side: 'left' | 'right') =>
    side === 'left' ? 'Vasaku paneeli vahekaardid' : 'Parema paneeli vahekaardid',
  menuFavorites: 'Lemmikud',
  menuRecent: 'Hiljutised',
  menuConnected: 'ühendatud',
  menuUnreachable: 'pole kättesaadav',
  menuEmpty: '(puuduvad)',
  emptyFolder: 'See kaust on tühi.',
  noHits: 'Vasteid (veel) pole.',
  marked: 'märgitud, ',
  lossyName: 'Nimes on lubamatuid märke – navigeerimist veel ei toetata',
  columns: {
    name: 'Nimi',
    ext: 'Laiend',
    size: 'Suurus',
    modified: 'Muudetud',
    folder: 'Kaust',
    path: 'Tee',
    group: 'Rühm',
    created: 'Loodud',
    accessed: 'Avatud',
    attrs: 'Atrib',
    type: 'Tüüp',
  },
  types: { folder: 'Kaust', link: 'Link', file: 'Fail' },
  bytesTitle: (marked: number, total: number) =>
    `${formatCount(marked)} / ${formatCount(total)} baiti`,
  status: {
    in: '·',
    files: (n: number) => (n === 1 ? '1 fail' : `${n} faili`),
    folders: (n: number) => (n === 1 ? '1 kaust' : `${n} kausta`),
  },
};
