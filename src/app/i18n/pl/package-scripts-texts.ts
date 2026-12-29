import { PartialTranslation } from '../../core/i18n/i18n';
import type { PACKAGE_SCRIPTS_EN } from '../../features/packagescripts/package-scripts-texts';

export const packageScripts: PartialTranslation<typeof PACKAGE_SCRIPTS_EN> = {
  title: 'Skrypty',
  filterLabel: 'Filtruj skrypty',
  filterPlaceholder: 'Filtruj skrypty…',
  listLabel: 'Skrypty pakietu',
  noMatch: 'Brak pasujących skryptów.',
  openFile: 'Otwórz plik',
  close: 'Zamknij',
  terminalDisabled: 'Wbudowany terminal jest wyłączony w ustawieniach.',
  runHint: (pm, name) => `Uruchom „${pm} run ${name}” w terminalu`,
};
