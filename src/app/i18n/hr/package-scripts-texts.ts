import type { PACKAGE_SCRIPTS_EN } from '../../features/packagescripts/package-scripts-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texts of the `package.json` scripts popup. */
export const packageScripts: PartialTranslation<typeof PACKAGE_SCRIPTS_EN> = {
  title: 'Skripte',
  filterLabel: 'Filtriraj skripte',
  filterPlaceholder: 'Filtriraj skripte…',
  listLabel: 'Skripte paketa',
  noMatch: 'Nema odgovarajućih skripti.',
  openFile: 'Otvori datoteku',
  close: 'Zatvori',
  terminalDisabled: 'Ugrađeni terminal isključen je u postavkama.',
  runHint: (pm, name) => `Pokreni „${pm} run ${name}” u terminalu`,
};
