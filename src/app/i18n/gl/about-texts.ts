import type { ABOUT_EN } from '../../features/about/about-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const about: PartialTranslation<typeof ABOUT_EN> = {
  title: 'Sobre Files and Folders',
  version: 'Versión',
  build: 'Compilación',
  buildDebug: 'compilación de desenvolvemento',
  buildRelease: 'versión publicada',
  platform: 'Plataforma',
  crateMismatch: (v: string) => `módulo interno ${v} – as versións non coinciden`,
  author: 'Autor',
  authorValue: 'Marc Kronberg',
  website: 'Sitio web',
  source: 'Código fonte',
  credits: 'Lista de ficheiros',
  creditsValue: 'GuiExpert Table',
  editor: 'Editor',
  editorValue: 'Editlicious',
  loading: 'Cargando…',
  noBackend: 'A información da versión só está dispoñible na aplicación de escritorio.',
  copy: 'Copiar',
  copied: 'Copiouse no portapapeis.',
  close: 'Pechar',
  os: { macos: 'macOS', windows: 'Windows', linux: 'Linux' } as Record<string, string>,
};
