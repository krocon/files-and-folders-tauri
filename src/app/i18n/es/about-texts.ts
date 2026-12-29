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
  crateMismatch: (v) => `crate del backend ${v} – las versiones difieren`,
  author: 'Autor',
  authorValue: 'Marc Kronberg',
  website: 'Sitio web',
  source: 'Código fuente',
  credits: 'Lista de archivos',
  creditsValue: 'GuiExpert Table',
  editor: 'Editor',
  editorValue: 'Editlicious',
  loading: 'Cargando…',
  noBackend: 'La información de versión solo está disponible en la aplicación de escritorio.',
  copy: 'Copiar',
  copied: 'Copiado al portapapeles.',
  close: 'Cerrar',
  os: { macos: 'macOS', windows: 'Windows', linux: 'Linux' },
};
