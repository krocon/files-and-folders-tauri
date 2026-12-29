import type { Translation } from '../../core/i18n/i18n';
import type { PALETTE_EN } from './palette-texts';

export const PALETTE_DE: Translation<typeof PALETTE_EN> = {
  placeholder:
    'Dateien, Ordner, Aktionen… (> nur Aktionen, ~/ Pfad, ext:pdf, in:, size>, modified:)',
  placeholderGo: 'Dateien und Ordner… (~/ Pfad, ext:pdf, in:, size>, modified:)',
  groupActions: 'Aktionen',
  groupFolders: 'Ordner',
  groupFiles: 'Dateien',
  groupEntries: 'In diesem Ordner',
  more: (n) => `${n} weitere…`,
  goTo: (path) => `Gehe zu ${path}`,
  counted: (shown, total) =>
    total > shown ? `${shown} von ${total.toLocaleString('de-DE')}` : `${shown}`,
  searching: 'Suche läuft…',
  results: (n) => (n === 1 ? '1 Treffer' : `${n} Treffer`),
  took: (ms) => `${ms} ms`,
  noHits: 'Nichts gefunden',
  marked: (n) => `${n} markiert`,
  hitActions: 'Aktionen für den Treffer',
  hitActionsFor: (name) => `Aktionen für ${name}`,
  hitActionsHint: 'Tab oder → zeigt, was mit dem Treffer geht',
  previewTitle: 'Vorschau',
  previewNone: 'Keine Vorschau für diesen Eintrag',
  previewHint: 'F3: Vorschau',
  index: {
    off: 'Index aus',
    waiting: 'Index startet gleich',
    building: 'Index wird aufgebaut – die Ordner werden direkt durchsucht',
    ready: (entries) => `Index: ${entries.toLocaleString('de-DE')} Einträge`,
    truncated: 'Index ist voll (Speichergrenze) – der Rest wird direkt durchsucht',
  },
  sources: {
    index: 'Namensindex',
    live: 'Ordner',
    system: 'Systemsuche',
    path: 'Pfad',
  },
  noFolder: 'Dieser Eintrag liegt in keinem Ordner, der sich zeigen lässt',
  oneOnly: 'Nur für einen Treffer',
  resultLabel: (text) => `Palette: ${text}`,
  similarLabel: (name) => `Wie ${name}`,
};
