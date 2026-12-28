import type { PACKAGE_SCRIPTS_EN } from '../../features/packagescripts/package-scripts-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const packageScripts: PartialTranslation<typeof PACKAGE_SCRIPTS_EN> = {
  title: 'Szkriptek',
  filterLabel: 'Szkriptek szűrése',
  filterPlaceholder: 'Szkriptek szűrése…',
  listLabel: 'A csomag szkriptjei',
  noMatch: 'Nincs megfelelő szkript.',
  openFile: 'Fájl megnyitása',
  close: 'Bezárás',
  terminalDisabled: 'A beépített terminál ki van kapcsolva a beállításokban.',
  runHint: (pm: string, name: string) => `Futtatás a terminálban: „${pm} run ${name}”`,
};
