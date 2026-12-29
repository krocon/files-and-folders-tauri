import type { ABOUT_EN } from '../../features/about/about-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const about: PartialTranslation<typeof ABOUT_EN> = {
  title: 'Iwwer Files and Folders',
  version: 'Versioun',
  build: 'Build',
  buildDebug: 'Entwécklungsversioun',
  buildRelease: 'Release',
  platform: 'Plattform',
  tauri: 'Tauri',
  crateMismatch: (v: string) => `Backend-Crate ${v} – d’Versioune sinn ënnerschiddlech`,
  author: 'Auteur',
  authorValue: 'Marc Kronberg',
  source: 'Quellcode',
  sourceValue: 'github.com/krocon/files-and-folders-tauri',
  credits: 'Fichierslëscht',
  creditsValue: 'GuiExpert Table',
  loading: 'Gëtt gelueden…',
  noBackend: 'Informatiounen iwwer d’Versioun gëtt et nëmmen an der Desktop-App.',
  copy: 'Kopéieren',
  copied: 'An d’Zwëschenoflag kopéiert.',
  close: 'Zoumaachen',
  os: { macos: 'macOS', windows: 'Windows', linux: 'Linux' } as Record<string, string>,
};
