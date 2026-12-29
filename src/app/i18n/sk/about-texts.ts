import type { ABOUT_EN } from '../../features/about/about-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texts of the About dialog (017). */
export const about: PartialTranslation<typeof ABOUT_EN> = {
  title: 'O aplikácii Files and Folders',
  version: 'Verzia',
  build: 'Zostava',
  buildDebug: 'vývojová zostava',
  buildRelease: 'vydanie',
  platform: 'Platforma',
  crateMismatch: (v: string) => `backend crate ${v} – verzie sa líšia`,
  author: 'Autor',
  authorValue: 'Marc Kronberg',
  website: 'Web',
  source: 'Zdrojový kód',
  credits: 'Zoznam súborov',
  creditsValue: 'GuiExpert Table',
  editor: 'Editor',
  editorValue: 'Editlicious',
  loading: 'Načítava sa…',
  noBackend: 'Informácie o verzii sú dostupné iba v desktopovej aplikácii.',
  copy: 'Kopírovať',
  copied: 'Skopírované do schránky.',
  close: 'Zavrieť',
  os: { macos: 'macOS', windows: 'Windows', linux: 'Linux' } as Record<string, string>,
};
