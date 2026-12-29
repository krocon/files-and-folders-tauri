import { num, type OPS_EN } from '../../features/ops/ops-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries, entriesAcc, errors, files as fileCount, folders, form } from './words';

export const ops: PartialTranslation<typeof OPS_EN> = {
  copy: 'Kopiraj',
  move: 'Premakni',
  entries: (n) => entries(n),
  counting: 'štetje…',
  counted: (files, dirs, size) => `${fileCount(files)}, ${folders(dirs)}, ${size}`,
  unreadable: (n) => ` (neberljivih: ${n})`,
  to: 'V mapo',
  suggestions: 'Predlogi',
  newName: 'Ime v ciljni mapi',
  ifExists: 'Če datoteka obstaja',
  conflictDefaults: {
    ask: 'Vprašaj',
    overwrite: 'Prepiši',
    skip: 'Preskoči',
    overwriteIfNewer: 'Prepiši, če je novejša',
    rename: 'Obdrži obe (novo ime)',
  },
  background: 'Izvedi v ozadju (hkrati z drugimi opravili)',
  sameNames: (names) =>
    `Elementi iz različnih map imajo enako ime (${names.slice(0, 5).join(', ')}${names.length > 5 ? ', …' : ''}) – v ciljni mapi se srečajo.`,
  sameNamesOverwrite:
    'Pri možnosti »Prepiši« poznejši element brez vprašanja zamenja prejšnjega z enakim imenom.',
  cancel: 'Prekliči',
  ctrlEnter: 'Ctrl/⌘+Enter začne · Esc prekliče',
  targetIsFile: 'Cilj je datoteka – izberite mapo.',
  sameFolder: 'Izvorna in ciljna mapa sta ista mapa – izberite drugo mapo ali novo ime.',
  sameFolderMulti: 'Izvorna in ciljna mapa sta ista mapa – izberite drugo mapo.',
  emptyTarget: 'Vnesite ciljno mapo.',

  deleteTitle: 'Izbriši',
  deletePermanentTitle: 'Trajno izbriši',
  deleteTrashMessage: (n) => `Želite premakniti ${entriesAcc(n)} v koš?`,
  /** `detail` (058): files and size once counted, e.g. "1,234 files, 4.2 GB". */
  deletePermanentMessage: (n, detail = '') =>
    `Želite trajno izbrisati ${entriesAcc(n, num(n))}${detail ? ` (${detail})` : ''}? Tega ni mogoče razveljaviti.`,
  filesAndSize: (files, size) => `${fileCount(files, num(files))}, ${size}`,
  sizeUnknown: 'neznano – štetje ni uspelo',
  noCountInArchive: 'v arhivih se ne šteje',
  trashHint: (n) => `Iz koša ${form(n, { one: 'ga', two: 'ju', other: 'jih' })} lahko obnovite.`,
  moreEntries: (n) => `… in še ${n}`,
  deleteSize: 'Velikost',
  sizeAtLeast: (size) => `najmanj ${size}`,
  countedSoFar: (n) => `Doslej prešteto: ${entries(n)} – štetje še poteka, izbrišete lahko že zdaj`,
  filesAndDirs: (files, dirs) => `${fileCount(files, num(files))}, ${folders(dirs, num(dirs))}`,
  toTrash: 'Premakni v koš',
  deletePermanent: 'Trajno izbriši',

  dangerTitle: 'Pozor',
  danger: (d) =>
    d === 'root'
      ? 'koren pogona ali nosilca'
      : d === 'home'
        ? 'vaša domača mapa'
        : 'sistemska mapa',
  dangerConfirm: 'Vem, kaj delam – vključi te poti',

  mkdirTitle: 'Ustvari mapo',
  mkdirLabel: 'Ime mape',
  mkdirHelp: 'a/b/c ustvari ugnezdene mape.',
  mkdirConfirm: 'Ustvari',
  createFileTitle: 'Ustvari datoteko',
  createFileLabel: 'Ime datoteke',
  createFileConfirm: 'Ustvari',
  renameTitle: 'Preimenuj',
  renameLabel: 'Novo ime',
  renameConfirm: 'Preimenuj',
  renameAnyway: 'Vseeno preimenuj',
  currentName: 'Trenutno ime',
  emptyName: 'Vnesite ime.',

  nothingSelected: 'Nič ni izbrano – označite elemente ali postavite kazalec na enega.',
  noFolder: 'To podokno ne prikazuje mape.',
  oneEntry: 'Za preimenovanje je potreben natanko en element.',
  finishedWithErrors: (title, n) => `${title}: ${errors(n)} – podrobnosti so v Opravilih.`,
  failed: (title, message) => `${title} – ni uspelo: ${message}`,
  otherPanel: 'Drugo podokno',
  thisPanel: 'To podokno',
  tabGroup: 'Zavihek',
  favouriteGroup: 'Priljubljena',
  recentGroup: 'Nedavna',
  /** Links (design 031 E8). */
  link: 'Ustvari povezavo',
  linkConfirm: 'Ustvari povezavo',
  linkName: 'Ime povezave',
  relative: 'Relativna povezava (ostane veljavna, če se vir in povezava premakneta skupaj)',
  ifLinkExists: 'Če ime obstaja',
  linkExists: {
    fail: 'Sporoči napako (nikoli ne zamenjaj)',
    keepBoth: 'Obdrži obe (novo ime)',
  },
  linkFromArchive: 'Povezav na elemente v arhivu ni mogoče ustvariti – najprej jih razširite.',
};
