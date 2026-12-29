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
  unreadable: (n: number) => ` (nečitljivo: ${n})`,
  to: 'U fasciklu',
  suggestions: 'Prijedlozi',
  newName: 'Ime u odredišnoj fascikli',
  ifExists: 'Ako datoteka postoji',
  conflictDefaults: {
    ask: 'Pitaj',
    overwrite: 'Prepiši',
    skip: 'Preskoči',
    overwriteIfNewer: 'Prepiši ako je novija',
    rename: 'Zadrži obje (novo ime)',
  },
  background: 'Izvršavaj u pozadini (uz druge zadatke)',
  sameNames: (names: readonly string[]) =>
    `Stavke iz različitih fascikli imaju isto ime (${names.slice(0, 5).join(', ')}${names.length > 5 ? ', …' : ''}) – u odredišnoj fascikli se sudaraju.`,
  sameNamesOverwrite: 'Uz „Prepiši” kasnija stavka zamjenjuje raniju istog imena bez pitanja.',
  cancel: 'Otkaži',
  ctrlEnter: 'Ctrl/⌘+Enter pokreće · Esc otkazuje',
  targetIsFile: 'Odredište je datoteka – izaberite fasciklu.',
  sameFolder: 'Izvorna i odredišna fascikla su iste – izaberite drugu fasciklu ili novo ime.',
  sameFolderMulti: 'Izvorna i odredišna fascikla su iste – izaberite drugu fasciklu.',
  emptyTarget: 'Unesite odredišnu fasciklu.',

  deleteTitle: 'Izbriši',
  deletePermanentTitle: 'Izbriši trajno',
  deleteTrashMessage: (n: number) => `Premjestiti ${entriesAcc(n)} u smeće?`,
  /** `detail` (058): files and size once counted, e.g. "1,234 files, 4.2 GB". */
  deletePermanentMessage: (n: number, detail = '') =>
    `Trajno izbrisati ${entriesAcc(n, num(n))}${detail ? ` (${detail})` : ''}? Ovo se ne može poništiti.`,
  filesAndSize: (f: number, size: string) => `${files(f, num(f))}, ${size}`,
  sizeUnknown: 'nepoznato – brojanje nije uspjelo',
  noCountInArchive: 'unutar arhiva se ne broji',
  trashHint: (n: number) =>
    n === 1 ? 'Možete je vratiti iz smeća.' : 'Možete ih vratiti iz smeća.',
  moreEntries: (n: number) => `… i još ${n}`,
  deleteSize: 'Veličina',
  sizeAtLeast: (size: string) => `najmanje ${size}`,
  countedSoFar: (n: number) =>
    `dosad izbrojano: ${entries(n)} – brojanje još traje, brisati možete i sada`,
  filesAndDirs: (f: number, d: number) => `${files(f, num(f))}, ${dirs(d, num(d))}`,
  toTrash: 'Premjesti u smeće',
  deletePermanent: 'Izbriši trajno',

  dangerTitle: 'Oprez',
  danger: (d: Danger) =>
    d === 'root'
      ? 'korijen diska ili volumena'
      : d === 'home'
        ? 'vaša lična fascikla'
        : 'sistemska fascikla',
  dangerConfirm: 'Znam šta radim – uključi i ove putanje',

  mkdirTitle: 'Kreiraj fasciklu',
  mkdirLabel: 'Ime fascikle',
  mkdirHelp: 'a/b/c kreira fascikle jednu u drugoj.',
  mkdirConfirm: 'Kreiraj',
  createFileTitle: 'Kreiraj datoteku',
  createFileLabel: 'Ime datoteke',
  createFileConfirm: 'Kreiraj',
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
    `${title}: ${errors(n)} – detalji su u Zadacima.`,
  failed: (title: string, message: string) => `${title} – nije uspjelo: ${message}`,
  otherPanel: 'Drugi panel',
  thisPanel: 'Ovaj panel',
  tabGroup: 'Kartica',
  favouriteGroup: 'Favorit',
  recentGroup: 'Nedavno',
  /** Links (design 031 E8). */
  link: 'Kreiraj link',
  linkConfirm: 'Kreiraj link',
  linkName: 'Ime linka',
  relative: 'Relativni link (ostaje ispravan kad se izvor i link premjeste zajedno)',
  ifLinkExists: 'Ako ime postoji',
  linkExists: {
    fail: 'Prijavi grešku (nikada ne zamjenjuj)',
    keepBoth: 'Zadrži oboje (novo ime)',
  },
  linkFromArchive: 'Za stavke unutar arhive ne mogu se kreirati linkovi – prvo ih raspakujte.',
};
