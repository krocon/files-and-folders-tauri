import { num, type OPS_EN } from '../../features/ops/ops-texts';
import type { Danger } from '../../core/fs/fs.models';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted, entries, errors, files as countFiles, folders, form } from './words';

export const ops: PartialTranslation<typeof OPS_EN> = {
  copy: 'Copiază',
  move: 'Mută',
  entries: (n: number) => entries(n),
  counting: 'se numără…',
  counted: (files: number, dirs: number, size: string) =>
    `${countFiles(files)}, ${folders(dirs)}, ${size}`,
  unreadable: (n: number) => ` (${n} ${form(n, { one: 'necitibil', other: 'necitibile' })})`,
  to: 'În dosarul',
  suggestions: 'Sugestii',
  newName: 'Numele în dosarul de destinație',
  ifExists: 'Dacă un fișier există',
  conflictDefaults: {
    ask: 'Întreabă',
    overwrite: 'Suprascrie',
    skip: 'Omite',
    overwriteIfNewer: 'Suprascrie dacă este mai nou',
    rename: 'Păstrează ambele (nume nou)',
  },
  background: 'Rulează în fundal (în paralel cu alte activități)',
  sameNames: (names: readonly string[]) =>
    `Elemente din dosare diferite au același nume (${names.slice(0, 5).join(', ')}${names.length > 5 ? ', …' : ''}) – în dosarul de destinație intră în conflict.`,
  sameNamesOverwrite:
    'Cu „Suprascrie”, un element ulterior înlocuiește fără întrebare un element anterior cu același nume.',
  cancel: 'Anulează',
  ctrlEnter: 'Ctrl/⌘+Enter pornește · Esc anulează',
  targetIsFile: 'Destinația este un fișier – alegeți un dosar.',
  sameFolder:
    'Dosarul sursă și cel de destinație sunt identice – alegeți alt dosar sau un nume nou.',
  sameFolderMulti: 'Dosarul sursă și cel de destinație sunt identice – alegeți alt dosar.',
  emptyTarget: 'Introduceți un dosar de destinație.',

  deleteTitle: 'Șterge',
  deletePermanentTitle: 'Șterge definitiv',
  deleteTrashMessage: (n: number) => `Mutați ${entries(n)} în coșul de gunoi?`,
  /** `detail` (058): files and size once counted, e.g. "1.234 de fișiere, 4,2 GB". */
  deletePermanentMessage: (n: number, detail = '') =>
    `Ștergeți definitiv ${entries(n, num(n))}${detail ? ` (${detail})` : ''}? Această acțiune este ireversibilă.`,
  filesAndSize: (files: number, size: string) => `${countFiles(files, num(files))}, ${size}`,
  sizeUnknown: 'necunoscută – numărarea nu a reușit',
  noCountInArchive: 'în arhive nu se numără',
  trashHint: (n: number) =>
    n === 1 ? 'Îl puteți recupera din coșul de gunoi.' : 'Le puteți recupera din coșul de gunoi.',
  moreEntries: (n: number) => `… și încă ${n}`,
  deleteSize: 'Dimensiune',
  sizeAtLeast: (size: string) => `cel puțin ${size}`,
  countedSoFar: (n: number) =>
    `${counted('element numărat', 'elemente numărate')(n)} până acum – numărarea continuă, puteți șterge oricum`,
  filesAndDirs: (files: number, dirs: number) =>
    `${countFiles(files, num(files))}, ${folders(dirs, num(dirs))}`,
  toTrash: 'Mută în coșul de gunoi',
  deletePermanent: 'Șterge definitiv',

  dangerTitle: 'Atenție',
  danger: (d: Danger) =>
    d === 'root'
      ? 'rădăcina unei unități sau a unui volum'
      : d === 'home'
        ? 'dosarul dvs. personal'
        : 'dosar de sistem',
  dangerConfirm: 'Știu ce fac – include aceste căi',

  mkdirTitle: 'Creează dosar',
  mkdirLabel: 'Numele dosarului',
  mkdirHelp: 'a/b/c creează dosare imbricate.',
  mkdirConfirm: 'Creează',
  createFileTitle: 'Creează fișier',
  createFileLabel: 'Numele fișierului',
  createFileConfirm: 'Creează',
  renameTitle: 'Redenumește',
  renameLabel: 'Nume nou',
  renameConfirm: 'Redenumește',
  renameAnyway: 'Redenumește oricum',
  currentName: 'Numele actual',
  emptyName: 'Introduceți un nume.',

  nothingSelected: 'Nimic selectat – selectați elemente sau puneți cursorul pe unul.',
  noFolder: 'Acest panou nu afișează niciun dosar.',
  oneEntry: 'Pentru redenumire este nevoie de exact un element.',
  finishedWithErrors: (title: string, n: number) =>
    `${title}: ${errors(n)} – detalii în Activități.`,
  failed: (title: string, message: string) => `${title} – operație eșuată: ${message}`,
  otherPanel: 'Celălalt panou',
  thisPanel: 'Acest panou',
  tabGroup: 'Filă',
  favouriteGroup: 'Favorit',
  recentGroup: 'Recent',
  link: 'Creează legătură',
  linkConfirm: 'Creează legătura',
  linkName: 'Numele legăturii',
  relative: 'Legătură relativă (rămâne valabilă dacă sursa și legătura sunt mutate împreună)',
  ifLinkExists: 'Dacă numele există',
  linkExists: {
    fail: 'Raportează o eroare (nu înlocuiește niciodată)',
    keepBoth: 'Păstrează ambele (nume nou)',
  },
  linkFromArchive:
    'Nu se pot crea legături la elementele dintr-o arhivă – dezarhivați-le mai întâi.',
};
