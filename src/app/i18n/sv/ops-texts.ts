import { num, type OPS_EN } from '../../features/ops/ops-texts';
import type { Danger } from '../../core/fs/fs.models';
import type { PartialTranslation } from '../../core/i18n/i18n';

const fileWord = (n: number) => (n === 1 ? 'fil' : 'filer');
const dirWord = (n: number) => (n === 1 ? 'mapp' : 'mappar');

/** Texts of the file operations (central for prompt 015). */
export const ops: PartialTranslation<typeof OPS_EN> = {
  copy: 'Kopiera',
  move: 'Flytta',
  entries: (n: number) => `${n} objekt`,
  counting: 'räknar…',
  counted: (files: number, dirs: number, size: string) =>
    `${files} ${fileWord(files)}, ${dirs} ${dirWord(dirs)}, ${size}`,
  unreadable: (n: number) => ` (${n} går inte att läsa)`,
  to: 'Till mapp',
  suggestions: 'Förslag',
  newName: 'Namn i målmappen',
  ifExists: 'Om en fil redan finns',
  conflictDefaults: {
    ask: 'Fråga',
    overwrite: 'Skriv över',
    skip: 'Hoppa över',
    overwriteIfNewer: 'Skriv över om nyare',
    rename: 'Behåll båda (nytt namn)',
  },
  background: 'Kör i bakgrunden (parallellt med andra uppgifter)',
  sameNames: (names: readonly string[]) =>
    `Objekt från olika mappar har samma namn (${names.slice(0, 5).join(', ')}${names.length > 5 ? ', …' : ''}) – i målmappen krockar de.`,
  sameNamesOverwrite:
    'Med ”Skriv över” ersätter ett senare objekt ett tidigare med samma namn utan att fråga.',
  cancel: 'Avbryt',
  ctrlEnter: 'Ctrl/⌘+Enter startar · Esc avbryter',
  targetIsFile: 'Målet är en fil – välj en mapp.',
  sameFolder: 'Källmappen och målmappen är samma mapp – välj en annan mapp eller ett nytt namn.',
  sameFolderMulti: 'Källmappen och målmappen är samma mapp – välj en annan mapp.',
  emptyTarget: 'Ange en målmapp.',

  deleteTitle: 'Ta bort',
  deletePermanentTitle: 'Ta bort permanent',
  deleteTrashMessage: (n: number) => `Vill du flytta ${n} objekt till papperskorgen?`,
  /** `detail` (058): files and size once counted, e.g. "1,234 files, 4.2 GB". */
  deletePermanentMessage: (n: number, detail = '') =>
    `Vill du ta bort ${num(n)} objekt permanent${detail ? ` (${detail})` : ''}? Det går inte att ångra.`,
  filesAndSize: (files: number, size: string) => `${num(files)} ${fileWord(files)}, ${size}`,
  sizeUnknown: 'okänd – gick inte att räkna',
  noCountInArchive: 'räknas inte i arkiv',
  trashHint: (n: number) =>
    n === 1
      ? 'Du kan återställa det från papperskorgen.'
      : 'Du kan återställa dem från papperskorgen.',
  moreEntries: (n: number) => `… och ${n} till`,
  deleteSize: 'Storlek',
  sizeAtLeast: (size: string) => `minst ${size}`,
  countedSoFar: (n: number) =>
    `${n} objekt ${n === 1 ? 'räknat' : 'räknade'} hittills – räkningen pågår, du kan ta bort ändå`,
  filesAndDirs: (files: number, dirs: number) =>
    `${num(files)} ${fileWord(files)}, ${num(dirs)} ${dirWord(dirs)}`,
  toTrash: 'Flytta till papperskorgen',
  deletePermanent: 'Ta bort permanent',

  dangerTitle: 'Varning',
  danger: (d: Danger) =>
    d === 'root' ? 'roten på en enhet eller volym' : d === 'home' ? 'din hemmapp' : 'systemmapp',
  dangerConfirm: 'Jag vet vad jag gör – ta med de här sökvägarna',

  mkdirTitle: 'Skapa mapp',
  mkdirLabel: 'Mappnamn',
  mkdirHelp: 'a/b/c skapar mappar i varandra.',
  mkdirConfirm: 'Skapa',
  createFileTitle: 'Skapa fil',
  createFileLabel: 'Filnamn',
  createFileConfirm: 'Skapa',
  renameTitle: 'Byt namn',
  renameLabel: 'Nytt namn',
  renameConfirm: 'Byt namn',
  renameAnyway: 'Byt namn ändå',
  currentName: 'Nuvarande namn',
  emptyName: 'Ange ett namn.',

  nothingSelected: 'Inget är valt – markera objekt eller placera markören på ett.',
  noFolder: 'Den här panelen visar ingen mapp.',
  oneEntry: 'För att byta namn måste exakt ett objekt vara valt.',
  finishedWithErrors: (title: string, n: number) => `${title}: ${n} fel – detaljer i Uppgifter.`,
  failed: (title: string, message: string) => `${title} – misslyckades: ${message}`,
  otherPanel: 'Andra panelen',
  thisPanel: 'Den här panelen',
  tabGroup: 'Flik',
  favouriteGroup: 'Favorit',
  recentGroup: 'Senaste',
  /** Links (design 031 E8). */
  link: 'Skapa länk',
  linkConfirm: 'Skapa länk',
  linkName: 'Länkens namn',
  relative: 'Relativ länk (fortsätter att gälla när källan och länken flyttas tillsammans)',
  ifLinkExists: 'Om namnet redan finns',
  linkExists: {
    fail: 'Rapportera ett fel (ersätt aldrig)',
    keepBoth: 'Behåll båda (nytt namn)',
  },
  linkFromArchive: 'Objekt i ett arkiv kan inte länkas – packa upp dem först.',
};
