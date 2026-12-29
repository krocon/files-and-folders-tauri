import type { PACKAGE_SCRIPTS_EN } from '../../features/packagescripts/package-scripts-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const packageScripts: PartialTranslation<typeof PACKAGE_SCRIPTS_EN> = {
  title: 'Σενάρια',
  filterLabel: 'Φιλτράρισμα σεναρίων',
  filterPlaceholder: 'Φιλτράρισμα σεναρίων…',
  listLabel: 'Σενάρια του πακέτου',
  noMatch: 'Κανένα σενάριο δεν ταιριάζει.',
  openFile: 'Άνοιγμα αρχείου',
  close: 'Κλείσιμο',
  terminalDisabled: 'Το ενσωματωμένο τερματικό είναι απενεργοποιημένο στις Ρυθμίσεις.',
  runHint: (pm: string, name: string) => `Εκτέλεση «${pm} run ${name}» στο τερματικό`,
};
