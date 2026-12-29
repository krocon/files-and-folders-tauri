import type { ABOUT_EN } from '../../features/about/about-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const about: PartialTranslation<typeof ABOUT_EN> = {
  title: 'Rreth Files and Folders',
  version: 'Versioni',
  build: 'Ndërtimi',
  buildDebug: 'version zhvillimi',
  buildRelease: 'version i publikuar',
  platform: 'Platforma',
  tauri: 'Tauri',
  crateMismatch: (v: string) => `moduli i brendshëm ${v} – versionet nuk përputhen`,
  author: 'Autori',
  authorValue: 'Marc Kronberg',
  source: 'Kodi burimor',
  sourceValue: 'github.com/krocon/files-and-folders-tauri',
  credits: 'Lista e skedarëve',
  creditsValue: 'GuiExpert Table',
  loading: 'Po ngarkohet…',
  noBackend: 'Të dhënat e versionit janë të disponueshme vetëm në aplikacionin e desktopit.',
  copy: 'Kopjo',
  copied: 'U kopjua në kujtesën e fragmenteve.',
  close: 'Mbyll',
  os: { macos: 'macOS', windows: 'Windows', linux: 'Linux' } as Record<string, string>,
};
