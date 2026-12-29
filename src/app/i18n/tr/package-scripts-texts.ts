import type { PACKAGE_SCRIPTS_EN } from '../../features/packagescripts/package-scripts-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const packageScripts: PartialTranslation<typeof PACKAGE_SCRIPTS_EN> = {
  title: 'Betikler',
  filterLabel: 'Betikleri filtrele',
  filterPlaceholder: 'Betikleri filtrele…',
  listLabel: 'Paket betikleri',
  noMatch: 'Eşleşen betik yok.',
  openFile: 'Dosyayı aç',
  close: 'Kapat',
  terminalDisabled: 'Yerleşik terminal ayarlarda kapatılmış.',
  runHint: (pm: string, name: string) => `Terminalde “${pm} run ${name}” çalıştır`,
};
