import { num, type OPS_EN } from '../../features/ops/ops-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries, entriesAcc, errors, files as fileCount, folders } from './words';

/** Texts of the file operations (central for prompt 015). */
export const ops: PartialTranslation<typeof OPS_EN> = {
  copy: 'Kopiraj',
  move: 'Premjesti',
  entries: (n) => entries(n),
  counting: 'brojanje…',
  counted: (files, dirs, size) => `${fileCount(files)}, ${folders(dirs)}, ${size}`,
  unreadable: (n) => ` (nečitljivo: ${n})`,
  to: 'U mapu',
  suggestions: 'Prijedlozi',
  newName: 'Naziv u odredišnoj mapi',
  ifExists: 'Ako datoteka postoji',
  conflictDefaults: {
    ask: 'Pitaj',
    overwrite: 'Prebriši',
    skip: 'Preskoči',
    overwriteIfNewer: 'Prebriši ako je novija',
    rename: 'Zadrži obje (novi naziv)',
  },
  background: 'Izvodi u pozadini (usporedno s drugim zadacima)',
  sameNames: (names) =>
    `Stavke iz različitih mapa imaju isti naziv (${names.slice(0, 5).join(', ')}${names.length > 5 ? ', …' : ''}) – u odredišnoj mapi se sudaraju.`,
  sameNamesOverwrite:
    'Uz „Prebriši” kasnija stavka bez pitanja zamjenjuje raniju stavku istog naziva.',
  cancel: 'Odustani',
  ctrlEnter: 'Ctrl/⌘+Enter pokreće · Esc odustaje',
  targetIsFile: 'Odredište je datoteka – odaberite mapu.',
  sameFolder: 'Izvorna i odredišna mapa su iste – odaberite drugu mapu ili novi naziv.',
  sameFolderMulti: 'Izvorna i odredišna mapa su iste – odaberite drugu mapu.',
  emptyTarget: 'Unesite odredišnu mapu.',

  deleteTitle: 'Izbriši',
  deletePermanentTitle: 'Izbriši trajno',
  deleteTrashMessage: (n) => `Želite li premjestiti ${entriesAcc(n)} u smeće?`,
  /** `detail` (058): files and size once counted, e.g. "1,234 files, 4.2 GB". */
  deletePermanentMessage: (n, detail = '') =>
    `Želite li trajno izbrisati ${entriesAcc(n, num(n))}${detail ? ` (${detail})` : ''}? To se ne može poništiti.`,
  filesAndSize: (files, size) => `${fileCount(files, num(files))}, ${size}`,
  sizeUnknown: 'nepoznato – brojanje nije uspjelo',
  noCountInArchive: 'u arhivama se ne broji',
  trashHint: (n) => (n === 1 ? 'Možete je vratiti iz smeća.' : 'Možete ih vratiti iz smeća.'),
  moreEntries: (n) => `… i još ${n}`,
  deleteSize: 'Veličina',
  sizeAtLeast: (size) => `najmanje ${size}`,
  countedSoFar: (n) =>
    `Dosad prebrojano: ${entries(n)} – brojanje još traje, svejedno možete izbrisati`,
  filesAndDirs: (files, dirs) => `${fileCount(files, num(files))}, ${folders(dirs, num(dirs))}`,
  toTrash: 'Premjesti u smeće',
  deletePermanent: 'Izbriši trajno',

  dangerTitle: 'Oprez',
  danger: (d) =>
    d === 'root'
      ? 'korijen pogona ili volumena'
      : d === 'home'
        ? 'vaša osobna mapa'
        : 'mapa sustava',
  dangerConfirm: 'Znam što radim – uključi ove putanje',

  mkdirTitle: 'Stvori mapu',
  mkdirLabel: 'Naziv mape',
  mkdirHelp: 'a/b/c stvara ugniježđene mape.',
  mkdirConfirm: 'Stvori',
  createFileTitle: 'Stvori datoteku',
  createFileLabel: 'Naziv datoteke',
  createFileConfirm: 'Stvori',
  renameTitle: 'Preimenuj',
  renameLabel: 'Novi naziv',
  renameConfirm: 'Preimenuj',
  renameAnyway: 'Svejedno preimenuj',
  currentName: 'Trenutačni naziv',
  emptyName: 'Unesite naziv.',

  nothingSelected: 'Ništa nije odabrano – označite stavke ili postavite kursor na neku stavku.',
  noFolder: 'Ovaj panel ne prikazuje mapu.',
  oneEntry: 'Za preimenovanje je potrebna točno jedna stavka.',
  finishedWithErrors: (title, n) => `${title}: ${errors(n)} – pojedinosti u Zadacima.`,
  failed: (title, message) => `${title} – nije uspjelo: ${message}`,
  otherPanel: 'Drugi panel',
  thisPanel: 'Ovaj panel',
  tabGroup: 'Kartica',
  favouriteGroup: 'Favorit',
  recentGroup: 'Nedavno',
  /** Links (design 031 E8). */
  link: 'Stvori poveznicu',
  linkConfirm: 'Stvori poveznicu',
  linkName: 'Naziv poveznice',
  relative: 'Relativna poveznica (vrijedi i kad se izvor i poveznica premjeste zajedno)',
  ifLinkExists: 'Ako naziv postoji',
  linkExists: {
    fail: 'Prijavi pogrešku (nikad ne zamjenjuj)',
    keepBoth: 'Zadrži oboje (novi naziv)',
  },
  linkFromArchive: 'Na stavke u arhivi ne mogu se stvarati poveznice – najprije ih raspakirajte.',
};
