import { localeFor, type PartialTranslation } from '../../core/i18n/i18n';
import { formatCount } from '../../shared/format';
import type { TEXTS_EN } from '../../features/workspace/texts';
import { files, folders, form } from './words';

/** Texty hlavního okna. */
export const workspace: PartialTranslation<typeof TEXTS_EN> = {
  sideName: (side: 'left' | 'right') => (side === 'left' ? 'Levý panel' : 'Pravý panel'),
  pathLabel: (side: 'left' | 'right') =>
    side === 'left' ? 'Cesta, levý panel' : 'Cesta, pravý panel',
  tabsLabel: (side: 'left' | 'right') =>
    side === 'left' ? 'Karty, levý panel' : 'Karty, pravý panel',
  homeFolder: 'domovská složka',
  homeTitle: 'Domů',
  favoriteAdd: 'Přidat do oblíbených',
  favoriteRemove: 'Odebrat z oblíbených',
  newTab: 'Duplikovat kartu',
  closeTab: 'Zavřít kartu',
  tabMenu: {
    reload: 'Načíst znovu',
    close: 'Zavřít kartu',
    moveToOther: (side: 'left' | 'right') =>
      side === 'left' ? 'Přesunout kartu do pravého panelu' : 'Přesunout kartu do levého panelu',
    cloneToOther: (side: 'left' | 'right') =>
      side === 'left' ? 'Duplikovat kartu do pravého panelu' : 'Duplikovat kartu do levého panelu',
    moveLeft: 'Přesunout kartu doleva',
    moveRight: 'Přesunout kartu doprava',
    history: 'Historie',
  },
  tabDrag: {
    label: (copy: boolean, title: string, side: 'left' | 'right', position: number) =>
      `${copy ? 'Kopírovat' : 'Přesunout'} kartu ${title} → ${side === 'left' ? 'vlevo' : 'vpravo'}, pozice ${position}`,
    noTarget: (title: string) => `Karta ${title} – sem ji nelze umístit`,
    lastTab: (isMac: boolean) =>
      `Poslední karta strany zůstává – ${isMac ? '⌥' : 'Ctrl'}: zkopírovat ji`,
    full: 'Tato strana už má nejvyšší počet karet',
    hint: (isMac: boolean) => `${isMac ? '⌥' : 'Ctrl'}: kopírovat · Esc: zrušit`,
  },
  splitter: 'Dělicí čára panelů (dvojklik: 50 / 50)',
  dismiss: 'Skrýt',
  missing: {
    volume: (name: string) => `Disk „${name}“ není připojen.`,
    network: 'Složka nebyla na síťovém disku nalezena – možná je jen právě nedostupná.',
    removeFavorite: 'Odebrat z oblíbených',
    goTo: (name: string) => `Přejít na „${name}“`,
    retry: 'Zkusit znovu',
  },
  sessionLoadFailed: 'Uloženou relaci se nepodařilo načíst.',
  sessionSaveFailed: 'Relaci se nepodařilo uložit:',
  folderMemoryBroken: (bad: string | null) =>
    bad
      ? `Paměť složek (folder-memory.json) byla neplatná a zůstala uložena jako ${bad}; začíná se s prázdnou.`
      : 'Paměť složek (folder-memory.json) byla neplatná; začíná se s prázdnou a v této relaci se neukládá.',
  folderMemoryUnreadable:
    'Paměť složek (folder-memory.json) se nepodařilo přečíst; v této relaci se neukládá.',
  folderMemorySaveFailed: 'Paměť složek se nepodařilo uložit:',
  folderReplaced: (from: string, to: string) =>
    `Složka už neexistuje: ${from} – místo ní se zobrazuje ${to}.`,
  comingIn: (prompt: string) => `Přibude v promptu ${prompt}`,
  loading: 'Načítání…',
  slowFolder: 'Složka odpovídá pomalu…',
  cancelLoading: 'Zrušit',
  cancelHint: 'Esc',
  openCancelled: 'Otevírání složky bylo zrušeno.',
  retry: 'Zkusit znovu',
  refreshing: 'obnovování…',
  cachedAt: (at: Date) =>
    `stav z ${at.toLocaleTimeString(localeFor('cs'), { hour: '2-digit', minute: '2-digit' })} · kontrola…`,
  cachedTitle: (at: Date) =>
    `Zobrazeno z paměti (${at.toLocaleString(localeFor('cs'))}) – složka se znovu načítá. Mazání, přesouvání a přejmenování do té doby počká.`,
  cachedAnnounce: 'Zobrazeno z paměti, složka se kontroluje.',
  unchecked: 'složka se ještě kontroluje – zkuste to za chvíli znovu',
  unreadable: (n: number) =>
    `${n} ${form(n, { one: 'nečitelná', few: 'nečitelné', other: 'nečitelných' })}`,
  notWatched: (reason: string | null) =>
    reason === 'network' ? 'neobnovuje se automaticky (síťový disk)' : 'neobnovuje se automaticky',
  slowWatched: 'automatické obnovování pravidelným dotazováním',
  watchHint: 'Obnovte akcí Načíst znovu (Ctrl+R / ⌘R)',
  calculating: (n: number) =>
    n === 1 ? 'Výpočet velikosti složky…' : `Výpočet velikosti ${n} složek…`,
  hiddenMarked: (n: number) =>
    `+${n} ${form(n, { one: 'označená, ale skrytá filtrem', few: 'označené, ale skryté filtrem', other: 'označených, ale skrytých filtrem' })}`,
  removing: 'Odstraňuje se…',
  arriving: {
    row: 'Stahuje se – zatím to není soubor',
    processing: 'Staženo – zpracovává se…',
    of: (done: string, total: string) => `${done} z ${total}`,
    sofar: (done: string) => `zatím ${done}`,
  },
  runProgramTitle: 'Spustit program?',
  runProgramMessage: 'Tento soubor je program. Spusťte ho, jen pokud mu důvěřujete.',
  runProgramConfirm: 'Spustit',
  pathInput: 'Přejít na cestu',
  pathPlaceholder: 'Složka nebo soubor – soubor se otevře (Shift+Enter: jen přejít)',
  pathFieldHint:
    'Enter: přejde do složky; cesta k souboru ho také otevře jako dvojklik.\nShift+Enter: jen přejde na místo, nic se neotevře.\nEsc: zruší.',
  enterPathHint: (shortcut: string) =>
    (shortcut ? `Kliknutím zadáte cestu (${shortcut})` : 'Kliknutím zadáte cestu') +
    ' – cesta k souboru soubor otevře',
  folderMenu: 'Složky: domů, disky, karty druhého panelu, oblíbené, nedávné',
  showHidden: 'Zobrazit skryté soubory',
  filter: 'Filtr',
  filterPlaceholder: '*.txt -koncept',
  quickSearch: {
    label: 'Rychlé hledání',
    placeholder: 'Rychlé hledání…',
    prevMatch: 'Předchozí shoda (↑)',
    nextMatch: 'Další shoda (↓)',
    toggleFilter: (isMac: boolean) =>
      isMac ? 'Filtrovat zobrazení (Ctrl+S / ⌘S)' : 'Filtrovat zobrazení (Ctrl+S)',
    close: 'Zavřít rychlé hledání (Esc)',
    noMatch: 'Žádná shoda',
    count: (current: number, total: number) => (current > 0 ? `${current} / ${total}` : `${total}`),
  },
  folderMenuFilter: 'Filtrovat složky…',
  folderMenuNoMatch: 'Žádné shody',
  menuHome: 'Domů',
  menuOtherTabs: (side: 'left' | 'right') =>
    side === 'left' ? 'Karty levého panelu' : 'Karty pravého panelu',
  menuFavorites: 'Oblíbené',
  menuRecent: 'Nedávné',
  menuConnected: 'připojeno',
  menuUnreachable: 'nedostupné',
  menuEmpty: '(nic)',
  emptyFolder: 'Tato složka je prázdná.',
  noHits: '(Zatím) žádné výsledky.',
  marked: 'označeno, ',
  lossyName: 'Název obsahuje neplatné znaky – navigace zatím není podporována',
  columns: {
    name: 'Název',
    ext: 'Příp.',
    size: 'Velikost',
    modified: 'Změněno',
    folder: 'Složka',
    path: 'Cesta',
    group: 'Skupina',
    created: 'Vytvořeno',
    accessed: 'Přístup',
    attrs: 'Atr.',
    type: 'Typ',
  },
  types: { folder: 'Složka', link: 'Odkaz', file: 'Soubor' },
  bytesTitle: (marked: number, total: number) =>
    `${formatCount(marked)} / ${formatCount(total)} bajtů`,
  status: {
    in: 'v',
    files,
    folders,
  },
};
