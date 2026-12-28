import type { Translation } from '../../core/i18n/i18n';
import type { EDITOR_EN } from './editor-texts';

/** Deutsche Texte des eingebauten Editors (design 090). */
export const EDITOR_DE: Translation<typeof EDITOR_EN> = {
  text: 'Text der Datei',
  opening: 'Editor wird geöffnet …',
  retry: 'Erneut versuchen',
  save: 'Speichern',
  saving: 'Speichere …',
  readOnly: 'Schreibgeschützt',
  lossy: (encoding) =>
    `Einige Bytes dieser Datei bedeuten in ${encoding} nichts. Speichern würde sie verlieren, deshalb ist sie schreibgeschützt – die Kodierung wählen, in der sie geschrieben wurde.`,
  changed: 'Ein anderes Programm hat diese Datei geändert.',
  gone: 'Diese Datei gibt es nicht mehr.',
  reload: 'Neu laden',
  keepMine: 'Meinen Text behalten',
  dismiss: 'Meldung ausblenden',
  saveAsUtf8: 'Als UTF-8 speichern',
  position: (line, column) => `Z ${line}, Sp ${column}`,
  selected: (chars) => `${chars} markiert`,
  encoding: (name) => `Kodierung: ${name}`,
  readAs: 'Neu lesen als',
  saveAs: 'Speichern als',
  lineEnding: 'Zeilenenden',
  mixed: (kind) => `${kind} (gemischt)`,
  wrap: 'Zeilen umbrechen',
  closeTitle: 'Änderungen speichern?',
  closeMessage: (name) => `„${name}“ hat Änderungen, die nicht gespeichert sind.`,
  dontSave: 'Nicht speichern',
  keepEditing: 'Weiter bearbeiten',
  conflictTitle: 'Die Datei hat sich geändert',
  conflictMessage: (name) =>
    `Ein anderes Programm hat „${name}“ nach dem Öffnen geändert oder gelöscht. Überschreiben ersetzt dessen Fassung durch deine; Neu laden verwirft deine Änderungen.`,
  overwrite: 'Überschreiben',
  reloadTitle: 'Änderungen verwerfen?',
  reloadMessage: (name) =>
    `Wird „${name}“ neu gelesen, gehen die nicht gespeicherten Änderungen verloren.`,
};
