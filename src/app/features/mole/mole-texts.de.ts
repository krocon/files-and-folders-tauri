import type { Translation } from '../../core/i18n/i18n';
import type { MOLE_EN } from './mole-texts';

/** Deutsche Texte des Mole-Dialogs (Design 082). */
export const MOLE_DE: Translation<typeof MOLE_EN> = {
  title: 'Mac aufräumen (Mole)',
  checking: 'Suche Mole…',
  unsupported: 'Mole gibt es nur unter macOS.',
  missing: 'Mole ist nicht installiert.',
  installInfo:
    'Mole ist ein freier Aufräumer für den Mac (GPL-3.0, von tw93). Files and Folders kann ihn über Homebrew aus homebrew-core installieren. Mole wird nicht mitgeliefert und nicht aktualisiert – Updates bleiben bei Homebrew.',
  noBrew:
    'Homebrew wurde nicht gefunden, deshalb lässt sich Mole von hier aus nicht installieren. Installiere zuerst Homebrew oder führe das im Terminal aus:',
  install: 'Mit Homebrew installieren',
  homepage: 'Projektseite öffnen',
  copyCommand: 'Befehl kopieren',
  installing: 'Mole wird mit Homebrew installiert…',
  tooOld: (version) =>
    version
      ? `Mole ${version} ist zu alt – Files and Folders braucht 1.53.0 oder neuer. Aktualisiere es im Terminal:`
      : 'Dieses Mole nennt seine Version nicht – Files and Folders braucht 1.53.0 oder neuer. Aktualisiere es im Terminal:',
  scanning:
    'Schritt 1 von 2 – Vorschau. Mole sucht, was sich aufräumen lässt; gelöscht wird noch nichts.',
  stepsLabel: 'Bereiche, die Mole durchgegangen ist',
  stepDone: 'fertig',
  stepRunning: 'läuft',
  starting: 'Startet…',
  idle: 'Es gibt noch keine Vorschau.',
  makePreview: 'Vorschau erstellen',
  refresh: 'Vorschau erneuern',
  version: (version) => `Mole ${version}`,
  colSection: 'Bereich',
  colPath: 'Pfad',
  colSize: 'Größe',
  tableLabel: 'Was Mole entfernen würde',
  trashEntries: (n) => (n === 1 ? '(1 Eintrag)' : `(${n} Einträge)`),
  notesTitle: 'Außerdem, ohne Pfad',
  systemSkipped: 'System-Caches bleiben unberührt (sie brauchen sudo).',
  summary: (space, items) => `Möglich: ${space} · ${items} Einträge`,
  protectedCount: (n) => (n === 1 ? '1 Muster geschützt' : `${n} Muster geschützt`),
  showWhitelist: 'Schutzliste zeigen',
  notRecognised:
    'Files and Folders hat das Format dieser Vorschau nicht erkannt. Das ist Moles eigener Text:',
  adminSession:
    'Mole hat auf diesem Mac möglicherweise Administratorrechte (sudo ohne Passwort). Es würde dann auch System-Caches löschen – das macht Files and Folders nicht. Führe stattdessen das im Terminal aus:',
  reveal: 'Im Panel zeigen',
  protect: 'Schützen',
  protectHint:
    '„Schützen“ trägt den Pfad in Moles Schutzliste ein. Mole behält dann unter Umständen mehr als diesen einen Eintrag (die Ordner darüber).',
  clean: 'Aufräumen…',
  close: 'Schließen',
  cancel: 'Abbrechen',
  cleaning: 'Schritt 2 von 2 – Mole räumt auf…',
  done: 'Mole ist fertig.',
  cancelledClean: 'Abgebrochen. Was Mole bis dahin gelöscht hat, bleibt gelöscht.',
  newPreview: 'Neue Vorschau',
  retry: 'Erneut versuchen',
  failed: 'Das hat nicht geklappt.',
  confirmTitle: 'Jetzt aufräumen?',
  confirmPermanent: 'Mole löscht endgültig – nicht in den Papierkorb.',
  confirmTrashCount: (n) =>
    n === 1
      ? 'Mole leert den Papierkorb (1 Eintrag).'
      : `Mole leert den Papierkorb (${n} Einträge).`,
  confirmTrashMaybe: 'Mole leert den Papierkorb, falls er dann nicht leer ist.',
  confirmDecides:
    'Mole entscheidet beim Lauf neu. Es kann mehr oder weniger sein als in der Vorschau.',
  confirmTools: 'Mole ruft dabei auch andere Programme auf (zum Beispiel Homebrew, npm).',
  confirmSpace: (space) => `Die Vorschau hat etwa ${space} gefunden.`,
  confirmClean: 'Aufräumen',
};
