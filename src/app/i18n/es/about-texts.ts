import type { PartialTranslation } from '../../core/i18n/i18n';
import type { ABOUT_EN } from '../../features/about/about-texts';

/** Textos en español del diálogo Acerca de (017, 015). */
export const about: PartialTranslation<typeof ABOUT_EN> = {
  title: 'Acerca de Files and Folders',
  version: 'Versión',
  build: 'Compilación',
  buildDebug: 'compilación de desarrollo',
  buildRelease: 'versión final',
  platform: 'Plataforma',
  tauri: 'Tauri',
  crateMismatch: (v) => `crate del backend ${v} – las versiones difieren`,
  author: 'Autor',
  authorValue: 'Marc Kronberg',
  source: 'Código fuente',
  sourceValue: 'github.com/krocon/files-and-folders-tauri',
  credits: 'Lista de archivos',
  creditsValue: 'GuiExpert Table',
  loading: 'Cargando…',
  noBackend: 'La información de versión solo está disponible en la aplicación de escritorio.',
  copy: 'Copiar',
  copied: 'Copiado al portapapeles.',
  close: 'Cerrar',
  os: { macos: 'macOS', windows: 'Windows', linux: 'Linux' },
};
