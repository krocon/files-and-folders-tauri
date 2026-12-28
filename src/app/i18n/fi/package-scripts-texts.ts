import type { PACKAGE_SCRIPTS_EN } from '../../features/packagescripts/package-scripts-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const packageScripts: PartialTranslation<typeof PACKAGE_SCRIPTS_EN> = {
  title: 'Skriptit',
  filterLabel: 'Suodata skriptejä',
  filterPlaceholder: 'Suodata skriptejä…',
  listLabel: 'Paketin skriptit',
  noMatch: 'Ei vastaavia skriptejä.',
  openFile: 'Avaa tiedosto',
  close: 'Sulje',
  terminalDisabled: 'Sisäinen pääte on poistettu käytöstä asetuksissa.',
  runHint: (pm: string, name: string) => `Suorita ”${pm} run ${name}” päätteessä`,
};
