// Made from ../sr/package-scripts-texts.ts by `pnpm i18n:sr-latn` – change the Cyrillic text instead.
import type { PACKAGE_SCRIPTS_EN } from '../../features/packagescripts/package-scripts-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const packageScripts: PartialTranslation<typeof PACKAGE_SCRIPTS_EN> = {
  title: 'Skripte',
  filterLabel: 'Filtriraj skripte',
  filterPlaceholder: 'Filtriraj skripte…',
  listLabel: 'Skripte paketa',
  noMatch: 'Nema odgovarajućih skripti.',
  openFile: 'Otvori datoteku',
  close: 'Zatvori',
  terminalDisabled: 'Ugrađeni terminal je isključen u podešavanjima.',
  runHint: (pm: string, name: string) => `Pokreni „${pm} run ${name}“ u terminalu`,
};
