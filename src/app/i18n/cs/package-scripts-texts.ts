import type { PACKAGE_SCRIPTS_EN } from '../../features/packagescripts/package-scripts-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texty okna se skripty z `package.json`. */
export const packageScripts: PartialTranslation<typeof PACKAGE_SCRIPTS_EN> = {
  title: 'Skripty',
  filterLabel: 'Filtrovat skripty',
  filterPlaceholder: 'Filtrovat skripty…',
  listLabel: 'Skripty balíčku',
  noMatch: 'Žádné odpovídající skripty.',
  openFile: 'Otevřít soubor',
  close: 'Zavřít',
  terminalDisabled: 'Vestavěný terminál je v Nastavení vypnutý.',
  runHint: (pm: string, name: string) => `Spustit „${pm} run ${name}“ v terminálu`,
};
