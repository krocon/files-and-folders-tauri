import { Translation } from '../../core/i18n/i18n';
import type { PACKAGE_SCRIPTS_EN } from './package-scripts-texts';

export const PACKAGE_SCRIPTS_DE: Translation<typeof PACKAGE_SCRIPTS_EN> = {
  title: 'Skripte',
  filterLabel: 'Skripte filtern',
  filterPlaceholder: 'Skripte filtern…',
  listLabel: 'Paket-Skripte',
  noMatch: 'Keine passenden Skripte.',
  openFile: 'Datei öffnen',
  close: 'Schließen',
  terminalDisabled: 'Das eingebaute Terminal ist in den Einstellungen ausgeschaltet.',
  runHint: (pm, name) => `„${pm} run ${name}“ im Terminal ausführen`,
};
