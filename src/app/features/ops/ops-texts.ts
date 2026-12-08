import { Danger } from '../../core/fs/fs.models';
import { locale, translatable } from '../../core/i18n/i18n';
import { OPS_DE } from './ops-texts.de';
import { OPS_ES } from './ops-texts.es';
import { OPS_FR } from './ops-texts.fr';
import { OPS_PL } from './ops-texts.pl';
import { OPS_RU } from './ops-texts.ru';

/** A count with the thousands separator of the current language (058). */
export const num = (n: number): string => n.toLocaleString(locale());

/** Texts of the file operations (central for prompt 015). */
export const OPS_EN = {
  copy: 'Copy',
  move: 'Move',
  entries: (n: number) => (n === 1 ? '1 entry' : `${n} entries`),
  counting: 'counting…',
  counted: (files: number, dirs: number, size: string) =>
    `${files} ${files === 1 ? 'file' : 'files'}, ${dirs} ${dirs === 1 ? 'folder' : 'folders'}, ${size}`,
  unreadable: (n: number) => ` (${n} not readable)`,
  to: 'To folder',
  suggestions: 'Suggestions',
  newName: 'Name in the target folder',
  ifExists: 'If a file exists',
  conflictDefaults: {
    ask: 'Ask',
    overwrite: 'Overwrite',
    skip: 'Skip',
    overwriteIfNewer: 'Overwrite if newer',
    rename: 'Keep both (new name)',
  },
  background: 'Run in the background (next to other tasks)',
  sameNames: (names: readonly string[]) =>
    `Entries from different folders have the same name (${names.slice(0, 5).join(', ')}${names.length > 5 ? ', …' : ''}) – in the target folder they meet.`,
  sameNamesOverwrite:
    'With “Overwrite” a later entry replaces an earlier one of the same name without asking.',
  cancel: 'Cancel',
  ctrlEnter: 'Ctrl/⌘+Enter starts · Esc cancels',
  targetIsFile: 'The target is a file – choose a folder.',
  sameFolder: 'Source and target folder are the same – choose another folder or a new name.',
  sameFolderMulti: 'Source and target folder are the same – choose another folder.',
  emptyTarget: 'Enter a target folder.',

  deleteTitle: 'Delete',
  deletePermanentTitle: 'Delete permanently',
  deleteTrashMessage: (n: number) =>
    n === 1 ? 'Move 1 entry to the trash?' : `Move ${n} entries to the trash?`,
  /** `detail` (058): files and size once counted, e.g. "1,234 files, 4.2 GB". */
  deletePermanentMessage: (n: number, detail = '') =>
    `Delete ${n === 1 ? '1 entry' : `${num(n)} entries`} permanently${detail ? ` (${detail})` : ''}? This cannot be undone.`,
  filesAndSize: (files: number, size: string) =>
    `${num(files)} ${files === 1 ? 'file' : 'files'}, ${size}`,
  sizeUnknown: 'unknown – could not count',
  noCountInArchive: 'not counted inside archives',
  trashHint: (n: number) =>
    n === 1 ? 'You can restore it from the trash.' : 'You can restore them from the trash.',
  moreEntries: (n: number) => `… and ${n} more`,
  deleteSize: 'Size',
  sizeAtLeast: (size: string) => `at least ${size}`,
  countedSoFar: (n: number) =>
    `${n} ${n === 1 ? 'entry' : 'entries'} counted so far – still counting, you can delete anyway`,
  filesAndDirs: (files: number, dirs: number) =>
    `${num(files)} ${files === 1 ? 'file' : 'files'}, ${num(dirs)} ${dirs === 1 ? 'folder' : 'folders'}`,
  toTrash: 'Move to trash',
  deletePermanent: 'Delete permanently',

  dangerTitle: 'Caution',
  danger: (d: Danger) =>
    d === 'root' ? 'drive or volume root' : d === 'home' ? 'your home folder' : 'system folder',
  dangerConfirm: 'I know what I am doing – include these paths',

  mkdirTitle: 'Create folder',
  mkdirLabel: 'Folder name',
  mkdirHelp: 'a/b/c creates nested folders.',
  mkdirConfirm: 'Create',
  createFileTitle: 'Create file',
  createFileLabel: 'File name',
  createFileConfirm: 'Create',
  renameTitle: 'Rename',
  renameLabel: 'New name',
  renameConfirm: 'Rename',
  renameAnyway: 'Rename anyway',
  currentName: 'Current name',
  emptyName: 'Enter a name.',

  nothingSelected: 'Nothing selected – mark entries or put the cursor on one.',
  noFolder: 'This panel shows no folder.',
  oneEntry: 'Renaming needs exactly one entry.',
  finishedWithErrors: (title: string, n: number) =>
    `${title}: ${n === 1 ? '1 error' : `${n} errors`} – details in Tasks.`,
  failed: (title: string, message: string) => `${title} failed: ${message}`,
  otherPanel: 'Other panel',
  thisPanel: 'This panel',
  tabGroup: 'Tab',
  favouriteGroup: 'Favourite',
  recentGroup: 'Recent',
  /** Links (design 031 E8). */
  link: 'Create link',
  linkConfirm: 'Create link',
  linkName: 'Name of the link',
  relative: 'Relative link (stays valid when source and link move together)',
  ifLinkExists: 'If the name exists',
  linkExists: { fail: 'Report an error (never replace)', keepBoth: 'Keep both (new name)' },
  linkFromArchive: 'Entries inside an archive cannot be linked – unpack them first.',
} as const;

export const OPS_TEXTS = translatable('ops', OPS_EN, {
  de: OPS_DE,
  fr: OPS_FR,
  es: OPS_ES,
  pl: OPS_PL,
  ru: OPS_RU,
});
