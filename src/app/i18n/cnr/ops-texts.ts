import { num, type OPS_EN } from '../../features/ops/ops-texts';
import type { Danger } from '../../core/fs/fs.models';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { dirs, entries, entriesAcc, errors, files } from './words';

export const ops: PartialTranslation<typeof OPS_EN> = {
  copy: 'Kopiraj',
  move: 'Premjesti',
  entries: (n: number) => entries(n),
  counting: 'brojanje…',
  counted: (f: number, d: number, size: string) => `${files(f)}, ${dirs(d)}, ${size}`,
  unreadable: (n: number) => ` (nije čitljivo: ${n})`,
  to: 'U fasciklu',
  suggestions: 'Predlozi',
  newName: 'Ime u odredišnoj fascikli',
  ifExists: 'Ako datoteka postoji',
  conflictDefaults: {
    ask: 'Pitaj',
    overwrite: 'Zamijeni',
    skip: 'Preskoči',
    overwriteIfNewer: 'Zamijeni ako je novija',
    rename: 'Zadrži obje (novo ime)',
  },
  background: 'Pokreni u pozadini (pored drugih zadataka)',
  sameNames: (names: readonly string[]) =>
    `Stavke iz različitih fascikli imaju isto ime (${names.slice(0, 5).join(', ')}${names.length > 5 ? ', …' : ''}) – u odredišnoj fascikli će doći do sukoba.`,
  sameNamesOverwrite: 'Uz „Zamijeni“ kasnija stavka bez pitanja zamjenjuje raniju sa istim imenom.',
  cancel: 'Otkaži',
  ctrlEnter: 'Ctrl/⌘+Enter pokreće · Esc otkazuje',
  targetIsFile: 'Odredište je datoteka – izaberite fasciklu.',
  sameFolder: 'Izvorna i odredišna fascikla su iste – izaberite drugu fasciklu ili novo ime.',
  sameFolderMulti: 'Izvorna i odredišna fascikla su iste – izaberite drugu fasciklu.',
  emptyTarget: 'Unesite odredišnu fasciklu.',

  deleteTitle: 'Izbriši',
  deletePermanentTitle: 'Trajno izbriši',
  deleteTrashMessage: (n: number) => `Premjestiti ${entriesAcc(n)} u korpu za otpatke?`,
  deletePermanentMessage: (n: number, detail = '') =>
    `Trajno izbrisati ${entriesAcc(n, num(n))}${detail ? ` (${detail})` : ''}? Ovo se ne može opozvati.`,
  filesAndSize: (f: number, size: string) => `${files(f, num(f))}, ${size}`,
  sizeUnknown: 'nepoznato – brojanje nije uspjelo',
  noCountInArchive: 'ne broji se unutar arhiva',
  trashHint: (n: number) =>
    n === 1 ? 'Možete je vratiti iz korpe za otpatke.' : 'Možete ih vratiti iz korpe za otpatke.',
  moreEntries: (n: number) => `… i još ${n}`,
  deleteSize: 'Veličina',
  sizeAtLeast: (size: string) => `najmanje ${size}`,
  countedSoFar: (n: number) =>
    `do sada izbrojano: ${entries(n)} – brojanje još traje, ali već možete brisati`,
  filesAndDirs: (f: number, d: number) => `${files(f, num(f))}, ${dirs(d, num(d))}`,
  toTrash: 'Premjesti u korpu za otpatke',
  deletePermanent: 'Trajno izbriši',

  dangerTitle: 'Oprez',
  danger: (d: Danger) =>
    d === 'root'
      ? 'korijen diska ili volumena'
      : d === 'home'
        ? 'vaša lična fascikla'
        : 'sistemska fascikla',
  dangerConfirm: 'Znam šta radim – uključi i ove putanje',

  mkdirTitle: 'Napravi fasciklu',
  mkdirLabel: 'Ime fascikle',
  mkdirHelp: 'a/b/c pravi ugniježđene fascikle.',
  mkdirConfirm: 'Napravi',
  createFileTitle: 'Napravi datoteku',
  createFileLabel: 'Ime datoteke',
  createFileConfirm: 'Napravi',
  renameTitle: 'Preimenuj',
  renameLabel: 'Novo ime',
  renameConfirm: 'Preimenuj',
  renameAnyway: 'Ipak preimenuj',
  currentName: 'Trenutno ime',
  emptyName: 'Unesite ime.',

  nothingSelected: 'Ništa nije izabrano – označite stavke ili postavite kursor na neku.',
  noFolder: 'Ovaj panel ne prikazuje fasciklu.',
  oneEntry: 'Za preimenovanje je potrebna tačno jedna stavka.',
  finishedWithErrors: (title: string, n: number) =>
    `${title}: ${errors(n)} – detalji su u „Zadaci“.`,
  failed: (title: string, message: string) => `${title} – nije uspjelo: ${message}`,
  otherPanel: 'Drugi panel',
  thisPanel: 'Ovaj panel',
  tabGroup: 'Kartica',
  favouriteGroup: 'Omiljeno',
  recentGroup: 'Nedavno',
  link: 'Napravi vezu',
  linkConfirm: 'Napravi vezu',
  linkName: 'Ime veze',
  relative: 'Relativna veza (ostaje ispravna kada se izvor i veza premještaju zajedno)',
  ifLinkExists: 'Ako ime postoji',
  linkExists: {
    fail: 'Prijavi grešku (nikada ne zamjenjuj)',
    keepBoth: 'Zadrži obje (novo ime)',
  },
  linkFromArchive: 'Za stavke unutar arhive se ne mogu praviti veze – najprije ih raspakujte.',
};
