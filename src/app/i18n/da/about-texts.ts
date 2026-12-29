import type { ABOUT_EN } from '../../features/about/about-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const about: PartialTranslation<typeof ABOUT_EN> = {
  title: 'Om Files and Folders',
  version: 'Version',
  build: 'Build',
  buildDebug: 'udviklingsbuild',
  buildRelease: 'udgivelse',
  platform: 'Platform',
  tauri: 'Tauri',
  crateMismatch: (v: string) => `backend-crate ${v} – versionerne er forskellige`,
  author: 'Forfatter',
  authorValue: 'Marc Kronberg',
  source: 'Kildekode',
  sourceValue: 'github.com/krocon/files-and-folders-tauri',
  credits: 'Filliste',
  creditsValue: 'GuiExpert Table',
  loading: 'Indlæser…',
  noBackend: 'Versionsoplysninger er kun tilgængelige i skrivebordsappen.',
  copy: 'Kopiér',
  copied: 'Kopieret til udklipsholderen.',
  close: 'Luk',
  os: { macos: 'macOS', windows: 'Windows', linux: 'Linux' } as Record<string, string>,
};
