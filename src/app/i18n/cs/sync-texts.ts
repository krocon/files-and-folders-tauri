import type { SYNC_EN } from '../../features/sync/sync-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries, entriesAcc, form, more } from './words';

/** Texty porovnání a synchronizace složek. */
export const sync: PartialTranslation<typeof SYNC_EN> = {
  title: 'Synchronizovat složky',
  left: 'Vlevo',
  right: 'Vpravo',
  swap: 'Prohodit strany',
  recursive: 'Podsložky',
  content: 'Porovnat obsah',
  ignoreDate: 'Ignorovat datum',
  tolerance: 'Tolerance (s)',
  ignoreHour: 'Ignorovat rozdíly 1 h',
  ignoreCase: 'Ignorovat velikost písmen',
  hidden: 'Skryté položky',
  filter: 'Soubory',
  filterPlaceholder: '* (vše)',
  exclude: 'Vynechat',
  direction: 'Směr',
  modeBoth: 'Oběma směry',
  modeLeftToRight: 'Vlevo → vpravo',
  modeRightToLeft: 'Vpravo → vlevo',
  mirror: 'Smazat na cílové straně položky navíc',
  compare: 'Porovnat',
  stop: 'Zastavit',
  show: 'Zobrazit',
  viewEqual: '= shodné',
  viewLeftNewer: '→ novější vlevo',
  viewRightNewer: '← novější vpravo',
  viewDiffers: '≠ rozdílné',
  viewOnlyLeft: 'jen vlevo',
  viewOnlyRight: 'jen vpravo',
  colLeft: 'Vlevo',
  colSize: 'Velikost',
  colDate: 'Datum',
  colAction: 'Akce',
  colRight: 'Vpravo',
  listLabel: 'Výsledek porovnání',
  running: (rows: number) => `Porovnávání … ${entries(rows)}`,
  result: (rows: number, diff: number, shown: number) =>
    `${entries(rows)}, ${diff} ${form(diff, { one: 'rozdíl', few: 'rozdíly', other: 'rozdílů' })} · zobrazeno ${shown}`,
  truncated: 'Příliš mnoho položek – seznam je zkrácený.',
  unreadable: (n: number) => `${entriesAcc(n)} nelze přečíst`,
  noRows: 'Složky jsou shodné.',
  deletesBlocked: 'pod složkami, které nebylo možné přečíst, se nic nemaže',
  notCompared: 'Tlačítkem Porovnat porovnáte obě složky.',
  allTo: 'Zobrazené řádky:',
  setRight: '→',
  setLeft: '←',
  setNone: 'nic',
  setRightLabel: 'Kopírovat všechny zobrazené řádky doprava',
  setLeftLabel: 'Kopírovat všechny zobrazené řádky doleva',
  setNoneLabel: 'Se zobrazenými řádky nic nedělat',
  keysHelp: '→ / ← kopírovat · Del smazat · mezerník další akce · = nic',
  sums: (r: number, rb: string, l: number, lb: string, dl: number, dr: number) =>
    `→ ${entries(r)} (${rb}) · ← ${entries(l)} (${lb}) · smazat vlevo ${dl} · vpravo ${dr}`,
  trash: 'Mazat do koše',
  synchronise: 'Synchronizovat…',
  close: 'Zavřít',
  back: 'Zpět',
  start: 'Spustit',
  confirmTitle: 'Synchronizovat nyní?',
  confirmCopyRight: (n: number, bytes: string) => `Kopírovat ${entriesAcc(n)} (${bytes}) doprava`,
  confirmCopyLeft: (n: number, bytes: string) => `Kopírovat ${entriesAcc(n)} (${bytes}) doleva`,
  confirmDelete: (n: number, side: 'left' | 'right', trash: boolean) => {
    const where = side === 'left' ? 'vlevo' : 'vpravo';
    return trash
      ? `Smazat ${entriesAcc(n)} ${where} (do koše)`
      : `Trvale smazat ${entriesAcc(n)} ${where}`;
  },
  confirmNothing: 'Není co dělat.',
  confirmDeleted: 'Tyto položky budou smazány:',
  confirmMore: (n: number) => `… a ${more(n)}`,
  action: {
    copyToRight: 'kopírovat doprava',
    copyToLeft: 'kopírovat doleva',
    deleteLeft: 'smazat vlevo',
    deleteRight: 'smazat vpravo',
    none: 'nic',
  },
  status: {
    equal: 'shodné',
    leftNewer: 'novější vlevo',
    rightNewer: 'novější vpravo',
    differs: 'rozdílné',
    onlyLeft: 'jen vlevo',
    onlyRight: 'jen vpravo',
    kindMismatch: 'soubor proti složce',
  },
  // reports
  noFolders: 'Obě strany musí zobrazovat složku',
  notHere: 'Není možné v archivech, na serverech ani na kartách výsledků',
  quickEqual: 'Složky jsou shodné (nejvyšší úroveň)',
  quickMarked: (l: number, r: number) => `Označeno: ${l} vlevo, ${r} vpravo`,
  synced: (done: number, failed: number) =>
    `Synchronizováno: ${entries(done)}` +
    (failed > 0
      ? `, ${failed} ${form(failed, { one: 'selhala', few: 'selhaly', other: 'selhalo' })}`
      : ''),
  syncFailed: (reason: string) => `Synchronizace se nezdařila: ${reason}`,
  compareFailed: (reason: string) => `Porovnání se nezdařilo: ${reason}`,
};
