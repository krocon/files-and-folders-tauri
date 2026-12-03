import { localeFor, type Translation } from '../../core/i18n/i18n';
import { formatCount } from '../../shared/format';
import type { TEXTS_EN } from './texts';

/** Deutsche Texte des Fenstergerüsts (design 015). */
export const TEXTS_DE: Translation<typeof TEXTS_EN> = {
  sideName: (side) => (side === 'left' ? 'Linke Seite' : 'Rechte Seite'),
  pathLabel: (side) => (side === 'left' ? 'Pfad, linke Seite' : 'Pfad, rechte Seite'),
  tabsLabel: (side) => (side === 'left' ? 'Tabs, linke Seite' : 'Tabs, rechte Seite'),
  homeFolder: 'Home-Ordner',
  homeTitle: 'Home',
  favoriteAdd: 'Zu Favoriten hinzufügen',
  favoriteRemove: 'Aus Favoriten entfernen',
  newTab: 'Tab klonen',
  closeTab: 'Tab schließen',
  tabMenu: {
    reload: 'Neu laden',
    close: 'Tab schließen',
    moveToOther: (side) =>
      side === 'left'
        ? 'Tab auf die rechte Seite verschieben'
        : 'Tab auf die linke Seite verschieben',
    cloneToOther: (side) =>
      side === 'left' ? 'Tab für die rechte Seite klonen' : 'Tab für die linke Seite klonen',
    moveLeft: 'Tab nach links verschieben',
    history: 'Verlauf',
    moveRight: 'Tab nach rechts verschieben',
  },
  tabDrag: {
    label: (copy, title, side, position) =>
      `Tab ${title} ${copy ? 'kopieren' : 'verschieben'} → ${side === 'left' ? 'links' : 'rechts'}, Position ${position}`,
    noTarget: (title) => `Tab ${title} – hier kein Ziel`,
    lastTab: (isMac) => `Der letzte Tab einer Seite bleibt – ${isMac ? '⌥' : 'Strg'}: kopieren`,
    full: 'Diese Seite hat schon die meisten Tabs',
    hint: (isMac) => `${isMac ? '⌥' : 'Strg'}: kopieren · Esc: abbrechen`,
  },
  splitter: 'Trenner der Seiten (Doppelklick: 50 / 50)',
  dismiss: 'Schließen',
  missing: {
    volume: (name) => `Das Laufwerk „${name}“ ist nicht verbunden.`,
    network:
      'Der Ordner wurde auf dem Netzlaufwerk nicht gefunden – vielleicht ist er nur gerade nicht erreichbar.',
    removeFavorite: 'Aus Favoriten entfernen',
    goTo: (name) => `Zu „${name}“ wechseln`,
    retry: 'Erneut versuchen',
  },
  sessionLoadFailed: 'Die gespeicherte Sitzung konnte nicht geladen werden.',
  sessionSaveFailed: 'Die Sitzung konnte nicht gespeichert werden:',
  folderMemoryBroken: (bad) =>
    bad
      ? `Das Ordnergedächtnis (folder-memory.json) war ungültig und wurde als ${bad} aufbewahrt; es beginnt leer.`
      : 'Das Ordnergedächtnis (folder-memory.json) war ungültig; es beginnt leer und wird in dieser Sitzung nicht gespeichert.',
  folderMemoryUnreadable:
    'Das Ordnergedächtnis (folder-memory.json) konnte nicht gelesen werden; es wird in dieser Sitzung nicht gespeichert.',
  folderMemorySaveFailed: 'Das Ordnergedächtnis konnte nicht gespeichert werden:',
  folderReplaced: (from, to) => `Ordner existiert nicht mehr: ${from} – stattdessen ${to}.`,
  comingIn: (prompt) => `Kommt mit Prompt ${prompt}`,
  loading: 'Lade…',
  slowFolder: 'Der Ordner antwortet langsam …',
  cancelLoading: 'Abbrechen',
  cancelHint: 'Esc',
  openCancelled: 'Öffnen des Ordners abgebrochen.',
  retry: 'Erneut versuchen',
  refreshing: 'wird aktualisiert …',
  cachedAt: (at) =>
    `Stand ${at.toLocaleTimeString(localeFor('de'), { hour: '2-digit', minute: '2-digit' })} · wird geprüft …`,
  cachedTitle: (at) =>
    `Aus dem Speicher angezeigt (${at.toLocaleString(localeFor('de'))}) – der Ordner wird neu gelesen. Löschen, Verschieben und Umbenennen warten so lange.`,
  cachedAnnounce: 'Aus dem Speicher angezeigt, der Ordner wird geprüft.',
  unchecked: 'der Ordner wird noch geprüft – gleich noch einmal versuchen',
  unreadable: (n) => `${n} nicht lesbar`,
  notWatched: (reason) =>
    reason === 'network'
      ? 'keine automatische Aktualisierung (Netzlaufwerk)'
      : 'keine automatische Aktualisierung',
  slowWatched: 'automatische Aktualisierung per Polling',
  watchHint: 'Mit der Aktion „Neu laden“ aktualisieren (Strg+R / ⌘R)',
  calculating: (n) => (n === 1 ? 'Berechne Ordnergröße…' : `Berechne ${n} Ordnergrößen…`),
  hiddenMarked: (n) => `+${n} markiert, aber ausgefiltert`,
  removing: 'Wird entfernt…',
  arriving: {
    row: 'Wird geladen – noch keine Datei',
    processing: 'Geladen – wird verarbeitet…',
    of: (done, total) => `${done} von ${total}`,
    sofar: (done) => `${done} bisher`,
  },
  runProgramTitle: 'Programm ausführen?',
  runProgramMessage: 'Diese Datei ist ein Programm. Nur ausführen, wenn Sie ihm vertrauen.',
  runProgramConfirm: 'Ausführen',
  pathInput: 'Gehe zu Pfad',
  pathPlaceholder: 'Ordner oder Datei – eine Datei wird geöffnet (Umschalt+Enter: nur hinspringen)',
  pathFieldHint:
    'Enter: in den Ordner wechseln; ein Dateipfad öffnet die Datei zusätzlich wie ein Doppelklick.\nUmschalt+Enter: nur hinspringen, nichts wird geöffnet.\nEsc: abbrechen.',
  enterPathHint: (shortcut) =>
    (shortcut
      ? `Klicken, um einen Pfad einzugeben (${shortcut})`
      : 'Klicken, um einen Pfad einzugeben') + ' – ein Dateipfad öffnet die Datei',
  folderMenu: 'Ordner: Home, Laufwerke, Tabs der anderen Seite, Favoriten, zuletzt',
  showHidden: 'Versteckte Dateien zeigen',
  filter: 'Filter',
  filterPlaceholder: '*.txt -entwurf',
  quickSearch: {
    label: 'Schnellsuche',
    placeholder: 'Schnellsuche…',
    prevMatch: 'Vorheriger Treffer (↑)',
    nextMatch: 'Nächster Treffer (↓)',
    toggleFilter: (isMac) => (isMac ? 'Ansicht filtern (Ctrl+S / ⌘S)' : 'Ansicht filtern (Strg+S)'),
    close: 'Schnellsuche schließen (Esc)',
    noMatch: 'Kein Treffer',
    count: (current, total) => (current > 0 ? `${current} / ${total}` : `${total}`),
  },
  folderMenuFilter: 'Ordner filtern…',
  folderMenuNoMatch: 'Keine Treffer',
  menuHome: 'Home',
  menuOtherTabs: (side) => (side === 'left' ? 'Tabs der linken Seite' : 'Tabs der rechten Seite'),
  menuFavorites: 'Favoriten',
  menuRecent: 'Zuletzt',
  menuConnected: 'verbunden',
  menuUnreachable: 'nicht erreichbar',
  menuEmpty: '(keine)',
  emptyFolder: 'Dieser Ordner ist leer.',
  noHits: 'Keine Treffer (bisher).',
  marked: 'markiert, ',
  lossyName: 'Name enthält ungültige Zeichen – Navigation noch nicht unterstützt',
  columns: {
    name: 'Name',
    ext: 'Endung',
    size: 'Größe',
    modified: 'Geändert',
    folder: 'Ordner',
    path: 'Pfad',
    group: 'Gruppe',
    created: 'Erstellt',
    accessed: 'Zugriff',
    attrs: 'Rechte',
    type: 'Typ',
  },
  types: { folder: 'Ordner', link: 'Verknüpfung', file: 'Datei' },
  bytesTitle: (marked, total) => `${formatCount(marked)} / ${formatCount(total)} Bytes`,
  status: {
    in: 'in',
    files: (n) => (n === 1 ? '1 Datei' : `${n} Dateien`),
    folders: (n) => (n === 1 ? '1 Ordner' : `${n} Ordnern`),
  },
};
