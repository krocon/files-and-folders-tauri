import type { Translation } from '../../core/i18n/i18n';
import type { DISK_ACCESS_EN } from './disk-access-texts';

/** Deutsche Texte zum Festplattenvollzugriff unter macOS. */
export const DISK_ACCESS_DE: Translation<typeof DISK_ACCESS_EN> = {
  title: 'Festplattenvollzugriff',
  checking: 'Prüfe…',
  granted: 'Der Festplattenvollzugriff ist an. macOS fragt nicht mehr nach einzelnen Ordnern.',
  denied:
    'macOS fragt für jeden geschützten Ort einzeln – Dokumente, Schreibtisch, Downloads, externe Laufwerke und Netzlaufwerke. Diese Fragen lassen sich nicht zu einer zusammenfassen. Mit dem Festplattenvollzugriff hören sie auf.',
  unknown: 'Es ließ sich nicht feststellen, ob der Festplattenvollzugriff an ist.',
  notNeeded: 'Diese Freigabe gibt es nur unter macOS. Auf diesem System ist nichts zu tun.',
  howTo: 'So schaltest du ihn ein',
  step1: 'Systemeinstellungen → Datenschutz & Sicherheit → Festplattenvollzugriff öffnen.',
  step2:
    '„Files and Folders“ einschalten. Fehlt der Eintrag, mit „+“ aus „Programme“ (oder dem Ordner, aus dem die App gestartet wurde) hinzufügen.',
  step3: 'Files and Folders neu starten – macOS bietet „Beenden & erneut öffnen“ an.',
  unsigned:
    'macOS bindet die Freigabe an die Signatur der App. Springt der Schalter nach einem Update zurück (z. B. von einer älteren unsignierten Version), den alten Eintrag zuerst mit „−“ entfernen, die aktuelle App mit „+“ neu hinzufügen und prüfen, dass keine veraltete Kopie mehr in „Programme“ liegt.',
  openFailed: 'Die Systemeinstellungen ließen sich nicht öffnen.',
  openSettings: 'Systemeinstellungen öffnen',
  recheck: 'Erneut prüfen',
  close: 'Schließen',
  hint: 'macOS fragt für jeden Ordner einzeln. Der Festplattenvollzugriff beendet diese Fragen.',
  details: 'Mehr dazu…',
  dismiss: 'Nicht mehr zeigen',
};
