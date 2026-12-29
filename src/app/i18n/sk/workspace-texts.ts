import { localeFor, type PartialTranslation } from '../../core/i18n/i18n';
import { formatCount } from '../../shared/format';
import type { TEXTS_EN } from '../../features/workspace/texts';
import { form } from './words';

/**
 * User-facing texts of the window skeleton, kept in one place so that prompt
 * 015 (i18n) can translate them.
 */
export const workspace: PartialTranslation<typeof TEXTS_EN> = {
  sideName: (side: 'left' | 'right') => (side === 'left' ? 'Ľavý panel' : 'Pravý panel'),
  pathLabel: (side: 'left' | 'right') =>
    side === 'left' ? 'Cesta, ľavý panel' : 'Cesta, pravý panel',
  tabsLabel: (side: 'left' | 'right') =>
    side === 'left' ? 'Karty, ľavý panel' : 'Karty, pravý panel',
  homeFolder: 'domovský priečinok',
  homeTitle: 'Domov',
  favoriteAdd: 'Pridať medzi obľúbené',
  favoriteRemove: 'Odobrať z obľúbených',
  newTab: 'Duplikovať kartu',
  closeTab: 'Zavrieť kartu',
  tabMenu: {
    reload: 'Načítať znova',
    close: 'Zavrieť kartu',
    moveToOther: (side: 'left' | 'right') =>
      side === 'left' ? 'Presunúť kartu do pravého panela' : 'Presunúť kartu do ľavého panela',
    cloneToOther: (side: 'left' | 'right') =>
      side === 'left' ? 'Duplikovať kartu do pravého panela' : 'Duplikovať kartu do ľavého panela',
    moveLeft: 'Posunúť kartu doľava',
    moveRight: 'Posunúť kartu doprava',
    history: 'História',
  },
  /** Dragging tabs (design 031 E2–E4). */
  tabDrag: {
    label: (copy: boolean, title: string, side: 'left' | 'right', position: number) =>
      `${copy ? 'Kopírovať' : 'Presunúť'} kartu ${title} → ${side === 'left' ? 'vľavo' : 'vpravo'}, pozícia ${position}`,
    noTarget: (title: string) => `Karta ${title} – tu nie je cieľ`,
    lastTab: (isMac: boolean) =>
      `Posledná karta strany zostáva – ${isMac ? '⌥' : 'Ctrl'}: kopírovať ju`,
    full: 'Táto strana už má najvyšší možný počet kariet',
    hint: (isMac: boolean) => `${isMac ? '⌥' : 'Ctrl'}: kopírovať · Esc: zrušiť`,
  },
  splitter: 'Oddeľovač panelov (dvojité kliknutie: 50 / 50)',
  dismiss: 'Skryť',
  /** A folder that is not there (a favourite, a recent folder): ways out in the error banner. */
  missing: {
    volume: (name: string) => `Disk „${name}“ nie je pripojený.`,
    network: 'Priečinok sa na sieťovom disku nenašiel – možno je iba momentálne nedostupný.',
    removeFavorite: 'Odobrať z obľúbených',
    goTo: (name: string) => `Prejsť na „${name}“`,
    retry: 'Skúsiť znova',
  },
  sessionLoadFailed: 'Uloženú reláciu sa nepodarilo načítať.',
  sessionSaveFailed: 'Reláciu sa nepodarilo uložiť:',
  /** Design 027: `folder-memory.json`. */
  folderMemoryBroken: (bad: string | null) =>
    bad
      ? `Pamäť priečinkov (folder-memory.json) bola neplatná a zostala uložená ako ${bad}; začína sa s prázdnou.`
      : 'Pamäť priečinkov (folder-memory.json) bola neplatná; začína sa s prázdnou a v tejto relácii sa neuloží.',
  folderMemoryUnreadable:
    'Pamäť priečinkov (folder-memory.json) sa nepodarilo prečítať; v tejto relácii sa neuloží.',
  folderMemorySaveFailed: 'Pamäť priečinkov sa nepodarilo uložiť:',
  folderReplaced: (from: string, to: string) =>
    `Priečinok už neexistuje: ${from} – namiesto neho sa zobrazuje ${to}.`,
  comingIn: (prompt: string) => `Pribudne v kroku ${prompt}`,
  loading: 'Načítava sa…',
  /** Design 029 E4/E5: a folder that is slow to open. */
  slowFolder: 'Priečinok odpovedá pomaly…',
  cancelLoading: 'Zrušiť',
  cancelHint: 'Esc',
  openCancelled: 'Otváranie priečinka bolo zrušené.',
  retry: 'Skúsiť znova',
  refreshing: 'obnovuje sa…',
  /** Design 030 E3/E4: a listing from the cache, not checked yet. */
  cachedAt: (at: Date) =>
    `stav o ${at.toLocaleTimeString(localeFor('sk'), { hour: '2-digit', minute: '2-digit' })} · kontroluje sa…`,
  cachedTitle: (at: Date) =>
    `Zobrazené z pamäte (${at.toLocaleString(localeFor('sk'))}) – priečinok sa číta znova. Odstránenie, presunutie a premenovanie dovtedy počkajú.`,
  cachedAnnounce: 'Zobrazené z pamäte, priečinok sa kontroluje.',
  unchecked: 'priečinok sa ešte kontroluje – skúste to o chvíľu znova',
  unreadable: (n: number) =>
    `${n} ${form(n, { one: 'nečitateľná', few: 'nečitateľné', other: 'nečitateľných' })}`,
  /** Folder watching (design 012 E2). */
  notWatched: (reason: string | null) =>
    reason === 'network' ? 'neobnovuje sa automaticky (sieťový disk)' : 'neobnovuje sa automaticky',
  slowWatched: 'automatické obnovovanie pravidelným dopytovaním',
  watchHint: 'Obnovíte akciou Načítať znova (Ctrl+R / ⌘R)',
  calculating: (n: number) =>
    n === 1 ? 'Počíta sa veľkosť priečinka…' : `Počítajú sa veľkosti ${n} priečinkov…`,
  hiddenMarked: (n: number) =>
    `+${n} ${form(n, {
      one: 'označená, ale odfiltrovaná',
      few: 'označené, ale odfiltrované',
      other: 'označených, ale odfiltrovaných',
    })}`,
  removing: 'Odstraňuje sa…',
  /** The row of a file a download is writing (setting `view.downloadRows`). */
  arriving: {
    row: 'Sťahuje sa – zatiaľ to nie je súbor',
    processing: 'Stiahnuté – spracúva sa…',
    of: (done: string, total: string) => `${done} z ${total}`,
    sofar: (done: string) => `zatiaľ ${done}`,
  },
  runProgramTitle: 'Spustiť program?',
  runProgramMessage: 'Tento súbor je program. Spustite ho, iba ak mu dôverujete.',
  runProgramConfirm: 'Spustiť',
  pathInput: 'Prejsť na cestu',
  /** Tooltip of the breadcrumbs' free area (053). */
  /** Placeholder of the path field (079): what Enter does with a file path. */
  pathPlaceholder: 'Priečinok alebo súbor – súbor sa otvorí (Shift+Enter: iba tam prejsť)',
  /** Tooltip of the path field (079). */
  pathFieldHint:
    'Enter: prejsť do priečinka; pri ceste k súboru sa súbor aj otvorí ako pri dvojitom kliknutí.\nShift+Enter: iba tam prejsť, nič sa neotvorí.\nEsc: zrušiť.',
  enterPathHint: (shortcut: string) =>
    (shortcut ? `Kliknutím zadáte cestu (${shortcut})` : 'Kliknutím zadáte cestu') +
    ' – cesta k súboru súbor otvorí',
  folderMenu: 'Priečinky: domov, disky, karty druhého panela, obľúbené, nedávne',
  showHidden: 'Zobraziť skryté súbory',
  filter: 'Filter',
  filterPlaceholder: '*.txt -návrh',
  /** Total Commander-style Quick Search bar at the bottom of the file list. */
  quickSearch: {
    label: 'Rýchle hľadanie',
    placeholder: 'Rýchle hľadanie…',
    prevMatch: 'Predchádzajúci výskyt (↑)',
    nextMatch: 'Nasledujúci výskyt (↓)',
    toggleFilter: (isMac: boolean) =>
      isMac ? 'Filtrovať zobrazenie (Ctrl+S / ⌘S)' : 'Filtrovať zobrazenie (Ctrl+S)',
    close: 'Zavrieť rýchle hľadanie (Esc)',
    noMatch: 'Žiadny výskyt',
    count: (current: number, total: number) => (current > 0 ? `${current} / ${total}` : `${total}`),
  },
  folderMenuFilter: 'Filtrovať priečinky…',
  folderMenuNoMatch: 'Žiadna zhoda',
  menuHome: 'Domov',
  menuOtherTabs: (side: 'left' | 'right') =>
    side === 'left' ? 'Karty ľavého panela' : 'Karty pravého panela',
  menuFavorites: 'Obľúbené',
  menuRecent: 'Nedávne',
  menuConnected: 'pripojené',
  menuUnreachable: 'nedostupné',
  menuEmpty: '(žiadne)',
  emptyFolder: 'Tento priečinok je prázdny.',
  noHits: '(Zatiaľ) žiadne výsledky.',
  /** Screen-reader prefix of a marked row. */
  marked: 'označené, ',
  lossyName: 'Názov obsahuje neplatné znaky – prechod naň zatiaľ nie je podporovaný',
  columns: {
    name: 'Názov',
    ext: 'Príp.',
    size: 'Veľkosť',
    modified: 'Zmenené',
    folder: 'Priečinok',
    path: 'Cesta',
    group: 'Skupina',
    created: 'Vytvorené',
    accessed: 'Prístup',
    attrs: 'Atr.',
    type: 'Typ',
  },
  /** The "Type" column (design 041 E2). */
  types: { folder: 'Priečinok', link: 'Odkaz', file: 'Súbor' },
  bytesTitle: (marked: number, total: number) =>
    `${formatCount(marked)} / ${formatCount(total)} ${form(total, {
      one: 'bajt',
      few: 'bajty',
      other: 'bajtov',
    })}`,
  status: {
    in: 'v',
    // after "v": "v 3 / 12 súboroch, 1 / 5 priečinkoch"
    files: (n: number) => `${n} ${form(n, { one: 'súbore', other: 'súboroch' })}`,
    folders: (n: number) => `${n} ${form(n, { one: 'priečinku', other: 'priečinkoch' })}`,
  },
};
