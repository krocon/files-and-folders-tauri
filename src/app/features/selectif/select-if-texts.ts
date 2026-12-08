import { translatable } from '../../core/i18n/i18n';
import { SI_DE } from './select-if-texts.de';
import { SI_ES } from './select-if-texts.es';
import { SI_FR } from './select-if-texts.fr';
import { SI_PL } from './select-if-texts.pl';
import { SI_RU } from './select-if-texts.ru';

export const SI_EN = {
  title: 'Select if…',
  template: 'Template',
  templatePlaceholder: 'Choose a preset or saved template…',
  builtInPresets: 'Quick presets',
  ownTemplates: 'Saved templates',
  saveTemplate: 'Save template…',
  templateName: 'Template name',
  saveTemplateConfirm: 'Save',
  deleteTemplate: (name: string) => `Delete “${name}”`,
  templateSaved: (name: string) => `Template “${name}” saved.`,
  templatesFull: (max: number) => `At most ${max} templates can be saved.`,
  presets: {
    moviesWithCover: 'Movies with cover image (incl. cover)',
    moviesWithoutCover: 'Movies without cover image',
    moviesWithSubtitles: 'Movies with subtitles (incl. subtitles)',
    orphanedImages: 'Orphaned images without movie',
    rawWithoutJpeg: 'RAW photos without JPEG',
    missingInOtherPanel: 'Missing in the other panel',
    emptyFiles: 'Empty files (0 B)',
  },
  checkSection: 'Check',
  entryKind: 'Entries',
  entryKinds: {
    files: 'Files',
    dirs: 'Folders',
    both: 'Files & folders',
  },
  matcherKind: 'Filter',
  matcherKinds: {
    any: 'All',
    category: 'Category',
    glob: 'Pattern (Glob)',
    regex: 'Regular expression',
  },
  categoryLabel: 'File type category',
  patternLabel: 'Pattern',
  globPlaceholder: '*.mkv *.mp4 -*sample*',
  regexPlaceholder: '\\(19\\d\\d\\)',
  whenSection: 'When',
  matchModeLegend: 'Combine conditions',
  matchModes: {
    all: 'All match (AND)',
    any: 'At least one matches (OR)',
  },
  addCondition: '+ Condition',
  removeCondition: (nr: number) => `Remove condition ${nr}`,
  conditionType: 'Criterion',
  conditionKinds: {
    companion: 'Companion in same folder',
    otherPanel: 'Other panel',
    size: 'Size',
    modified: 'Modified date / age',
    name: 'Name pattern',
  },
  existenceOperators: {
    exists: 'exists',
    missing: 'is missing',
  },
  partnerKind: 'Companion type',
  partnerFilter: 'Companion filter',
  stemMatchLabel: 'Base name',
  stemMatches: {
    exact: 'Exact (Film.mkv ↔ Film.jpg)',
    prefix: 'Prefix (incl. .de.srt, -poster)',
  },
  includeCompanions: 'Also mark matching companions',
  otherPanelCompareLabel: 'Match by',
  otherPanelCompares: {
    sameName: 'Same name',
    sameStem: 'Same base name',
    sameNameAndSize: 'Same name and size',
    newer: 'Same name, this side newer',
    older: 'Same name, this side older',
  },
  noOtherPanelHint: 'The other panel currently lists no entries.',
  sizeOperators: {
    gt: 'greater than (>)',
    lt: 'smaller than (<)',
    between: 'between',
    empty: 'empty (0 B)',
  },
  sizeValue: 'Size value',
  sizeMax: 'Upper bound',
  sizeUnit: 'Size unit',
  rangeTo: 'to',
  modifiedOperators: {
    withinLast: 'within the last',
    olderThan: 'older than',
    after: 'on or after',
    before: 'before',
    between: 'between dates',
  },
  ageAmount: 'Duration',
  ageUnits: {
    hours: 'hours',
    days: 'days',
  },
  dateFrom: 'From date (YYYY-MM-DD)',
  dateTo: 'To date (YYYY-MM-DD)',
  datePlaceholder: 'YYYY-MM-DD',
  nameOperators: {
    matches: 'matches',
    notMatches: 'does not match',
  },
  nameModes: {
    glob: 'Glob',
    regex: 'Regex',
  },
  effectLegend: 'Effect on current selection',
  combineModes: {
    replace: 'Replace',
    add: 'Add',
    remove: 'Unmark',
    intersect: 'Intersect',
  },
  preview: 'Preview',
  showExcluded: 'Show non-matching candidates',
  colNr: 'Nr.',
  colName: 'Name',
  colFolder: 'Subfolder',
  colRole: 'Role',
  colSize: 'Size',
  roles: {
    primary: 'Primary match',
    companion: 'Companion',
    excluded: 'Excluded candidate',
    unmarkPrimary: 'Unmark (primary)',
    unmarkCompanion: 'Unmark (companion)',
  },
  summaryReplace: (
    marked: number,
    total: number,
    primary: number,
    companions: number,
    sizeText: string,
  ) =>
    companions > 0
      ? `${marked} of ${total} entries will be marked (${primary} primary + ${companions} ${companions === 1 ? 'companion' : 'companions'} · ${sizeText})`
      : `${marked} of ${total} entries will be marked (${sizeText})`,
  summaryAdd: (added: number, resulting: number, total: number, sizeText: string) =>
    `${added} newly marked → ${resulting} of ${total} entries marked (${sizeText})`,
  summaryRemove: (removed: number, remaining: number, total: number) =>
    `${removed} ${removed === 1 ? 'entry' : 'entries'} will be unmarked (${remaining} of ${total} remain marked)`,
  summaryIntersect: (kept: number, total: number, sizeText: string) =>
    `${kept} of ${total} entries remain marked after intersection (${sizeText})`,
  problems: {
    unknownCategory: (cat: string) =>
      `File type category “${cat}” no longer exists. Choose an available category or pattern.`,
    emptyPattern: 'Enter a pattern.',
    invalidRegex: (detail: string) => `Invalid regular expression: ${detail}`,
    invalidNumber: 'Enter a valid positive number.',
    invalidDate: 'Enter a valid date as YYYY-MM-DD.',
    invalidRange: 'The minimum value must not exceed the maximum value.',
    noConditions: 'Add at least one condition.',
  },
  cancel: 'Cancel',
  apply: 'Select',
};

export const SI_TEXTS = translatable('selectIf', SI_EN, {
  de: SI_DE,
  fr: SI_FR,
  es: SI_ES,
  pl: SI_PL,
  ru: SI_RU,
});
