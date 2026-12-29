import type { ABOUT_EN } from '../../features/about/about-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** České texty dialogu O aplikaci. */
export const about: PartialTranslation<typeof ABOUT_EN> = {
  title: 'O aplikaci Files and Folders',
  version: 'Verze',
  build: 'Sestavení',
  buildDebug: 'vývojové sestavení',
  buildRelease: 'vydání',
  platform: 'Platforma',
  crateMismatch: (v: string) => `crate backendu ${v} – verze se liší`,
  author: 'Autor',
  authorValue: 'Marc Kronberg',
  website: 'Web',
  source: 'Zdrojový kód',
  credits: 'Seznam souborů',
  creditsValue: 'GuiExpert Table',
  editor: 'Editor',
  editorValue: 'Editlicious',
  loading: 'Načítání…',
  noBackend: 'Informace o verzi jsou k dispozici pouze v desktopové aplikaci.',
  copy: 'Kopírovat',
  copied: 'Zkopírováno do schránky.',
  close: 'Zavřít',
  os: { macos: 'macOS', windows: 'Windows', linux: 'Linux' } as Record<string, string>,
};
