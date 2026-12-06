import type { Translation } from '../../core/i18n/i18n';
import type { TERMINAL_EN } from './terminal-texts';

/** Deutsche Texte des Terminal-Felds (design 080). */
export const TERMINAL_DE: Translation<typeof TERMINAL_EN> = {
  region: 'Terminal',
  fallbackTab: 'Terminal',
  tabs: 'Terminals',
  newTab: 'Neues Terminal',
  newTabWith: 'Neues Terminal mit…',
  closeTab: (name: string) => `${name} schließen`,
  split: 'Teilen',
  find: 'In der Ausgabe suchen',
  cdHere: 'In den Ordner der aktiven Seite wechseln',
  hide: 'Terminal ausblenden',
  resize: 'Höhe des Terminals',
  screen: (name: string) => `Terminal ${name}`,
  empty: 'Es läuft kein Terminal.',
  start: 'Terminal starten',
  starting: 'Startet…',
  exited: (code: number | null) =>
    code === null ? 'Die Shell ist beendet.' : `Die Shell ist beendet (Exit-Code ${code}).`,
  closePane: 'Schließen',
  restart: 'Neu starten',
  failed: (reason: string) => `Das Terminal konnte nicht gestartet werden. ${reason}`,
  findLabel: 'Suchen',
  findPlaceholder: 'In der Ausgabe suchen',
  findNext: 'Nächster Treffer',
  findPrev: 'Vorheriger Treffer',
  findClose: 'Suche schließen',
  findCount: (index: number, count: number) =>
    count === 0 ? 'Keine Treffer' : `${index} von ${count}`,
  tooMany: 'Zu viele Terminals sind offen – zuerst eines schließen.',
  cdBusy: 'In diesem Terminal läuft ein Vollbild-Programm.',
  pasteAsk: (lines: number) => `${lines} Zeilen einfügen? Diese Shell führt jede Zeile sofort aus.`,
  paste: 'Einfügen',
  pasteCancel: 'Abbrechen',
  noFolder: 'Diese Seite zeigt keinen lokalen Ordner.',
  announceOpen: 'Terminal eingeblendet',
  announceHidden: 'Terminal ausgeblendet',
};
