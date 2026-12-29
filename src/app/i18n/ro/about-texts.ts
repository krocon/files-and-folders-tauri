import type { ABOUT_EN } from '../../features/about/about-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const about: PartialTranslation<typeof ABOUT_EN> = {
  title: 'Despre Files and Folders',
  version: 'Versiune',
  build: 'Compilare',
  buildDebug: 'versiune de dezvoltare',
  buildRelease: 'versiune finală',
  platform: 'Platformă',
  tauri: 'Tauri',
  crateMismatch: (v: string) => `crate backend ${v} – versiunile diferă`,
  author: 'Autor',
  authorValue: 'Marc Kronberg',
  source: 'Cod sursă',
  sourceValue: 'github.com/krocon/files-and-folders-tauri',
  credits: 'Lista de fișiere',
  creditsValue: 'GuiExpert Table',
  loading: 'Se încarcă…',
  noBackend: 'Informațiile despre versiune sunt disponibile doar în aplicația desktop.',
  copy: 'Copiază',
  copied: 'Copiat în clipboard.',
  close: 'Închide',
  os: { macos: 'macOS', windows: 'Windows', linux: 'Linux' } as Record<string, string>,
};
