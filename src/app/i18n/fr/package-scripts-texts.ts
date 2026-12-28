import { PartialTranslation } from '../../core/i18n/i18n';
import type { PACKAGE_SCRIPTS_EN } from '../../features/packagescripts/package-scripts-texts';

export const packageScripts: PartialTranslation<typeof PACKAGE_SCRIPTS_EN> = {
  title: 'Scripts',
  filterLabel: 'Filtrer les scripts',
  filterPlaceholder: 'Filtrer les scripts…',
  listLabel: 'Scripts du paquet',
  noMatch: 'Aucun script correspondant.',
  openFile: 'Ouvrir le fichier',
  close: 'Fermer',
  terminalDisabled: 'Le terminal intégré est désactivé dans les paramètres.',
  runHint: (pm, name) => `Exécuter « ${pm} run ${name} » dans le terminal`,
};
