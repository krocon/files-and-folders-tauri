import { translatable } from '../../core/i18n/i18n';
import { SYNC_DE } from './sync-texts.de';
import { SYNC_ES } from './sync-texts.es';
import { SYNC_FR } from './sync-texts.fr';
import { SYNC_PL } from './sync-texts.pl';
import { SYNC_RU } from './sync-texts.ru';

const files = (n: number) => (n === 1 ? '1 entry' : `${n} entries`);

/** Texts of the folder comparison and sync (design 036). */
export const SYNC_EN = {
  title: 'Synchronise folders',
  left: 'Left',
  right: 'Right',
  swap: 'Swap sides',
  recursive: 'Subfolders',
  content: 'Compare content',
  ignoreDate: 'Ignore date',
  tolerance: 'Tolerance (s)',
  ignoreHour: 'Ignore 1 h differences',
  ignoreCase: 'Ignore case',
  hidden: 'Hidden entries',
  filter: 'Files',
  filterPlaceholder: '* (all)',
  exclude: 'Skip',
  direction: 'Direction',
  modeBoth: 'Both ways',
  modeLeftToRight: 'Left → right',
  modeRightToLeft: 'Right → left',
  mirror: 'Delete extra entries on the target side',
  compare: 'Compare',
  stop: 'Stop',
  show: 'Show',
  viewEqual: '= equal',
  viewLeftNewer: '→ newer left',
  viewRightNewer: '← newer right',
  viewDiffers: '≠ different',
  viewOnlyLeft: 'only left',
  viewOnlyRight: 'only right',
  colLeft: 'Left',
  colSize: 'Size',
  colDate: 'Date',
  colAction: 'Action',
  colRight: 'Right',
  listLabel: 'Comparison result',
  running: (rows: number) => `Comparing … ${rows} entries`,
  result: (rows: number, diff: number, shown: number) =>
    `${files(rows)}, ${diff} differences · ${shown} shown`,
  truncated: 'Too many entries – the list is cut off.',
  unreadable: (n: number) => (n === 1 ? '1 entry not readable' : `${n} entries not readable`),
  noRows: 'The folders are equal.',
  deletesBlocked: 'nothing is deleted below folders that could not be read',
  notCompared: 'Press Compare to compare both folders.',
  allTo: 'Shown rows:',
  setRight: '→',
  setLeft: '←',
  setNone: 'nothing',
  setRightLabel: 'Copy all shown rows to the right',
  setLeftLabel: 'Copy all shown rows to the left',
  setNoneLabel: 'Do nothing with the shown rows',
  keysHelp: '→ / ← copy · Del delete · Space next action · = nothing',
  sums: (r: number, rb: string, l: number, lb: string, dl: number, dr: number) =>
    `→ ${files(r)} (${rb}) · ← ${files(l)} (${lb}) · delete left ${dl} · right ${dr}`,
  trash: 'Delete to the trash',
  synchronise: 'Synchronise…',
  close: 'Close',
  back: 'Back',
  start: 'Start',
  confirmTitle: 'Synchronise now?',
  confirmCopyRight: (n: number, bytes: string) => `Copy ${files(n)} (${bytes}) to the right`,
  confirmCopyLeft: (n: number, bytes: string) => `Copy ${files(n)} (${bytes}) to the left`,
  confirmDelete: (n: number, side: 'left' | 'right', trash: boolean) =>
    `Delete ${files(n)} on the ${side} ${trash ? '(to the trash)' : 'permanently'}`,
  confirmNothing: 'Nothing to do.',
  confirmDeleted: 'These entries will be deleted:',
  confirmMore: (n: number) => `… and ${n} more`,
  action: {
    copyToRight: 'copy to the right',
    copyToLeft: 'copy to the left',
    deleteLeft: 'delete left',
    deleteRight: 'delete right',
    none: 'nothing',
  },
  status: {
    equal: 'equal',
    leftNewer: 'newer left',
    rightNewer: 'newer right',
    differs: 'different',
    onlyLeft: 'only left',
    onlyRight: 'only right',
    kindMismatch: 'file against folder',
  },
  // reports
  noFolders: 'Both sides must show a folder',
  notHere: 'Not possible in archives, on servers or in result tabs',
  quickEqual: 'The folders are equal (top level)',
  quickMarked: (l: number, r: number) => `Marked: ${l} left, ${r} right`,
  synced: (done: number, failed: number) =>
    `Synchronised: ${files(done)}` + (failed > 0 ? `, ${failed} failed` : ''),
  syncFailed: (reason: string) => `Synchronising failed: ${reason}`,
  compareFailed: (reason: string) => `Comparing failed: ${reason}`,
};

export const SYNC_TEXTS = translatable('sync', SYNC_EN, {
  de: SYNC_DE,
  fr: SYNC_FR,
  es: SYNC_ES,
  pl: SYNC_PL,
  ru: SYNC_RU,
});
