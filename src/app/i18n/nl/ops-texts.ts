import { num, type OPS_EN } from '../../features/ops/ops-texts';
import type { Danger } from '../../core/fs/fs.models';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const ops: PartialTranslation<typeof OPS_EN> = {
  copy: 'Kopiëren',
  move: 'Verplaatsen',
  entries: (n: number) => (n === 1 ? '1 item' : `${n} items`),
  counting: 'tellen…',
  counted: (files: number, dirs: number, size: string) =>
    `${files} ${files === 1 ? 'bestand' : 'bestanden'}, ${dirs} ${dirs === 1 ? 'map' : 'mappen'}, ${size}`,
  unreadable: (n: number) => ` (${n} niet leesbaar)`,
  to: 'Naar map',
  suggestions: 'Suggesties',
  newName: 'Naam in de doelmap',
  ifExists: 'Als een bestand bestaat',
  conflictDefaults: {
    ask: 'Vragen',
    overwrite: 'Overschrijven',
    skip: 'Overslaan',
    overwriteIfNewer: 'Overschrijven indien nieuwer',
    rename: 'Beide behouden (nieuwe naam)',
  },
  background: 'Op de achtergrond uitvoeren (naast andere taken)',
  sameNames: (names: readonly string[]) =>
    `Items uit verschillende mappen hebben dezelfde naam (${names.slice(0, 5).join(', ')}${names.length > 5 ? ', …' : ''}) – in de doelmap komen ze bij elkaar.`,
  sameNamesOverwrite:
    'Met “Overschrijven” vervangt een later item zonder te vragen een eerder item met dezelfde naam.',
  cancel: 'Annuleren',
  ctrlEnter: 'Ctrl/⌘+Enter start · Esc annuleert',
  targetIsFile: 'Het doel is een bestand – kies een map.',
  sameFolder: 'Bronmap en doelmap zijn dezelfde – kies een andere map of een nieuwe naam.',
  sameFolderMulti: 'Bronmap en doelmap zijn dezelfde – kies een andere map.',
  emptyTarget: 'Voer een doelmap in.',

  deleteTitle: 'Verwijderen',
  deletePermanentTitle: 'Definitief verwijderen',
  deleteTrashMessage: (n: number) =>
    n === 1
      ? '1 item naar de prullenbak verplaatsen?'
      : `${n} items naar de prullenbak verplaatsen?`,
  deletePermanentMessage: (n: number, detail = '') =>
    `${n === 1 ? '1 item' : `${num(n)} items`}${detail ? ` (${detail})` : ''} definitief verwijderen? Dit kan niet ongedaan worden gemaakt.`,
  filesAndSize: (files: number, size: string) =>
    `${num(files)} ${files === 1 ? 'bestand' : 'bestanden'}, ${size}`,
  sizeUnknown: 'onbekend – tellen is niet gelukt',
  noCountInArchive: 'wordt in archieven niet geteld',
  trashHint: (n: number) =>
    n === 1
      ? 'Je kunt het herstellen vanuit de prullenbak.'
      : 'Je kunt ze herstellen vanuit de prullenbak.',
  moreEntries: (n: number) => `… en nog ${n}`,
  deleteSize: 'Grootte',
  sizeAtLeast: (size: string) => `minstens ${size}`,
  countedSoFar: (n: number) =>
    `${n} ${n === 1 ? 'item' : 'items'} geteld tot nu toe – het tellen loopt nog, je kunt toch al verwijderen`,
  filesAndDirs: (files: number, dirs: number) =>
    `${num(files)} ${files === 1 ? 'bestand' : 'bestanden'}, ${num(dirs)} ${dirs === 1 ? 'map' : 'mappen'}`,
  toTrash: 'Naar prullenbak verplaatsen',
  deletePermanent: 'Definitief verwijderen',

  dangerTitle: 'Let op',
  danger: (d: Danger) =>
    d === 'root'
      ? 'hoofdmap van een schijf of volume'
      : d === 'home'
        ? 'je thuismap'
        : 'systeemmap',
  dangerConfirm: 'Ik weet wat ik doe – neem deze paden mee',

  mkdirTitle: 'Map maken',
  mkdirLabel: 'Mapnaam',
  mkdirHelp: 'a/b/c maakt geneste mappen.',
  mkdirConfirm: 'Maken',
  createFileTitle: 'Bestand maken',
  createFileLabel: 'Bestandsnaam',
  createFileConfirm: 'Maken',
  renameTitle: 'Hernoemen',
  renameLabel: 'Nieuwe naam',
  renameConfirm: 'Hernoemen',
  renameAnyway: 'Toch hernoemen',
  currentName: 'Huidige naam',
  emptyName: 'Voer een naam in.',

  nothingSelected: 'Niets geselecteerd – markeer items of plaats de cursor op een item.',
  noFolder: 'Dit paneel toont geen map.',
  oneEntry: 'Voor hernoemen is precies één item nodig.',
  finishedWithErrors: (title: string, n: number) =>
    `${title}: ${n === 1 ? '1 fout' : `${n} fouten`} – details in Taken.`,
  failed: (title: string, message: string) => `${title} mislukt: ${message}`,
  otherPanel: 'Andere paneel',
  thisPanel: 'Dit paneel',
  tabGroup: 'Tabblad',
  favouriteGroup: 'Favoriet',
  recentGroup: 'Recent',
  link: 'Koppeling maken',
  linkConfirm: 'Koppeling maken',
  linkName: 'Naam van de koppeling',
  relative: 'Relatieve koppeling (blijft geldig als bron en koppeling samen worden verplaatst)',
  ifLinkExists: 'Als de naam bestaat',
  linkExists: {
    fail: 'Een fout melden (nooit vervangen)',
    keepBoth: 'Beide behouden (nieuwe naam)',
  },
  linkFromArchive:
    'Naar items in een archief kan geen koppeling worden gemaakt – pak ze eerst uit.',
};
