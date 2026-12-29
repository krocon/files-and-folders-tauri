import { num, type OPS_EN } from '../../features/ops/ops-texts';
import type { Danger } from '../../core/fs/fs.models';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const ops: PartialTranslation<typeof OPS_EN> = {
  copy: 'Kopiér',
  move: 'Flyt',
  entries: (n: number) => (n === 1 ? '1 element' : `${n} elementer`),
  counting: 'tæller…',
  counted: (files: number, dirs: number, size: string) =>
    `${files} ${files === 1 ? 'fil' : 'filer'}, ${dirs} ${dirs === 1 ? 'mappe' : 'mapper'}, ${size}`,
  unreadable: (n: number) => ` (${n} kan ikke læses)`,
  to: 'Til mappe',
  suggestions: 'Forslag',
  newName: 'Navn i målmappen',
  ifExists: 'Hvis en fil findes',
  conflictDefaults: {
    ask: 'Spørg',
    overwrite: 'Overskriv',
    skip: 'Spring over',
    overwriteIfNewer: 'Overskriv hvis nyere',
    rename: 'Behold begge (nyt navn)',
  },
  background: 'Kør i baggrunden (ved siden af andre opgaver)',
  sameNames: (names: readonly string[]) =>
    `Elementer fra forskellige mapper har samme navn (${names.slice(0, 5).join(', ')}${names.length > 5 ? ', …' : ''}) – i målmappen mødes de.`,
  sameNamesOverwrite:
    'Med ”Overskriv” erstatter et senere element et tidligere med samme navn uden at spørge.',
  cancel: 'Annullér',
  ctrlEnter: 'Ctrl/⌘+Enter starter · Esc annullerer',
  targetIsFile: 'Målet er en fil – vælg en mappe.',
  sameFolder: 'Kilde- og målmappe er den samme – vælg en anden mappe eller et nyt navn.',
  sameFolderMulti: 'Kilde- og målmappe er den samme – vælg en anden mappe.',
  emptyTarget: 'Angiv en målmappe.',

  deleteTitle: 'Slet',
  deletePermanentTitle: 'Slet permanent',
  deleteTrashMessage: (n: number) =>
    n === 1
      ? 'Vil du flytte 1 element til papirkurven?'
      : `Vil du flytte ${n} elementer til papirkurven?`,
  /** `detail` (058): files and size once counted, e.g. "1,234 files, 4.2 GB". */
  deletePermanentMessage: (n: number, detail = '') =>
    `Vil du slette ${n === 1 ? '1 element' : `${num(n)} elementer`} permanent${detail ? ` (${detail})` : ''}? Det kan ikke fortrydes.`,
  filesAndSize: (files: number, size: string) =>
    `${num(files)} ${files === 1 ? 'fil' : 'filer'}, ${size}`,
  sizeUnknown: 'ukendt – kunne ikke tælles',
  noCountInArchive: 'tælles ikke inde i arkiver',
  trashHint: (n: number) =>
    n === 1 ? 'Du kan gendanne det fra papirkurven.' : 'Du kan gendanne dem fra papirkurven.',
  moreEntries: (n: number) => `… og ${n} mere`,
  deleteSize: 'Størrelse',
  sizeAtLeast: (size: string) => `mindst ${size}`,
  countedSoFar: (n: number) =>
    `${n} ${n === 1 ? 'element' : 'elementer'} talt indtil nu – optællingen fortsætter, du kan slette alligevel`,
  filesAndDirs: (files: number, dirs: number) =>
    `${num(files)} ${files === 1 ? 'fil' : 'filer'}, ${num(dirs)} ${dirs === 1 ? 'mappe' : 'mapper'}`,
  toTrash: 'Flyt til papirkurven',
  deletePermanent: 'Slet permanent',

  dangerTitle: 'Advarsel',
  danger: (d: Danger) =>
    d === 'root'
      ? 'roden af et drev eller en diskenhed'
      : d === 'home'
        ? 'din hjemmemappe'
        : 'systemmappe',
  dangerConfirm: 'Jeg ved, hvad jeg gør – medtag disse stier',

  mkdirTitle: 'Opret mappe',
  mkdirLabel: 'Mappenavn',
  mkdirHelp: 'a/b/c opretter mapper inde i hinanden.',
  mkdirConfirm: 'Opret',
  createFileTitle: 'Opret fil',
  createFileLabel: 'Filnavn',
  createFileConfirm: 'Opret',
  renameTitle: 'Omdøb',
  renameLabel: 'Nyt navn',
  renameConfirm: 'Omdøb',
  renameAnyway: 'Omdøb alligevel',
  currentName: 'Nuværende navn',
  emptyName: 'Angiv et navn.',

  nothingSelected: 'Intet er valgt – markér elementer, eller sæt markøren på et.',
  noFolder: 'Dette panel viser ingen mappe.',
  oneEntry: 'Omdøbning kræver præcis ét element.',
  finishedWithErrors: (title: string, n: number) =>
    `${title}: ${n === 1 ? '1 fejl' : `${n} fejl`} – detaljer i Opgaver.`,
  failed: (title: string, message: string) => `${title} mislykkedes: ${message}`,
  otherPanel: 'Det andet panel',
  thisPanel: 'Dette panel',
  tabGroup: 'Fane',
  favouriteGroup: 'Favorit',
  recentGroup: 'Seneste',
  /** Links (design 031 E8). */
  link: 'Opret link',
  linkConfirm: 'Opret link',
  linkName: 'Linkets navn',
  relative: 'Relativt link (forbliver gyldigt, når kilde og link flyttes sammen)',
  ifLinkExists: 'Hvis navnet findes',
  linkExists: {
    fail: 'Meld en fejl (erstat aldrig)',
    keepBoth: 'Behold begge (nyt navn)',
  },
  linkFromArchive: 'Der kan ikke oprettes links til elementer inde i et arkiv – udpak dem først.',
};
