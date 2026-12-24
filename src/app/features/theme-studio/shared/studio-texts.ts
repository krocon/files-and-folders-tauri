import { translatable } from '../../../core/i18n/i18n';
import { STUDIO_DE } from './studio-texts.de';
import { STUDIO_FR } from './studio-texts.fr';
import { STUDIO_ES } from './studio-texts.es';
import { STUDIO_PL } from './studio-texts.pl';
import { STUDIO_RU } from './studio-texts.ru';

/** Texts of the live colour editor: its window, the pointer's callout, messages (design 084). */
export const STUDIO_EN = {
  // window and head
  title: 'Live colour editor',
  connecting: 'Connecting to the main window…',
  name: 'Name',
  dark: 'Dark scheme',
  copyOf: (name: string) => `Copy of “${name}” – built-in schemes stay unchanged`,
  ownScheme: 'Your own scheme',
  nameMissing: 'Enter a name to save the scheme.',
  // tools
  tools: 'Tools',
  pointer: 'Pointer',
  pointerTip: 'Click an area in the main window to find its colours',
  pointerDelayed: 'Pointer in 3 seconds',
  pointerDelayedTip: 'Time to open a menu or a dialog first',
  pointerActive: 'Pointer on – click in the main window · Esc stops',
  pointerCountdown: (seconds: number) => `Pointer in ${seconds} …`,
  undo: 'Undo',
  redo: 'Redo',
  contrastProblems: (n: number) => (n === 1 ? '1 contrast problem' : `${n} contrast problems`),
  contrastProblemsTip: 'Show the colours concerned',
  // at this spot
  atThisSpot: 'At this spot',
  roleText: 'Text',
  roleIcon: 'Icon',
  roleBackground: 'Background',
  roleBorder: 'Line',
  roleOutline: 'Focus ring',
  roleFill: 'Fill',
  roleStroke: 'Outline',
  roleDeclared: 'Colour',
  noSchemeColour: 'Not a colour of the scheme',
  mixed: 'mixed',
  // editor
  editor: 'Colour',
  emptyTitle: 'Point at a colour',
  emptyText:
    'Start the pointer and click an area in the main window – or choose a colour from the list below.',
  changed: 'changed',
  value: 'Value',
  valueOf: (label: string) => `${label}: value`,
  invalidColour: 'Not a colour – for example #1d2027, rgb(29 32 39 / 50%) or hsl(222 15% 13%).',
  format: 'Notation',
  area: 'Saturation and brightness',
  areaValue: (s: number, v: number) => `Saturation ${s} %, brightness ${v} %`,
  hue: 'Hue',
  opacity: 'Opacity',
  red: 'Red',
  green: 'Green',
  blue: 'Blue',
  saturation: 'Saturation',
  lightness: 'Lightness',
  oldColour: 'before',
  newColour: 'now',
  restoreOld: 'Restore the colour from the start of this session',
  usedColours: 'Used in the scheme',
  usedBy: (names: string, more: number) => `used by ${names}${more > 0 ? ` + ${more}` : ''}`,
  follows: (label: string) => `follows “${label}”`,
  editSource: 'Edit source',
  unlink: 'Unlink',
  unlinkedFrom: (label: string) => `followed “${label}”`,
  relink: 'Link again',
  showAllColours: 'Show all colours of the scheme',
  unlinked: 'The colour no longer follows another one.',
  followers: (n: number) =>
    n === 1 ? '1 colour follows this one' : `${n} colours follow this one`,
  contrast: 'Contrast',
  contrastOk: (min: number) => `passes (min. ${min})`,
  contrastLow: (min: number) => `too low (min. ${min})`,
  reset: 'Reset',
  resetTip: 'Back to the value of the original scheme',
  resetAll: 'Reset all',
  showInWindow: 'Show in window',
  showInWindowTip: 'The colour blinks in the main window',
  eyedropper: 'Eyedropper',
  fromWindow: 'From the main window',
  fromScreen: 'From the screen',
  eyedropperActive: 'Eyedropper on – click a colour in the main window · Esc stops',
  // list
  allColours: 'All colours',
  search: 'Search colours',
  filter: 'Show',
  filterAll: 'All',
  filterChanged: (n: number) => `Changed ${n}`,
  filterContrast: (n: number) => `Contrast ${n}`,
  noMatches: 'No colour matches.',
  lowContrast: 'low contrast',
  // foot
  changes: (n: number) => (n === 0 ? 'No changes' : n === 1 ? '1 change' : `${n} changes`),
  cancel: 'Cancel',
  close: 'Close',
  save: 'Save',
  saveCopy: 'Save as copy',
  asCopy: 'As copy',
  unsaved: 'Unsaved changes',
  discard: 'Discard',
  keepEditing: 'Keep editing',
  saved: (name: string) => `Saved as “${name}”`,
  saveFailed: (message: string) => `Not saved: ${message}`,
  // messages in the main window
  lockedUnsaved: 'The live colour editor has unsaved changes – save or discard them first.',
  closeStudioFirst: 'Close the live colour editor first.',
  previewBusy: 'Close the colour scheme dialog first.',
  tooManySchemes: (max: number) =>
    `there are ${max} own colour schemes already – delete one first.`,
  hostPointer: (alt: string) =>
    `Colour pointer – click an area · ${alt}: state under the mouse · Esc stops`,
  hostEyedropper:
    'Eyedropper – a click takes the marked colour · wheel or ↑ ↓: another one · Esc cancels',
  hostCountdown: (seconds: number) => `Colour pointer in ${seconds} …`,
};

export const STUDIO_TEXTS = translatable('themeStudio', STUDIO_EN, {
  de: STUDIO_DE,
  fr: STUDIO_FR,
  es: STUDIO_ES,
  pl: STUDIO_PL,
  ru: STUDIO_RU,
});
