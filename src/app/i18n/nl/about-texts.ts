import type { ABOUT_EN } from '../../features/about/about-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const about: PartialTranslation<typeof ABOUT_EN> = {
  title: 'Over Files and Folders',
  version: 'Versie',
  build: 'Build',
  buildDebug: 'ontwikkelversie',
  buildRelease: 'release',
  platform: 'Platform',
  tauri: 'Tauri',
  crateMismatch: (v: string) => `backend-crate ${v} – versies verschillen`,
  author: 'Auteur',
  authorValue: 'Marc Kronberg',
  source: 'Broncode',
  sourceValue: 'github.com/krocon/files-and-folders-tauri',
  credits: 'Bestandslijst',
  creditsValue: 'GuiExpert Table',
  loading: 'Laden…',
  noBackend: 'Versie-informatie is alleen beschikbaar in de desktop-app.',
  copy: 'Kopiëren',
  copied: 'Gekopieerd naar het klembord.',
  close: 'Sluiten',
  os: { macos: 'macOS', windows: 'Windows', linux: 'Linux' } as Record<string, string>,
};
