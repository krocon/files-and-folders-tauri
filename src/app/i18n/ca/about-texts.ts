import type { ABOUT_EN } from '../../features/about/about-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const about: PartialTranslation<typeof ABOUT_EN> = {
  title: 'Quant a Files and Folders',
  version: 'Versió',
  build: 'Compilació',
  buildDebug: 'compilació de desenvolupament',
  buildRelease: 'versió publicada',
  platform: 'Plataforma',
  tauri: 'Tauri',
  crateMismatch: (v: string) => `crate del rerefons ${v} – les versions no coincideixen`,
  author: 'Autor',
  authorValue: 'Marc Kronberg',
  source: 'Codi font',
  sourceValue: 'github.com/krocon/files-and-folders-tauri',
  credits: 'Llista de fitxers',
  creditsValue: 'GuiExpert Table',
  loading: 'S’està carregant…',
  noBackend: 'La informació de la versió només està disponible a l’aplicació d’escriptori.',
  copy: 'Copia',
  copied: 'S’ha copiat al porta-retalls.',
  close: 'Tanca',
  os: { macos: 'macOS', windows: 'Windows', linux: 'Linux' } as Record<string, string>,
};
