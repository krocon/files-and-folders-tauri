import { num, type OPS_EN } from '../../features/ops/ops-texts';
import type { Danger } from '../../core/fs/fs.models';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const ops: PartialTranslation<typeof OPS_EN> = {
  copy: 'Kopier',
  move: 'Flytt',
  entries: (n: number) => (n === 1 ? '1 element' : `${n} elementer`),
  counting: 'teller…',
  counted: (files: number, dirs: number, size: string) =>
    `${files} ${files === 1 ? 'fil' : 'filer'}, ${dirs} ${dirs === 1 ? 'mappe' : 'mapper'}, ${size}`,
  unreadable: (n: number) => ` (${n} kan ikke leses)`,
  to: 'Til mappe',
  suggestions: 'Forslag',
  newName: 'Navn i målmappen',
  ifExists: 'Hvis en fil finnes',
  conflictDefaults: {
    ask: 'Spør',
    overwrite: 'Overskriv',
    skip: 'Hopp over',
    overwriteIfNewer: 'Overskriv hvis nyere',
    rename: 'Behold begge (nytt navn)',
  },
  background: 'Kjør i bakgrunnen (ved siden av andre oppgaver)',
  sameNames: (names: readonly string[]) =>
    `Elementer fra ulike mapper har samme navn (${names.slice(0, 5).join(', ')}${names.length > 5 ? ', …' : ''}) – i målmappen møtes de.`,
  sameNamesOverwrite:
    'Med «Overskriv» erstatter et senere element et tidligere med samme navn uten å spørre.',
  cancel: 'Avbryt',
  ctrlEnter: 'Ctrl/⌘+Enter starter · Esc avbryter',
  targetIsFile: 'Målet er en fil – velg en mappe.',
  sameFolder: 'Kilde- og målmappen er den samme – velg en annen mappe eller et nytt navn.',
  sameFolderMulti: 'Kilde- og målmappen er den samme – velg en annen mappe.',
  emptyTarget: 'Skriv inn en målmappe.',

  deleteTitle: 'Slett',
  deletePermanentTitle: 'Slett permanent',
  deleteTrashMessage: (n: number) =>
    n === 1
      ? 'Vil du flytte 1 element til papirkurven?'
      : `Vil du flytte ${n} elementer til papirkurven?`,
  deletePermanentMessage: (n: number, detail = '') =>
    `Vil du slette ${n === 1 ? '1 element' : `${num(n)} elementer`} permanent${detail ? ` (${detail})` : ''}? Dette kan ikke angres.`,
  filesAndSize: (files: number, size: string) =>
    `${num(files)} ${files === 1 ? 'fil' : 'filer'}, ${size}`,
  sizeUnknown: 'ukjent – kunne ikke telle',
  noCountInArchive: 'telles ikke i arkiver',
  trashHint: (n: number) =>
    n === 1
      ? 'Du kan gjenopprette det fra papirkurven.'
      : 'Du kan gjenopprette dem fra papirkurven.',
  moreEntries: (n: number) => `… og ${n} til`,
  deleteSize: 'Størrelse',
  sizeAtLeast: (size: string) => `minst ${size}`,
  countedSoFar: (n: number) =>
    `${n} ${n === 1 ? 'element' : 'elementer'} telt så langt – tellingen pågår fortsatt, du kan slette likevel`,
  filesAndDirs: (files: number, dirs: number) =>
    `${num(files)} ${files === 1 ? 'fil' : 'filer'}, ${num(dirs)} ${dirs === 1 ? 'mappe' : 'mapper'}`,
  toTrash: 'Flytt til papirkurven',
  deletePermanent: 'Slett permanent',

  dangerTitle: 'Forsiktig',
  danger: (d: Danger) =>
    d === 'root'
      ? 'roten av en stasjon eller et volum'
      : d === 'home'
        ? 'hjemmemappen din'
        : 'systemmappe',
  dangerConfirm: 'Jeg vet hva jeg gjør – ta med disse banene',

  mkdirTitle: 'Opprett mappe',
  mkdirLabel: 'Mappenavn',
  mkdirHelp: 'a/b/c oppretter mapper i hverandre.',
  mkdirConfirm: 'Opprett',
  createFileTitle: 'Opprett fil',
  createFileLabel: 'Filnavn',
  createFileConfirm: 'Opprett',
  renameTitle: 'Endre navn',
  renameLabel: 'Nytt navn',
  renameConfirm: 'Endre navn',
  renameAnyway: 'Endre navn likevel',
  currentName: 'Nåværende navn',
  emptyName: 'Skriv inn et navn.',

  nothingSelected: 'Ingenting er valgt – merk elementer eller sett markøren på ett.',
  noFolder: 'Dette panelet viser ingen mappe.',
  oneEntry: 'Navneendring krever nøyaktig ett element.',
  finishedWithErrors: (title: string, n: number) =>
    `${title}: ${n === 1 ? '1 feil' : `${n} feil`} – detaljer i Oppgaver.`,
  failed: (title: string, message: string) => `${title} mislyktes: ${message}`,
  otherPanel: 'Det andre panelet',
  thisPanel: 'Dette panelet',
  tabGroup: 'Fane',
  favouriteGroup: 'Favoritt',
  recentGroup: 'Nylig brukt',
  /** Links (design 031 E8). */
  link: 'Opprett lenke',
  linkConfirm: 'Opprett lenke',
  linkName: 'Navn på lenken',
  relative: 'Relativ lenke (forblir gyldig når kilden og lenken flyttes sammen)',
  ifLinkExists: 'Hvis navnet finnes',
  linkExists: {
    fail: 'Meld om feil (erstatt aldri)',
    keepBoth: 'Behold begge (nytt navn)',
  },
  linkFromArchive: 'Elementer inne i et arkiv kan ikke lenkes – pakk dem ut først.',
};
