import { translatable } from '../../core/i18n/i18n';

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

export const PACKAGE_SCRIPTS_TEXTS = translatable('packageScripts', PACKAGE_SCRIPTS_EN);
