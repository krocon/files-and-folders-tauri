import { translatable } from '../../core/i18n/i18n';
import { MOLE_DE } from './mole-texts.de';
import { MOLE_ES } from './mole-texts.es';
import { MOLE_FR } from './mole-texts.fr';
import { MOLE_PL } from './mole-texts.pl';
import { MOLE_RU } from './mole-texts.ru';

/**
 * Texts of the Mole dialog (design 082). What Mole itself prints (areas, notes, sizes)
 * stays as Mole wrote it – English.
 */
export const MOLE_EN = {
  title: 'Clean up Mac (Mole)',
  checking: 'Looking for Mole…',
  unsupported: 'Mole is available on macOS only.',
  missing: 'Mole is not installed.',
  installInfo:
    'Mole is a free cleaner for the Mac (GPL-3.0, by tw93). Files and Folders can install it with Homebrew from homebrew-core. It does not ship Mole and does not update it – updates stay with Homebrew.',
  noBrew:
    'Homebrew was not found, so Mole cannot be installed from here. Install Homebrew first, or run this in a terminal:',
  install: 'Install with Homebrew',
  homepage: 'Open project page',
  copyCommand: 'Copy command',
  installing: 'Installing Mole with Homebrew…',
  tooOld: (version: string | null) =>
    version
      ? `Mole ${version} is too old – Files and Folders needs 1.53.0 or newer. Update it in a terminal:`
      : 'This Mole does not say its version – Files and Folders needs 1.53.0 or newer. Update it in a terminal:',
  scanning:
    'Step 1 of 2 – preview. Mole is looking what could be cleaned up; nothing is deleted yet.',
  stepsLabel: 'Areas Mole has gone through',
  stepDone: 'done',
  stepRunning: 'in progress',
  starting: 'Starting…',
  idle: 'There is no preview yet.',
  makePreview: 'Create preview',
  refresh: 'Refresh preview',
  version: (version: string) => `Mole ${version}`,
  colSection: 'Area',
  colPath: 'Path',
  colSize: 'Size',
  tableLabel: 'What Mole would remove',
  trashEntries: (n: number) => (n === 1 ? '(1 entry)' : `(${n} entries)`),
  notesTitle: 'Also, without a path',
  systemSkipped: 'System caches stay untouched (they need sudo).',
  summary: (space: string, items: number) => `Possible: ${space} · ${items} entries`,
  protectedCount: (n: number) => (n === 1 ? '1 pattern protected' : `${n} patterns protected`),
  showWhitelist: 'Show whitelist',
  notRecognised:
    'Files and Folders did not recognise the format of this preview. This is Mole’s own text:',
  adminSession:
    'Mole may have administrator access on this Mac (sudo without a password). It would then also clean system caches – Files and Folders does not do that. Run this in a terminal instead:',
  reveal: 'Show in panel',
  protect: 'Protect',
  protectHint:
    '“Protect” adds the path to Mole’s whitelist. Mole may then keep more than this one entry (the folders above it).',
  clean: 'Clean up…',
  close: 'Close',
  cancel: 'Cancel',
  cleaning: 'Step 2 of 2 – Mole is cleaning up…',
  done: 'Mole has finished.',
  cancelledClean: 'Cancelled. What Mole deleted until then stays deleted.',
  newPreview: 'New preview',
  retry: 'Try again',
  failed: 'That did not work.',
  confirmTitle: 'Clean up now?',
  confirmPermanent: 'Mole deletes for good – not into the Trash.',
  confirmTrashCount: (n: number) =>
    n === 1 ? 'Mole empties the Trash (1 entry).' : `Mole empties the Trash (${n} entries).`,
  confirmTrashMaybe: 'Mole empties the Trash, if it is not empty by then.',
  confirmDecides: 'Mole decides again when it runs. It can be more or less than in the preview.',
  confirmTools: 'Mole also runs other programs for this (for example Homebrew, npm).',
  confirmSpace: (space: string) => `The preview found about ${space}.`,
  confirmClean: 'Clean up',
};

export const MOLE_TEXTS = translatable('mole', MOLE_EN, {
  de: MOLE_DE,
  fr: MOLE_FR,
  es: MOLE_ES,
  pl: MOLE_PL,
  ru: MOLE_RU,
});
