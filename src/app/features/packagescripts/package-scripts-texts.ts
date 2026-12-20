import { translatable } from '../../core/i18n/i18n';
import { PACKAGE_SCRIPTS_DE } from './package-scripts-texts.de';
import { PACKAGE_SCRIPTS_ES } from './package-scripts-texts.es';
import { PACKAGE_SCRIPTS_FR } from './package-scripts-texts.fr';
import { PACKAGE_SCRIPTS_PL } from './package-scripts-texts.pl';
import { PACKAGE_SCRIPTS_RU } from './package-scripts-texts.ru';

/** Texts of the `package.json` scripts popup. */
export const PACKAGE_SCRIPTS_EN = {
  title: 'Scripts',
  filterLabel: 'Filter scripts',
  filterPlaceholder: 'Filter scripts…',
  listLabel: 'Package scripts',
  noMatch: 'No matching scripts.',
  openFile: 'Open file',
  close: 'Close',
  terminalDisabled: 'The built-in terminal is switched off in Settings.',
  runHint: (pm: string, name: string) => `Run "${pm} run ${name}" in terminal`,
};

export const PACKAGE_SCRIPTS_TEXTS = translatable('packageScripts', PACKAGE_SCRIPTS_EN, {
  de: PACKAGE_SCRIPTS_DE,
  fr: PACKAGE_SCRIPTS_FR,
  es: PACKAGE_SCRIPTS_ES,
  pl: PACKAGE_SCRIPTS_PL,
  ru: PACKAGE_SCRIPTS_RU,
});
