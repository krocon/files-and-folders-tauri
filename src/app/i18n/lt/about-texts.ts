import type { ABOUT_EN } from '../../features/about/about-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const about: PartialTranslation<typeof ABOUT_EN> = {
  title: 'Apie „Files and Folders“',
  version: 'Versija',
  build: 'Darinys',
  buildDebug: 'kūrimo darinys',
  buildRelease: 'laida',
  platform: 'Platforma',
  tauri: 'Tauri',
  crateMismatch: (v: string) => `vidinės dalies paketas ${v} – versijos skiriasi`,
  author: 'Autorius',
  authorValue: 'Marc Kronberg',
  source: 'Šaltinis',
  sourceValue: 'github.com/krocon/files-and-folders-tauri',
  credits: 'Failų sąrašas',
  creditsValue: 'GuiExpert Table',
  loading: 'Įkeliama…',
  noBackend: 'Versijos informacija pateikiama tik kompiuterio programoje.',
  copy: 'Kopijuoti',
  copied: 'Nukopijuota į iškarpinę.',
  close: 'Uždaryti',
  os: { macos: 'macOS', windows: 'Windows', linux: 'Linux' } as Record<string, string>,
};
