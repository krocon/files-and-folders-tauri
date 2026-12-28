import { translatable } from '../../core/i18n/i18n';
import { EDITOR_DE } from './editor-texts.de';
import { EDITOR_ES } from './editor-texts.es';
import { EDITOR_FR } from './editor-texts.fr';
import { EDITOR_PL } from './editor-texts.pl';
import { EDITOR_RU } from './editor-texts.ru';

/** Texts of the built-in editor's window (design 090). */
export const EDITOR_EN = {
  text: 'Text of the file',
  opening: 'Opening the editor …',
  retry: 'Try again',
  save: 'Save',
  saving: 'Saving …',
  readOnly: 'Read-only',
  lossy: (encoding: string) =>
    `Some bytes of this file mean nothing in ${encoding}. Saving would lose them, so it is read-only – choose the encoding it was written in.`,
  changed: 'Another program changed this file.',
  gone: 'This file no longer exists.',
  reload: 'Reload',
  keepMine: 'Keep my text',
  dismiss: 'Hide message',
  saveAsUtf8: 'Save as UTF-8',
  position: (line: number, column: number) => `Ln ${line}, Col ${column}`,
  selected: (chars: number) => (chars === 1 ? '1 selected' : `${chars} selected`),
  encoding: (name: string) => `Encoding: ${name}`,
  readAs: 'Read again as',
  saveAs: 'Save as',
  lineEnding: 'Line endings',
  mixed: (kind: string) => `${kind} (mixed)`,
  wrap: 'Wrap lines',
  closeTitle: 'Save changes?',
  closeMessage: (name: string) => `“${name}” has changes that are not saved.`,
  dontSave: 'Don’t save',
  keepEditing: 'Keep editing',
  conflictTitle: 'The file has changed',
  conflictMessage: (name: string) =>
    `Another program changed or deleted “${name}” after you opened it. Overwriting replaces its version with yours; reloading drops your changes.`,
  overwrite: 'Overwrite',
  reloadTitle: 'Drop your changes?',
  reloadMessage: (name: string) => `Reading “${name}” again drops the changes you have not saved.`,
};

export const EDITOR_TEXTS = translatable('editor', EDITOR_EN, {
  de: EDITOR_DE,
  fr: EDITOR_FR,
  es: EDITOR_ES,
  pl: EDITOR_PL,
  ru: EDITOR_RU,
});
