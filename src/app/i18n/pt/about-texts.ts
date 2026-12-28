import type { ABOUT_EN } from '../../features/about/about-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const about: PartialTranslation<typeof ABOUT_EN> = {
  title: 'Acerca do Files and Folders',
  version: 'Versão',
  build: 'Compilação',
  buildDebug: 'compilação de desenvolvimento',
  buildRelease: 'compilação final',
  platform: 'Plataforma',
  tauri: 'Tauri',
  crateMismatch: (v: string) => `crate do backend ${v} – as versões são diferentes`,
  author: 'Autor',
  authorValue: 'Marc Kronberg',
  source: 'Código-fonte',
  sourceValue: 'github.com/krocon/files-and-folders-tauri',
  credits: 'Lista de ficheiros',
  creditsValue: 'GuiExpert Table',
  loading: 'A carregar…',
  noBackend: 'As informações da versão só estão disponíveis na aplicação para computador.',
  copy: 'Copiar',
  copied: 'Copiado para a área de transferência.',
  close: 'Fechar',
  os: { macos: 'macOS', windows: 'Windows', linux: 'Linux' } as Record<string, string>,
};
