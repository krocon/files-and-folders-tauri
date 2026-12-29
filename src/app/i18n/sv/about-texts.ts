import type { ABOUT_EN } from '../../features/about/about-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const about: PartialTranslation<typeof ABOUT_EN> = {
  title: 'Om Files and Folders',
  version: 'Version',
  build: 'Bygge',
  buildDebug: 'utvecklingsbygge',
  buildRelease: 'utgåva',
  platform: 'Plattform',
  tauri: 'Tauri',
  crateMismatch: (v: string) => `backend-paket ${v} – versionerna skiljer sig åt`,
  author: 'Upphovsman',
  authorValue: 'Marc Kronberg',
  source: 'Källkod',
  sourceValue: 'github.com/krocon/files-and-folders-tauri',
  credits: 'Fillista',
  creditsValue: 'GuiExpert Table',
  loading: 'Läser in…',
  noBackend: 'Versionsinformation finns bara i skrivbordsappen.',
  copy: 'Kopiera',
  copied: 'Kopierat till Urklipp.',
  close: 'Stäng',
  os: { macos: 'macOS', windows: 'Windows', linux: 'Linux' } as Record<string, string>,
};
