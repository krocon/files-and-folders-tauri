import type { PACKAGE_SCRIPTS_EN } from '../../features/packagescripts/package-scripts-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const packageScripts: PartialTranslation<typeof PACKAGE_SCRIPTS_EN> = {
  title: 'Script',
  filterLabel: 'Filtra script',
  filterPlaceholder: 'Filtra script…',
  listLabel: 'Script del pacchetto',
  noMatch: 'Nessuno script corrispondente.',
  openFile: 'Apri file',
  close: 'Chiudi',
  terminalDisabled: 'Il terminale integrato è disattivato nelle Impostazioni.',
  runHint: (pm: string, name: string) => `Esegui «${pm} run ${name}» nel terminale`,
};
