import type { PACKAGE_SCRIPTS_EN } from '../../features/packagescripts/package-scripts-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const packageScripts: PartialTranslation<typeof PACKAGE_SCRIPTS_EN> = {
  title: 'Scripturi',
  filterLabel: 'Filtrează scripturile',
  filterPlaceholder: 'Filtrează scripturile…',
  listLabel: 'Scripturile pachetului',
  noMatch: 'Niciun script potrivit.',
  openFile: 'Deschide fișierul',
  close: 'Închide',
  terminalDisabled: 'Terminalul integrat este dezactivat în Setări.',
  runHint: (pm: string, name: string) => `Rulează „${pm} run ${name}” în terminal`,
};
