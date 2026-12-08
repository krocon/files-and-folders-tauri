import { translatable } from '../../core/i18n/i18n';
import { MR_DE } from './multirename-texts.de';
import { MR_ES } from './multirename-texts.es';
import { MR_FR } from './multirename-texts.fr';
import { MR_PL } from './multirename-texts.pl';
import { MR_RU } from './multirename-texts.ru';
/** Texts of the multi-rename dialog (central for prompt 015). */
export const MR_EN = {
  title: (n: number) => (n === 1 ? 'Multi rename – 1 entry' : `Multi rename – ${n} entries`),
  pattern: 'New name',
  patternHelp:
    '[N] name · [E] extension · [N2-5] part (0-based, end exclusive) · [C] counter · [P] [Q] [R] parent folders · [D] date · [T] time · [[ ]] brackets',
  insertToken: (t: string) => `Insert ${t}`,
  unknownTokens: (list: string) => `Unknown, kept as text: ${list}`,
  capitalize: 'Case',
  capitalizeModes: {
    none: 'unchanged',
    upper: 'UPPER CASE',
    lower: 'lower case',
    firstLetter: 'First letter',
    words: 'Capitalize Words',
    chicago: 'Title (Chicago style)',
  },
  counterStart: 'Counter from',
  counterStep: 'Step',
  counterDigits: 'Digits',
  protectExtension: 'Protect extension',
  compoundExtensions: 'Double extensions (.tar.gz)',
  umlauts: 'Replace umlauts (ä → ae)',
  riskyChars: 'Remove risky characters',
  spaceToUnderscore: 'Spaces → _',
  removeParent: 'Remove parent folder name',
  replaceEnabled: 'Search and replace',
  rowEnabled: (i: number) => `Replacement ${i + 1} on`,
  find: (i: number) => `Search ${i + 1}`,
  replaceWith: (i: number) => `Replace ${i + 1} with`,
  regex: 'Regex',
  onlyIf: 'only if',
  condition: (i: number) => `Condition ${i + 1} (/regex/ or text)`,
  macros: 'Macros',
  macrosFor: (i: number) => `Macros for replacement ${i + 1}`,
  show: 'Show',
  filterAll: 'all',
  filterChanged: 'changed',
  filterErrors: 'errors',
  presets: 'Preset:',
  presetLast: 'Last used',
  presetSave: 'Save as…',
  presetName: 'Preset name',
  presetSaveConfirm: 'Save',
  presetDelete: 'Delete preset',
  presetReset: 'Reset',
  cancel: 'Cancel',
  rename: 'Rename',
  renameCount: (n: number) => (n > 0 ? `Rename (${n})` : 'Rename'),
  statusOk: 'OK',
  statusUnchanged: 'unchanged',
  statusPending: 'checking…',
  ruleError: 'Fix the rules first',
  summary: (ok: number, unchanged: number, errors: number) =>
    `${ok} to rename · ${unchanged} unchanged · ${errors} errors`,
  checking: 'checking…',
  preview: 'Preview',
  colNr: 'No.',
  colOld: 'Old name',
  colInfo: 'Info',
  colNew: 'New name',
  noFolder: 'This panel shows no folder.',
  nothingSelected: 'Nothing selected – mark entries or put the cursor on one.',
  done: (n: number) =>
    n === 1
      ? '1 entry renamed – Undo is in the task list and the command palette.'
      : `${n} entries renamed – Undo is in the task list and the command palette.`,
  failed: (msg: string) => `Multi rename failed: ${msg}`,
  withErrors: (n: number) => `Multi rename finished with ${n} error(s) – see Tasks.`,
  undoFailed: (msg: string) => `Undo failed: ${msg}`,
  planFailed: (msg: string) => `The names could not be checked: ${msg}`,
  rangeBackwards: (body: string) => `[${body}]: the end of the range is before its start`,
  invalidExpression: (re: string) => `Invalid expression: ${re}`,
  macroNames: {
    'Replace characters': 'Replace characters',
    'Extract words': 'Extract words',
    'Reorder words': 'Reorder words',
    'Pseudo delimiters ._- → space': 'Pseudo delimiters ._- → space',
    'Movies with a year': 'Movies with a year',
    'first last - title → last, first - title': 'first last - title → last, first - title',
    'title - first last → last, first - title': 'title - first last → last, first - title',
    'title - last, first → last, first - title': 'title - last, first → last, first - title',
  } as Readonly<Record<string, string>>,
} as const;

export const MR_TEXTS = translatable('multirename', MR_EN, {
  de: MR_DE,
  fr: MR_FR,
  es: MR_ES,
  pl: MR_PL,
  ru: MR_RU,
});
